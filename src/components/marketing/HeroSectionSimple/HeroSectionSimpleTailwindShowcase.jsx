import HeroSectionSimpleTailwind from "./HeroSectionSimpleTailwind";
import prism from "./prism.webp";

export default function HeroSectionSimpleTailwindShowcase() {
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
        <HeroSectionSimpleTailwind
          title="Well crafted abstract images"
          description="High quality abstract images for your projects, wallpaper and presentations."
          src={prism}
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
