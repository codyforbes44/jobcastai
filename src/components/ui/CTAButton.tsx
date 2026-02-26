import { cn } from "@/lib/utils";
import { type ReactNode } from "react";

export interface CTAButtonProps {
  variant?: "primary" | "outline";
  href?: string;
  onClick?: () => void;
  children: ReactNode;
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
}

const CTAButton = ({
  variant = "primary",
  href,
  onClick,
  children,
  className,
  type = "button",
  disabled,
}: CTAButtonProps) => {
  const base =
    "inline-flex items-center justify-center gap-2 font-semibold text-base md:text-lg rounded-xl transition-all min-h-[48px] px-6 md:px-8 py-3 md:py-4 w-full sm:w-auto";

  const variants = {
    primary:
      "bg-gradient-to-r from-primary to-accent text-primary-foreground hover:shadow-lg hover:shadow-primary/25",
    outline:
      "border border-border text-foreground hover:bg-muted/50",
  };

  const classes = cn(base, variants[variant], className);

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes} disabled={disabled}>
      {children}
    </button>
  );
};

export default CTAButton;
