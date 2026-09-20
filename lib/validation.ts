import { z } from "zod";

const selectionSchema = z.object({
  budgetId: z.string(),
  useCase: z.enum(["gaming", "creator", "office", ""]),
  cpuId: z.string(),
  gpuId: z.string(),
  ramId: z.string(),
  storageId: z.string(),
  caseId: z.string(),
  extraIds: z.array(z.string()),
});

const baseSchema = z.object({
  name: z.string().min(2),
  email: z.email(),
  notes: z.string().max(2000).optional().default(""),
  honeypot: z.string().optional().default(""),
});

export const quoteSchema = z.discriminatedUnion("kind", [
  baseSchema.extend({
    kind: z.literal("contact"),
  }),
  baseSchema.extend({
    kind: z.literal("reserve"),
    buildSlug: z.string().min(1),
  }),
  baseSchema.extend({
    kind: z.literal("custom"),
    buildSlug: z.string().optional(),
    selection: selectionSchema,
    total: z.number().optional(),
    compatibility: z
      .object({
        isCompatible: z.boolean(),
        issues: z.array(z.string()),
      })
      .optional(),
  }),
]);

export type QuotePayload = z.infer<typeof quoteSchema>;
