import FeaturesSectionImageTailwind from "./FeaturesSectionImageTailwind";
import { featuresSectionImageData } from "./featuresSectionImageData";

const showcaseItemClasses = `
  bg-[var(--bg-primary)] rounded-sm
  shadow-[0px_1px_2px_rgba(0,0,0,0.05)]
  md:shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1),_0px_2px_4px_-1px_rgba(0,0,0,0.06)]
  [@media(min-width:90rem)]:rounded-md
  [@media(min-width:90rem)]:shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),_0px_4px_6px_-2px_rgba(0,0,0,0.05)]
`;

export default function FeaturesSectionImageTailwindShowcase() {
  return (
    <div className="mx-auto w-full max-w-[1440px] px-4">
      <div className="flex flex-col gap-12">
        <div className={showcaseItemClasses}>
          <FeaturesSectionImageTailwind
            side="right"
            {...featuresSectionImageData.right}
          />
        </div>

        <div className={showcaseItemClasses}>
          <FeaturesSectionImageTailwind
            side="left"
            {...featuresSectionImageData.left}
          />
        </div>
      </div>
    </div>
  );
}
