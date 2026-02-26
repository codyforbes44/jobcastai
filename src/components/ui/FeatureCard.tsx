import { motion, type Variants } from "framer-motion";
import { type LucideIcon } from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  step?: number;
  tagline?: string;
  variants?: Variants;
  custom?: number;
}

const FeatureCard = ({
  icon: Icon,
  title,
  description,
  step,
  tagline,
  variants,
  custom,
}: FeatureCardProps) => {
  return (
    <motion.article
      variants={variants}
      custom={custom}
      className="glass-card p-5 md:p-7 group hover:border-primary/40 transition-all duration-300"
    >
      <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-4 md:mb-5 group-hover:glow-red transition-shadow">
        <Icon className="w-5 h-5 md:w-6 md:h-6 text-primary" />
      </div>
      {step != null && (
        <div className="text-xs font-bold text-primary/60 mb-2 uppercase tracking-widest">
          Step {step}
        </div>
      )}
      <h3 className="text-lg md:text-xl font-display font-semibold mb-1 md:mb-2">{title}</h3>
      {tagline && (
        <p className="text-primary/80 text-sm font-medium mb-2 md:mb-3">{tagline}</p>
      )}
      <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
    </motion.article>
  );
};

export default FeatureCard;
