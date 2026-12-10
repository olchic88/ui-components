import NavbarHTML from "../marketing/NavbarComponent/NavbarHTML";
import NavbarReactShowcase from "../marketing/NavbarComponent/NavbarReactShowcase";
import NavbarTailwind from "../marketing/NavbarComponent/NavbarTailwind";

export default function NavbarShowcase() {
  return (
    <section className="showcase">
      <h2 className="section-title">Navbar Component - Static (HTML+CSS)</h2>
      <NavbarHTML />
      <h2 className="section-title">Navbar Component - Interactive (React)</h2>
      <NavbarReactShowcase />
      <h2 className="section-title">
        Navbar Component - Interactive (React+Tailwind)
      </h2>
      <NavbarTailwind
        navbarLinks={[
          { label: "Home", to: "/" },
          { label: "Features", to: "/" },
          { label: "Pricing", to: "/" },
          { label: "About us", to: "/" },
          { label: "Contact", to: "/" },
        ]}
      />
    </section>
  );
}
