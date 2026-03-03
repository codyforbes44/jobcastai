import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import Section from "@/components/ui/Section";

const stats = [
  { value: 10000, suffix: "+", label: "Interviews Conducted" },
  { value: 85, suffix: "%", label: "Faster Time-to-Screen" },
  { value: 95, suffix: "%", label: "Candidate Satisfaction" },
];

const Counter = ({ target, suffix }: { target: number; suffix: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduced) { setCount(target); return; }
    let start = 0;
    const duration = 2000;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target, reduced]);

  return (
    <span ref={ref} className="text-3xl sm:text-4xl md:text-6xl font-display font-bold gradient-text">
      {count.toLocaleString()}
      {suffix}
    </span>
  );
};

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.2 } },
};

const statVariants = {
  hidden: { opacity: 0, scale: 0.8, y: 30 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const Stats = () => {
  return (
    <Section ariaLabel="Key statistics">
      <motion.div
        className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 max-w-4xl mx-auto text-center"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
      >
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            variants={statVariants}
            className={`${i > 0 ? "border-t md:border-t-0 md:border-l border-border/30 pt-8 md:pt-0 md:pl-12" : ""}`}
          >
            <Counter target={stat.value} suffix={stat.suffix} />
            <p className="text-muted-foreground mt-2 text-sm font-medium">{stat.label}</p>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
};

export default Stats;
