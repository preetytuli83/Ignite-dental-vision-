import type { ReactNode } from "react";

const variants = {
  primary:
    "bg-brand text-white hover:bg-brand-dark",
  secondary:
    "bg-white text-brand-dark ring-1 ring-inset ring-brand/30 hover:bg-paper",
  inverse: "bg-white text-brand-dark hover:bg-paper",
  "inverse-ghost": "text-white ring-1 ring-inset ring-white/45 hover:bg-white/10",
} as const;

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: keyof typeof variants;
  external?: boolean;
  className?: string;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  external = false,
  className = "",
}: ButtonLinkProps) {
  return (
    <a
      href={href}
      className={`inline-flex max-w-full min-h-11 items-center justify-center rounded-full px-5 py-2.5 text-center text-base font-semibold break-anywhere transition-colors ${variants[variant]} ${className}`}
      {...(external
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
    >
      {children}
      {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
    </a>
  );
}
