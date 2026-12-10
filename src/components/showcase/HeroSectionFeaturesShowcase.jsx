import { Link } from "react-router";
import HeroSectionFeaturesHTML from "../marketing/HeroSectionFeatures/HeroSectionFeaturesHTML";
import HeroSectionFeaturesReactShowcase from "../marketing/HeroSectionFeatures/HeroSectionFeaturesReactShowcase";
import HeroSectionFeaturesTailwind from "../marketing/HeroSectionFeatures/HeroSectionFeaturesTailwind";
import prismFeatureBullets from "../marketing/HeroSectionFeatures/prismFeatureBullets.webp";
import { LinkIcon } from "../../icons";

export default function HeroSectionFeaturesShowcase() {
  return (
    <section className="showcase">
      <h2 className="section-title">Hero Section Features (HTML+CSS)</h2>
      <HeroSectionFeaturesHTML />
      <Link to="/hero-feature-bullets-html" className="view-full-link">
        View full page
        <LinkIcon />
      </Link>

      <h2 className="section-title">Hero Section Features (React)</h2>
      <HeroSectionFeaturesReactShowcase />
      <Link to="/hero-feature-bullets-react" className="view-full-link">
        View full page
        <LinkIcon />
      </Link>

      <h2 className="section-title">Hero Section Features (React+Tailwind)</h2>
      <HeroSectionFeaturesTailwind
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
        fullpage={false}
      />
      <Link to="/hero-feature-bullets-tailwind" className="view-full-link">
        View full page
        <LinkIcon />
      </Link>
    </section>
  );
}
