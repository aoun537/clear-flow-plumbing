import { z } from "zod";

/**
 * Validation for the public quote/booking form.
 *
 * `serviceType` is a free string rather than a hardcoded enum so it stays in
 * sync with whatever services you list in src/config/content.ts — the form
 * constrains the options in the UI, this just sanity-checks the payload.
 */
export const leadSubmissionSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number")
    .max(25)
    // Digits, spaces and the usual phone punctuation only.
    .regex(/^[\d\s()+-]+$/, "Please enter a valid phone number"),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email")
    .max(200)
    .optional()
    .or(z.literal("")),
  serviceType: z.string().trim().min(2).max(100),
  postcode: z.string().trim().min(3, "Please enter your postcode").max(12),
  message: z.string().trim().max(1000).optional().or(z.literal("")),
  preferredDate: z.string().trim().max(40).optional().or(z.literal("")),
  /** Honeypot — real users never fill this; bots usually do. */
  company: z.string().max(0).optional().or(z.literal("")),
});

export type LeadSubmission = z.infer<typeof leadSubmissionSchema>;
