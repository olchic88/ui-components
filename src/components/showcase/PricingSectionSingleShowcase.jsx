import { Link } from "react-router";
import PricingSectionSingleHTML from "../marketing/PricingSectionSingle/PricingSectionSingleHTML";
import PricingSectionSingleReact from "../marketing/PricingSectionSingle/PricingSectionSingleReact";
import PricingSectionSingleTailwind from "../marketing/PricingSectionSingle/PricingSectionSingleTailwind";
import { LinkIcon } from "../../icons";

export default function PricingSectionSingleShowcase() {
  return (
    <section className="showcase">
      <h2 className="section-title">Pricing Section Single (HTML+CSS)</h2>
      <PricingSectionSingleHTML />
      <Link to="/pricing-section-single-html" className="view-full-link">
        View full page
        <LinkIcon />
      </Link>
      <h2 className="section-title">Pricing Section Single (React)</h2>
      <PricingSectionSingleReact
        supportingText="One time purchase"
        title="Pay as you need"
        subtitle="We offer one-time purchases with credits, for you to use as needed. Always active."
        featuresTitle="Unlock creativity once, enjoy forever"
        features={[
          { id: 1, text: "128 available credits for all images" },
          { id: 2, text: "Up to 3 users" },
          { id: 3, text: "24 hour response time" },
          { id: 4, text: "Advanced analytics" },
        ]}
        price={699}
        badge="Popular"
        currency="USD"
        buttonText="Buy now"
        desc="Pay once, use it forever. No strings attached."
      />
      <Link to="/pricing-section-single-react" className="view-full-link">
        View full page
        <LinkIcon />
      </Link>
      <h2 className="section-title">Pricing Section Single (React+Tailwind)</h2>
      <PricingSectionSingleTailwind
        supportingText="One time purchase"
        title="Pay as you need"
        subtitle="We offer one-time purchases with credits, for you to use as needed. Always active."
        featuresTitle="Unlock creativity once, enjoy forever"
        features={[
          { id: 1, text: "128 available credits for all images" },
          { id: 2, text: "Up to 3 users" },
          { id: 3, text: "24 hour response time" },
          { id: 4, text: "Advanced analytics" },
        ]}
        price={699}
        badge="Popular"
        currency="USD"
        buttonText="Buy now"
        desc="Pay once, use it forever. No strings attached."
        fullpage={false}
      />
      <Link to="/pricing-section-single-tailwind" className="view-full-link">
        View full page
        <LinkIcon />
      </Link>
    </section>
  );
}
