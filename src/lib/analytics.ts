// Thin wrapper around GA4's gtag. Safe to call anywhere: it does nothing on the server,
// when GA is not loaded (no NEXT_PUBLIC_GOOGLE_TAG_ID) or when an ad blocker removed gtag.
// Never pass personal data (names, emails, phone numbers) as parameters.

type GtagParams = Record<string, string | number | boolean>;

export function track(eventName: string, params: GtagParams = {}): void {
  try {
    if (typeof window === "undefined") return;
    const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
    if (typeof gtag === "function") gtag("event", eventName, params);
  } catch {
    // Tracking must never break the page.
  }
}
