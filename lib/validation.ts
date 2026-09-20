import { z } from "zod";

export const quoteSchema = z.object({
  kind: z.enum(["custom", "reserve", "contact"]),
  name: z.string().min(2),
  email: z.email(),
  notes: z.string().max(2000).optional().default(""),
  honeypot: z.string().max(0).optional().default(""),
  buildSlug: z.string().optional(),
  selection: z.unknown().optional(),
  total: z.number().optional(),
  compatibility: z
    .object({
      isCompatible: z.boolean(),
      issues: z.array(z.string()),
    })
    .optional(),
});

export type QuotePayload = z.infer<typeof quoteSchema>;
