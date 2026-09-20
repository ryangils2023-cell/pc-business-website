import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { BuildCard } from "@/components/BuildCard";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SpecTable } from "@/components/ui/SpecTable";
import { buildBySlug, builds } from "@/data/builds";
import { formatCad } from "@/lib/format";
import { checkoutEnabled, siteConfig } from "@/lib/site";

export function generateStaticParams() {
  return builds.map((build) => ({ slug: build.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const build = buildBySlug[slug];
  if (!build) return {};

  return {
    title: build.name,
    description: build.shortDescription,
    openGraph: {
      images: [{ url: build.heroImage, width: 1200, height: 630 }],
    },
  };
}

export default async function BuildDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const build = buildBySlug[slug];

  if (!build) {
    notFound();
  }

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: build.name,
    description: build.shortDescription,
    image: build.gallery.map((image) => `${siteConfig.url}${image}`),
    offers: {
      url: `${siteConfig.url}/builds/${build.slug}`,
      "@type": "Offer",
      priceCurrency: "CAD",
      price: build.priceCad,
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <div className="space-y-8">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-4">
          <Image src={build.heroImage} alt={`${build.name} custom desktop`} width={1200} height={900} priority className="w-full rounded-2xl object-cover" />
          <div className="grid grid-cols-2 gap-3">
            {build.gallery.map((img, index) => (
              <Image key={img} src={img} alt={`${build.name} gallery view ${index + 1}`} width={800} height={600} className="rounded-xl object-cover" />
            ))}
          </div>
        </div>
        <div className="space-y-4 rounded-2xl border border-subtle bg-surface p-5">
          <h1 className="text-3xl">{build.name}</h1>
          <p className="text-muted">{build.shortDescription}</p>
          <p className="text-3xl font-semibold text-accent">{formatCad(build.priceCad)}</p>
          <p className="text-xs text-muted">{siteConfig.taxNote}</p>
          <div className="flex gap-2">
            {checkoutEnabled && build.stripeCheckoutUrl ? (
              <a
                href={build.stripeCheckoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-accent px-5 py-3 text-sm font-semibold text-ink"
              >
                Buy now
              </a>
            ) : (
              <Button href={`/custom?build=${build.slug}`}>Reserve this build</Button>
            )}
            <Button href="/custom" variant="secondary">Design custom build</Button>
          </div>
          <ul className="space-y-1 text-sm text-muted">
            {build.included.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        </div>
      </div>

      <Section title="Full specs">
        <SpecTable rows={build.fullSpecs} />
      </Section>

      <Section title="Estimated FPS in popular titles">
        <div className="overflow-x-auto rounded-xl border border-subtle">
          <table className="w-full min-w-[560px] text-sm">
            <thead className="bg-panel text-left">
              <tr>
                <th className="px-3 py-2">Game</th>
                <th className="px-3 py-2">1080p</th>
                <th className="px-3 py-2">1440p</th>
              </tr>
            </thead>
            <tbody>
              {build.fpsEstimates.map((row) => (
                <tr key={row.game} className="border-t border-subtle">
                  <td className="px-3 py-2">{row.game}</td>
                  <td className="px-3 py-2">{row.fps1080p} FPS</td>
                  <td className="px-3 py-2">{row.fps1440p} FPS</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section title="Upgrade options">
        <ul className="grid gap-2 text-sm text-muted md:grid-cols-3">
          {build.upgradeOptions.map((item) => (
            <li key={item} className="rounded-lg border border-subtle bg-surface px-4 py-3">{item}</li>
          ))}
        </ul>
      </Section>

      <Section title="Related builds">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {build.relatedSlugs.map((relatedSlug) => {
            const related = buildBySlug[relatedSlug];
            return related ? <BuildCard key={related.slug} build={related} /> : null;
          })}
        </div>
      </Section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }} />
    </div>
  );
}
