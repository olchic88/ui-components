import FeaturesSectionImageTailwind from "../components/marketing/FeaturesSectionImage/FeaturesSectionImageTailwind";
import { featuresSectionImageData } from "../components/marketing/FeaturesSectionImage/featuresSectionImageData";

export default function FeatureSectionImageTailwindPage({ side }) {
  return (
    <>
      <title>Feature Section Side Image</title>
      <FeaturesSectionImageTailwind
        side={side}
        heading={false}
        fullpage={true}
        {...featuresSectionImageData[side]}
      />
    </>
  );
}
