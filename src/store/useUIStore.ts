import { create } from 'zustand';

export interface Toast {
  id: string;
  message: string;
  type?: 'success' | 'error' | 'info';
}

export interface UIState {
  toasts: Toast[];
  tournamentModalOpen: boolean;
  activeTournamentName: string;
  addToast: (message: string, type?: 'success' | 'error' | 'info') => void;
  removeToast: (id: string) => void;
  openTournamentModal: (tournamentName: string) => void;
  closeTournamentModal: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  toasts: [],
  tournamentModalOpen: false,
  activeTournamentName: '',

  addToast: (message, type = 'info') => {
    const id = Math.random().toString(36).substring(2, 9);
    set((state) => ({ toasts: [...state.toasts, { id, message, type }] }));
    setTimeout(() => {
      set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) }));
    }, 4000);
  },

  removeToast: (id) => set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),

  openTournamentModal: (tournamentName) => set({ tournamentModalOpen: true, activeTournamentName: tournamentName }),
  closeTournamentModal: () => set({ tournamentModalOpen: false, activeTournamentName: '' })
}));
