import type { Metadata } from "next";

import { PublicPageShell } from "@/components/public-page-shell";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Ways to get in touch with Auto Blog for product, billing, or technical support.",
};

export default function ContactPage() {
  return (
    <PublicPageShell
      title="Contact Us"
      description="Use this page when you need help with your account, a billing question, or a product issue."
    >
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="border-white/10 bg-background/40">
          <CardContent className="space-y-3 p-6">
            <h2 className="text-lg font-semibold">For customers</h2>
            <p className="text-sm leading-6 text-muted-foreground">
              If you are already using Auto Blog, please use the support details available in your account or through the team members managing your workspace.
            </p>
          </CardContent>
        </Card>
        <Card className="border-white/10 bg-background/40">
          <CardContent className="space-y-3 p-6">
            <h2 className="text-lg font-semibold">For partners</h2>
            <p className="text-sm leading-6 text-muted-foreground">
              If you are a platform, vendor, or partner contacting us about integrations or policy requests, please reach out through the official channels associated with your engagement.
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-3">
        <h2 className="text-xl font-semibold">What to include</h2>
        <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-muted-foreground">
          <li>Your account email or workspace name</li>
          <li>A short description of the issue</li>
          <li>Screenshots or error details, when relevant</li>
        </ul>
      </div>
    </PublicPageShell>
  );
}
