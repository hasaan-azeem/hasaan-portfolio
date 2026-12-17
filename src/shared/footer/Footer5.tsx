import { Link } from "react-router-dom";
import SocialLinks from "@/shared/elements/SocialLinks";
import { openCookieSettings } from "@/lib/cookieConsent";
import "./footer-5.css";

export default function Footer5() {
  return (
    <footer className="footer-5">
      <div className="footer-5__grid" aria-hidden="true" />

      <div className="footer-5__top">
        <div className="footer-5__follow">
          <p className="footer-5__follow-title">Follow Hasaan Azeem</p>
          <p className="footer-5__follow-copy">
            Building useful software. Solving real problems. Learning every day.
          </p>
          <SocialLinks className="footer-5__socials" />
        </div>
      </div>

      <div className="footer-5__legal">
        <Link to="/privacy">Privacy Policy</Link>
        <Link to="/terms">Terms of Service</Link>
        <button type="button" onClick={openCookieSettings}>Cookie Settings</button>
        <span>© {new Date().getFullYear()} Hasaan Azeem</span>
      </div>

      <div className="footer-5__brand" aria-label="I'm Hasaan Azeem">
        <span className="footer-5__word footer-5__word--intro">I&apos;m</span>
        {/* <img
          className="footer-5__portrait"
          src="/assets/imgs/pages/webp-images/hero.webp"
          alt=""
          aria-hidden="true"
          loading="lazy"
        /> */}
        <span className="footer-5__word footer-5__word--name">
          Hasaan<sup>®</sup>
        </span>
      </div>
    </footer>
  );
}
