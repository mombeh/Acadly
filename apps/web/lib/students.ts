import { api } from './api';
import type {
  CreateStudentInput,
  Student,
  StudentListParams,
  StudentListResponse,
  UpdateStudentInput,
} from '../types/student';

export const studentsApi = {
  list: (params: StudentListParams = {}, signal?: AbortSignal) => {
    const searchParams = new URLSearchParams();

    if (params.search) {
      searchParams.set('search', params.search);
    }

    if (params.classId) {
      searchParams.set('classId', params.classId);
    }

    if (params.academicYearId) {
      searchParams.set('academicYearId', params.academicYearId);
    }

    if (params.page !== undefined) {
      searchParams.set('page', String(params.page));
    }

    if (params.limit !== undefined) {
      searchParams.set('limit', String(params.limit));
    }

    const query = searchParams.toString();

    return api.get<StudentListResponse>(
      query ? `/students?${query}` : '/students',
      signal,
    );
  },

  get: (id: string) => api.get<Student>(`/students/${id}`),

  create: (input: CreateStudentInput) => api.post<Student>('/students', input),

  update: (id: string, input: UpdateStudentInput) =>
    api.patch<Student>(`/students/${id}`, input),

  remove: (id: string) => api.delete(`/students/${id}`),
};
