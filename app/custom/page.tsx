import type { Metadata } from "next";

import { ConfiguratorClient } from "@/components/ConfiguratorClient";

export const metadata: Metadata = {
  title: "Custom PC configurator",
  description: "Pick your budget, parts, and extras, then send the full quote by email.",
};

export default async function CustomPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  const buildParam = params.build;
  const initialBuildSlug = typeof buildParam === "string" ? buildParam : undefined;

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-3xl md:text-4xl">Custom PC configurator</h1>
        <p className="max-w-2xl text-sm text-muted md:text-base">
          Start with your budget and use case, then tune parts while we check compatibility in real time.
        </p>
      </header>
      <ConfiguratorClient initialBuildSlug={initialBuildSlug} />
    </div>
  );
}
