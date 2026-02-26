import LegalPageLayout from "@/components/LegalPageLayout";

const CookiePolicy = () => (
  <LegalPageLayout
    title="Cookie Policy"
    metaTitle="Cookie Policy — JobCastAI"
    metaDescription="Understand how JobCastAI uses cookies and tracking technologies on our website and AI voice screening platform."
    canonical="https://jobcastai.lovable.app/cookies"
  >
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
  </LegalPageLayout>
);

export default CookiePolicy;
