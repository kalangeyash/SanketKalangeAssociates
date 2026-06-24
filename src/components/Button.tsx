"use client";

import Link from "next/link";
import Magnetic from "@/components/Magnetic";
import { cn } from "@/lib/utils";

export type ButtonVariant = "outline" | "solid" | "ghost" | "text-link";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  outline: "btn-sweep border border-limestone px-8 py-4 text-stone hover:text-void focus-visible:text-void",
  solid: "bg-limestone px-8 py-4 text-void hover:bg-brass hover:text-stone",
  ghost: "px-8 py-4 text-stone-dim hover:text-limestone",
  "text-link": "p-0 text-limestone underline decoration-brass underline-offset-8 hover:text-brass",
};

interface ButtonProps {
  variant?: ButtonVariant;
  href?: string;
  onClick?: React.MouseEventHandler;
  type?: "button" | "submit";
  disabled?: boolean;
  className?: string;
  children: React.ReactNode;
  "aria-label"?: string;
}

export default function Button({
  variant = "outline",
  href,
  onClick,
  type = "button",
  disabled,
  className,
  children,
  ...rest
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-3 font-body text-xs font-normal uppercase tracking-[0.18em] transition-all duration-300 ease-out disabled:opacity-50",
    VARIANT_CLASSES[variant],
    className,
  );

  const inner = href ? (
    <Link href={href} className={classes} {...rest}>
      {children}
    </Link>
  ) : (
    <button type={type} onClick={onClick} disabled={disabled} className={classes} {...rest}>
      {children}
    </button>
  );

  if (variant === "outline" || variant === "solid") {
    return <Magnetic>{inner}</Magnetic>;
  }
  return inner;
}
