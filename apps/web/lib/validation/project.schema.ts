import { z } from "zod";

export const createProjectSchema = z.object({
  title: z.string().min(3).max(120),
  excerpt: z.string().min(10).max(300),
  description: z.string().min(50),
  category: z.enum(["BRIDGE", "HIGHWAY", "BUILDING", "WATER", "TUNNEL", "RAILWAY", "ENVIRONMENTAL", "OTHER"]),
  clientName: z.string().max(100).optional(),
  location: z.string().max(150).optional(),
  startDate: z.coerce.date().optional(),
  endDate: z.coerce.date().optional(),
  budget: z.number().positive().optional(),
  value: z.number().positive().optional(),
  tagIds: z.array(z.string()).max(10).optional(),
  coverImageId: z.string().optional(),
  metaTitle: z.string().max(60).optional(),
  metaDesc: z.string().max(160).optional(),
  features: z.array(z.object({ label: z.string(), value: z.string() })).max(20).optional(),
});

export const updateProjectSchema = createProjectSchema.partial().extend({
  status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]).optional(),
  featured: z.boolean().optional(),
});

export type CreateProjectInput = z.infer<typeof createProjectSchema>;
export type UpdateProjectInput = z.infer<typeof updateProjectSchema>;
