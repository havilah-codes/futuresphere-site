import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import styles from "./Button.module.css";

export type ButtonVariant = "primary" | "outline";

interface ButtonCommon {
  variant?: ButtonVariant;
  className?: string;
  children: ReactNode;
}

type ButtonAsLink = ButtonCommon &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children"> & {
    href: string;
  };

type ButtonAsButton = ButtonCommon &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & {
    href?: never;
  };

export type ButtonProps = ButtonAsLink | ButtonAsButton;

/**
 * Pill button, 48px tall. Renders an `<a>` when `href` is given,
 * otherwise a `<button>`. `primary` = lime, `outline` = outlined secondary.
 */
export function Button({ variant = "primary", className, children, ...rest }: ButtonProps) {
  const cls = [styles.btn, variant === "outline" ? styles.outline : styles.primary, className]
    .filter(Boolean)
    .join(" ");

  if ("href" in rest && rest.href !== undefined) {
    const { href, ...anchorProps } = rest as ButtonAsLink;
    return (
      <a className={cls} href={href} {...anchorProps}>
        {children}
      </a>
    );
  }

  const buttonProps = rest as Omit<ButtonAsButton, "href">;
  return (
    <button className={cls} type={buttonProps.type ?? "button"} {...buttonProps}>
      {children}
    </button>
  );
}
