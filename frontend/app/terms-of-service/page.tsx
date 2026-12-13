import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Safe Car Automotive | Customer Messaging Terms",
  description: "Customer messaging terms for Safe Car Automotive in Chicago.",
  alternates: { canonical: "https://www.autotecnicasafecar.com/terms-of-service" },
};

export default function CustomerMessagingTermsPage() {
  return (
    <main lang="en" style={{ maxWidth: 800, margin: "0 auto", padding: "60px 20px", lineHeight: 1.8, color: "var(--fg)" }}>
      <p style={{ color: "var(--muted)", marginBottom: 8 }}><strong>Safe Car Automotive</strong></p>
      <h1 style={{ color: "#E8323C", marginBottom: 24 }}>Customer Messaging Terms</h1>
      <p>When you contact our Chicago shop through Google Search or Maps, you may receive an automated reply about our hours, services, or how to request an estimate.</p>
      <p>A message does not confirm an appointment, a final price, or authorization to begin repairs. Please wait for confirmation from the shop.</p>
      <p>If you prefer to speak with someone, you can call the number listed on our website. Please do not send payment details, passwords, or identity documents in chat.</p>
      <p>See our <a href="https://www.autotecnicasafecar.com/privacy-policy" style={{ color: "inherit", textDecoration: "underline" }}>Privacy Policy</a> for information on how we handle your data.</p>
    </main>
  );
}
