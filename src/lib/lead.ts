import { z } from "zod";

export const leadSchema = z.object({
  name: z.string().trim().min(2).max(120),
  phone: z
    .string()
    .trim()
    .min(6)
    .max(30)
    .regex(/^[0-9+\-()\s]+$/, "invalid phone"),
  businessType: z.string().trim().max(120).optional().default(""),
  message: z.string().trim().max(2000).optional().default(""),
  locale: z.enum(["th", "en"]).default("th"),
  // Honeypot — a real user leaves this empty; the route silently drops non-empty
  // values. NOT constrained here so a filled field still parses (see route.ts).
  company: z.string().max(200).optional().default(""),
});

export type LeadInput = z.infer<typeof leadSchema>;
