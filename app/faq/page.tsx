import type { Metadata } from "next";

export const metadata: Metadata = { title: "FAQ" };

const faqs = [
  ["Do you use new parts?", "Yes, all primary components are new unless clearly marked otherwise."],
  ["Can I request a specific case?", "Yes. We can source most popular cases and confirm lead times."],
  ["What if a part is out of stock?", "We suggest an equivalent option and wait for your approval before we proceed."],
  ["Do you provide warranty support?", "Yes. We handle diagnostics and manufacturer RMA guidance locally."],
];

export default function FaqPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl md:text-4xl">FAQ</h1>
      <div className="space-y-3">
        {faqs.map(([q, a]) => (
          <details key={q} className="rounded-xl border border-subtle bg-surface p-4">
            <summary className="cursor-pointer font-medium">{q}</summary>
            <p className="mt-2 text-sm text-muted">{a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
