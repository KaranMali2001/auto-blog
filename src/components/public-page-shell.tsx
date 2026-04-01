import Link from "next/link";
import type * as React from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type PublicPageShellProps = {
  title: string;
  description: string;
  children: React.ReactNode;
};

export function PublicPageShell({ title, description, children }: PublicPageShellProps) {
  return (
    <main className="relative min-h-screen overflow-hidden bg-black text-foreground">
      <div
        className="absolute inset-0 -z-10"
        aria-hidden="true"
        style={{
          background: "radial-gradient(ellipse 50% 35% at 50% 0%, rgba(226, 232, 240, 0.12), transparent 60%), #000000",
        }}
      />

      <div className="mx-auto flex min-h-screen w-full max-w-5xl flex-col px-4 py-6 sm:px-6 lg:px-8">
        <header className="flex items-center justify-between gap-4 rounded-full border border-border/50 bg-background/80 px-4 py-3 shadow-lg backdrop-blur-sm">
          <Link href="/" className="font-bold tracking-tight bg-gradient-to-r from-[#e78a53] to-orange-600 bg-clip-text text-transparent">
            Auto Blog
          </Link>
          <Button asChild variant="outline" size="sm">
            <Link href="/">Back to home</Link>
          </Button>
        </header>

        <section className="flex flex-1 items-center py-12 sm:py-16">
          <div className="w-full">
            <div className="mb-6">
              <Badge variant="secondary" className="px-3 py-1">
                Public Policy Page
              </Badge>
              <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">{title}</h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">{description}</p>
            </div>

            <Card className="border-white/10 bg-white/5 shadow-2xl shadow-black/20 backdrop-blur-sm">
              <CardHeader className="border-b border-white/10">
                <CardTitle className="text-2xl">{title}</CardTitle>
                <CardDescription className="text-muted-foreground">Last updated: April 1, 2026</CardDescription>
              </CardHeader>
              <CardContent className="space-y-8 pt-6">{children}</CardContent>
            </Card>
          </div>
        </section>
      </div>
    </main>
  );
}
