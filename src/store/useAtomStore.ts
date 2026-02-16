import { create } from 'zustand';

interface AtomState {
  protons: number;
  neutrons: number;
  quality: 'low' | 'medium' | 'high' | 'ultra';
  addProton: () => void;
  addNeutron: () => void; // Новая кнопка
  setQuality: (q: 'low' | 'medium' | 'high' | 'ultra') => void;
  reset: () => void;
}

export const useAtomStore = create<AtomState>((set) => ({
  protons: 1,
  neutrons: 1,
  quality: 'medium',
  
  addProton: () => set((state) => ({ 
    protons: Math.min(state.protons + 1, 118) // Ограничим до Оганесона
  })),

  addNeutron: () => set((state) => ({ 
    neutrons: Math.min(state.neutrons + 1, 176) 
  })),

  setQuality: (quality) => set({ quality }),
  
  reset: () => set({ protons: 1, neutrons: 1 }),
}));