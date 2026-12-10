import "../components/showcase/showcase.css";
import TestimonialCardShowcase from "../components/showcase/TestimonialCardShowcase.jsx";
import BlogCardShowcase from "../components/showcase/BlogCardShowcase.jsx";
import ProfileCardShowcase from "../components/showcase/ProfileCardShowcase.jsx";
import HeroSectionSimpleShowcase from "../components/showcase/HeroSectionSimpleShowcase.jsx";
import HeroSectionFeaturesShowcase from "../components/showcase/HeroSectionFeaturesShowcase.jsx";
import FeaturesSectionImageShowcase from "../components/showcase/FeaturesSectionImageShowcase.jsx";
import FeaturesSectionGridShowcase from "../components/showcase/FeaturesSectionGridShowcase.jsx";
import PricingSectionSingleShowcase from "../components/showcase/PricingSectionSingleShowcase.jsx";
import PricingSectionTiersShowcase from "../components/showcase/PricingSectionTiersShowcase.jsx";
import StatisticsSectionShowcase from "../components/showcase/StatisticsSectionShowcase.jsx";
import NewsletterSectionShowcase from "../components/showcase/NewsletterSectionShowcase.jsx";
import ContactSectionShowcase from "../components/showcase/ContactSectionShowcase.jsx";
import TeamSectionShowcase from "../components/showcase/TeamSectionShowcase.jsx";
import NotFoundSectionShowcase from "../components/showcase/NotFoundSectionShowcase.jsx";
import FAQSectionShowcase from "../components/showcase/FAQSectionShowcase.jsx";
import TestimonialsSectionShowcase from "../components/showcase/TestimonialsSectionShowcase.jsx";
import LogoMarqueeSectionShowcase from "../components/showcase/LogoMarqueeSectionShowcase.jsx";
import CookieConsentShowcase from "../components/showcase/CookieConsentShowcase.jsx";
import FooterSectionShowcase from "../components/showcase/FooterSectionShowcase.jsx";
import NavbarShowcase from "../components/showcase/NavbarShowcase.jsx";

export default function ShowcasePage() {
  return (
    <main id="layout-page-overlay">
      <TestimonialCardShowcase />
      <BlogCardShowcase />
      <ProfileCardShowcase />
      <HeroSectionSimpleShowcase />
      <HeroSectionFeaturesShowcase />
      <FeaturesSectionImageShowcase />
      <FeaturesSectionGridShowcase />
      <PricingSectionSingleShowcase />
      <PricingSectionTiersShowcase />
      <StatisticsSectionShowcase />
      <NewsletterSectionShowcase />
      <ContactSectionShowcase />
      <TeamSectionShowcase />
      <NotFoundSectionShowcase />
      <FAQSectionShowcase />
      <TestimonialsSectionShowcase />
      <LogoMarqueeSectionShowcase />
      <CookieConsentShowcase />
      <FooterSectionShowcase />
      <NavbarShowcase />
    </main>
  );
}
