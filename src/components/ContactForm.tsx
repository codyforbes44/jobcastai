import { motion } from "framer-motion";
import { useState } from "react";
import { Send } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import CTAButton from "@/components/ui/CTAButton";

const ContactForm = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { toast } = useToast();

  const validate = (fd: FormData) => {
    const errs: Record<string, string> = {};
    const name = (fd.get("name") as string)?.trim();
    const email = (fd.get("email") as string)?.trim();
    const message = (fd.get("message") as string)?.trim();

    if (!name) errs.name = "Name is required";
    if (!email) errs.email = "Email is required";
    else if (!/^[^@]+@[^@]+\.[^@]+$/.test(email)) errs.email = "Invalid email address";
    if (!message) errs.message = "Message is required";
    else if (message.length > 5000) errs.message = "Message too long (max 5000 chars)";

    return errs;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    // Honeypot check
    if (formData.get("website")) return;

    const errs = validate(formData);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setLoading(true);
    const { error } = await supabase.from("contact_submissions").insert({
      name: (formData.get("name") as string).trim(),
      email: (formData.get("email") as string).trim(),
      company: (formData.get("company") as string)?.trim() || null,
      message: (formData.get("message") as string).trim(),
    });
    setLoading(false);
    if (error) {
      toast({ variant: "destructive", title: "Error", description: "Failed to send message. Please try again." });
    } else {
      setSubmitted(true);
    }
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
          <form onSubmit={handleSubmit} className="space-y-4 md:space-y-5" noValidate>
            {/* Honeypot */}
            <input type="text" name="website" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

            <div className="grid sm:grid-cols-2 gap-4 md:gap-5">
              <div>
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  required
                  aria-invalid={!!errors.name}
                  className={`w-full px-4 py-3 min-h-[48px] rounded-lg bg-background/80 border text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm ${
                    errors.name ? "border-destructive" : "border-border"
                  }`}
                />
                {errors.name && <p className="text-xs text-destructive mt-1">{errors.name}</p>}
              </div>
              <div>
                <input
                  type="email"
                  name="email"
                  placeholder="Work Email"
                  required
                  aria-invalid={!!errors.email}
                  className={`w-full px-4 py-3 min-h-[48px] rounded-lg bg-background/80 border text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm ${
                    errors.email ? "border-destructive" : "border-border"
                  }`}
                />
                {errors.email && <p className="text-xs text-destructive mt-1">{errors.email}</p>}
              </div>
            </div>
            <input
              type="text"
              name="company"
              placeholder="Company Name"
              className="w-full px-4 py-3 min-h-[48px] rounded-lg bg-background/80 border border-border text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm"
            />
            <div>
              <textarea
                name="message"
                placeholder="Tell us about your hiring needs…"
                required
                rows={4}
                aria-invalid={!!errors.message}
                className={`w-full px-4 py-3 rounded-lg bg-background/80 border text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm resize-none ${
                  errors.message ? "border-destructive" : "border-border"
                }`}
              />
              {errors.message && <p className="text-xs text-destructive mt-1">{errors.message}</p>}
            </div>
            <CTAButton type="submit" variant="primary" className="w-full" disabled={loading} aria-busy={loading}>
              {loading ? "Sending…" : "Send Message"}
              <Send className="w-4 h-4" />
            </CTAButton>
          </form>
        )}
      </motion.div>
    </Section>
  );
};

export default ContactForm;
