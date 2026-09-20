"use client";

import { useMemo, useState } from "react";

import { builds, type BudgetTier, type BuildUseCase, type GpuBrand } from "@/data/builds";

import { BuildCard } from "./BuildCard";

export function BuildGridClient() {
  const [budget, setBudget] = useState<BudgetTier | "all">("all");
  const [useCase, setUseCase] = useState<BuildUseCase | "all">("all");
  const [gpuBrand, setGpuBrand] = useState<GpuBrand | "all">("all");

  const filtered = useMemo(
    () =>
      builds.filter(
        (build) =>
          (budget === "all" || build.budgetTier === budget) &&
          (useCase === "all" || build.useCase === useCase) &&
          (gpuBrand === "all" || build.gpuBrand === gpuBrand),
      ),
    [budget, useCase, gpuBrand],
  );

  return (
    <div className="space-y-6">
      <div className="grid gap-3 rounded-2xl border border-subtle bg-surface p-4 md:grid-cols-3">
        <label className="text-sm">
          <span className="mb-1 block text-muted">Budget tier</span>
          <select value={budget} onChange={(e) => setBudget(e.target.value as BudgetTier | "all")} className="w-full rounded-md border border-subtle bg-panel p-2">
            <option value="all">All tiers</option>
            <option value="entry">Entry</option>
            <option value="mid">Mid</option>
            <option value="high">High</option>
            <option value="flagship">Flagship</option>
          </select>
        </label>
        <label className="text-sm">
          <span className="mb-1 block text-muted">Use case</span>
          <select value={useCase} onChange={(e) => setUseCase(e.target.value as BuildUseCase | "all")} className="w-full rounded-md border border-subtle bg-panel p-2">
            <option value="all">All use cases</option>
            <option value="gaming">Gaming</option>
            <option value="creator">Creator</option>
            <option value="office">Office</option>
          </select>
        </label>
        <label className="text-sm">
          <span className="mb-1 block text-muted">GPU brand</span>
          <select value={gpuBrand} onChange={(e) => setGpuBrand(e.target.value as GpuBrand | "all")} className="w-full rounded-md border border-subtle bg-panel p-2">
            <option value="all">All GPU brands</option>
            <option value="NVIDIA">NVIDIA</option>
            <option value="AMD">AMD</option>
            <option value="Intel">Intel</option>
          </select>
        </label>
      </div>
      <p className="text-sm text-muted">{filtered.length} build{filtered.length === 1 ? "" : "s"} found</p>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((build) => (
          <BuildCard key={build.slug} build={build} />
        ))}
      </div>
    </div>
  );
}
