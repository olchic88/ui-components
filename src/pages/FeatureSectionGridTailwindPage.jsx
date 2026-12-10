import FeaturesSectionGridTailwind from "../components/marketing/FeaturesSectionGrid/FeaturesSectionGridTailwind";
import { featuresSectionGridData } from "../components/marketing/FeaturesSectionGrid/featuresSectionGridData";

export default function FeaturesSectionGridTailwindPage() {
  return (
    <>
      <title>Feature Section Grid</title>
      <FeaturesSectionGridTailwind
        {...featuresSectionGridData}
        fullpage={true}
      />
    </>
  );
}
