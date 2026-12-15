import HeroSectionFeaturesHTML from "../marketing/HeroSectionFeatures/HeroSectionFeaturesHTML";
import HeroSectionFeaturesReactShowcase from "../marketing/HeroSectionFeatures/HeroSectionFeaturesReactShowcase";
import HeroSectionFeaturesTailwindShowcase from "../marketing/HeroSectionFeatures/HeroSectionFeaturesTailwindShowcase";

export default function HeroSectionFeaturesShowcase() {
  return (
    <section className="showcase showcase-section">
      <h2 className="showcase-title">Hero Section Features</h2>
      <h3 className="showcase-subtitle">HTML + CSS</h3>
      <HeroSectionFeaturesHTML />

      <h3 className="showcase-subtitle">React + CSS</h3>
      <HeroSectionFeaturesReactShowcase />

      <h3 className="showcase-subtitle">React + Tailwind CSS</h3>
      <HeroSectionFeaturesTailwindShowcase />
    </section>
  );
}
