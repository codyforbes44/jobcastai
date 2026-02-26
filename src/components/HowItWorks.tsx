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

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-24 md:py-32 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-primary font-medium mb-3 uppercase tracking-widest text-sm">How It Works</p>
          <h2 className="text-3xl md:text-5xl font-display font-bold">
            Three Steps to <span className="gradient-text">Smarter Hiring</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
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
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
