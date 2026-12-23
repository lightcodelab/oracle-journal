import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import { Eye, EyeOff } from "lucide-react";
import { normalizeSignupEmail, signupReturnedExistingIdentity } from "@/lib/signupIdentity";
import templeBannerAsset from "@/assets/homepage-banner.webp.asset.json";
const templeBanner = templeBannerAsset.url;

const Auth = ({
  membershipSignup = false,
  membershipOfferTier,
}: {
  membershipSignup?: boolean;
  membershipOfferTier?: string;
}) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [forgotMode, setForgotMode] = useState(false);
  const [resetEmailSent, setResetEmailSent] = useState(false);
  const [membershipSignIn, setMembershipSignIn] = useState(false);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { toast } = useToast();
  
  // Get redirect URL and mode from query params. Preference order:
  //   1. explicit ?redirect=/some/path (user tried to open a protected route)
  //   2. sessionStorage.postLoginRedirect (saved intended destination)
  //   3. /temple (default for signed-in users; / for the embedded joining form)
  const queryRedirect = searchParams.get("redirect");
  const savedRedirect =
    typeof window !== "undefined"
      ? sessionStorage.getItem("postLoginRedirect")
      : null;
  const rawRedirectCandidate =
    (queryRedirect && queryRedirect.startsWith("/") ? queryRedirect : null) ||
    (savedRedirect && savedRedirect.startsWith("/") && savedRedirect !== "/"
      ? savedRedirect
      : null);
  const redirectTo = membershipSignup ? "/" : rawRedirectCandidate || "/temple";
  const mode = searchParams.get("mode"); // 'signup' for trial flow, otherwise login-only
  const priceId = searchParams.get("priceId"); // For trial checkout
  
  const isSignupMode = !membershipSignIn && (membershipSignup || mode === "signup");

  const rememberMembershipCheckout = () => {
    if (!membershipSignup) return;
    sessionStorage.setItem("pendingCheckoutOffer", membershipOfferTier || "current");
    sessionStorage.setItem("pendingCheckoutCadence", "monthly");
  };

  const handleGoogleSignIn = async () => {
    setLoading(true);
    rememberMembershipCheckout();
    try {
      // Store trial info for after OAuth
      if (isSignupMode && priceId) {
        sessionStorage.setItem("pendingTrialPriceId", priceId);
      }
      
      // Ordinary OAuth returns to its intended app destination. The embedded
      // joining form returns to / so its saved intention can resume payment.
      const oauthRedirect = `${window.location.origin}${redirectTo}`;
      const { error } = await lovable.auth.signInWithOAuth("google", {
        redirect_uri: oauthRedirect,
      });
      if (error) {
        toast({
          title: "Error",
          description: error.message,
          variant: "destructive",
        });
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "An unexpected error occurred",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleAppleSignIn = async () => {
    setLoading(true);
    rememberMembershipCheckout();
    try {
      // Store trial info for after OAuth
      if (isSignupMode && priceId) {
        sessionStorage.setItem("pendingTrialPriceId", priceId);
      }
      
      const oauthRedirect = `${window.location.origin}${redirectTo}`;
      const { error } = await lovable.auth.signInWithOAuth("apple", {
        redirect_uri: oauthRedirect,
      });
      if (error) {
        toast({
          title: "Error",
          description: error.message,
          variant: "destructive",
        });
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "An unexpected error occurred",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // A direct visit to the ordinary sign-in page is not a request to join.
    // Clear any abandoned joining intention; the sales-page signup mode keeps it.
    if (!membershipSignup && mode !== "signup" && !priceId) {
      sessionStorage.removeItem("pendingCheckoutOffer");
      sessionStorage.removeItem("pendingCheckoutCadence");
    }

    // Check if user is already logged in
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        // Check for pending trial checkout - redirect to home where useMembership will handle it
        const pendingPriceId = sessionStorage.getItem("pendingTrialPriceId");
        if (pendingPriceId) {
          // Transfer to the key that useMembership expects
          sessionStorage.setItem("pendingCheckoutPriceId", pendingPriceId);
          sessionStorage.removeItem("pendingTrialPriceId");
          // Redirect to home/temple - the useMembership hook will pick up the pending checkout
          navigate("/");
        } else if (sessionStorage.getItem("pendingCheckoutOffer")) {
          // Membership sales-page signup: return to the sales page, which
          // resumes Stripe checkout for the pending offer.
          navigate("/", { replace: true });
        } else {
          sessionStorage.removeItem("postLoginRedirect");
          navigate(redirectTo, { replace: true });
        }
      }
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (session && event === 'SIGNED_IN') {
        // Check for pending trial checkout
        const pendingPriceId = sessionStorage.getItem("pendingTrialPriceId");
        if (pendingPriceId) {
          // Transfer to the key that useMembership expects
          sessionStorage.setItem("pendingCheckoutPriceId", pendingPriceId);
          sessionStorage.removeItem("pendingTrialPriceId");
          // Redirect to home - the Membership page's useMembership hook will initiate checkout
          navigate("/");
        } else if (sessionStorage.getItem("pendingCheckoutOffer")) {
          // Membership sales-page signup: return to the sales page, which
          // resumes Stripe checkout for the pending offer.
          navigate("/", { replace: true });
        } else {
          sessionStorage.removeItem("postLoginRedirect");
          navigate(redirectTo, { replace: true });
        }
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate, redirectTo]);

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password) {
      toast({
        title: "Error",
        description: "Please fill in all fields",
        variant: "destructive",
      });
      return;
    }

    // Strong password validation
    const passwordErrors: string[] = [];
    if (password.length < 8) {
      passwordErrors.push("at least 8 characters");
    }
    if (!/[A-Z]/.test(password)) {
      passwordErrors.push("an uppercase letter");
    }
    if (!/[a-z]/.test(password)) {
      passwordErrors.push("a lowercase letter");
    }
    if (!/[0-9]/.test(password)) {
      passwordErrors.push("a number");
    }
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
      passwordErrors.push("a special character (!@#$%^&*)");
    }

    if (passwordErrors.length > 0) {
      toast({
        title: "Password requirements not met",
        description: `Password must include: ${passwordErrors.join(", ")}`,
        variant: "destructive",
      });
      return;
    }

    setLoading(true);

    try {
      // Refuse throwaway email providers and bulk sign-up attempts before an
      // account is created. Never blocks a genuine member if the check fails.
      const { data: guard } = await supabase.functions.invoke("signup-guard", {
        body: { email },
      });
      if (guard && guard.allowed === false) {
        toast({
          title: "We can't create that account",
          description: guard.message || "Please use a personal or work email address.",
          variant: "destructive",
        });
        setLoading(false);
        return;
      }

      // Store trial info for after signup
      if (priceId) {
        sessionStorage.setItem("pendingTrialPriceId", priceId);
      }
      rememberMembershipCheckout();
      
      const { data, error } = await supabase.auth.signUp({
        email: normalizeSignupEmail(email),
        password,
        options: {
          emailRedirectTo: `${window.location.origin}${redirectTo}`,
          data: {
            full_name: fullName,
          },
        },
      });

      if (error || signupReturnedExistingIdentity(data.user)) {
        if (signupReturnedExistingIdentity(data.user) || error?.message.includes("already registered") || error?.code === "user_already_exists") {
          if (membershipSignup) setMembershipSignIn(true);
          toast({
            title: "Account exists",
            description: membershipSignup
              ? "This email already has an account. Sign in below to continue to payment."
              : "This email is already registered. Please sign in instead.",
            variant: "destructive",
          });
        } else {
          toast({
            title: "Error",
            description: error?.message || "Unable to create account.",
            variant: "destructive",
          });
        }
      } else {
        // With auto-confirm enabled, the onAuthStateChange listener
        // will handle the redirect to checkout automatically.
        // Just show a brief success message.
        toast({
          title: "Account created!",
          description: "Redirecting to checkout...",
        });
        setEmail("");
        setPassword("");
        setFullName("");
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "An unexpected error occurred",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email) {
      toast({
        title: "Error",
        description: "Please enter your email address",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });
      if (error) {
        toast({
          title: "Error",
          description: error.message,
          variant: "destructive",
        });
      } else {
        setResetEmailSent(true);
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "An unexpected error occurred",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password) {
      toast({
        title: "Error",
        description: "Please fill in all fields",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);

    try {
      rememberMembershipCheckout();
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        toast({
          title: "Error",
          description: error.message,
          variant: "destructive",
        });
      } else {
        toast({
          title: "Welcome back!",
          description: "You have successfully signed in.",
        });
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "An unexpected error occurred",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  // Social auth buttons component to avoid duplication
  const SocialAuthButtons = () => (
    <>
      <div className="relative my-4">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-3">
        <Button
          type="button"
          variant="outline"
          className="w-full"
          onClick={handleGoogleSignIn}
          disabled={loading}
        >
          <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24">
            <path
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              fill="#4285F4"
            />
            <path
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              fill="#34A853"
            />
            <path
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              fill="#FBBC05"
            />
            <path
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              fill="#EA4335"
            />
          </svg>
          Google
        </Button>
        <Button
          type="button"
          variant="outline"
          className="w-full"
          onClick={handleAppleSignIn}
          disabled={loading}
        >
          <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
          </svg>
          Apple
        </Button>
      </div>
    </>
  );

  return (
    <div className={membershipSignup ? "w-full" : "min-h-screen bg-background flex items-center justify-center p-4"}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className={membershipSignup ? "w-full" : "w-full max-w-md"}
      >
        {!membershipSignup && <div className="text-center mb-8">
          <h1 className="sr-only">THE TEMPLE of Sustainment</h1>

          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-4"
          >
            <img
              src={templeBanner}
              alt="Temple of Sustainment"
              className="w-full h-32 sm:h-40 object-cover object-center rounded-lg"
            />
          </motion.div>
          <p className="text-muted-foreground text-sm leading-relaxed max-w-sm mx-auto">
            {isSignupMode 
              ? "Create your account to access our digital card decks, courses, and more."
              : "Sign in to access our digital card decks, AreekeerA® Templates, Energy Hygiene Resources, Guided Meditations, Courses, and a Digital Journal."
            }
          </p>
        </div>}

        <Card className={membershipSignup ? "border-0 bg-transparent shadow-none" : undefined}>
          <CardHeader className={membershipSignup ? "px-0 pt-0" : undefined}>
            <h2 className="text-2xl font-semibold leading-none tracking-tight">{forgotMode ? "Reset Your Password" : isSignupMode ? "Create Your Account" : "Welcome Back"}</h2>
            <CardDescription>
              {forgotMode
                ? "We'll email you a secure reset link"
                : isSignupMode 
                ? <>
                    <span className="block font-medium text-foreground">Step 1 of 2: create your login</span>
                    <span className="block">Enter your name, email and a password you'll remember. Next, you'll go straight to our secure payment page (Step 2) to start your membership. Your account is only used to sign you in to The Temple.</span>
                  </>
                : membershipSignup
                ? "Sign in to continue to secure payment and start your membership."
                : "Sign in to your account"
              }
            </CardDescription>
          </CardHeader>
          <CardContent className={membershipSignup ? "p-0" : undefined}>
            {forgotMode ? (
              // Password recovery mode
              resetEmailSent ? (
                <div className="space-y-4 text-center">
                  <p className="text-sm text-foreground/80 leading-relaxed">
                    If an account exists for <span className="font-medium">{email}</span>, a password reset link is on its way. Please check your inbox and spam folder.
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full"
                    onClick={() => {
                      setForgotMode(false);
                      setResetEmailSent(false);
                    }}
                  >
                    Back to sign in
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleForgotPassword} className="space-y-4">
                  <p className="text-sm text-foreground/70 leading-relaxed">
                    Enter your email and we'll send you a link to choose a new password.
                  </p>
                  <div className="space-y-2">
                    <Label htmlFor="forgot-email">Email</Label>
                    <Input
                      id="forgot-email"
                      type="email"
                      placeholder="your@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full" disabled={loading}>
                    {loading ? "Sending..." : "Send reset link"}
                  </Button>
                  <p className="text-center text-sm text-muted-foreground mt-4">
                    <button
                      type="button"
                      onClick={() => setForgotMode(false)}
                      className="text-primary-strong hover:underline"
                    >
                      Back to sign in
                    </button>
                  </p>
                </form>
              )
            ) : isSignupMode ? (
              // Signup-only mode for trial flow
              <form onSubmit={handleSignUp} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="signup-name">Full Name (Optional)</Label>
                  <Input
                    id="signup-name"
                    type="text"
                    placeholder="Your Name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="signup-email">Email</Label>
                  <Input
                    id="signup-email"
                    type="email"
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="signup-password">Password</Label>
                  <div className="relative">
                    <Input
                      id="signup-password"
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      minLength={8}
                      className="pr-10"
                    />
                    <button
                      type="button"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                  <div className="text-xs text-foreground/60 space-y-0.5">
                    <p>Password must contain:</p>
                    <ul className="list-disc list-inside ml-1 space-y-0.5">
                      <li>At least 8 characters</li>
                      <li>An uppercase letter (A-Z)</li>
                      <li>A lowercase letter (a-z)</li>
                      <li>A number (0-9)</li>
                      <li>A special character (!@#$%^&*)</li>
                    </ul>
                  </div>
                </div>
                <Button
                  type="submit"
                  className="w-full"
                  disabled={loading}
                >
                  {loading ? "Creating account..." : membershipSignup ? "Join The Temple" : "Create Account & Continue"}
                </Button>
                
                {!membershipSignup && <SocialAuthButtons />}
                
                <p className="text-center text-sm text-muted-foreground mt-4">
                  Already have an account?{" "}
                  <button 
                    type="button"
                    onClick={() => membershipSignup ? setMembershipSignIn(true) : navigate("/auth")}
                    className="text-primary-strong hover:underline"
                  >
                    Sign in
                  </button>
                </p>
              </form>
            ) : (
              // Login-only mode
              <form onSubmit={handleSignIn} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="signin-email">Email</Label>
                  <Input
                    id="signin-email"
                    type="email"
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="signin-password">Password</Label>
                    <button
                      type="button"
                      onClick={() => setForgotMode(true)}
                      className="text-xs text-primary-strong hover:underline"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <div className="relative">
                    <Input
                      id="signin-password"
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="pr-10"
                    />
                    <button
                      type="button"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
                <Button
                  type="submit"
                  className="w-full"
                  disabled={loading}
                >
                  {loading ? "Signing in..." : membershipSignup ? "Sign In & Continue to Payment" : "Sign In"}
                </Button>
                
                <SocialAuthButtons />
                
                <p className="text-center text-sm text-muted-foreground mt-4">
                  Don't have an account?{" "}
                  <button 
                    type="button"
                    onClick={() => membershipSignup ? setMembershipSignIn(false) : navigate("/")}
                    className="text-primary-strong hover:underline"
                  >
                    {membershipSignup ? "Create your account" : "View memberships"}
                  </button>
                </p>
              </form>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>

  );
};

export default Auth;
