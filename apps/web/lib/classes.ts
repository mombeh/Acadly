import { api } from './api';
import type {
  ClassListParams,
  CreateClassInput,
  SchoolClass,
  UpdateClassInput,
} from '../types/class';

export const classesApi = {
  list: (params: ClassListParams = {}, signal?: AbortSignal) => {
    const searchParams = new URLSearchParams();

    if (params.search) {
      searchParams.set('search', params.search);
    }

    const query = searchParams.toString();

    return api.get<SchoolClass[]>(
      query ? `/classes?${query}` : '/classes',
      signal,
    );
  },
  get: (id: string) => api.get<SchoolClass>(`/classes/${id}`),
  create: (input: CreateClassInput) => api.post<SchoolClass>('/classes', input),
  update: (id: string, input: UpdateClassInput) =>
    api.patch<SchoolClass>(`/classes/${id}`, input),
  remove: (id: string) => api.delete(`/classes/${id}`),
};
