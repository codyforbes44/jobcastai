import { motion } from "framer-motion";
import usePageMeta from "@/hooks/usePageMeta";

const TermsOfService = () => {
  usePageMeta({
    title: "Terms of Service — JobCastAI",
    description: "Read the Terms of Service for using JobCastAI's AI-powered voice screening and candidate evaluation platform.",
    canonical: "https://jobcastai.lovable.app/terms",
  });

  return (
    <section className="pt-24 md:pt-32 pb-16 md:pb-24">
      <div className="container mx-auto px-4 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl md:text-5xl font-display font-bold mb-4">Terms of Service</h1>
          <p className="text-muted-foreground mb-10 md:mb-12">Last updated: February 26, 2026</p>

          <div className="prose prose-sm max-w-none space-y-8 text-foreground/90">
            <div>
              <h2 className="text-xl font-display font-semibold mb-3">1. Acceptance of Terms</h2>
              <p className="text-muted-foreground leading-relaxed">
                By accessing or using JobCastAI's services, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-display font-semibold mb-3">2. Description of Service</h2>
              <p className="text-muted-foreground leading-relaxed">
                JobCastAI provides AI-powered voice screening and candidate evaluation services for recruiting and hiring purposes. Our platform uses conversational AI to conduct automated interviews, score candidates, and deliver ranked results.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-display font-semibold mb-3">3. User Responsibilities</h2>
              <ul className="list-disc pl-6 text-muted-foreground space-y-1">
                <li>You must provide accurate and complete information when creating an account</li>
                <li>You are responsible for maintaining the confidentiality of your account credentials</li>
                <li>You agree to use the service in compliance with all applicable laws and regulations</li>
                <li>You will not misuse the platform or attempt to circumvent security measures</li>
                <li>You are responsible for obtaining necessary consents from candidates before screening</li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-display font-semibold mb-3">4. Intellectual Property</h2>
              <p className="text-muted-foreground leading-relaxed">
                All content, features, and functionality of the JobCastAI platform are owned by us and are protected by international copyright, trademark, and other intellectual property laws. You retain ownership of your data and content uploaded to the platform.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-display font-semibold mb-3">5. Limitation of Liability</h2>
              <p className="text-muted-foreground leading-relaxed">
                JobCastAI shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of or inability to use the service. Our AI screening results are intended as decision-support tools and should not be the sole basis for hiring decisions.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-display font-semibold mb-3">6. Termination</h2>
              <p className="text-muted-foreground leading-relaxed">
                We reserve the right to suspend or terminate your access to the service at any time for any reason, including breach of these terms. Upon termination, your right to use the service will immediately cease.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-display font-semibold mb-3">7. Changes to Terms</h2>
              <p className="text-muted-foreground leading-relaxed">
                We may modify these terms at any time. We will notify you of material changes by posting the updated terms on our website. Your continued use of the service after changes constitutes acceptance of the modified terms.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-display font-semibold mb-3">8. Contact</h2>
              <p className="text-muted-foreground leading-relaxed">
                For questions regarding these Terms of Service, please contact us at{" "}
                <a href="mailto:legal@jobcastai.com" className="text-primary hover:underline">legal@jobcastai.com</a>.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TermsOfService;
