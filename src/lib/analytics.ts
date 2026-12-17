// Google Analytics and Tag Manager load only after the visitor allows analytics.
const ID = (import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined) || "G-N1KCHPMKYZ";
const GTM_ID = (import.meta.env.VITE_GTM_ID as string | undefined) || "GTM-WX2D97NP";

type GtagWindow = Window & { dataLayer: unknown[]; gtag: (...args: unknown[]) => void };
let initialized = false;

export function initAnalytics() {
  if (typeof window === "undefined" || initialized) return;
  initialized = true;
  const w = window as unknown as Partial<GtagWindow> & { dataLayer?: unknown[] };

  w.dataLayer = w.dataLayer || [];
  w.gtag = function () {
    // gtag.js requires the `arguments` object, not a rest array
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer!.push(arguments);
  };

  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${ID}`;
  document.head.appendChild(s);

  w.gtag("js", new Date());
  w.gtag("consent", "default", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  w.gtag("consent", "update", { analytics_storage: "granted" });
  // SPA: page views are sent manually on route change
  w.gtag("config", ID, { send_page_view: false });

  if (GTM_ID) {
    w.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    const gtm = document.createElement("script");
    gtm.async = true;
    gtm.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
    document.head.appendChild(gtm);
  }
}

export function setAnalyticsConsent(allowed: boolean) {
  if (typeof window === "undefined") return;
  const w = window as unknown as Partial<GtagWindow>;
  w.gtag?.("consent", "update", { analytics_storage: allowed ? "granted" : "denied" });
}

type DL = Window & { dataLayer?: unknown[] };

// With GTM enabled after consent, events go to the dataLayer; GTM triggers on them.
function push(payload: Record<string, unknown>) {
  const w = window as unknown as DL;
  (w.dataLayer = w.dataLayer || []).push(payload);
}

function gtagEvent(name: string, params: Record<string, unknown>) {
  const w = window as unknown as Partial<GtagWindow>;
  w.gtag?.("event", name, params);
}

export function trackPageView(path: string) {
  gtagEvent("page_view", { page_path: path, page_location: window.location.href, page_title: document.title });
  push({
    event: "virtual_page_view",
    page_path: path,
    page_location: window.location.href,
    page_title: document.title,
  });
}

export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  gtagEvent(name, params);
  push({ event: name, ...params });
}
