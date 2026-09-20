import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl md:text-4xl">About Northern Forge PCs</h1>
      <p className="max-w-3xl text-sm text-muted md:text-base">
        Northern Forge started as a one-bench side project building high-airflow systems for local gamers and creators. Today, we still build every machine by hand, run full stress tests, and give plain-language support after delivery.
      </p>
      <Image src="/images/about-builder-workbench.svg" alt="Builder assembling a custom PC at a workbench" width={1200} height={700} className="rounded-2xl" />
      <div className="grid gap-3 md:grid-cols-3">
        <article className="rounded-2xl border border-subtle bg-surface p-5 text-sm text-muted">
          <h2 className="mb-2 text-lg text-foreground">1. Planning</h2>
          We pair your budget with current-generation parts and transparent tradeoffs.
        </article>
        <article className="rounded-2xl border border-subtle bg-surface p-5 text-sm text-muted">
          <h2 className="mb-2 text-lg text-foreground">2. Build + Cable</h2>
          Airflow-first assembly with tidy routing and documented BIOS setup.
        </article>
        <article className="rounded-2xl border border-subtle bg-surface p-5 text-sm text-muted">
          <h2 className="mb-2 text-lg text-foreground">3. Test + Support</h2>
          Thermal checks, benchmark snapshots, and local support when you need it.
        </article>
      </div>
    </div>
  );
}
