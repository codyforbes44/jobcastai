import { motion } from "framer-motion";
import { FileText, Phone, BarChart3 } from "lucide-react";

const steps = [
  {
    icon: FileText,
    title: "Post Your Job",
    description: "Share your job requirements — our AI agent learns exactly what you're looking for.",
  },
  {
    icon: Phone,
    title: "Candidates Call In",
    description: "Applicants are screened via natural voice conversations, 24/7 with zero wait times.",
  },
  {
    icon: BarChart3,
    title: "Get Ranked Results",
    description: "Receive scored, ranked candidates delivered straight to your ATS — ready for next steps.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.2 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-24 md:py-32 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <p className="text-primary font-medium mb-3 uppercase tracking-widest text-sm">How It Works</p>
          <h2 className="text-3xl md:text-5xl font-display font-bold">
            Three Steps to <span className="gradient-text">Smarter Hiring</span>
          </h2>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              variants={cardVariants}
              className="glass-card p-8 text-center group hover:border-primary/40 transition-colors"
            >
              <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-6 group-hover:glow-blue transition-shadow">
                <step.icon className="w-7 h-7 text-primary" />
              </div>
              <div className="text-xs font-bold text-primary/60 mb-2 uppercase tracking-widest">
                Step {i + 1}
              </div>
              <h3 className="text-xl font-display font-semibold mb-3">{step.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;
