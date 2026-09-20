"use client";

import { useState } from "react";

type SubmitState = "idle" | "loading" | "success" | "error";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [state, setState] = useState<SubmitState>("idle");

  async function submit() {
    setState("loading");
    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "contact", name, email, notes, honeypot }),
      });

      if (!response.ok) throw new Error("failed");
      setState("success");
    } catch {
      setState("error");
    }
  }

  return (
    <div className="space-y-3 rounded-2xl border border-subtle bg-surface p-5">
      <label className="block text-sm">
        <span className="mb-1 block text-muted">Name</span>
        <input value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-md border border-subtle bg-panel p-2" />
      </label>
      <label className="block text-sm">
        <span className="mb-1 block text-muted">Email</span>
        <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" className="w-full rounded-md border border-subtle bg-panel p-2" />
      </label>
      <label className="block text-sm">
        <span className="mb-1 block text-muted">Message</span>
        <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={5} className="w-full rounded-md border border-subtle bg-panel p-2" />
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
      <button type="button" onClick={submit} className="rounded-full bg-accent px-5 py-3 text-sm font-semibold text-ink" disabled={state === "loading"}>
        {state === "loading" ? "Sending..." : "Send message"}
      </button>
      {state === "success" ? <p className="text-sm text-green-300">Message received. We will reply soon.</p> : null}
      {state === "error" ? <p className="text-sm text-red-300">Could not send. Please retry.</p> : null}
    </div>
  );
}
