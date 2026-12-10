import { Link } from "react-router";
import StatisticsSectionHTML from "../marketing/StatisticsSection/StatisticsSectionHTML";
import StatisticsSectionReactShowcase from "../marketing/StatisticsSection/StatisticsSectionReactShowcase";
import StatisticsSectionTailwind from "../marketing/StatisticsSection/StatisticsSectionTailwind";
import whiteBlocks from "../marketing/StatisticsSection/whiteBlocks.webp";
import { LinkIcon } from "../../icons";

export default function StatisticsSectionShowcase() {
  return (
    <section className="showcase">
      <h2 className="section-title">Statistics Section (HTML+CSS)</h2>
      <StatisticsSectionHTML />
      <h2 className="section-title">Statistics Section (React)</h2>
      <StatisticsSectionReactShowcase />
      <Link to="/statistics-section-api" className="view-full-link">
        View live data version (API)
        <LinkIcon />
      </Link>
      <h2 className="section-title">Statistics Section (React+Tailwind)</h2>
      <StatisticsSectionTailwind
        supportingText="Statistics"
        title="More than premium abstract imagery"
        subtitle="Our platform is more than just as a service to us – it is a catalyst for enriching lives through premium abstract imagery."
        src={whiteBlocks}
        alt="White blocks"
        width={592}
        height={544}
        statsTitle="Our mission, in numbers"
        statistics={[
          { id: 1, value: "25,664,890", metric: "Downloads" },
          { id: 2, value: "17,219", metric: "Paid users" },
          {
            id: 3,
            value: "190,654,321",
            metric: "Images in library",
          },
        ]}
        fullpage={false}
      />
      <Link to="/statistics-section-api-tailwind" className="view-full-link">
        View live data version (API)
        <LinkIcon />
      </Link>
    </section>
  );
}
