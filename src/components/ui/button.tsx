import Link from "next/link";
import { cn } from "@/lib/cn";

type Variant = "orange" | "dark" | "white" | "black" | "glass" | "outline";
type Size = "md" | "sm" | "xs";

const variantClass: Record<Variant, string> = {
  orange: "btn-orange",
  dark: "btn-dark",
  white: "btn-white",
  black: "btn-black",
  glass: "btn-glass",
  outline: "btn-outline",
};

const sizeClass: Record<Size, string> = { md: "", sm: "btn-sm", xs: "btn-xs" };

interface BaseProps {
  variant?: Variant;
  size?: Size;
  block?: boolean;
  className?: string;
  children: React.ReactNode;
}

type ButtonProps = BaseProps &
  (
    | ({ href: string } & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className" | "children">)
    | ({ href?: undefined } & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">)
  );

export function Button(props: ButtonProps) {
  const { variant = "dark", size = "md", block, className, children, ...rest } = props;
  const classes = cn("btn", variantClass[variant], sizeClass[size], block && "btn-block", className);

  if ("href" in rest && rest.href !== undefined) {
    const { href, ...anchor } = rest as { href: string } & React.AnchorHTMLAttributes<HTMLAnchorElement>;
    const external = /^(https?:|mailto:|tel:)/.test(href);
    return external ? (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer" {...anchor}>
        {children}
      </a>
    ) : (
      <Link href={href} className={classes} {...anchor}>
        {children}
      </Link>
    );
  }

  const buttonProps = rest as React.ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type="button" className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
