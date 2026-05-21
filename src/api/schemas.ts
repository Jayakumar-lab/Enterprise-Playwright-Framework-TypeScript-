import { z } from 'zod';

export const HealthResponseSchema = z.object({
  status: z.string().optional(),
  ok: z.boolean().optional()
});

export type HealthResponse = z.infer<typeof HealthResponseSchema>;

