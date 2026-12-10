import { Link } from "react-router";
import FeaturesSectionImageHTML from "../marketing/FeaturesSectionImage/FeaturesSectionImageHTML";
import { featuresSectionImageData } from "../marketing/FeaturesSectionImage/featuresSectionImageData";
import FeaturesSectionImageReactShowcase from "../marketing/FeaturesSectionImage/FeaturesSectionImageReactShowcase";
import FeaturesSectionImageTailwind from "../marketing/FeaturesSectionImage/FeaturesSectionImageTailwind";
import unsplashLeft from "../marketing/FeaturesSectionImage/unsplashLeft.webp";
import unsplashRight from "../marketing/FeaturesSectionImage/unsplashRight.webp";
import { LinkIcon } from "../../icons";

export default function FeaturesSectionImageShowcase() {
  return (
    <section className="showcase">
      <h2 className="section-title">Features Section Side Image (HTML+CSS)</h2>
      <FeaturesSectionImageHTML side="right" />
      <Link to="/feature-section-image-right-html" className="view-full-link">
        View full page
        <LinkIcon />
      </Link>
      <FeaturesSectionImageHTML side="left" />
      <Link to="/feature-section-image-left-html" className="view-full-link">
        View full page
        <LinkIcon />
      </Link>
      <h2 className="section-title">Features Section Side Image (React)</h2>
      <FeaturesSectionImageReactShowcase />
      <Link to="/feature-section-image-right-react" className="view-full-link">
        View full page
        <LinkIcon />
      </Link>
      <Link to="/feature-section-image-left-react" className="view-full-link">
        View full page
        <LinkIcon />
      </Link>
      <h2 className="section-title">
        Features Section Side Image (React+Tailwind)
      </h2>
      <FeaturesSectionImageTailwind
        side="right"
        fullpage={false}
        {...featuresSectionImageData.right}
      />
      <Link
        to="/feature-section-image-right-tailwind"
        className="view-full-link"
      >
        View full page
        <LinkIcon />
      </Link>
      <FeaturesSectionImageTailwind
        side="left"
        heading={true}
        fullpage={false}
        {...featuresSectionImageData.left}
      />
      <Link
        to="/feature-section-image-left-tailwind"
        className="view-full-link"
      >
        View full page
        <LinkIcon />
      </Link>
    </section>
  );
}
