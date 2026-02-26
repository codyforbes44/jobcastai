import { motion } from "framer-motion";
import { Mic, ShieldCheck, Globe, BarChart3, Link2, Clock } from "lucide-react";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import FeatureCard from "@/components/ui/FeatureCard";

const features = [
  { icon: Mic, title: "Natural Voice Conversations", description: "Human-like dialogue — not robotic IVR trees. Candidates feel heard, not processed." },
  { icon: ShieldCheck, title: "Fraud & Catfishing Detection", description: "Built-in AI safeguards verify candidate identity and flag suspicious behavior in real time." },
  { icon: Globe, title: "Multilingual Support", description: "Screen candidates in their preferred language — expanding your talent pool worldwide." },
  { icon: BarChart3, title: "Real-Time Scoring & Ranking", description: "Every conversation is analyzed instantly. Get ranked candidate lists with confidence scores." },
  { icon: Link2, title: "ATS / CRM Integrations", description: "Seamlessly push results into your existing HR stack — no manual data entry required." },
  { icon: Clock, title: "24/7 Availability", description: "Your AI recruiter never sleeps. Candidates can interview on their schedule, any time zone." },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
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
    <Section id="features" background="orbs" ariaLabel="Features">
      <SectionHeader
        eyebrow="Capabilities"
        title="Enterprise-Grade"
        highlightedText="Voice AI"
      />

      <motion.div
        className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 max-w-6xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
      >
        {features.map((feature, i) => (
          <FeatureCard
            key={feature.title}
            icon={feature.icon}
            title={feature.title}
            description={feature.description}
            variants={cardVariants}
            custom={i}
          />
        ))}
      </motion.div>
    </Section>
  );
};

export default Features;
