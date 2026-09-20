import Image from "next/image";
import Link from "next/link";

import { type Build } from "@/data/builds";
import { formatCad } from "@/lib/format";
import { checkoutEnabled } from "@/lib/site";

import { Badge } from "./ui/Badge";
import { Button } from "./ui/Button";
import { Card } from "./ui/Card";

export function BuildCard({ build }: { build: Build }) {
  const ctaLabel = checkoutEnabled && build.stripeCheckoutUrl ? "Buy now" : "Reserve this build";
  const ctaHref = checkoutEnabled && build.stripeCheckoutUrl ? build.stripeCheckoutUrl : `/custom?build=${build.slug}`;
  const isExternal = ctaHref.startsWith("https");

  return (
    <Card className="flex h-full flex-col gap-4">
      <Image
        src={build.heroImage}
        alt={`${build.name} desktop tower`}
        width={840}
        height={560}
        className="h-48 w-full rounded-xl object-cover"
      />
      <div className="space-y-3">
        <Badge text={build.performanceBadge} />
        <h3 className="text-xl font-semibold">{build.name}</h3>
        <p className="text-sm text-muted">{build.shortDescription}</p>
        <ul className="space-y-1 text-sm text-muted">
          {build.keySpecs.map((spec) => (
            <li key={spec}>• {spec}</li>
          ))}
        </ul>
      </div>
      <div className="mt-auto space-y-3">
        <p className="text-2xl font-semibold text-accent">{formatCad(build.priceCad)}</p>
        <p className="text-xs text-muted">Taxes calculated at checkout.</p>
        <div className="flex gap-2">
          <Button href={`/builds/${build.slug}`} variant="secondary" className="flex-1">
            View details
          </Button>
          {isExternal ? (
            <a
              href={ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center rounded-full bg-accent px-5 py-3 text-sm font-semibold text-ink"
            >
              {ctaLabel}
            </a>
          ) : (
            <Link href={ctaHref} className="inline-flex flex-1 items-center justify-center rounded-full bg-accent px-5 py-3 text-sm font-semibold text-ink">
              {ctaLabel}
            </Link>
          )}
        </div>
      </div>
    </Card>
  );
}
