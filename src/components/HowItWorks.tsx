import { motion } from "framer-motion";
import { FileText, Phone, BarChart3 } from "lucide-react";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import FeatureCard from "@/components/ui/FeatureCard";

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
    <Section id="how-it-works" ariaLabel="How It Works">
      <SectionHeader
        eyebrow="How It Works"
        title="Three Steps to"
        highlightedText="Smarter Hiring"
      />

      <motion.div
        className="grid md:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
      >
        {steps.map((step, i) => (
          <FeatureCard
            key={step.title}
            icon={step.icon}
            title={step.title}
            description={step.description}
            step={i + 1}
            variants={cardVariants}
          />
        ))}
      </motion.div>
    </Section>
  );
};

export default HowItWorks;
