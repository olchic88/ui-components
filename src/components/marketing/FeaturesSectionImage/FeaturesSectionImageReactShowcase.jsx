import "./featuresSectionImage.css";
import FeaturesSectionImageReact from "./FeaturesSectionImageReact";
import { featuresSectionImageData } from "./featuresSectionImageData";

export default function FeaturesSectionImageReactShowcase() {
  return (
    <div className="container-section">
      <div className="feature-section-showcase">
        <div className="feature-section-showcase-item">
          <FeaturesSectionImageReact
            side="right"
            {...featuresSectionImageData.right}
          />
        </div>

        <div className="feature-section-showcase-item">
          <FeaturesSectionImageReact
            side="left"
            {...featuresSectionImageData.left}
          />
        </div>
      </div>
    </div>
  );
}
