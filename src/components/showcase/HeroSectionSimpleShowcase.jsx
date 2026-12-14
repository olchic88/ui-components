import HeroSectionSimpleHTML from "../marketing/HeroSectionSimple/HeroSectionSimpleHTML";
import HeroSectionSimpleReactShowcase from "../marketing/HeroSectionSimple/HeroSectionSimpleReactShowcase";
import HeroSectionSimpleTailwindShowcase from "../marketing/HeroSectionSimple/HeroSectionSimpleTailwindShowcase";
import prism from "../marketing/HeroSectionSimple/prism.webp";

export default function HeroSectionSimpleShowcase() {
  return (
    <section className="showcase showcase-section">
      <h2 className="showcase-title">Hero Section Simple </h2>
      <h3 className="showcase-subtitle">HTML + CSS</h3>
      <HeroSectionSimpleHTML />

      <h3 className="showcase-subtitle">React + CSS</h3>
      <HeroSectionSimpleReactShowcase />

      <h3 className="showcase-subtitle">React + Tailwind CSS</h3>
      <HeroSectionSimpleTailwindShowcase />
    </section>
  );
}
