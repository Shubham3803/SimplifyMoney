import { create } from 'zustand';
import { MetalPricesResponse } from '../services/api';

interface MetalStore {
  prices: MetalPricesResponse | null;
  isOffline: boolean;
  lastUpdated: number | null;
  setPrices: (prices: MetalPricesResponse) => void;
  setOffline: (status: boolean) => void;
}

export const useMetalStore = create<MetalStore>((set) => ({
  prices: null,
  isOffline: false,
  lastUpdated: null,
  
  setPrices: (prices) => set({ 
    prices, 
    lastUpdated: Date.now(),
    isOffline: false // Reset offline status on successful fetch
  }),
  
  setOffline: (status) => set({ isOffline: status }),
}));
