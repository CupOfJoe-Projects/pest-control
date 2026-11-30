import { z } from "zod";

// A page loaded before the first and last name boxes existed still sends one
// "name". Split it so those leads are not turned away.
function splitName(input: unknown) {
  if (!input || typeof input !== "object") return input;
  const data = input as Record<string, unknown>;
  if (typeof data.name !== "string" || data.firstName !== undefined) return data;
  const [firstName = "", ...rest] = data.name.trim().split(/\s+/);
  return { ...data, firstName, lastName: rest.join(" ") };
}

export const quoteSchema = z.preprocess(splitName, z.object({
  // Both forms ask for a first and last name, so they reach the GHL contact card.
  firstName: z.string().trim().min(1, "Please enter your first name.").max(50),
  lastName: z.string().trim().min(1, "Please enter your last name.").max(50),
  phone: z
    .string()
    .trim()
    .refine((v) => v.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "").length === 10, {
      message: "Please enter a 10 digit phone number.",
    }),
  pest: z.string().trim().min(1, "Please pick a pest, or choose Not sure.").max(60),
  zip: z
    .string()
    .trim()
    .regex(/^\d{5}$/, "Please enter a 5 digit ZIP code."),
  message: z.string().trim().max(2000).optional().default(""),
  plan: z.enum(["one-time", "quarterly", "commercial"]).optional(),
  source: z.enum(["hero", "form"]).optional().default("form"),
  /** Priced service they asked about, from a coupon button. */
  service: z.string().trim().max(100).optional().default(""),
  /** Page the lead came from, e.g. /pests/termites. */
  page: z.string().trim().max(200).optional().default(""),
  // Honeypot. Real people never see or fill this field.
  company: z.string().max(0).optional().default(""),
}));

export type QuoteInput = z.infer<typeof quoteSchema>;
