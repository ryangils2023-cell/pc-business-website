import { type ReactNode } from "react";

export function Section({ title, subtitle, children }: { title: string; subtitle?: string; children: ReactNode }) {
  return (
    <section className="space-y-6 py-10">
      <header className="space-y-2">
        <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">{title}</h2>
        {subtitle ? <p className="max-w-2xl text-sm text-muted md:text-base">{subtitle}</p> : null}
      </header>
      {children}
    </section>
  );
}
