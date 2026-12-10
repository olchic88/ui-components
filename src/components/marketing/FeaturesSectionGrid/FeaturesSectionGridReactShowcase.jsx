import "./featuresSectionGrid.css";
import FeaturesSectionGridReact from "./FeaturesSectionGridReact";
import { featuresSectionGridData } from "./featuresSectionGridData";

export default function FeaturesSectionGridReactShowcase() {
  return (
    <div className="container-section">
      <div className="feature-section-grid-showcase">
        <FeaturesSectionGridReact {...featuresSectionGridData} />
      </div>
    </div>
  );
}
