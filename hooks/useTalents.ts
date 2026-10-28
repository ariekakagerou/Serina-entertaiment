import { useQuery } from '@tanstack/react-query';
import { api } from '@/services/api';

export const useTalents = () => {
  return useQuery({
    queryKey: ['talents'],
    queryFn: () => api.talents.getAll(),
  });
};

export const useTalent = (id: string) => {
  return useQuery({
    queryKey: ['talents', id],
    queryFn: () => api.talents.getById(id),
    enabled: !!id,
  });
};
