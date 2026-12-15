import HeroSectionFeaturesReact from "../HeroSectionFeatures/HeroSectionFeaturesReact";
import prismFeatureBullets from "./prismFeatureBullets.webp";

export default function HeroSectionFeaturesReactShowcase() {
  return (
    <div className="container-section">
      <div className="hero-section-features-showcase">
        <HeroSectionFeaturesReact
          title="Premium abstract images"
          bullets={[
            { id: 1, text: "Minimum 5K image resolution" },
            { id: 2, text: "Various format variants available" },
            { id: 3, text: "Retina display support" },
          ]}
          src={prismFeatureBullets}
          alt="Colorful abstract geometric shapes"
          width={1392}
          height={1052}
          primaryButtonText="See pricing"
          secondaryButtonText="Learn more"
          primaryButtonTo="#"
          secondaryButtonTo="#"
        />
      </div>
    </div>
  );
}
