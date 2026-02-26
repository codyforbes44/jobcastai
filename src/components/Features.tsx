import { motion } from "framer-motion";
import { Mic, ShieldCheck, Globe, BarChart3, Link2, Clock } from "lucide-react";

const features = [
  {
    icon: Mic,
    title: "Natural Voice Conversations",
    description: "Human-like dialogue — not robotic IVR trees. Candidates feel heard, not processed.",
  },
  {
    icon: ShieldCheck,
    title: "Fraud & Catfishing Detection",
    description: "Built-in AI safeguards verify candidate identity and flag suspicious behavior in real time.",
  },
  {
    icon: Globe,
    title: "Multilingual Support",
    description: "Screen candidates in their preferred language — expanding your talent pool worldwide.",
  },
  {
    icon: BarChart3,
    title: "Real-Time Scoring & Ranking",
    description: "Every conversation is analyzed instantly. Get ranked candidate lists with confidence scores.",
  },
  {
    icon: Link2,
    title: "ATS / CRM Integrations",
    description: "Seamlessly push results into your existing HR stack — no manual data entry required.",
  },
  {
    icon: Clock,
    title: "24/7 Availability",
    description: "Your AI recruiter never sleeps. Candidates can interview on their schedule, any time zone.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: (i: number) => ({
    opacity: 0,
    x: i % 2 === 0 ? -30 : 30,
    y: 20,
  }),
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const Features = () => {
  return (
    <section id="features" className="py-24 md:py-32 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-0 w-72 h-72 bg-accent/8 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-primary/8 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <p className="text-primary font-medium mb-3 uppercase tracking-widest text-sm">Capabilities</p>
          <h2 className="text-3xl md:text-5xl font-display font-bold">
            Enterprise-Grade <span className="gradient-text">Voice AI</span>
          </h2>
        </motion.div>

        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              custom={i}
              variants={cardVariants}
              className="glass-card p-7 group hover:border-primary/40 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-5 group-hover:glow-red transition-shadow">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-display font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
