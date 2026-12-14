import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import Stripe from "https://esm.sh/stripe@14.21.0";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";
import { blocksNewMembership } from "./rules.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const supabaseClient = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_ANON_KEY") ?? ""
    );

    // Get user from JWT
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      throw new Error("No authorization header");
    }

    const token = authHeader.replace("Bearer ", "");
    const { data: { user }, error: userError } = await supabaseClient.auth.getUser(token);

    if (userError || !user) {
      console.error("Auth error:", userError);
      throw new Error("Unauthorized");
    }

    console.log("User authenticated:", user.id);

    const {
      affiliateCode,
      affiliateLinkCode,
      mode: requestedMode,
      as_of: requestedAsOf,
      cadence: requestedCadence,
    } = await req.json().catch(() => ({}));
    // NOTE: `priceId` is intentionally NOT read from the client. The
    // server selects the Stripe Price ID from app_settings (monthly) or
    // encrypted env secrets (yearly). Any priceId sent by the client is
    // ignored.
    const cadence: "monthly" | "yearly" =
      requestedCadence === "yearly" ? "yearly" : "monthly";

    // Yearly Price IDs live in encrypted secrets (live + test).
    const yearlyPriceIdFor = (tier: string, mode: "test" | "live") => {
      const envName =
        `STRIPE_${tier.toUpperCase()}_YEARLY_PRICE_ID_${mode.toUpperCase()}`;
      const value = Deno.env.get(envName);
      if (!value) {
        throw new Error(`No yearly Stripe price configured (${envName})`);
      }
      return value;
    };

    // ---------------------------------------------------------------
    // Server-authoritative price selection and environment resolution.
    // - Live is the default and only mode available to end users.
    // - Admins may explicitly request { mode: "test" } to run through
    //   the sandbox pipeline; that path requires a configured
    //   STRIPE_SECRET_KEY_TEST and never affects live entitlements.
    // ---------------------------------------------------------------
    let stripeMode: "test" | "live" = "live";
    if (requestedMode === "test") {
      const supabaseAdminCheck = createClient(
        Deno.env.get("SUPABASE_URL") ?? "",
        Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
      );
      const { data: roleRow } = await supabaseAdminCheck
        .from("user_roles")
        .select("role")
        .eq("user_id", user.id)
        .eq("role", "admin")
        .maybeSingle();
      if (!roleRow) {
        throw new Error("Test mode checkout requires admin role");
      }
      stripeMode = "test";
    }
    // Simulated-time is admin-only and test-only. Reject any as_of on
    // the live production path so ordinary users cannot influence offer
    // timing.
    if (requestedAsOf && stripeMode !== "test") {
      throw new Error("as_of is only permitted in test mode");
    }

    const stripeKey =
      stripeMode === "test"
        ? (Deno.env.get("STRIPE_SECRET_KEY_TEST") || "")
        : (Deno.env.get("STRIPE_SECRET_KEY") || "");
    if (!stripeKey) {
      throw new Error(`Stripe key not configured for mode=${stripeMode}`);
    }
    // Enforce key-shape / mode consistency.
    const keyIsTest = stripeKey.startsWith("sk_test_") || stripeKey.startsWith("rk_test_");
    if ((stripeMode === "test") !== keyIsTest) {
      throw new Error("Stripe key/mode mismatch — refusing to proceed");
    }
    console.log("Checkout mode:", stripeMode);

    const supabaseAdmin = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
    );

    const lockToken = crypto.randomUUID();
    const { data: claimed, error: lockError } = await supabaseAdmin.rpc("claim_membership_checkout", {
      _user_id: user.id, _environment: stripeMode, _token: lockToken,
    });
    if (lockError || !claimed) throw new Error("A membership checkout is already opening. Please wait a moment.");
    try {
    let stripePriceId: string;
    let offerTier: string;

    if (cadence === "yearly") {
      // Yearly checkout: resolve the current tier/availability through the
      // same server-authoritative RPC, then pick the yearly Price ID from
      // encrypted secrets so the client can never inject one.
      if (stripeMode === "test" && requestedAsOf) {
        const { data: simOffer, error: simErr } = await supabaseAdmin.rpc(
          "admin_test_get_membership_offer_at",
          { _as_of: requestedAsOf, _mode: "test" }
        );
        if (simErr || !simOffer) {
          console.error("Simulated-time offer resolution failed:", simErr);
          throw new Error("Simulated-time offer resolution failed");
        }
        offerTier = (simOffer as Record<string, unknown>).offer as string;
        if (offerTier === "pre_launch") {
          throw new Error("membership_not_available: checkout is not open");
        }
        stripePriceId = yearlyPriceIdFor(offerTier, "test");
        console.log("Simulated-time yearly offer:", offerTier, "as_of:", requestedAsOf);
      } else {
        const { data: offer, error: offerError } = await supabaseAdmin.rpc(
          "get_stripe_price_id_for_current_offer",
          { _mode: stripeMode }
        );
        if (offerError || !offer) {
          console.error("Offer resolution failed:", offerError);
          throw new Error("Membership pricing is not currently available.");
        }
        offerTier = (offer as Record<string, unknown>).tier as string;
        stripePriceId = yearlyPriceIdFor(offerTier, stripeMode);
        console.log("Server-selected yearly offer:", offerTier, "mode:", stripeMode);
      }
    } else if (stripeMode === "test" && requestedAsOf) {
      // Admin-only simulated-time path. The RPC itself enforces admin
      // role and mode=test; we still resolve the concrete Price ID
      // server-side from app_settings so the client cannot inject one.
      const { data: simOffer, error: simErr } = await supabaseAdmin.rpc(
        "admin_test_get_membership_offer_at",
        { _as_of: requestedAsOf, _mode: "test" }
      );
      if (simErr || !simOffer) {
        console.error("Simulated-time offer resolution failed:", simErr);
        throw new Error("Simulated-time offer resolution failed");
      }
      offerTier = (simOffer as Record<string, unknown>).offer as string;
      const settingKey = `${offerTier}_price_id_test`;
      const { data: priceRow, error: settingErr } = await supabaseAdmin
        .from("app_settings")
        .select("value")
        .eq("key", settingKey)
        .maybeSingle();
      if (settingErr || !priceRow?.value) {
        throw new Error(`No test Stripe price configured for ${settingKey}`);
      }
      stripePriceId = String(priceRow.value).replace(/^"|"$/g, "");
      console.log("Simulated-time offer:", offerTier, "price:", stripePriceId, "as_of:", requestedAsOf);
    } else {
      const { data: offer, error: offerError } = await supabaseAdmin.rpc(
        "get_stripe_price_id_for_current_offer",
        { _mode: stripeMode }
      );
      if (offerError || !offer) {
        console.error("Offer resolution failed:", offerError);
        throw new Error("Membership pricing is not currently available.");
      }
      stripePriceId = (offer as Record<string, unknown>).stripe_price_id as string;
      offerTier = (offer as Record<string, unknown>).tier as string;
      console.log("Server-selected offer:", offerTier, "price:", stripePriceId, "mode:", stripeMode);
    }

    const stripe = new Stripe(stripeKey, {
      apiVersion: "2023-10-16",
    });

    // Check if customer already exists
    const { data: profile, error: profileError } = await supabaseAdmin
      .from("profiles")
      .select("stripe_customer_id")
      .eq("id", user.id)
      .single();

    let customerId = profile?.stripe_customer_id;
    if (profileError) throw new Error("Unable to check your billing account.");
    const { data: existing, error: existingError } = await supabaseAdmin.from("subscriptions")
      .select("provider_subscription_id").eq("profile_id", user.id).eq("provider", "stripe").eq("stripe_environment", stripeMode);
    if (existingError) throw new Error("Unable to check existing memberships.");
    for (const row of existing ?? []) {
      if (!row.provider_subscription_id) continue;
      const current = await stripe.subscriptions.retrieve(row.provider_subscription_id);
      if (blocksNewMembership(current.status)) return new Response(JSON.stringify({ url: `${safeOrigin(req)}/account`, existingMembership: true }), { headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }

    if (!customerId) {
      // Create new Stripe customer
      const customer = await stripe.customers.create({
        email: user.email,
        metadata: {
          supabase_user_id: user.id,
        },
      });
      customerId = customer.id;

      // Save customer ID to profile. Members can't write this column
      // themselves (a guard reverts it), so save it with server rights.
      const { error: custSaveError } = await supabaseAdmin
        .from("profiles")
        .update({ stripe_customer_id: customerId })
        .eq("id", user.id);
      if (custSaveError) console.error("Saving stripe_customer_id failed:", custSaveError);

      console.log("Created new Stripe customer:", customerId);
    } else {
      console.log("Using existing Stripe customer:", customerId);
    }

    for await (const current of stripe.subscriptions.list({ customer: customerId, status: "all", limit: 100 })) {
      if (blocksNewMembership(current.status)) return new Response(JSON.stringify({ url: `${safeOrigin(req)}/account`, existingMembership: true }), { headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }
    // Reuse an unfinished checkout only when it is for the exact price the
    // member just chose. If they backed out of one plan and picked another
    // (e.g. yearly instead of monthly), expire the stale session so they
    // are never sent back to the wrong plan's payment page.
    const openSessions = await stripe.checkout.sessions.list({ customer: customerId, status: "open", limit: 100 });
    for (const pending of openSessions.data.filter((s) => s.mode === "subscription")) {
      const detailed = await stripe.checkout.sessions.retrieve(pending.id, { expand: ["line_items"] });
      const pendingPriceId = detailed.line_items?.data?.[0]?.price?.id;
      const pendingCadence = detailed.metadata?.cadence;
      const pendingTier = detailed.metadata?.offer_tier;
      if (pendingPriceId === stripePriceId && pendingCadence === cadence && pendingTier === offerTier && pending.url) {
        return new Response(JSON.stringify({ url: pending.url }), { headers: { ...corsHeaders, "Content-Type": "application/json" } });
      }
      // Wrong plan or unverifiable: close it so a fresh session can be made.
      try {
        await stripe.checkout.sessions.expire(pending.id);
        console.log("Expired stale checkout session:", pending.id, "wanted price:", stripePriceId, "had price:", pendingPriceId);
      } catch (expireErr) {
        console.error("Could not expire stale checkout session:", pending.id, expireErr);
      }
    }

    // Build affiliate metadata (only include keys we have)
    const affMeta: Record<string, string> = {};
    if (affiliateCode) affMeta.affiliate_code = String(affiliateCode);
    if (affiliateLinkCode) affMeta.affiliate_link_code = String(affiliateLinkCode);
    // The commission model is never taken from the caller: it comes from
    // the stored affiliate link (set by admins), or the program default.
    if (affiliateCode) {
      let model = "recurring";
      if (affiliateLinkCode) {
        const { data: linkRow } = await supabaseAdmin
          .from("affiliate_links")
          .select("commission_model, affiliates!inner(referral_code)")
          .eq("code", String(affiliateLinkCode))
          .eq("affiliates.referral_code", String(affiliateCode))
          .maybeSingle();
        if (linkRow?.commission_model === "one_time") model = "one_time";
      }
      affMeta.commission_model = model;
    }

    // Create checkout session
    const session = await stripe.checkout.sessions.create({
      customer: customerId,
      line_items: [
        {
          price: stripePriceId,
          quantity: 1,
        },
      ],
      mode: "subscription",
      subscription_data: {
        metadata: {
          supabase_user_id: user.id,
          plan_code: offerTier === "founding" ? "founding" : "standard",
          offer_tier: offerTier,
          cadence,
          ...affMeta,
        },
      },
      success_url: `${safeOrigin(req)}/membership/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${safeOrigin(req)}/`,
      metadata: {
        supabase_user_id: user.id,
        plan_code: offerTier === "founding" ? "founding" : "standard",
        offer_tier: offerTier,
        cadence,
        ...affMeta,
      },
    });

    console.log("Checkout session created:", session.id);

    // Launch Dashboard: count people who genuinely reached the payment page.
    if (stripeMode === "live") {
      const { data: adminRow } = await supabaseAdmin
        .from("user_roles").select("role")
        .eq("user_id", user.id).eq("role", "admin").maybeSingle();
      const { error: evErr } = await supabaseAdmin.from("launch_events").insert({
        event: "membership_payment_page_opened",
        is_admin: !!adminRow,
        metadata: { cadence },
      });
      if (evErr) console.error("payment page event failed:", evErr);
    }

    return new Response(JSON.stringify({ url: session.url }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 200,
    });
    } finally {
      await supabaseAdmin.from("membership_checkout_locks").delete().eq("user_id", user.id).eq("environment", stripeMode).eq("token", lockToken);
    }
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    console.error("Checkout error:", errorMessage);
    return new Response(
      JSON.stringify({ error: errorMessage }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 400,
      }
    );
  }
});

function safeOrigin(req: Request) {
  const origin = req.headers.get("origin") ?? "";
  return ["https://inside.thetempleofsustainment.com", "https://thetemple.lightcodelab.com", "https://templeofsustainment.lovable.app", "http://localhost:8080"].includes(origin) || /^https:\/\/[a-z0-9-]+\.lovable\.app$/.test(origin) ? origin : "https://inside.thetempleofsustainment.com";
}
