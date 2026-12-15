import { WifiOff } from "lucide-react";

/**
 * Standing note shown on content sections: members need an internet
 * connection to open the resources held there.
 */
export function ConnectionRequiredNotice({ className = "" }: { className?: string }) {
  return (
    <p
      className={`flex items-start gap-2 rounded-md border border-primary/25 bg-primary/5 px-3 py-2 text-sm text-muted-foreground ${className}`}
    >
      <WifiOff className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
      <span>You'll need an internet connection to open these resources.</span>
    </p>
  );
}

/**
 * Shown in place of a section's content when the device has no connection.
 */
export function OfflineNotice({ className = "" }: { className?: string }) {
  return (
    <p
      className={`flex items-center justify-center gap-2 font-sans text-muted-foreground ${className}`}
    >
      <WifiOff className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
      <span>You need an internet connection to see this content.</span>
    </p>
  );
}
