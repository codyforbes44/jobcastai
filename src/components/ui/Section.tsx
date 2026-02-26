import { cn } from "@/lib/utils";

interface SectionProps {
  id?: string;
  className?: string;
  children: React.ReactNode;
  background?: "none" | "orbs";
  padding?: "default" | "tight" | "none";
  ariaLabel?: string;
}

const paddingMap = {
  default: "py-16 md:py-24 lg:py-32",
  tight: "py-12 md:py-16 lg:py-24",
  none: "",
};

const Section = ({
  id,
  className,
  children,
  background = "none",
  padding = "default",
  ariaLabel,
}: SectionProps) => {
  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className={cn("relative", paddingMap[padding], className)}
    >
      {background === "orbs" && (
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-1/4 left-1/4 w-48 h-48 md:w-80 md:h-80 bg-primary/5 rounded-full blur-[100px] md:blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-48 h-48 md:w-72 md:h-72 bg-accent/5 rounded-full blur-[80px] md:blur-[100px]" />
        </div>
      )}
      <div className="container mx-auto px-4 relative z-10">{children}</div>
    </section>
  );
};

export default Section;
