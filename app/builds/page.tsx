import type { Metadata } from "next";

import { BuildGridClient } from "@/components/BuildGridClient";

export const metadata: Metadata = {
  title: "Prebuilt PCs",
  description: "Filter prebuilts by budget, use case, and GPU brand.",
};

export default function BuildsPage() {
  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-3xl md:text-4xl">Prebuilt PCs</h1>
        <p className="max-w-2xl text-sm text-muted md:text-base">
          Ready-to-order systems for gaming, creator work, and office performance.
        </p>
      </header>
      <BuildGridClient />
    </div>
  );
}
