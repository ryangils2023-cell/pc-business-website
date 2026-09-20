import { NextResponse } from "next/server";
import { Resend } from "resend";

import { quoteSchema } from "@/lib/validation";

export async function POST(request: Request) {
  const json = await request.json();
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

  const lines = [
    `Type: ${payload.kind}`,
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    payload.buildSlug ? `Build: ${payload.buildSlug}` : "",
    payload.total ? `Total: CAD ${payload.total}` : "",
    payload.compatibility ? `Compatible: ${payload.compatibility.isCompatible ? "yes" : "no"}` : "",
    payload.compatibility?.issues.length ? `Issues: ${payload.compatibility.issues.join(" | ")}` : "",
    payload.notes ? `Notes: ${payload.notes}` : "",
    payload.selection ? `Selection: ${JSON.stringify(payload.selection, null, 2)}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  await resend.emails.send({
    from,
    to,
    replyTo: payload.email,
    subject: `New ${payload.kind} request from ${payload.name}`,
    text: lines,
  });

  return NextResponse.json({ ok: true });
}
