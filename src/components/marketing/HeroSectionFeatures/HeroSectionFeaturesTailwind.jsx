import { CheckIcon } from "../../../icons";
import ButtonTailwind from "../../../ui/Button/ButtonTailwind";

export default function HeroSectionFeaturesTailwind({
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
    <section
      className={`
            grid grid-cols-4 gap-8 gap-y-12

            md:grid-cols-6
            md:gap-y-8

            [@media(min-width:90rem)]:grid-cols-12
            [@media(min-width:90rem)]:gap-8`}
    >
      <div
        className="col-span-4 flex flex-col justify-center gap-8
        md:col-span-6 md:landscape:col-span-6
        md:gap-16
        [@media(min-width:90rem)]:col-span-5"
      >
        <h4
          className="
          text-4xl font-semibold text-[var(--color-primary)]
          md:text-5xl
          [@media(min-width:90rem)]:text-6xl
          "
        >
          {title}
        </h4>
        <ul
          className={`flex flex-col gap-5
            p-0
            list-none
            text-lg font-normal text-[var(--color-secondary)]`}
        >
          {bullets.map((bullet) => (
            <li key={bullet.id} className="flex items-center gap-3">
              <CheckIcon />
              {bullet.text}
            </li>
          ))}
        </ul>
        <div
          className="
            flex flex-row-reverse justify-between gap-4
            md:flex-row md:justify-start md:gap-8"
        >
          <div className="flex-1 md:flex-none md:w-[213px] [@media(min-width:90rem)]:w-[175.5px]">
            <ButtonTailwind
              as="link"
              to={secondaryButtonTo}
              variant="secondary"
              size="xl"
              onClick={(event) => event.preventDefault()}
            >
              {secondaryButtonText}
            </ButtonTailwind>
          </div>
          <div className="flex-1 md:flex-none md:w-[213px] [@media(min-width:90rem)]:w-[175.5px]">
            <ButtonTailwind
              as="link"
              to={primaryButtonTo}
              variant="primary"
              size="xl"
              onClick={(event) => event.preventDefault()}
            >
              {primaryButtonText}
            </ButtonTailwind>
          </div>
        </div>
      </div>
      <img
        src={src}
        className="col-span-4
          max-w-full w-full h-auto
          md:col-span-6
          [@media(min-width:90rem)]:col-span-7"
        alt={alt}
        width={width}
        height={height}
      />
    </section>
  );
}
