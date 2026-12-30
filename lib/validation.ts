import { z } from "zod";

export const CONSENT_TEXT_VERSION = "v1";

export const ratingSchema = z.object({
  stars: z.coerce.number().int().min(1).max(5),
  comment: z.string().trim().max(1000).optional().or(z.literal("")),
  displayName: z.string().trim().max(80).optional().or(z.literal("")),
  email: z.string().trim().email().max(254).optional().or(z.literal("")),
  referenceId: z.string().trim().max(64).optional().or(z.literal("")),
  consent: z.literal(true, {
    error: "Please agree to continue.",
  }),
  publicConsent: z.boolean().default(false),
  website: z.string().max(0).optional(),
});

export type RatingInput = z.infer<typeof ratingSchema>;
