import { motion } from "framer-motion";
import { Building2, Users, Briefcase } from "lucide-react";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import FeatureCard from "@/components/ui/FeatureCard";

const cases = [
  { icon: Building2, title: "Staffing Agencies", tagline: "Scale screening without scaling headcount", description: "Handle 10x more candidates without hiring additional recruiters. AI screens around the clock while your team focuses on placements." },
  { icon: Users, title: "Enterprise HR", tagline: "Consistent screening at massive scale", description: "Process thousands of applicants with uniform, bias-free criteria. Every candidate gets the same thorough evaluation." },
  { icon: Briefcase, title: "SMBs", tagline: "Enterprise-grade recruiting on a small budget", description: "Get access to the same AI recruiting technology as Fortune 500 companies — at a fraction of the cost." },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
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
    <Section id="use-cases" ariaLabel="Use Cases">
      <SectionHeader
        eyebrow="Who It's For"
        title="Built for"
        highlightedText="Every Hiring Team"
      />

      <motion.div
        className="grid md:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
      >
        {cases.map((c) => (
          <FeatureCard
            key={c.title}
            icon={c.icon}
            title={c.title}
            tagline={c.tagline}
            description={c.description}
            variants={cardVariants}
          />
        ))}
      </motion.div>
    </Section>
  );
};

export default UseCases;
