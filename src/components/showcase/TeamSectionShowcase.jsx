import TeamSectionHTML from "../marketing/TeamSection/TeamSectionHTML";
import TeamSectionReactShowcase from "../marketing/TeamSection/TeamSectionReactShowcase";
import TeamSectionTailwind from "../marketing/TeamSection/TeamSectionTailwind";
import joe from "../marketing/TeamSection/joe.webp";
import ash from "../marketing/TeamSection/ash.webp";
import farias from "../marketing/TeamSection/farias.webp";
import sarah from "../marketing/TeamSection/sarah.webp";

export default function TeamSectionShowcase() {
  return (
    <section className="showcase">
      <h2 className="section-title">Team Section (HTML+CSS)</h2>
      <TeamSectionHTML />
      <h2 className="section-title">Team Section (React)</h2>
      <TeamSectionReactShowcase />
      <h2 className="section-title">Team Section (React+Tailwind)</h2>
      <TeamSectionTailwind
        supportingText="Team"
        title="Meet our team"
        subtitle="From skilled designers to tech-savvy developers, each member brings a unique perspective and expertise to the table."
        members={[
          {
            id: 1,
            img: joe,
            name: "Joe Jackson",
            designation: "Founder & CEO",
            description:
              "Joe leads with a strategic vision for innovation and growth. With a passion for combining artistry with technology, he drives our mission to deliver cutting-edge solutions.",
          },
          {
            id: 2,
            img: ash,
            name: "Ash Karter",
            designation: "Founder & CFO",
            description:
              "Ash brings financial acumen and a keen eye for detail to our operations. Her leadership ensures sustainable growth and operational excellence.",
          },
          {
            id: 3,
            img: farias,
            name: "Farias Amed",
            designation: "Front End AI Engineer",
            description:
              "Farias is at the forefront of AI-driven design, developing interfaces that blend intuitive usability with advanced functionality.",
          },
          {
            id: 4,
            img: sarah,
            name: "Sarah Haust",
            designation: "Dev Ops",
            description:
              "Sarah orchestrates our development pipelines with precision, ensuring seamless deployment cycles and system reliability.",
          },
        ]}
        fullpage={false}
      />
    </section>
  );
}
