import HeroSectionFeaturesTailwind from "./HeroSectionFeaturesTailwind";
import prismFeatureBullets from "./prismFeatureBullets.webp";

export default function HeroSectionFeaturesTailwindShowcase() {
  return (
    <div className="mx-auto w-full max-w-[1440px] p-4">
      <div
        className="
          rounded-sm
          bg-[linear-gradient(176.17deg,_#f9fafb_0.94%,_#edf0f3_316.54%)]
          px-3 py-[104px]
          shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),_0_4px_6px_-2px_rgba(0,0,0,0.05)]
          md:px-4 md:py-[91px]
          [@media(min-width:90rem)]:rounded-md
          [@media(min-width:90rem)]:px-[96px] [@media(min-width:90rem)]:py-[105px]
        "
      >
        <HeroSectionFeaturesTailwind
          title="Premium abstract images"
          bullets={[
            { id: 1, text: "Minimum 5K image resolution" },
            { id: 2, text: "Various format variants available" },
            { id: 3, text: "Retina display support" },
          ]}
          src={prismFeatureBullets}
          alt="Colorful abstract geometric shapes"
          width={1392}
          height={1052}
          primaryButtonTo="#"
          secondaryButtonTo="#"
          primaryButtonText="See pricing"
          secondaryButtonText="Learn more"
        />
      </div>
    </div>
  );
}
