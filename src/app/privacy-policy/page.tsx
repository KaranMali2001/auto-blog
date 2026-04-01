import type { Metadata } from "next";

import { PublicPageShell } from "@/components/public-page-shell";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for Auto Blog and how we handle user data.",
};

export default function PrivacyPolicyPage() {
  return (
    <PublicPageShell
      title="Privacy Policy"
      description="This policy explains what information Auto Blog collects, how we use it, and the choices you have."
    >
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">1. Information we collect</h2>
        <p className="text-sm leading-6 text-muted-foreground">
          We may collect account details, authentication information, repository connection data, usage activity, and messages you send to us.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">2. How we use information</h2>
        <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-muted-foreground">
          <li>To provide and improve the service</li>
          <li>To authenticate users and secure accounts</li>
          <li>To generate content and process connected repository data</li>
          <li>To respond to support or billing requests</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">3. Data sharing</h2>
        <p className="text-sm leading-6 text-muted-foreground">
          We do not sell personal data. We may share data with service providers that help us run the product, or when required by law.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">4. Data retention</h2>
        <p className="text-sm leading-6 text-muted-foreground">
          We retain information for as long as needed to operate the service, meet legal obligations, resolve disputes, and enforce agreements.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">5. Your choices</h2>
        <p className="text-sm leading-6 text-muted-foreground">
          Depending on your account and applicable law, you may request access, correction, or deletion of certain personal data by contacting us.
        </p>
      </section>
    </PublicPageShell>
  );
}
