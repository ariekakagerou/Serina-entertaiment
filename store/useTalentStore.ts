import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Talent } from '@/types';

interface TalentState {
  talents: Talent[];
  setTalents: (talents: Talent[]) => void;
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
  shortlist: Talent[];
  toggleShortlist: (talent: Talent) => void;
  removeFromShortlist: (id: string) => void;
  clearShortlist: () => void;
  isDrawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
}

export const useTalentStore = create<TalentState>()(
  persist(
    (set, get) => ({
      talents: [],
      setTalents: (talents) => set({ talents }),
      isLoading: false,
      setIsLoading: (loading) => set({ isLoading: loading }),
      shortlist: [],
      toggleShortlist: (talent) => {
        const exists = get().shortlist.some((item) => item.id === talent.id);
        set({
          shortlist: exists
            ? get().shortlist.filter((item) => item.id !== talent.id)
            : [...get().shortlist, talent],
        });
      },
      removeFromShortlist: (id) =>
        set({
          shortlist: get().shortlist.filter((item) => item.id !== id),
        }),
      clearShortlist: () => set({ shortlist: [] }),
      isDrawerOpen: false,
      setDrawerOpen: (open) => set({ isDrawerOpen: open }),
    }),
    {
      name: 'serina-casting-shortlist',
      partialize: (state) => ({ shortlist: state.shortlist }),
    }
  )
);
