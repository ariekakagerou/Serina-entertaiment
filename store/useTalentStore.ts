import { create } from 'zustand';
import { Talent } from '@/types';

interface TalentState {
  talents: Talent[];
  setTalents: (talents: Talent[]) => void;
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
}

export const useTalentStore = create<TalentState>((set) => ({
  talents: [],
  setTalents: (talents) => set({ talents }),
  isLoading: false,
  setIsLoading: (loading) => set({ isLoading: loading }),
}));
