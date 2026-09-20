// @vitest-environment node

import { describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({
  notFound: () => {
    throw new Error("NOT_FOUND");
  },
}));

import BuildDetailPage, { generateMetadata, generateStaticParams } from "@/app/builds/[slug]/page";

describe("build detail route helpers", () => {
  it("returns known build slugs in static params", () => {
    const params = generateStaticParams();
    expect(params.some((item) => item.slug === "pulse-1080")).toBe(true);
  });

  it("returns metadata for a valid slug", async () => {
    const metadata = await generateMetadata({ params: Promise.resolve({ slug: "pulse-1080" }) });
    expect(metadata.title).toBe("Pulse 1080");
  });

  it("returns empty metadata for unknown slug", async () => {
    const metadata = await generateMetadata({ params: Promise.resolve({ slug: "missing" }) });
    expect(metadata).toEqual({});
  });

  it("triggers notFound for unknown build page", async () => {
    await expect(BuildDetailPage({ params: Promise.resolve({ slug: "missing" }) })).rejects.toThrow("NOT_FOUND");
  });
});
