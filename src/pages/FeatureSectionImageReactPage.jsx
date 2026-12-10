import FeaturesSectionImageReact from "../components/marketing/FeaturesSectionImage/FeaturesSectionImageReact";
import { featuresSectionImageData } from "../components/marketing/FeaturesSectionImage/featuresSectionImageData";

export default function FeatureSectionImageReactPage({ side }) {
  return (
    <div className="fullpage">
      <title>Feature Section Side Image</title>
      <FeaturesSectionImageReact
        side={side}
        heading={false}
        {...featuresSectionImageData[side]}
      />
    </div>
  );
}
