import SectionHeaderTailwind from "../SectionHeader/SectionHeaderTailwind";

export default function FeaturesSectionImageTailwind({
  side,
  supportingText,
  title,
  subtitle,
  features,
  image,
  alt,
  width,
  height,
}) {
  return (
    <section
      className={`
        flex flex-col gap-12
        px-3 py-12
        
        md:gap-16
        md:py-16 md:px-4

        [@media(min-width:90rem)]:p-24
      `}
    >
      <SectionHeaderTailwind
        supportingText={supportingText}
        title={title}
        subtitle={subtitle}
        titleClassName={
          side === "left" ? "[@media(min-width:90rem)]:px-[250px]" : ""
        }
        subtitleClassName={
          side === "left" ? "[@media(min-width:90rem)]:px-[360px]" : ""
        }
      />
      <div
        className="grid grid-cols-4 gap-x-8 gap-y-12
          md:grid-cols-6
          [@media(min-width:90rem)]:grid-cols-12
          "
      >
        <ul
          className={`col-span-4 
            w-full p-0
            list-none

            flex flex-col gap-10

            md:col-span-6  
            
            ${side === "right" ? "order-1" : "order-2"}`}
        >
          {features.map((feature) => (
            <li key={feature.id} className="flex gap-5">
              <div
                className="flex justify-center items-center shrink-0
                  w-12 h-12 
                  bg-[var(--bg-primary)] shadow-md rounded-full 
                  text-[var(--color-brand-primary)]"
              >
                {feature.icon}
              </div>
              <div className="flex flex-col gap-2 py-[10px]">
                <h5 className="text-lg font-semibold text-[var(--color-primary)]">
                  {feature.title}
                </h5>
                <p className="text-base font-normal text-[var(--color-secondary)]">
                  {feature.text}
                </p>
              </div>
            </li>
          ))}
        </ul>
        <div
          className={`col-span-4
                md:col-span-6
                ${side === "right" ? "order-2" : "order-1"}`}
        >
          <img
            src={image}
            alt={alt}
            width={width}
            height={height}
            className="block w-full h-[180px]
                object-cover rounded-lg
                shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),_0px_4px_6px_-2px_rgba(0,0,0,0.05)]
              
                md:h-[394px]"
          />
        </div>
      </div>
    </section>
  );
}
