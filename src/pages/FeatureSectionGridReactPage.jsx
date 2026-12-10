import FeaturesSectionGridReact from "../components/marketing/FeaturesSectionGrid/FeaturesSectionGridReact";
import { featuresSectionGridData } from "../components/marketing/FeaturesSectionGrid/featuresSectionGridData";

export default function FeaturesSectionGridReactPage() {
  return (
    <div className="fullpage">
      <title>Feature Section Grid</title>
      <FeaturesSectionGridReact {...featuresSectionGridData} />
    </div>
  );
}
