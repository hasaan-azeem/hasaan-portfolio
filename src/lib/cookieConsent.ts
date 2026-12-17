export const COOKIE_CONSENT_KEY = "hasaan-portfolio-cookie-consent";
export const COOKIE_CONSENT_EVENT = "hasaan-cookie-consent-change";
export const COOKIE_SETTINGS_EVENT = "hasaan-cookie-settings-open";

export type CookieConsent = { analytics: boolean; updatedAt: string };

export function readCookieConsent(): CookieConsent | null {
  if (typeof window === "undefined") return null;
  try {
    const value = window.localStorage.getItem(COOKIE_CONSENT_KEY);
    if (!value) return null;
    const parsed = JSON.parse(value) as Partial<CookieConsent>;
    if (typeof parsed.analytics !== "boolean") return null;
    return { analytics: parsed.analytics, updatedAt: String(parsed.updatedAt ?? "") };
  } catch {
    return null;
  }
}

export function saveCookieConsent(analytics: boolean) {
  const consent = { analytics, updatedAt: new Date().toISOString() };
  try {
    window.localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify(consent));
  } catch {
    // The current choice still applies for this page if storage is unavailable.
  }
  window.dispatchEvent(new CustomEvent<CookieConsent>(COOKIE_CONSENT_EVENT, { detail: consent }));
  return consent;
}

export function openCookieSettings() {
  window.dispatchEvent(new Event(COOKIE_SETTINGS_EVENT));
}
