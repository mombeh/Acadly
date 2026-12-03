import { z } from 'zod';

export const listAcademicYearsQuerySchema = z.object({
  search: z.string().trim().optional(),
});

export type ListAcademicYearsQueryDto = z.infer<
  typeof listAcademicYearsQuerySchema
>;
