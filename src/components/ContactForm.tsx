import { motion } from "framer-motion";
import { useState } from "react";
import { Send } from "lucide-react";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import CTAButton from "@/components/ui/CTAButton";

const ContactForm = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <Section id="contact" background="orbs" ariaLabel="Contact form">
      <SectionHeader
        eyebrow="Get Started"
        title="Ready to"
        highlightedText="Transform Hiring?"
        description="Contact us for custom pricing tailored to your organization's needs."
      />

      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-xl mx-auto glass-card p-6 md:p-8"
      >
        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center py-8"
          >
            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
              <Send className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-xl font-display font-semibold mb-2">Message Sent!</h3>
            <p className="text-muted-foreground text-sm">We'll get back to you within 24 hours.</p>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 md:space-y-5">
            <div className="grid sm:grid-cols-2 gap-4 md:gap-5">
              <input
                type="text"
                placeholder="Your Name"
                required
                className="w-full px-4 py-3 min-h-[48px] rounded-lg bg-background/80 border border-border text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm"
              />
              <input
                type="email"
                placeholder="Work Email"
                required
                className="w-full px-4 py-3 min-h-[48px] rounded-lg bg-background/80 border border-border text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm"
              />
            </div>
            <input
              type="text"
              placeholder="Company Name"
              required
              className="w-full px-4 py-3 min-h-[48px] rounded-lg bg-background/80 border border-border text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm"
            />
            <textarea
              placeholder="Tell us about your hiring needs…"
              rows={4}
              className="w-full px-4 py-3 rounded-lg bg-background/80 border border-border text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm resize-none"
            />
            <CTAButton type="submit" variant="primary" className="w-full">
              Send Message
              <Send className="w-4 h-4" />
            </CTAButton>
          </form>
        )}
      </motion.div>
    </Section>
  );
};

export default ContactForm;
