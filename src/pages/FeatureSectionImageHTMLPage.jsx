import FeaturesSectionImageHTML from "../components/marketing/FeaturesSectionImage/FeaturesSectionImageHTML";

export default function FeaturesSectionImageHTMLPage({ side }) {
  return (
    <div className="fullpage">
      <title>Feature Section Side Image</title>
      <FeaturesSectionImageHTML side={side} heading={false} />
    </div>
  );
}
