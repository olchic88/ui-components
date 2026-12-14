import "./heroSectionSimple.css";
import HeroSectionSimpleReact from "./HeroSectionSimpleReact";
import prism from "./prism.webp";

export default function HeroSectionSimpleReactShowcase() {
  return (
    <div className="container-section">
      <div className="hero-section-showcase">
        <HeroSectionSimpleReact
          title="Well crafted abstract images"
          description="High quality abstract images for your projects, wallpaper and
                    presentations."
          src={prism}
          alt="Colorful abstract geometric shapes"
          width={1392}
          height={1052}
          primaryButtonText="See pricing"
          secondaryButtonText="Learn more"
          primaryButtonTo="#"
          secondaryButtonTo="#"
        />
      </div>
    </div>
  );
}
