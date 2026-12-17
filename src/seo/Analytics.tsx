import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { initAnalytics, setAnalyticsConsent, trackEvent, trackPageView } from "@/lib/analytics";
import { COOKIE_CONSENT_EVENT, readCookieConsent } from "@/lib/cookieConsent";

export default function Analytics() {
  const { pathname, search } = useLocation();
  const [enabled, setEnabled] = useState(() => readCookieConsent()?.analytics ?? false);

  useEffect(() => {
    if (enabled) initAnalytics();
  }, [enabled]);

  useEffect(() => {
    const update = (event: Event) => {
      const detail = (event as CustomEvent<{ analytics: boolean }>).detail;
      const next = detail?.analytics ?? readCookieConsent()?.analytics ?? false;
      setEnabled(next);
      if (!next) setAnalyticsConsent(false);
    };
    window.addEventListener(COOKIE_CONSENT_EVENT, update);
    window.addEventListener("storage", update);
    return () => {
      window.removeEventListener(COOKIE_CONSENT_EVENT, update);
      window.removeEventListener("storage", update);
    };
  }, []);

  // Page view on every route change. Delay a tick so PageMeta has set document.title.
  useEffect(() => {
    if (!enabled) return;
    const t = window.setTimeout(() => trackPageView(pathname + search), 150);
    return () => window.clearTimeout(t);
  }, [enabled, pathname, search]);

  // Outbound link + email click tracking
  useEffect(() => {
    if (!enabled) return;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      if (a.protocol === "mailto:") {
        trackEvent("email_click", { link_url: a.href });
      } else if ((a.protocol === "http:" || a.protocol === "https:") && a.hostname !== window.location.hostname) {
        trackEvent("click", { link_url: a.href, link_domain: a.hostname, outbound: true });
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [enabled]);

  return null;
}
