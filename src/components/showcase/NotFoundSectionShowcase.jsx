import { Link } from "react-router";
import NotFoundSectionHTML from "../marketing/NotFoundSection/NotFoundSectionHTML";
import NotFoundSectionReactShowcase from "../marketing/NotFoundSection/NotFoundSectionReactShowcase";
import NotFoundSectionTailwind from "../marketing/NotFoundSection/NotFoundSectionTailwind";
import { LinkIcon } from "../../icons";

export default function NotFoundSectionShowcase() {
  return (
    <section className="showcase">
      <h2 className="section-title">404 Section (HTML+CSS)</h2>
      <NotFoundSectionHTML />
      <Link to="/not-found-html" className="view-full-link">
        View full page
        <LinkIcon />
      </Link>
      <h2 className="section-title">404 Section (React)</h2>
      <NotFoundSectionReactShowcase />
      <Link to="/not-found-react" className="view-full-link">
        View full page
        <LinkIcon />
      </Link>
      <h2 className="section-title">404 Section (React+Tailwind)</h2>
      <NotFoundSectionTailwind
        supportingText="Not found"
        title="We can’t find the page"
        description="Sorry, the page you are looking for doesn't exist or has been moved."
        fullpage={false}
      />
      <Link to="/not-found-tailwind" className="view-full-link">
        View full page
        <LinkIcon />
      </Link>
    </section>
  );
}
