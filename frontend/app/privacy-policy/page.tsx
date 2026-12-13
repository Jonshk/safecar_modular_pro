import { site } from "@/lib/content";

export default function PrivacyPolicyPage() {
  return (
    <main style={{ maxWidth: 800, margin: "0 auto", padding: "60px 20px", lineHeight: 1.8, color: "var(--fg)" }}>
      <h1 style={{ color: "#E8323C", marginBottom: 8 }}>Privacy Policy</h1>
      <p style={{ color: "var(--muted)", marginBottom: 40 }}><strong>Safe Car Automotive</strong> · Last updated: May 17, 2026</p>

      <h2>1. Information We Collect</h2>
      <p>We collect information you provide directly, including name, email, phone number, and vehicle information when you place orders, enroll in courses, or contact us through the app or website.</p>

      <h2>2. How We Use Your Information</h2>
      <p>We use your information to process orders and payments, provide customer support, send order confirmations, and improve our services.</p>

      <h2>3. Payment Processing</h2>
      <p>Payments are processed securely through Stripe. We do not store credit card numbers on our servers. Stripe's privacy policy applies to all payment data.</p>

      <h2>4. Data Sharing</h2>
      <p>We do not sell your personal information. We may share data with service providers (Stripe, cloud hosting) solely to operate our services.</p>

      <h2>5. Data Security</h2>
      <p>We implement industry-standard security measures including HTTPS encryption to protect your personal information.</p>

      <h2>6. Your Rights</h2>
      <p>You may request access to, correction of, or deletion of your personal data by contacting us at safecarautomotive@gmail.com.</p>

      <h2>7. Children's Privacy</h2>
      <p>Our app is not directed to children under 13. We do not knowingly collect data from children under 13 years of age.</p>

      <h2>8. Contact Us</h2>
      <p>
        Safe Car Automotive<br />
        706 N Cicero Ave, Chicago, IL 60644<br />
        Email: safecarautomotive@gmail.com<br />
        Phone: {site.phone}
      </p>
    </main>
  );
}