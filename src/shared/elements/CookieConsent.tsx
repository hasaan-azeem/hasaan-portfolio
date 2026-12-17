import { useEffect, useState } from "react";
import {
  COOKIE_CONSENT_EVENT,
  COOKIE_SETTINGS_EVENT,
  readCookieConsent,
  saveCookieConsent,
} from "@/lib/cookieConsent";
import "./cookie-consent.css";

export default function CookieConsent() {
  const [consent, setConsent] = useState(readCookieConsent);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [analytics, setAnalytics] = useState(consent?.analytics ?? false);

  useEffect(() => {
    const update = (event: Event) => {
      const detail = (event as CustomEvent<{ analytics: boolean }>).detail;
      const next = detail ?? readCookieConsent();
      setConsent(next);
      setAnalytics(next?.analytics ?? false);
    };
    const open = () => setSettingsOpen(true);
    window.addEventListener(COOKIE_CONSENT_EVENT, update);
    window.addEventListener("storage", update);
    window.addEventListener(COOKIE_SETTINGS_EVENT, open);
    return () => {
      window.removeEventListener(COOKIE_CONSENT_EVENT, update);
      window.removeEventListener("storage", update);
      window.removeEventListener(COOKIE_SETTINGS_EVENT, open);
    };
  }, []);

  const save = (allowAnalytics: boolean) => {
    setConsent(saveCookieConsent(allowAnalytics));
    setAnalytics(allowAnalytics);
    setSettingsOpen(false);
  };

  if (consent && !settingsOpen) return null;

  return (
    <aside className="cookie-consent" aria-label="Cookie preferences">
      <div className="cookie-consent__copy">
        <span className="cookie-consent__eyebrow">YOUR PRIVACY, YOUR CHOICE</span>
        <h2>{settingsOpen ? "Cookie settings" : "A little choice about cookies"}</h2>
        <p>
          Essential browser storage remembers your choice. Optional analytics helps me
          understand how the portfolio is used. Analytics stays off unless you allow it.
        </p>
        {settingsOpen ? (
          <label className="cookie-consent__toggle">
            <input
              type="checkbox"
              checked={analytics}
              onChange={(event) => setAnalytics(event.target.checked)}
            />
            <span>
              <strong>Analytics</strong>
              <small>Google Analytics and Google Tag Manager</small>
            </span>
          </label>
        ) : null}
        <a className="cookie-consent__policy" href="/privacy">Read the Privacy Policy</a>
      </div>

      <div className="cookie-consent__actions">
        {settingsOpen ? (
          <>
            <button
              type="button"
              className="cookie-consent__button cookie-consent__button--quiet"
              onClick={() => {
                setAnalytics(consent?.analytics ?? false);
                setSettingsOpen(false);
              }}
            >
              Close
            </button>
            <button type="button" className="cookie-consent__button cookie-consent__button--primary" onClick={() => save(analytics)}>
              Save choices
            </button>
          </>
        ) : (
          <>
            <button type="button" className="cookie-consent__button cookie-consent__button--quiet" onClick={() => save(false)}>
              Reject optional
            </button>
            <button type="button" className="cookie-consent__button cookie-consent__button--quiet" onClick={() => setSettingsOpen(true)}>
              Customize
            </button>
            <button type="button" className="cookie-consent__button cookie-consent__button--primary" onClick={() => save(true)}>
              Accept all
            </button>
          </>
        )}
      </div>
    </aside>
  );
}
