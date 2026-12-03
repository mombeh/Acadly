import { api } from './api';
import type {
  AcademicYear,
  AcademicYearListParams,
  CreateAcademicYearInput,
  UpdateAcademicYearInput,
} from '../types/academic-year';

export const academicYearsApi = {
  list: (params: AcademicYearListParams = {}, signal?: AbortSignal) => {
    const searchParams = new URLSearchParams();

    if (params.search) {
      searchParams.set('search', params.search);
    }

    const query = searchParams.toString();

    return api.get<AcademicYear[]>(
      query ? `/academic-years?${query}` : '/academic-years',
      signal,
    );
  },
  get: (id: string) => api.get<AcademicYear>(`/academic-years/${id}`),
  create: (input: CreateAcademicYearInput) =>
    api.post<AcademicYear>('/academic-years', input),
  update: (id: string, input: UpdateAcademicYearInput) =>
    api.patch<AcademicYear>(`/academic-years/${id}`, input),
  remove: (id: string) => api.delete(`/academic-years/${id}`),
  activate: (id: string) =>
    api.patch<AcademicYear>(`/academic-years/${id}/activate`),
};
