export default function TestimonialCardTailwind({
  img,
  name,
  username,
  text,
  className = "",
}) {
  return (
    <figure
      className={`
    flex flex-col gap-4
    w-full max-w-[340px]
    p-6 shadow-md
    rounded-lg bg-[var(--bg-primary)]
    ${className}
    `}
    >
      <figcaption className="flex gap-4">
        <img
          className="w-12 h-12 shrink-0 rounded-full"
          src={img}
          alt={`${name}'s profile picture`}
          width={48}
          height={48}
        />
        <div className="min-w-0 grow">
          <p className="text-lg font-semibold text-[var(--color-primary)] wrap-anywhere">
            {name}
          </p>
          <p
            className="text-sm font-normal text-[var(--color-secondary)] truncate"
            title={username}
          >
            &#64;{username}
          </p>
        </div>
      </figcaption>
      <blockquote className="grow">
        <p className="text-base font-normal text-[var(--color-secondary)] wrap-anywhere">
          {text}
        </p>
      </blockquote>
    </figure>
  );
}
