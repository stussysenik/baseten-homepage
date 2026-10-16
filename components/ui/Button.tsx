import Link from "next/link";

type Variant = "primary" | "outline" | "green";
type Size = "lg" | "sm";

const BASE =
  "block font-mono uppercase duration-[236ms] transition-all " +
  "[transition-timing-function:cubic-bezier(0.5,0.2,0.4,1)] cursor-pointer " +
  "outline outline-1 w-max hover:text-b-fills-800 group/btn";

const VARIANTS: Record<Variant, { cls: string; layer: string }> = {
  primary: {
    cls: "bg-b-fills-800 text-b-fills-100 outline-b-fills-800 hover:outline-b-bgreen-500",
    layer: "bg-b-bgreen-500",
  },
  outline: {
    cls: "bg-b-fills-100 text-b-fills-800 outline-b-fills-800 hover:outline-b-bgreen-500",
    layer: "bg-b-bgreen-500",
  },
  green: {
    cls: "bg-b-bgreen-500 text-b-fills-800 outline-b-fills-800",
    layer: "bg-b-fills-200",
  },
};

const SIZES: Record<Size, string> = {
  lg: "gap-3 px-4 py-3",
  sm: "gap-2 px-2 py-1 md:py-2 md:px-4 md:min-h-9 text-xs leading-[18px] md:text-r-label-m",
};

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  icon?: React.ReactNode;
  className?: string;
  external?: boolean;
};

/** Monospace uppercase CTA with the green "roll-up" hover layer. */
export function Button({
  href,
  children,
  variant = "primary",
  size = "lg",
  icon,
  className = "",
  external,
}: ButtonProps) {
  const v = VARIANTS[variant];
  const inner = (
    <span
      className={`justify-center items-center relative overflow-hidden flex w-max ${SIZES[size]}`}
    >
      <span
        className={`absolute inset-0 block translate-y-full transition-transform duration-[236ms] [transition-timing-function:cubic-bezier(0.5,0.2,0.4,1)] group-hover/btn:translate-y-0 ${v.layer}`}
      />
      <span className="relative z-10">{children}</span>
      {icon ? <span className="relative z-10">{icon}</span> : null}
    </span>
  );
  const cls = `${BASE} ${v.cls} ${className}`;
  if (external) {
    return (
      <a className={cls} href={href} target="_blank" rel="noreferrer">
        {inner}
      </a>
    );
  }
  return (
    <Link className={cls} href={href}>
      {inner}
    </Link>
  );
}

export function ArrowIcon({ className = "size-3" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path d="M2 10L10 2M10 2H4M10 2V8" />
    </svg>
  );
}
