import type { SchoolClass } from './class';

export interface Student {
  id: string;
  studentNumber: string;
  firstName: string;
  lastName: string;
  classId: string;
  createdAt: string;
  updatedAt: string;
  class: SchoolClass;
}

export interface StudentListMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface StudentListResponse {
  data: Student[];
  meta: StudentListMeta;
}

export interface StudentListParams {
  search?: string;
  classId?: string;
  academicYearId?: string;
  page?: number;
  limit?: number;
}

export interface CreateStudentInput {
  studentNumber: string;
  firstName: string;
  lastName: string;
  classId: string;
}

export type UpdateStudentInput = Partial<CreateStudentInput>;
