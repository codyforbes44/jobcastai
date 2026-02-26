import { motion } from "framer-motion";
import { Building2, Users, Briefcase } from "lucide-react";

const cases = [
  {
    icon: Building2,
    title: "Staffing Agencies",
    tagline: "Scale screening without scaling headcount",
    description:
      "Handle 10x more candidates without hiring additional recruiters. AI screens around the clock while your team focuses on placements.",
  },
  {
    icon: Users,
    title: "Enterprise HR",
    tagline: "Consistent screening at massive scale",
    description:
      "Process thousands of applicants with uniform, bias-free criteria. Every candidate gets the same thorough evaluation.",
  },
  {
    icon: Briefcase,
    title: "SMBs",
    tagline: "Enterprise-grade recruiting on a small budget",
    description:
      "Get access to the same AI recruiting technology as Fortune 500 companies — at a fraction of the cost.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, x: -40, rotateY: -5 },
  visible: {
    opacity: 1,
    x: 0,
    rotateY: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const UseCases = () => {
  return (
    <section id="use-cases" className="py-24 md:py-32">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <p className="text-accent font-medium mb-3 uppercase tracking-widest text-sm">Who It's For</p>
          <h2 className="text-3xl md:text-5xl font-display font-bold">
            Built for <span className="gradient-text">Every Hiring Team</span>
          </h2>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {cases.map((c) => (
            <motion.div
              key={c.title}
              variants={cardVariants}
              className="glass-card p-8 group hover:border-primary/40 transition-all"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/20 flex items-center justify-center mb-6 group-hover:glow-blue transition-shadow">
                <c.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-display font-semibold mb-1">{c.title}</h3>
              <p className="text-primary/80 text-sm font-medium mb-3">{c.tagline}</p>
              <p className="text-muted-foreground text-sm leading-relaxed">{c.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default UseCases;
