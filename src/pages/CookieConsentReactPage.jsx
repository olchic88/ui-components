import CookieConsentReact from "../components/marketing/CookieConsent/CookieConsentReact";
import HeroSectionFeaturesReact from "../components/marketing/HeroSectionFeatures/HeroSectionFeaturesReact";
import prismFeatureBullets from "../components/marketing/HeroSectionFeatures/prismFeatureBullets.webp";

export default function CookieConsentReactPage() {
  return (
    <div className="fullpage">
      <title>Cookie Consent</title>
      <main>
        <HeroSectionFeaturesReact
          title="Premium abstract images"
          bullets={[
            { id: 1, text: "Minimum 5K image resolution" },
            { id: 2, text: "Various format variants available" },
            { id: 3, text: "Retina display support" },
          ]}
          src={prismFeatureBullets}
          alt="Colorful abstract geometric shapes"
          width={696}
          height={526}
        />
      </main>
      <CookieConsentReact />
    </div>
  );
}
