import { useEffect, useState } from "react";

declare const __BUILD_TIME__: number;

/** When the site was built. The prerendered HTML is worked out as of this moment. */
export const buildTime: number = __BUILD_TIME__;

/**
 * The year the site was built, for the footer's © and "N years" lines. Taken from the build time (in UTC, so the server
 * and every visitor's browser agree) rather than `new Date()`: after New Year a page prerendered in the old year would
 * otherwise show one year and hydrate with another, which React reports as an error on every page until a rebuild.
 */
export const buildYear: number = new Date(buildTime).getUTCFullYear();

/**
 * The current time, for picking the next games. The first render uses the build time so it matches the prerendered
 * HTML; straight after hydration it switches to the visitor's clock and keeps ticking, so a game drops off "next
 * match" once it's over even if nobody has rebuilt the site.
 */
export function useNow(intervalMs = 60_000): number {
  const [now, setNow] = useState(buildTime);
  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);
  return now;
}
