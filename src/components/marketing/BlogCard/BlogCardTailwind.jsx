import { Link } from "react-router";
import { LinkIcon } from "../../../icons";

export default function BlogCardTailwind({
  src,
  alt,
  width,
  height,
  badge,
  title,
  text,
}) {
  return (
    <article
      className="
      w-full max-w-[340px]
      rounded-lg overflow-hidden shadow-md
      bg-[var(--bg-primary)]"
    >
      <img
        className="block
        w-full h-[288px]
        object-cover"
        src={src}
        alt={alt}
        width={width}
        height={height}
      />
      <div
        className="flex flex-col items-start gap-2
      py-6 px-4"
      >
        <span
          className="
          py-[1px] px-[7.5px]
          rounded-full border border-[var(--border-success)]
          bg-[var(--bg-success)]
          text-[var(--color-success)] text-sm text-center"
        >
          {badge}
        </span>
        <div className="flex flex-col items-start gap-6">
          <div className="flex flex-col gap-3">
            <h4 className="text-lg font-semibold text-[var(--color-primary)] wrap-anywhere line-clamp-1">
              {title}
            </h4>
            <p className="text-base font-medium text-[var(--color-secondary)] wrap-anywhere line-clamp-2">
              {text}
            </p>
          </div>

          <Link
            className="
            flex items-center gap-2
            rounded-sm
            text-base font-medium no-underline
            text-[var(--color-brand-primary)]
            hover:text-[var(--color-brand-primary-emphasize)]
            focus:outline-none
            focus-visible:text-[var(--color-brand-primary-emphasize)]
            focus-visible:shadow-[0_0_0_1px_#444ce7,0_0_0_4px_rgba(68,76,231,0.12)]
            transition-colors transition-shadow duration-300 duration-300"
            to="#"
            onClick={(event) => event.preventDefault()}
          >
            Read more
            <LinkIcon size={20} />
          </Link>
        </div>
      </div>
    </article>
  );
}
