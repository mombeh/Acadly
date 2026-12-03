import { z } from 'zod';

export const listStudentsQuerySchema = z.object({
  search: z.string().trim().optional(),
  classId: z.uuid('Class ID must be a valid UUID').optional(),
  academicYearId: z.uuid('Academic year ID must be a valid UUID').optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});

export type ListStudentsQueryDto = z.infer<typeof listStudentsQuerySchema>;
