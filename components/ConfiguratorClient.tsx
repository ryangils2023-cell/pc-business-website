"use client";

import { useMemo, useState } from "react";

import {
  budgetOptions,
  caseOptions,
  cpuOptions,
  extrasOptions,
  gpuOptions,
  ramOptions,
  storageOptions,
  type UseCase,
} from "@/data/parts";
import { calculateConfigPrice, checkCompatibility, defaultConfigSelection, getSelectionDetails, type ConfigSelection } from "@/lib/configurator";
import { formatCad } from "@/lib/format";

type SubmitState = "idle" | "loading" | "success" | "error";

export function ConfiguratorClient({ initialBuildSlug }: { initialBuildSlug?: string }) {
  const [selection, setSelection] = useState<ConfigSelection>(defaultConfigSelection);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitState, setSubmitState] = useState<SubmitState>("idle");

  const total = useMemo(() => calculateConfigPrice(selection), [selection]);
  const compatibility = useMemo(() => checkCompatibility(selection), [selection]);
  const details = useMemo(() => getSelectionDetails(selection), [selection]);

  const useCase = selection.useCase;
  const filteredCpus = useCase ? cpuOptions.filter((cpu) => cpu.useCases.includes(useCase)) : cpuOptions;
  const filteredGpus = useCase ? gpuOptions.filter((gpu) => gpu.useCases.includes(useCase)) : gpuOptions;

  async function submitQuote() {
    setSubmitState("loading");

    try {
      const body = initialBuildSlug
        ? {
            kind: "reserve",
            name,
            email,
            notes,
            honeypot,
            buildSlug: initialBuildSlug,
          }
        : {
            kind: "custom",
            name,
            email,
            notes,
            honeypot,
            selection,
            total,
            compatibility,
          };

      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!response.ok) throw new Error("Failed");
      setSubmitState("success");
    } catch {
      setSubmitState("error");
    }
  }

  function updateSelection<T extends keyof ConfigSelection>(key: T, value: ConfigSelection[T]) {
    setSelection((current) => ({ ...current, [key]: value }));
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
      <div className="space-y-6">
        {initialBuildSlug ? (
          <div className="rounded-xl border border-accent/40 bg-accent/10 p-4 text-sm">
            Reserving build: <strong>{initialBuildSlug}</strong>. Complete your contact details and we will confirm availability.
          </div>
        ) : null}

        <section className="rounded-2xl border border-subtle bg-surface p-5">
          <h2 className="mb-3 text-lg font-semibold">Build steps</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="text-sm">
              Budget
              <select className="mt-1 w-full rounded-md border border-subtle bg-panel p-2" value={selection.budgetId} onChange={(e) => updateSelection("budgetId", e.target.value)}>
                {budgetOptions.map((item) => (
                  <option key={item.id} value={item.id}>{item.label}</option>
                ))}
              </select>
            </label>
            <label className="text-sm">
              Use case
              <select className="mt-1 w-full rounded-md border border-subtle bg-panel p-2" value={selection.useCase} onChange={(e) => updateSelection("useCase", e.target.value as UseCase | "")}>
                <option value="">Select use case</option>
                <option value="gaming">Gaming</option>
                <option value="creator">Creator</option>
                <option value="office">Office</option>
              </select>
            </label>
            <label className="text-sm">
              CPU
              <select className="mt-1 w-full rounded-md border border-subtle bg-panel p-2" value={selection.cpuId} onChange={(e) => updateSelection("cpuId", e.target.value)}>
                <option value="">Select CPU</option>
                {filteredCpus.map((item) => (
                  <option key={item.id} value={item.id}>{item.name} · {formatCad(item.priceCad)}</option>
                ))}
              </select>
            </label>
            <label className="text-sm">
              GPU
              <select className="mt-1 w-full rounded-md border border-subtle bg-panel p-2" value={selection.gpuId} onChange={(e) => updateSelection("gpuId", e.target.value)}>
                <option value="">Select GPU</option>
                {filteredGpus.map((item) => (
                  <option key={item.id} value={item.id}>{item.name} · {formatCad(item.priceCad)}</option>
                ))}
              </select>
            </label>
            <label className="text-sm">
              RAM
              <select className="mt-1 w-full rounded-md border border-subtle bg-panel p-2" value={selection.ramId} onChange={(e) => updateSelection("ramId", e.target.value)}>
                <option value="">Select RAM</option>
                {ramOptions.map((item) => (
                  <option key={item.id} value={item.id}>{item.name} · {formatCad(item.priceCad)}</option>
                ))}
              </select>
            </label>
            <label className="text-sm">
              Storage
              <select className="mt-1 w-full rounded-md border border-subtle bg-panel p-2" value={selection.storageId} onChange={(e) => updateSelection("storageId", e.target.value)}>
                <option value="">Select storage</option>
                {storageOptions.map((item) => (
                  <option key={item.id} value={item.id}>{item.name} · {formatCad(item.priceCad)}</option>
                ))}
              </select>
            </label>
            <label className="text-sm md:col-span-2">
              Case + PSU
              <select className="mt-1 w-full rounded-md border border-subtle bg-panel p-2" value={selection.caseId} onChange={(e) => updateSelection("caseId", e.target.value)}>
                <option value="">Select case</option>
                {caseOptions.map((item) => (
                  <option key={item.id} value={item.id}>{item.name} · {item.includedPsuWatts}W PSU · {formatCad(item.priceCad)}</option>
                ))}
              </select>
            </label>
          </div>
        </section>

        <section className="rounded-2xl border border-subtle bg-surface p-5">
          <h2 className="mb-3 text-lg font-semibold">Extras</h2>
          <div className="grid gap-2 md:grid-cols-2">
            {extrasOptions.map((extra) => {
              const checked = selection.extraIds.includes(extra.id);
              return (
                <label key={extra.id} className="flex items-center justify-between rounded-lg border border-subtle bg-panel p-3 text-sm">
                  <span>{extra.name}</span>
                  <span className="flex items-center gap-2">
                    {formatCad(extra.priceCad)}
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => {
                        updateSelection(
                          "extraIds",
                          checked ? selection.extraIds.filter((id) => id !== extra.id) : [...selection.extraIds, extra.id],
                        );
                      }}
                    />
                  </span>
                </label>
              );
            })}
          </div>
        </section>

        <section className="rounded-2xl border border-subtle bg-surface p-5">
          <h2 className="mb-3 text-lg font-semibold">Send me this quote</h2>
          <div className="grid gap-3 md:grid-cols-2">
            <label className="text-sm">
              <span className="mb-1 block text-muted">Name</span>
              <input value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-md border border-subtle bg-panel p-2" />
            </label>
            <label className="text-sm">
              <span className="mb-1 block text-muted">Email</span>
              <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" className="w-full rounded-md border border-subtle bg-panel p-2" />
            </label>
            <label className="text-sm md:col-span-2">
              <span className="mb-1 block text-muted">Build notes</span>
              <textarea value={notes} onChange={(e) => setNotes(e.target.value)} className="w-full rounded-md border border-subtle bg-panel p-2" rows={4} />
            </label>
            <input
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              name="company_site"
              className="pointer-events-none absolute left-[-9999px] top-auto h-px w-px overflow-hidden"
              aria-hidden="true"
            />
          </div>
          <button
            type="button"
            onClick={submitQuote}
            className="mt-4 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-ink"
            disabled={submitState === "loading"}
          >
            {submitState === "loading" ? "Sending..." : initialBuildSlug ? "Reserve this build" : "Send me this quote"}
          </button>
          {submitState === "success" ? <p className="mt-2 text-sm text-green-300">Thanks! We sent your quote request to our build desk.</p> : null}
          {submitState === "error" ? <p className="mt-2 text-sm text-red-300">Could not send right now. Please try again.</p> : null}
        </section>
      </div>

      <aside className="top-24 h-fit rounded-2xl border border-subtle bg-surface p-5 lg:sticky">
        <h2 className="text-lg font-semibold">Running total</h2>
        <p className="mt-2 text-3xl font-semibold text-accent">{formatCad(total)}</p>
        <p className="mt-1 text-xs text-muted">Taxes calculated at invoice time.</p>

        <ul className="mt-4 space-y-2 text-sm text-muted">
          <li>CPU: {details.cpu?.name ?? "—"}</li>
          <li>GPU: {details.gpu?.name ?? "—"}</li>
          <li>Motherboard: {details.motherboard?.name ?? "Auto-selected"}</li>
          <li>RAM: {details.ram?.name ?? "—"}</li>
          <li>Storage: {details.storage?.name ?? "—"}</li>
          <li>Case: {details.chosenCase?.name ?? "—"}</li>
        </ul>

        <div className="mt-4 rounded-lg border border-subtle bg-panel p-3 text-sm">
          <p className="font-medium">Compatibility check</p>
          {compatibility.isCompatible ? (
            <p className="mt-1 text-green-300">Looks good: socket, PSU headroom, and GPU clearance pass.</p>
          ) : (
            <ul className="mt-1 list-disc pl-4 text-red-300">
              {compatibility.issues.map((issue) => (
                <li key={issue}>{issue}</li>
              ))}
            </ul>
          )}
        </div>
      </aside>
    </div>
  );
}
