import { create } from 'zustand';

export interface Transaction {
  id: string;
  type: 'buy' | 'sell';
  grams: number;
  amount: number;
  date: number;
}

interface GoldStore {
  goldBalanceGrams: number;
  goldBalanceInr: number; // For demo purposes, we might calculate this dynamically based on live price
  transactions: Transaction[];
  currentOrder: {
    amount: number;
    grams: number;
  } | null;
  
  setOrder: (amount: number, grams: number) => void;
  clearOrder: () => void;
  addTransaction: (transaction: Transaction) => void;
}

export const useGoldStore = create<GoldStore>((set) => ({
  goldBalanceGrams: 2.024,
  goldBalanceInr: 12650.30, // Initial mock balance from screen 1
  transactions: [],
  currentOrder: null,

  setOrder: (amount, grams) => set({ currentOrder: { amount, grams } }),
  clearOrder: () => set({ currentOrder: null }),
  addTransaction: (transaction) => set((state) => {
    const newGrams = state.goldBalanceGrams + (transaction.type === 'buy' ? transaction.grams : -transaction.grams);
    // For a real app, INR balance would be calculated off live price, but we just mock update it here
    const newInr = state.goldBalanceInr + (transaction.type === 'buy' ? transaction.amount : -transaction.amount);
    return {
      goldBalanceGrams: newGrams,
      goldBalanceInr: newInr,
      transactions: [transaction, ...state.transactions]
    };
  }),
}));
