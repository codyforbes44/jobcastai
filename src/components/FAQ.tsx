import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "How does the AI voice screening work?",
    a: "Our AI agent conducts natural voice conversations with candidates over the phone. It asks role-specific questions, evaluates responses in real time, and delivers scored, ranked results directly to your ATS — all without human intervention.",
  },
  {
    q: "Is candidate data secure and compliant?",
    a: "Absolutely. All voice data is encrypted in transit and at rest. We are SOC 2 Type II compliant and adhere to GDPR, CCPA, and EEOC guidelines. Candidate consent is obtained before every screening.",
  },
  {
    q: "What languages does JobCastAI support?",
    a: "Our AI recruiter currently supports 29+ languages including English, Spanish, French, German, Mandarin, Hindi, Arabic, and Portuguese — enabling you to screen global talent pools effortlessly.",
  },
  {
    q: "How long does it take to set up?",
    a: "Most teams are live within 24 hours. You simply provide your job requirements and screening criteria, and our AI agent is ready to start interviewing candidates immediately.",
  },
  {
    q: "Can JobCastAI integrate with my existing ATS or CRM?",
    a: "Yes. We offer native integrations with major ATS platforms including Greenhouse, Lever, Workday, iCIMS, Bullhorn, and more. Custom API integrations are also available for enterprise clients.",
  },
  {
    q: "What does pricing look like?",
    a: "We offer flexible plans based on interview volume. Whether you're a small business screening 50 candidates a month or an enterprise processing thousands, we have a plan that fits. Contact us for a custom quote.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.a,
    },
  })),
};

const FAQ = () => {
  return (
    <Section id="faq" background="orbs" ariaLabel="Frequently Asked Questions">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <SectionHeader
        eyebrow="FAQ"
        title="Frequently Asked"
        highlightedText="Questions"
      />

      <div className="max-w-3xl mx-auto">
        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq, i) => (
            <AccordionItem
              key={i}
              value={`faq-${i}`}
              className="glass-card px-5 md:px-6 border border-border/40 rounded-xl overflow-hidden"
            >
              <AccordionTrigger className="text-left text-sm md:text-base font-display font-medium hover:no-underline py-4 md:py-5">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-sm leading-relaxed pb-4 md:pb-5">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </Section>
  );
};

export default FAQ;
