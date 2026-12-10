import PricingSectionTiersHTML from "../marketing/PricingSectionTiers/PricingSectionTiersHTML";
import PricingSectionTiersReactShowcase from "../marketing/PricingSectionTiers/PricingSectionTiersReactShowcase";
import PricingSectionTiersTailwind from "../marketing/PricingSectionTiers/PricingSectionTiersTailwind";
import {
  pricingSectionTiersData,
  plan,
} from "../marketing/PricingSectionTiers/pricingSectionTiersData";

export default function PricingSectionTiersShowcase() {
  return (
    <section className="showcase">
      <h2 className="section-title">
        Pricing Section Tiers - Static (HTML+CSS)
      </h2>
      <PricingSectionTiersHTML />
      <h2 className="section-title">
        Pricing Section Tiers - Interactive (React)
      </h2>
      <PricingSectionTiersReactShowcase />
      <h2 className="section-title">
        Pricing Section Tiers - Interactive (React+Tailwind)
      </h2>
      <PricingSectionTiersTailwind
        pricingSectionTiersData={pricingSectionTiersData}
        plan={plan}
        supportingText="Pricing Tiers"
        title="Fit for all your needs"
        subtitle="Pick the plan that suits you today and step up as your demands grow - our flexible options have your journey mapped out."
      />
    </section>
  );
}
