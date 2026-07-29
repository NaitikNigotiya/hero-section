import { create } from 'zustand';
import { IGDBGame, IGDBSearchResponse } from '../types/igdb';

interface GamesCacheState {
  cache: Record<string, IGDBSearchResponse>;
  getCache: (key: string) => IGDBSearchResponse | undefined;
  setCache: (key: string, data: IGDBSearchResponse) => void;
}

export const useGamesCacheStore = create<GamesCacheState>((set, get) => ({
  cache: {},
  getCache: (key) => get().cache[key],
  setCache: (key, data) => set((state) => ({ cache: { ...state.cache, [key]: data } })),
}));
