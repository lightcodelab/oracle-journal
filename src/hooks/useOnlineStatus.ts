import { useEffect, useState } from 'react';

/**
 * Tracks whether the browser currently reports an internet connection.
 * Used to tell members "you need an internet connection" instead of a
 * misleading "coming soon" when a section simply could not load.
 */
export function useOnlineStatus(): boolean {
  const [online, setOnline] = useState(() =>
    typeof navigator === 'undefined' ? true : navigator.onLine
  );

  useEffect(() => {
    const update = () => setOnline(navigator.onLine);
    window.addEventListener('online', update);
    window.addEventListener('offline', update);
    return () => {
      window.removeEventListener('online', update);
      window.removeEventListener('offline', update);
    };
  }, []);

  return online;
}
