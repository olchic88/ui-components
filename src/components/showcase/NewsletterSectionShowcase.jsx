import { Link } from "react-router";
import NewsletterSectionHTML from "../marketing/NewsletterSection/NewsletterSectionHTML";
import NewsletterSectionReactShowcase from "../marketing/NewsletterSection/NewsletterSectionReactShowcase";
import NewsletterSectionTailwind from "../marketing/NewsletterSection/NewsletterSectionTailwind";
import abstract from "../marketing/NewsletterSection/abstract.webp";
import { LinkIcon } from "../../icons";

export default function NewsletterSectionShowcase() {
  return (
    <section className="showcase">
      <h2 className="section-title">Newsletter Section - Static (HTML+CSS)</h2>
      <NewsletterSectionHTML />
      <h2 className="section-title">
        Newsletter Section - Interactive (React)
      </h2>
      <NewsletterSectionReactShowcase />
      <Link to="/newsletter-section-api" className="view-full-link">
        View live data version (API)
        <LinkIcon />
      </Link>
      <h2 className="section-title">
        Newsletter Section - Interactive (React+Tailwind)
      </h2>
      <NewsletterSectionTailwind
        title="Get the finest curated abstracts delivered weekly to your inbox"
        banner={abstract}
        width={1176}
        height={1216}
        features={[
          {
            id: 1,
            text: " Exclusive access to new abstract images and collections",
          },
          { id: 2, text: "Unlock special promotions only for subscribers" },
          { id: 3, text: "Regular doses of artistic inspiration" },
        ]}
        fullpage={false}
      />
      <Link to="/newsletter-section-api-tailwind" className="view-full-link">
        View live data version (API)
        <LinkIcon />
      </Link>
    </section>
  );
}
