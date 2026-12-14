import "./heroSectionSimple.css";
import "../../../ui/Button/button.css";
import { Link } from "react-router";
import prism from "./prism.webp";

export default function HeroSectionSimpleHTML() {
  return (
    <div className="container-section">
      <div className="hero-section hero-section-showcase">
        <div className="hero-content">
          <div className="hero-header">
            <h4 className="hero-title">Well crafted abstract images</h4>
            <p className="hero-description">
              High quality abstract images for your projects, wallpaper and
              presentations.
            </p>
          </div>
          <div className="hero-actions">
            <div className="hero-actions-btn">
              <Link
                className="ax-button button button-secondary button-size-xl"
                to="#"
              >
                Learn more
              </Link>
            </div>
            <div className="hero-actions-btn">
              <Link
                className="ax-button button button-primary button-size-xl"
                to="#"
              >
                See pricing
              </Link>
            </div>
          </div>
        </div>
        <img
          src={prism}
          className="hero-banner"
          alt="Colorful abstract geometric shapes"
          width={1392}
          height={1052}
        />
      </div>
    </div>
  );
}
