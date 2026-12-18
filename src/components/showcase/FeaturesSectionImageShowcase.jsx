import FeaturesSectionImageHTML from "../marketing/FeaturesSectionImage/FeaturesSectionImageHTML";
import { featuresSectionImageData } from "../marketing/FeaturesSectionImage/featuresSectionImageData";
import FeaturesSectionImageReactShowcase from "../marketing/FeaturesSectionImage/FeaturesSectionImageReactShowcase";
import FeaturesSectionImageTailwindShowcase from "../marketing/FeaturesSectionImage/FeaturesSectionImageTailwindShowcase";
import unsplashLeft from "../marketing/FeaturesSectionImage/unsplashLeft.webp";
import unsplashRight from "../marketing/FeaturesSectionImage/unsplashRight.webp";

export default function FeaturesSectionImageShowcase() {
  return (
    <section className="showcase showcase-section">
      <h2 className="showcase-title">Features Section Side Image</h2>
      <h3 className="showcase-subtitle">HTML + CSS</h3>
      <FeaturesSectionImageHTML side="right" />
      <FeaturesSectionImageHTML side="left" />

      <h3 className="showcase-subtitle">React + CSS</h3>
      <FeaturesSectionImageReactShowcase />

      <h3 className="showcase-subtitle">React + Tailwind CSS</h3>
      <FeaturesSectionImageTailwindShowcase />
    </section>
  );
}
