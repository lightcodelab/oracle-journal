export type JoinPostAuthAction =
  | { type: "checkout" }
  | { type: "navigate"; path: string }
  | { type: "stay" };

export function getJoinPostAuthAction({
  pendingCheckout,
  savedRedirect,
  hasFullTempleAccess,
}: {
  pendingCheckout: boolean;
  savedRedirect: string | null;
  hasFullTempleAccess: boolean;
}): JoinPostAuthAction {
  // An explicit joining choice wins over access from a manual grant: that
  // grant lets the member use the Temple, but must not cancel her checkout.
  if (pendingCheckout) return { type: "checkout" };

  if (savedRedirect?.startsWith("/") && savedRedirect !== "/") {
    return { type: "navigate", path: savedRedirect };
  }

  if (hasFullTempleAccess) return { type: "navigate", path: "/temple" };
  return { type: "stay" };
}
