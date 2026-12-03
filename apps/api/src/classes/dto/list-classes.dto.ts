import { z } from 'zod';

export const listClassesQuerySchema = z.object({
  search: z.string().trim().optional(),
});

export type ListClassesQueryDto = z.infer<typeof listClassesQuerySchema>;
