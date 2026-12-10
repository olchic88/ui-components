import { Link } from "react-router";
import FeaturesSectionGridHTML from "../marketing/FeaturesSectionGrid/FeaturesSectionGridHTML";
import FeaturesSectionGridReactShowcase from "../marketing/FeaturesSectionGrid/FeaturesSectionGridReactShowcase";
import FeaturesSectionGridTailwind from "../marketing/FeaturesSectionGrid/FeaturesSectionGridTailwind";
import { featuresSectionGridData } from "../marketing/FeaturesSectionGrid/featuresSectionGridData";
import { LinkIcon } from "../../icons";

export default function FeaturesSectionGridShowcase() {
  return (
    <section className="showcase">
      <h2 className="section-title">Features Section Grid (HTML+CSS)</h2>
      <FeaturesSectionGridHTML />
      <Link to="/feature-section-grid-html" className="view-full-link">
        View full page
        <LinkIcon />
      </Link>
      <h2 className="section-title">Features Section Grid (React)</h2>
      <FeaturesSectionGridReactShowcase />
      <Link to="/feature-section-grid-react" className="view-full-link">
        View full page
        <LinkIcon />
      </Link>
      <h2 className="section-title">Features Section Grid (React+Tailwind)</h2>
      <FeaturesSectionGridTailwind
        fullpage={false}
        {...featuresSectionGridData}
      />
      <Link to="/feature-section-grid-tailwind" className="view-full-link">
        View full page
        <LinkIcon />
      </Link>
    </section>
  );
}
