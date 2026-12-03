import { z } from 'zod';

export const listSubjectsQuerySchema = z.object({
  search: z.string().trim().optional(),
});

export type ListSubjectsQueryDto = z.infer<typeof listSubjectsQuerySchema>;
