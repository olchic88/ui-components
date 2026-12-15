import "./heroSectionFeatures.css";
import { Link } from "react-router";
import prismFeatureBullets from "./prismFeatureBullets.webp";

export default function HeroSectionFeaturesHTML() {
  return (
    <div className="container-section">
      <div className="hero-section-features hero-section-features-showcase">
        <div className="hero-features-content">
          <h4 className="hero-features-title">Premium abstract images</h4>
          <ul className="hero-features-bullets">
            <li>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M0 12C0 5.37258 5.37258 0 12 0C18.6274 0 24 5.37258 24 12C24 18.6274 18.6274 24 12 24C5.37258 24 0 18.6274 0 12Z"
                  fill="#EEF2FF"
                />
                <path
                  d="M9.64715 15.5245L10.0007 15.878L10.3543 15.5245L19.1931 6.68562L19.9002 7.39272L10.0007 17.2922L4.34383 11.6354L5.05093 10.9283L9.64715 15.5245Z"
                  fill="#6366F1"
                  stroke="#6366F1"
                />
              </svg>
              Minimum 5K image resolution
            </li>
            <li>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M0 12C0 5.37258 5.37258 0 12 0C18.6274 0 24 5.37258 24 12C24 18.6274 18.6274 24 12 24C5.37258 24 0 18.6274 0 12Z"
                  fill="#EEF2FF"
                />
                <path
                  d="M9.64715 15.5245L10.0007 15.878L10.3543 15.5245L19.1931 6.68562L19.9002 7.39272L10.0007 17.2922L4.34383 11.6354L5.05093 10.9283L9.64715 15.5245Z"
                  fill="#6366F1"
                  stroke="#6366F1"
                />
              </svg>
              Various format variants available
            </li>
            <li>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M0 12C0 5.37258 5.37258 0 12 0C18.6274 0 24 5.37258 24 12C24 18.6274 18.6274 24 12 24C5.37258 24 0 18.6274 0 12Z"
                  fill="#EEF2FF"
                />
                <path
                  d="M9.64715 15.5245L10.0007 15.878L10.3543 15.5245L19.1931 6.68562L19.9002 7.39272L10.0007 17.2922L4.34383 11.6354L5.05093 10.9283L9.64715 15.5245Z"
                  fill="#6366F1"
                  stroke="#6366F1"
                />
              </svg>
              Retina display support
            </li>
          </ul>
          <div className="hero-features-actions">
            <div className="hero-features-actions-btn">
              <Link
                className="ax-button button button-secondary button-size-xl"
                to="#"
                onClick={(event) => event.preventDefault()}
              >
                Learn more
              </Link>
            </div>
            <div className="hero-features-actions-btn">
              <Link
                className="ax-button button button-primary button-size-xl"
                to="#"
                onClick={(event) => event.preventDefault()}
              >
                See pricing
              </Link>
            </div>
          </div>
        </div>
        <img
          src={prismFeatureBullets}
          className="hero-features-banner"
          alt="Colorful abstract geometric shapes"
          width={1392}
          height={1052}
        />
      </div>
    </div>
  );
}
