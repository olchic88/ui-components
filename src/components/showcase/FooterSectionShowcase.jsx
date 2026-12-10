import FooterSectionHTML from "../marketing/FooterSection/FooterSectionHTML";
import FooterSectionReactShowcase from "../marketing/FooterSection/FooterSectionReactShowcase";
import FooterSectionTailwind from "../marketing/FooterSection/FooterSectionTailwind";
import {
  YoutubeIcon,
  InstagramIcon,
  FacebookIcon,
  GitHubIcon,
  XIcon,
} from "../../icons";

export default function FooterSectionShowcase() {
  return (
    <section className="showcase">
      <h2 className="section-title">Footer Section (HTML+CSS)</h2>
      <FooterSectionHTML />
      <h2 className="section-title">Footer Section (React)</h2>
      <FooterSectionReactShowcase />
      <h2 className="section-title">Footer Section (React+Tailwind)</h2>
      <FooterSectionTailwind
        footerLinks={[
          { id: 1, label: "Features", to: "/" },
          { id: 2, label: "Pricing", to: "/" },
          { id: 3, label: "About us", to: "/" },
          { id: 4, label: "Contact", to: "/" },
        ]}
        socialMediaLinks={[
          {
            id: 1,
            label: "Youtube",
            href: "/",
            icon: <YoutubeIcon className="block" />,
          },
          {
            id: 2,
            label: "Instagram",
            href: "/",
            icon: <InstagramIcon className="block" />,
          },
          {
            id: 3,
            label: "Facebook",
            href: "/",
            icon: <FacebookIcon className="block" />,
          },
          {
            id: 4,
            label: "GitHub",
            href: "/",
            icon: <GitHubIcon className="block" />,
          },
          {
            id: 5,
            label: "X",
            href: "/",
            icon: <XIcon className="block" />,
          },
        ]}
      />
    </section>
  );
}
