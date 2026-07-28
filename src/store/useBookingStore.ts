import { create } from 'zustand';

export type StationType = 'pc' | 'ps5' | 'vr' | 'racing' | 'squad' | 'pool';

export interface BookingState {
  step: number;
  stationType: StationType;
  date: string;
  timeSlot: string;
  durationHours: number;
  playerCount: number;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  planId?: string;
  
  // Actions
  setStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  setStationType: (type: StationType) => void;
  setDate: (date: string) => void;
  setTimeSlot: (slot: string) => void;
  setDurationHours: (hours: number) => void;
  setPlayerCount: (count: number) => void;
  setCustomerDetails: (details: { name: string; phone: string; email: string }) => void;
  setPreselectedPlan: (planId: string, stationType?: StationType) => void;
  resetBooking: () => void;
}

const getTodayString = () => new Date().toISOString().split('T')[0];

export const useBookingStore = create<BookingState>((set) => ({
  step: 1,
  stationType: 'pc',
  date: getTodayString(),
  timeSlot: '18:00',
  durationHours: 2,
  playerCount: 1,
  customerName: '',
  customerPhone: '',
  customerEmail: '',

  setStep: (step) => set({ step }),
  nextStep: () => set((state) => ({ step: Math.min(state.step + 1, 5) })),
  prevStep: () => set((state) => ({ step: Math.max(state.step - 1, 1) })),

  setStationType: (stationType) => set({ stationType }),
  setDate: (date) => set({ date }),
  setTimeSlot: (timeSlot) => set({ timeSlot }),
  setDurationHours: (durationHours) => set({ durationHours }),
  setPlayerCount: (playerCount) => set({ playerCount }),
  setCustomerDetails: ({ name, phone, email }) => set({
    customerName: name,
    customerPhone: phone,
    customerEmail: email,
  }),
  setPreselectedPlan: (planId, stationType = 'pc') => set({
    planId,
    stationType,
    step: 1
  }),
  resetBooking: () => set({
    step: 1,
    stationType: 'pc',
    date: getTodayString(),
    timeSlot: '18:00',
    durationHours: 2,
    playerCount: 1,
    customerName: '',
    customerPhone: '',
    customerEmail: '',
    planId: undefined
  })
}));
