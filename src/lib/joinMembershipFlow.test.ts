import { describe, expect, it } from "vitest";
import { getJoinPostAuthAction } from "./joinMembershipFlow";

describe("join membership post-auth flow", () => {
  it("continues to payment for a manually added member who chose to join", () => {
    expect(getJoinPostAuthAction({
      pendingCheckout: true,
      savedRedirect: null,
      hasFullTempleAccess: true,
    })).toEqual({ type: "checkout" });
  });

  it("sends a manually added member through ordinary sign-in to the Temple", () => {
    expect(getJoinPostAuthAction({
      pendingCheckout: false,
      savedRedirect: null,
      hasFullTempleAccess: true,
    })).toEqual({ type: "navigate", path: "/temple" });
  });

  it("continues a new member to payment without full Temple access", () => {
    expect(getJoinPostAuthAction({
      pendingCheckout: true,
      savedRedirect: null,
      hasFullTempleAccess: false,
    })).toEqual({ type: "checkout" });
  });

  it("keeps an explicit saved destination ahead of the ordinary Temple redirect", () => {
    expect(getJoinPostAuthAction({
      pendingCheckout: false,
      savedRedirect: "/profile",
      hasFullTempleAccess: true,
    })).toEqual({ type: "navigate", path: "/profile" });
  });
});
