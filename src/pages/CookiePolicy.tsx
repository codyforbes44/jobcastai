import { motion } from "framer-motion";
import usePageMeta from "@/hooks/usePageMeta";

const CookiePolicy = () => {
  usePageMeta({
    title: "Cookie Policy — JobCastAI",
    description: "Understand how JobCastAI uses cookies and tracking technologies on our website and AI voice screening platform.",
    canonical: "https://jobcastai.lovable.app/cookies",
  });

  return (
    <section className="pt-24 md:pt-32 pb-16 md:pb-24">
      <div className="container mx-auto px-4 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl md:text-5xl font-display font-bold mb-4">Cookie Policy</h1>
          <p className="text-muted-foreground mb-10 md:mb-12">Last updated: February 26, 2026</p>

          <div className="prose prose-sm max-w-none space-y-8 text-foreground/90">
            <div>
              <h2 className="text-xl font-display font-semibold mb-3">1. What Are Cookies</h2>
              <p className="text-muted-foreground leading-relaxed">
                Cookies are small text files placed on your device when you visit our website. They help us provide you with a better experience by remembering your preferences, analyzing usage patterns, and enabling certain functionality.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-display font-semibold mb-3">2. Types of Cookies We Use</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Essential Cookies</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Required for the website to function properly. These cannot be disabled. They include session management and security tokens.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Analytics Cookies</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Help us understand how visitors interact with our website by collecting anonymous usage data. We use this data to improve our platform.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Functional Cookies</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Enable enhanced functionality and personalization, such as remembering your preferences and settings across sessions.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Marketing Cookies</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Used to track visitors across websites to display relevant advertisements. These cookies may be set by third-party advertising partners.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-display font-semibold mb-3">3. Managing Cookies</h2>
              <p className="text-muted-foreground leading-relaxed">
                You can control and manage cookies through your browser settings. Most browsers allow you to refuse or delete cookies. Please note that disabling certain cookies may affect the functionality of our website.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-display font-semibold mb-3">4. Third-Party Cookies</h2>
              <p className="text-muted-foreground leading-relaxed">
                Some cookies on our site are set by third-party services such as analytics providers and advertising networks. We do not control these cookies and recommend reviewing the respective privacy policies of these third parties.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-display font-semibold mb-3">5. Updates to This Policy</h2>
              <p className="text-muted-foreground leading-relaxed">
                We may update this Cookie Policy from time to time. Any changes will be posted on this page with an updated revision date.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-display font-semibold mb-3">6. Contact Us</h2>
              <p className="text-muted-foreground leading-relaxed">
                If you have questions about our use of cookies, please contact us at{" "}
                <a href="mailto:privacy@jobcastai.com" className="text-primary hover:underline">privacy@jobcastai.com</a>.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CookiePolicy;
