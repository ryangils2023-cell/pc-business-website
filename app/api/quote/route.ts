import { NextResponse } from "next/server";
import { Resend } from "resend";

import { calculateConfigPrice, checkCompatibility } from "@/lib/configurator";
import { quoteSchema } from "@/lib/validation";

export async function POST(request: Request) {
  let json: unknown;

  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = quoteSchema.safeParse(json);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const payload = parsed.data;

  if (payload.honeypot) {
    return NextResponse.json({ ok: true });
  }

  const key = process.env.RESEND_API_KEY;
  const from = process.env.QUOTE_FROM_EMAIL;
  const to = process.env.QUOTE_TO_EMAIL;

  if (!key || !from || !to) {
    return NextResponse.json({ error: "Email service not configured." }, { status: 500 });
  }

  const resend = new Resend(key);

  const lines = [`Type: ${payload.kind}`, `Name: ${payload.name}`, `Email: ${payload.email}`, payload.notes ? `Notes: ${payload.notes}` : ""];

  if (payload.kind === "reserve") {
    lines.push(`Build: ${payload.buildSlug}`);
  }

  if (payload.kind === "custom") {
    const derivedTotal = calculateConfigPrice(payload.selection);
    const derivedCompatibility = checkCompatibility(payload.selection);

    lines.push(payload.buildSlug ? `Build: ${payload.buildSlug}` : "");
    lines.push(`Total: CAD ${derivedTotal}`);
    lines.push(`Compatible: ${derivedCompatibility.isCompatible ? "yes" : "no"}`);
    if (derivedCompatibility.issues.length) {
      lines.push(`Issues: ${derivedCompatibility.issues.join(" | ")}`);
    }
    lines.push(`Selection: ${JSON.stringify(payload.selection, null, 2)}`);
  }

  try {
    await resend.emails.send({
      from,
      to,
      replyTo: payload.email,
      subject: `New ${payload.kind} request from ${payload.name}`,
      text: lines.filter(Boolean).join("\n"),
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Could not send quote email." }, { status: 502 });
  }
}
