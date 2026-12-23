import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";

interface SharedProps {
  variant?: ButtonVariant;
  children: ReactNode;
  className?: string;
}

type ButtonAsButton = SharedProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type ButtonAsAnchor = SharedProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

const VARIANT_STYLES: Record<ButtonVariant, string> = {
  primary:
    "bg-ink-primary text-canvas border border-ink-primary hover:bg-white",
  secondary:
    "bg-surface text-ink-primary border border-[var(--rule-strong)] hover:border-ink-primary hover:bg-elevated",
  ghost:
    "bg-transparent text-ink-secondary border border-transparent hover:text-ink-primary hover:border-[var(--rule-subtle)]",
};

const BASE_STYLES =
  "inline-flex items-center justify-center gap-2 rounded-[var(--radius-sharp)] px-5 py-2.5 font-mono text-xs tracking-[0.08em] uppercase transition-colors duration-200 cursor-pointer disabled:opacity-50 disabled:pointer-events-none";

/** Sharp architectural action control supporting buttons and links. */
export function Button(props: ButtonAsButton | ButtonAsAnchor) {
  const { variant = "primary", className = "", children, ...rest } = props;
  const classes = `${BASE_STYLES} ${VARIANT_STYLES[variant]} ${className}`;

  if (typeof props.href === "string") {
    const anchorProps = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a className={classes} {...anchorProps}>
        {children}
      </a>
    );
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type={buttonProps.type ?? "button"} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
