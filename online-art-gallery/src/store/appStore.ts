import { create } from 'zustand';

interface AppState {
  isArtistMode: boolean;
  toggleArtistMode: () => void;
  setArtistMode: (mode: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
  isArtistMode: false,
  toggleArtistMode: () => set((state) => ({ isArtistMode: !state.isArtistMode })),
  setArtistMode: (mode) => set({ isArtistMode: mode }),
}));
