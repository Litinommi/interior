import type { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from "react";
import { Link, type LinkProps } from "react-router-dom";

type Variant = "primary" | "secondary" | "outline" | "ghost";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 font-sans font-medium rounded-full transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50 disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  primary: "bg-charcoal text-warm-white hover:bg-ink",
  secondary: "bg-accent text-warm-white hover:bg-accent-dark",
  outline: "border border-charcoal text-charcoal hover:bg-charcoal hover:text-warm-white",
  ghost: "text-charcoal hover:text-accent",
};

const sizes: Record<Size, string> = {
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
}

type AsButton = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { to?: undefined; href?: undefined };
type AsInternalLink = CommonProps & Omit<LinkProps, "className"> & { href?: undefined };
type AsExternalLink = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { to?: undefined; href: string };

export type ButtonProps = AsButton | AsInternalLink | AsExternalLink;

export function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", className = "", children } = props;
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  if (isInternalLink(props)) {
    const { to, ...rest } = restOfProps(props);
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  if (isExternalLink(props)) {
    const { href, ...rest } = restOfProps(props);
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...restOfProps(props)}>
      {children}
    </button>
  );
}

function isInternalLink(props: ButtonProps): props is AsInternalLink {
  return "to" in props && props.to !== undefined;
}

function isExternalLink(props: ButtonProps): props is AsExternalLink {
  return "href" in props && props.href !== undefined;
}

/** Strips the styling props, leaving only HTML/router attributes to spread. */
function restOfProps<T extends CommonProps>(props: T): Omit<T, keyof CommonProps> {
  const clone = { ...props } as Record<string, unknown>;
  delete clone.variant;
  delete clone.size;
  delete clone.className;
  delete clone.children;
  return clone as Omit<T, keyof CommonProps>;
}
