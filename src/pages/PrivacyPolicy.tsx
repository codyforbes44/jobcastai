import LegalPageLayout from "@/components/LegalPageLayout";

const PrivacyPolicy = () => (
  <LegalPageLayout
    title="Privacy Policy"
    metaTitle="Privacy Policy — JobCastAI"
    metaDescription="Learn how JobCastAI collects, uses, and protects your personal data when using our AI voice screening platform."
    canonical="https://jobcastai.lovable.app/privacy"
  >
    <div>
      <h2 className="text-xl font-display font-semibold mb-3">1. Introduction</h2>
      <p className="text-muted-foreground leading-relaxed">
        JobCastAI ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our AI voice screening platform and website.
      </p>
    </div>

    <div>
      <h2 className="text-xl font-display font-semibold mb-3">2. Information We Collect</h2>
      <p className="text-muted-foreground leading-relaxed mb-2">We may collect the following types of information:</p>
      <ul className="list-disc pl-6 text-muted-foreground space-y-1">
        <li>Personal identification information (name, email address, phone number, company name)</li>
        <li>Voice recordings and transcripts from AI screening sessions</li>
        <li>Usage data and analytics (pages visited, features used, session duration)</li>
        <li>Device and browser information</li>
        <li>Cookies and tracking technologies data</li>
      </ul>
    </div>

    <div>
      <h2 className="text-xl font-display font-semibold mb-3">3. How We Use Your Information</h2>
      <ul className="list-disc pl-6 text-muted-foreground space-y-1">
        <li>To provide and maintain our AI voice screening services</li>
        <li>To process and score candidate interviews</li>
        <li>To improve and personalize your experience</li>
        <li>To communicate with you about our services</li>
        <li>To comply with legal obligations</li>
        <li>To detect and prevent fraud or abuse</li>
      </ul>
    </div>

    <div>
      <h2 className="text-xl font-display font-semibold mb-3">4. Data Sharing & Disclosure</h2>
      <p className="text-muted-foreground leading-relaxed">
        We do not sell your personal information. We may share data with trusted third-party service providers who assist us in operating our platform, conducting our business, or serving our users, so long as those parties agree to keep this information confidential.
      </p>
    </div>

    <div>
      <h2 className="text-xl font-display font-semibold mb-3">5. Data Retention</h2>
      <p className="text-muted-foreground leading-relaxed">
        We retain your personal data only for as long as necessary to fulfill the purposes outlined in this policy, unless a longer retention period is required or permitted by law.
      </p>
    </div>

    <div>
      <h2 className="text-xl font-display font-semibold mb-3">6. Your Rights</h2>
      <p className="text-muted-foreground leading-relaxed">
        Depending on your jurisdiction, you may have the right to access, correct, delete, or port your personal data. You may also have the right to opt out of certain processing activities. Contact us at privacy@jobcastai.com to exercise your rights.
      </p>
    </div>

    <div>
      <h2 className="text-xl font-display font-semibold mb-3">7. Security</h2>
      <p className="text-muted-foreground leading-relaxed">
        We implement industry-standard security measures to protect your personal information, including encryption in transit and at rest, access controls, and regular security assessments.
      </p>
    </div>

    <div>
      <h2 className="text-xl font-display font-semibold mb-3">8. Contact Us</h2>
      <p className="text-muted-foreground leading-relaxed">
        If you have questions about this Privacy Policy, please contact us at{" "}
        <a href="mailto:privacy@jobcastai.com" className="text-primary hover:underline">privacy@jobcastai.com</a>.
      </p>
    </div>
  </LegalPageLayout>
);

export default PrivacyPolicy;
