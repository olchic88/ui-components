import { Link } from "react-router";
import HeroSectionSimpleHTML from "../marketing/HeroSectionSimple/HeroSectionSimpleHTML";
import HeroSectionSimpleReactShowcase from "../marketing/HeroSectionSimple/HeroSectionSimpleReactShowcase";
import HeroSectionSimpleTailwind from "../marketing/HeroSectionSimple/HeroSectionSimpleTailwind";
import prism from "../marketing/HeroSectionSimple/prism.webp";
import { LinkIcon } from "../../icons";

export default function HeroSectionSimpleShowcase() {
  return (
    <section className="showcase">
      <h2 className="section-title">Hero Section Simple (HTML+CSS)</h2>
      <HeroSectionSimpleHTML />
      <Link to="/hero-simple-html" className="view-full-link">
        View full page
        <LinkIcon />
      </Link>
      <h2 className="section-title">Hero Section Simple (React)</h2>
      <HeroSectionSimpleReactShowcase />
      <Link to="/hero-simple-react" className="view-full-link">
        View full page
        <LinkIcon />
      </Link>
      <h2 className="section-title">Hero Section Simple (React+Tailwind)</h2>
      <HeroSectionSimpleTailwind
        title="Well crafted abstract images"
        description="High quality abstract images for your projects, wallpaper and
                presentations."
        src={prism}
        alt="Colorful abstract geometric shapes"
        width={696}
        height={526}
        fullpage={false}
      />
      <Link to="/hero-simple-tailwind" className="view-full-link">
        View full page
        <LinkIcon />
      </Link>
    </section>
  );
}
