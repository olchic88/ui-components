import "./heroSectionSimple.css";
import ButtonReact from "../../../ui/Button/ButtonReact";

export default function HeroSectionSimpleReact({
  title,
  description,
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
    <section className="hero-section">
      <div className="hero-content">
        <div className="hero-header">
          <h4 className="hero-title">{title}</h4>
          <p className="hero-description">{description}</p>
        </div>
        <div className="hero-actions">
          <div className="hero-actions-btn">
            <ButtonReact
              as="link"
              to={secondaryButtonTo}
              variant="secondary"
              size="xl"
              onClick={(event) => event.preventDefault()}
            >
              {secondaryButtonText}
            </ButtonReact>
          </div>
          <div className="hero-actions-btn">
            <ButtonReact
              as="link"
              to={primaryButtonTo}
              variant="primary"
              size="xl"
              onClick={(event) => event.preventDefault()}
            >
              {primaryButtonText}
            </ButtonReact>
          </div>
        </div>
      </div>
      <img
        src={src}
        className="hero-banner"
        alt={alt}
        width={width}
        height={height}
      />
    </section>
  );
}
