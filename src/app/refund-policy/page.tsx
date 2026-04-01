import type { Metadata } from "next";

import { PublicPageShell } from "@/components/public-page-shell";

export const metadata: Metadata = {
  title: "Refund Policy",
  description: "Refund policy for Auto Blog subscriptions and purchases.",
};

export default function RefundPolicyPage() {
  return (
    <PublicPageShell
      title="Refund Policy"
      description="This policy explains when refunds may be available for Auto Blog subscriptions or other paid offerings."
    >
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">1. Trial and free usage</h2>
        <p className="text-sm leading-6 text-muted-foreground">
          If a free plan, trial period, or promotional access is available, you can evaluate the product before making a purchase.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">2. Subscription refunds</h2>
        <p className="text-sm leading-6 text-muted-foreground">
          Refunds for recurring subscriptions are handled on a case-by-case basis. In general, already-used billing periods are non-refundable unless required by law or explicitly stated otherwise at the time of purchase.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">3. Billing issues</h2>
        <p className="text-sm leading-6 text-muted-foreground">
          If you believe you were charged in error, contact us with the billing date, the amount charged, and the email address tied to the account.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">4. Refund timing</h2>
        <p className="text-sm leading-6 text-muted-foreground">
          Approved refunds, when issued, are returned to the original payment method and may take several business days to appear depending on your bank or card provider.
        </p>
      </section>
    </PublicPageShell>
  );
}
