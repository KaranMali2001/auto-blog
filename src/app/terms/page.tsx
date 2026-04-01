import type { Metadata } from "next";

import { PublicPageShell } from "@/components/public-page-shell";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "Terms and conditions for using the Auto Blog website and services.",
};

export default function TermsPage() {
  return (
    <PublicPageShell
      title="Terms and Conditions"
      description="These terms explain how Auto Blog may be used, what we provide, and the responsibilities that come with using the service."
    >
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">1. Acceptance of terms</h2>
        <p className="text-sm leading-6 text-muted-foreground">
          By accessing or using Auto Blog, you agree to these terms. If you do not agree, please do not use the service.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">2. Service description</h2>
        <p className="text-sm leading-6 text-muted-foreground">
          Auto Blog helps generate content from GitHub activity and related project updates. The service is provided on a best-effort basis and may change over time as features evolve.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">3. User responsibilities</h2>
        <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-muted-foreground">
          <li>You are responsible for the accuracy of the content you review and publish.</li>
          <li>You must not use the service in a way that violates applicable laws or platform rules.</li>
          <li>You are responsible for keeping your account credentials and connected services secure.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">4. Intellectual property</h2>
        <p className="text-sm leading-6 text-muted-foreground">
          The Auto Blog website, interface, and branding remain the property of Auto Blog or its licensors. You retain rights to the content you submit and publish, subject to any third-party platform terms.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">5. Changes and termination</h2>
        <p className="text-sm leading-6 text-muted-foreground">
          We may update or discontinue features at any time. We may also suspend access if we believe a user has violated these terms or used the service in a harmful way.
        </p>
      </section>
    </PublicPageShell>
  );
}
