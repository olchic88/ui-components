import HeroSectionFeaturesReact from "../HeroSectionFeatures/HeroSectionFeaturesReact";
import prismFeatureBullets from "../HeroSectionFeatures/prismFeatureBullets.webp";

export default function HeroSectionFeaturesReactShowcase() {
  return (
    <div className="container-section">
      <div className="hero-section-feature-bullets-showcase">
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
      </div>
    </div>
  );
}
