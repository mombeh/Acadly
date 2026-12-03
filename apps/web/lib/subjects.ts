import { api } from './api';
import type {
  CreateSubjectInput,
  Subject,
  SubjectListParams,
  UpdateSubjectInput,
} from '../types/subject';

export const subjectsApi = {
  list: (params: SubjectListParams = {}, signal?: AbortSignal) => {
    const searchParams = new URLSearchParams();

    if (params.search) {
      searchParams.set('search', params.search);
    }

    const query = searchParams.toString();

    return api.get<Subject[]>(
      query ? `/subjects?${query}` : '/subjects',
      signal,
    );
  },
  get: (id: string) => api.get<Subject>(`/subjects/${id}`),
  create: (input: CreateSubjectInput) => api.post<Subject>('/subjects', input),
  update: (id: string, input: UpdateSubjectInput) =>
    api.patch<Subject>(`/subjects/${id}`, input),
  remove: (id: string) => api.delete(`/subjects/${id}`),
};
