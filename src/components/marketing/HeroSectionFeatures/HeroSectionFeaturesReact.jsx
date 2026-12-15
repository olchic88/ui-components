import "./heroSectionFeatures.css";
import ButtonReact from "../../../ui/Button/ButtonReact";
import { CheckIcon } from "../../../icons";

export default function HeroSectionFeaturesReact({
  title,
  bullets,
  src,
  alt,
  width,
  height,
  primaryButtonText,
  primaryButtonTo,
  secondaryButtonText,
  secondaryButtonTo,
}) {
  return (
    <section className="hero-section-features">
      <div className="hero-features-content">
        <h4 className="hero-features-title">{title}</h4>
        <ul className="hero-features-bullets">
          {bullets.map((bullet) => (
            <li key={bullet.id}>
              <CheckIcon />
              {bullet.text}
            </li>
          ))}
        </ul>
        <div className="hero-features-actions">
          <div className="hero-features-actions-btn">
            <ButtonReact
              variant="secondary"
              size="xl"
              as="link"
              to={secondaryButtonTo}
              onClick={(event) => event.preventDefault()}
            >
              {secondaryButtonText}
            </ButtonReact>
          </div>
          <div className="hero-features-actions-btn">
            <ButtonReact
              variant="primary"
              size="xl"
              as="link"
              to={primaryButtonTo}
              onClick={(event) => event.preventDefault()}
            >
              {primaryButtonText}
            </ButtonReact>
          </div>
        </div>
      </div>
      <img
        src={src}
        className="hero-features-banner"
        alt={alt}
        width={width}
        height={height}
      />
    </section>
  );
}
