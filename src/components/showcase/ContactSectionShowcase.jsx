import { Link } from "react-router";
import ContactSectionHTML from "../marketing/ContactSection/ContactSectionHTML";
import ContactSectionReactShowcase from "../marketing/ContactSection/ContactSectionReactShowcase";
import ContactSectionTailwind from "../marketing/ContactSection/ContactSectionTailwind";
import { LinkIcon, AddressIcon, PhoneIcon, EmailIcon } from "../../icons";

export default function ContactSectionShowcase() {
  return (
    <section className="showcase">
      <h2 className="section-title">Contact Section - Static (HTML+CSS)</h2>
      <ContactSectionHTML />
      <h2 className="section-title">Contact Section - Interactive (React)</h2>
      <ContactSectionReactShowcase />
      <Link to="/contact-section-api" className="view-full-link">
        View live data version (API)
        <LinkIcon />
      </Link>
      <h2 className="section-title">
        Contact Section - Interactive (React+Tailwind)
      </h2>
      <ContactSectionTailwind
        title="Talk to our team"
        subtitle="We're committed to delivering the
        support you require to make your experience as smooth as possible."
        contactDetails={[
          {
            id: 1,
            icon: AddressIcon,
            text: "123 Maple Street, Springfield, IL, USA",
          },
          {
            id: 2,
            icon: PhoneIcon,
            text: "+1 (650) 555-0198",
            href: "tel:+16505550198",
          },
          {
            id: 3,
            icon: EmailIcon,
            text: "hello@abstractly.com",
            href: "mailto:hello@abstractly.com",
          },
        ]}
        fullpage={false}
      />
      <Link to="/contact-section-api-tailwind" className="view-full-link">
        View live data version (API)
        <LinkIcon />
      </Link>
    </section>
  );
}
