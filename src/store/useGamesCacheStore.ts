import { create } from 'zustand';
import { RAWGGame, RAWGResponse } from '../types/rawg';

interface GamesCacheState {
  cache: Record<string, RAWGResponse<RAWGGame>>;
  getCache: (key: string) => RAWGResponse<RAWGGame> | undefined;
  setCache: (key: string, data: RAWGResponse<RAWGGame>) => void;
}

export const useGamesCacheStore = create<GamesCacheState>((set, get) => ({
  cache: {},
  getCache: (key) => get().cache[key],
  setCache: (key, data) => set((state) => ({ cache: { ...state.cache, [key]: data } })),
}));
