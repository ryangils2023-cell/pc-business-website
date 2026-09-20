import type { Metadata } from "next";

import { ContactForm } from "@/components/ContactForm";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-3">
        <h1 className="text-3xl md:text-4xl">Contact</h1>
        <p className="text-sm text-muted md:text-base">Tell us your goals and budget, and we will reply with honest recommendations.</p>
        <ul className="text-sm text-muted">
          <li>Email: <a className="underline" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></li>
          <li>Phone: <a className="underline" href="tel:+14035550199">{siteConfig.phone}</a></li>
          <li>Service area: Calgary and nearby communities</li>
        </ul>
      </div>
      <ContactForm />
    </div>
  );
}
