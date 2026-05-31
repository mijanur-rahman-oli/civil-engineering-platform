import { z } from "zod";

export function validateRequest<T>(schema: z.ZodSchema<T>, data: unknown) {
  const result = schema.safeParse(data);
  if (!result.success) {
    return { success: false as const, errors: result.error.flatten().fieldErrors };
  }
  return { success: true as const, data: result.data };
}

export * from "./project.schema";
export * from "./lead.schema";
export * from "./auth.schema";
