import type { Metadata } from "next";
import Image from "next/image";

import { BuildCard } from "@/components/BuildCard";
import { FadeIn } from "@/components/FadeIn";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { builds } from "@/data/builds";

export const metadata: Metadata = {
  title: "Custom PCs built local",
  description: "Shop tested prebuilts or design a custom PC quote in minutes.",
};

const featured = builds.slice(0, 3);

export default function HomePage() {
  return (
    <div className="space-y-12">
      <FadeIn>
        <section className="grid items-center gap-6 rounded-3xl border border-subtle bg-surface p-6 md:grid-cols-2 md:p-10">
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.2em] text-accent">Calgary custom PC builder</p>
            <h1 className="text-4xl leading-tight md:text-5xl">Built, stress-tested PCs that are ready when you are.</h1>
            <p className="text-muted">Get a tuned gaming or workstation machine from local builders who handle cable management, thermal checks, and support after delivery.</p>
            <div className="flex flex-wrap gap-3">
              <Button href="/builds">Shop prebuilts</Button>
              <Button href="/custom" variant="secondary">Design a custom build</Button>
            </div>
          </div>
          <Image src="/images/home-hero-system.svg" alt="Featured custom gaming desktop with RGB lighting" width={960} height={720} priority className="rounded-2xl object-cover" />
        </section>
      </FadeIn>

      <Section title="Featured prebuilts" subtitle="Current-generation parts across realistic budgets.">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {featured.map((build) => (
            <BuildCard key={build.slug} build={build} />
          ))}
        </div>
      </Section>

      <Section title="How it works" subtitle="Simple process from shortlist to delivery.">
        <ol className="grid gap-4 md:grid-cols-3">
          {[
            "Tell us your budget, games/apps, and timeline.",
            "We confirm parts, compatibility, and expected performance.",
            "Your PC is built, stress-tested, and ready for pickup or local delivery.",
          ].map((text, index) => (
            <li key={text} className="rounded-2xl border border-subtle bg-surface p-5 text-sm text-muted">
              <p className="mb-2 text-xs uppercase tracking-[0.15em] text-accent">Step {index + 1}</p>
              {text}
            </li>
          ))}
        </ol>
      </Section>

      <section className="grid gap-3 rounded-2xl border border-subtle bg-surface p-5 md:grid-cols-4">
        {[
          "2–3 year warranty coverage",
          "Clean cable management",
          "24–72 hour stress testing",
          "Calgary-based support",
        ].map((item) => (
          <p key={item} className="rounded-xl bg-panel px-4 py-3 text-sm">{item}</p>
        ))}
      </section>

      <Section title="What customers say" subtitle="No hype. Just reliable builds.">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            "My 1440p build arrived whisper-quiet and exactly matched the quote.",
            "They explained every part choice and gave me smart upgrade options.",
            "After 8 months, support still replies the same day.",
          ].map((quote) => (
            <blockquote key={quote} className="rounded-2xl border border-subtle bg-surface p-5 text-sm text-muted">“{quote}”</blockquote>
          ))}
        </div>
      </Section>

      <Section title="Quick FAQ" subtitle="Have more questions? Visit the full FAQ page.">
        <div className="space-y-3 rounded-2xl border border-subtle bg-surface p-5 text-sm text-muted">
          <p><strong className="text-foreground">How long does a build take?</strong> Most prebuilts ship in 2–4 business days; custom builds usually take 5–10 business days.</p>
          <p><strong className="text-foreground">Can I bring my own parts?</strong> Yes, for repairs and upgrades. We will confirm compatibility before work starts.</p>
          <Button href="/faq" variant="ghost">Read full FAQ</Button>
        </div>
      </Section>
    </div>
  );
}
