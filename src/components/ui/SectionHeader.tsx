import { motion } from "framer-motion";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  highlightedText?: string;
  description?: string;
  className?: string;
}

const SectionHeader = ({
  eyebrow,
  title,
  highlightedText,
  description,
  className,
}: SectionHeaderProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`text-center mb-12 md:mb-16 ${className ?? ""}`}
    >
      {eyebrow && (
        <p className="text-primary font-medium mb-3 uppercase tracking-widest text-xs md:text-sm">
          {eyebrow}
        </p>
      )}
      <h2 className="text-2xl sm:text-3xl md:text-5xl font-display font-bold">
        {title}{" "}
        {highlightedText && <span className="gradient-text">{highlightedText}</span>}
      </h2>
      {description && (
        <p className="text-muted-foreground max-w-xl mx-auto mt-4 text-sm md:text-base">
          {description}
        </p>
      )}
    </motion.div>
  );
};

export default SectionHeader;
