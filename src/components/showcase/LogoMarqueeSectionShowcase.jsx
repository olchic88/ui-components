import LogoMarqueeSectionHTML from "../marketing/LogoMarqueeSection/LogoMarqueeSectionHTML";
import LogoMarqueeSectionReactShowcase from "../marketing/LogoMarqueeSection/LogoMarqueeSectionReactShowcase";
import LogoMarqueeSectionTailwind from "../marketing/LogoMarqueeSection/LogoMarqueeSectionTailwind";

export default function LogoMarqueeSectionShowcase() {
  return (
    <section className="showcase">
      <h2 className="section-title">Logo Marquee Section (HTML+CSS)</h2>
      <LogoMarqueeSectionHTML />
      <h2 className="section-title">Logo Marquee Section (React)</h2>
      <LogoMarqueeSectionReactShowcase />
      <h2 className="section-title">Logo Marquee Section (React+Tailwind)</h2>
      <LogoMarqueeSectionTailwind fullpage={false} />
    </section>
  );
}
