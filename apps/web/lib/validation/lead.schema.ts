import { z } from "zod";

export const leadSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  phone: z.string().regex(/^\+?[\d\s\-()+]{7,20}$/).optional().or(z.literal("")),
  company: z.string().max(100).optional(),
  message: z.string().min(20).max(2000),
  projectType: z.string().max(100).optional(),
  budget: z.string().max(50).optional(),
});

export type LeadInput = z.infer<typeof leadSchema>;
