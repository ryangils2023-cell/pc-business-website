import type { Metadata } from "next";

export const metadata: Metadata = { title: "Warranty & Returns" };

export default function WarrantyPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-3xl md:text-4xl">Warranty & Returns</h1>
      <div className="rounded-2xl border border-subtle bg-surface p-5 text-sm text-muted">
        <p>Every build includes labor coverage for 2 years (3 years on select builds), plus manufacturer warranty for individual parts.</p>
        <p className="mt-2">If hardware fails within 30 days, we prioritize diagnosis and replacement turnaround.</p>
        <p className="mt-2">Custom-built systems are final sale once parts are ordered, but we support upgrades and exchanges on unopened components where supplier policy allows.</p>
      </div>
    </div>
  );
}
