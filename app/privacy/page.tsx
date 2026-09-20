import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-3xl md:text-4xl">Privacy</h1>
      <div className="rounded-2xl border border-subtle bg-surface p-5 text-sm text-muted">
        <p>We only collect the contact details and build information needed to respond to quote and service requests.</p>
        <p className="mt-2">We do not sell personal information. Quote emails are stored in our service inbox for customer support follow-up.</p>
        <p className="mt-2">Contact us any time to request removal of previously submitted form data.</p>
      </div>
    </div>
  );
}
