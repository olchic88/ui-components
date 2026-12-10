import { Link } from "react-router";
import CookieBannerHTML from "../marketing/CookieConsent/CookieBannerHTML";
import CookieModalHTML from "../marketing/CookieConsent/CookieModalHTML";
import { LinkIcon } from "../../icons";

export default function CookieConsentShowcase() {
  return (
    <section className="showcase">
      <h2 className="section-title">Cookie Consent - Static (HTML+CSS)</h2>
      <CookieBannerHTML />
      <CookieModalHTML />
      <h2 className="section-title">Cookie Consent - Interactive (React)</h2>
      <Link to="/cookie-consent-react" className="view-full-link">
        View full implementation (localStorage, scripts, modal behavior)
        <LinkIcon />
      </Link>
      <h2 className="section-title">
        Cookie Consent - Interactive (React+Tailwind)
      </h2>
      <Link to="/cookie-consent-tailwind" className="view-full-link">
        View full implementation (localStorage, scripts, modal behavior)
        <LinkIcon />
      </Link>
    </section>
  );
}
