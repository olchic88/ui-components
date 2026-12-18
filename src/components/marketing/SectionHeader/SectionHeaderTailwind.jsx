
export default function SectionHeaderTailwind({
  supportingText,
  title,
  subtitle,
  heading = "h4",
  className = "",
  supportingTextClassName = "",
  titleClassName = "",
  subtitleClassName = "",
}) {
  const Heading = heading;

  return (
    <div className={`flex flex-col gap-3 w-full ${className}`}>
      <p
        className={`text-center text-base font-semibold text-[var(--color-brand-primary)] ${supportingTextClassName}`}
      >
        {supportingText}
      </p>

      <div className="flex flex-col gap-5">
        <Heading
          className={`text-center text-3xl font-semibold text-[var(--color-primary)] md:text-4xl ${titleClassName}`}
        >
          {title}
        </Heading>

        <p
          className={`text-center text-lg font-normal text-[var(--color-secondary)] md:text-xl ${subtitleClassName}`}
        >
          {subtitle}
        </p>
      </div>
    </div>
  );
}
