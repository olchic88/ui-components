import { Link } from "react-router";

const baseClasses = `
  inline-flex items-center justify-center
  w-full
  box-border
  rounded
  font-medium font-inherit
  cursor-pointer
  no-underline
  outline-none
  transition-[background-color,box-shadow,color,translate] duration-300
  focus-visible:shadow-[0_0_0_4px_rgba(68,76,231,0.12)]
`;

const sizeClasses = {
  md: "h-10 px-[14px] py-[10px] text-sm font-medium",
  lg: "h-11 px-4 py-[10px] text-base",
  "lg-xl": `
    h-11 px-4 py-[10px] text-base
    md:h-12 md:px-5 md:py-3
  `,
  xl: `
    h-12 px-5 py-3 text-base
    md:h-[60px] md:px-6 md:py-4 md:text-lg
  `,
};

const variantClasses = {
  primary: `
    bg-[var(--bg-brand-primary)]
    text-[var(--color-primary-invert)]
    shadow-[0_1px_3px_rgba(0,0,0,0.1),_0_1px_2px_rgba(0,0,0,0.06)]
    hover:bg-[var(--bg-brand-primary-emphasize)]
    focus-visible:bg-[var(--bg-brand-primary-emphasize)]
    active:[translate:0.5px_0.5px]
    disabled:bg-[var(--bg-disabled)]
    disabled:text-[var(--color-disabled)]
    disabled:shadow-none
  `,
  secondary: `
    border-[0.5px] border-[#e6e6e6]
    bg-[var(--bg-primary)]
    text-[var(--color-primary)]
    shadow-[0_1px_3px_rgba(0,0,0,0.1),_0_1px_2px_rgba(0,0,0,0.06)]
    hover:border hover:border-[#e6e6e6]
    hover:bg-[var(--bg-primary-hover)]
    hover:text-[var(--color-primary-hover)]
    focus-visible:bg-[var(--bg-primary-hover)]
    focus-visible:text-[var(--color-primary-hover)]
    focus-visible:border focus-visible:border-[#e6e6e6]
    active:[translate:0.5px_0.5px]
    disabled:bg-[var(--bg-disabled)]
    disabled:text-[var(--color-disabled)]
    disabled:shadow-none
  `,
  danger: `
    bg-[var(--color-error)]
    text-[var(--color-primary-invert)]
    hover:bg-[#b91c1c]
    focus-visible:bg-[#b91c1c]
    focus-visible:shadow-[0_0_0_1px_#d92d20,0_0_0_4px_rgba(217,45,32,0.12)]
  `,
};

export default function ButtonTailwind({
  children,
  variant = "",
  size = "",
  as = "button",
  className = "",
  ...props
}) {
  const buttonClassName = [
    baseClasses,
    sizeClasses[size],
    variantClasses[variant],
    variant === "secondary" && size === "lg" && "px-[15px] py-[9px]",
    variant === "secondary" && size === "xl" && "md:px-[19px] md:py-[11px]",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (as === "link") {
    return (
      <Link className={buttonClassName} {...props}>
        {children}
      </Link>
    );
  }

  if (as === "a") {
    return (
      <a className={buttonClassName} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button className={buttonClassName} {...props}>
      {children}
    </button>
  );
}
