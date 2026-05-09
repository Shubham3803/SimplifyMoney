import { API_ENDPOINTS } from '../constants/apiEndpoints';

export interface MetalData {
  price: number;
  change: number;
  changePercent: number;
  currency: string;
  unit: string;
  dayHigh: number;
  dayLow: number;
  lastUpdated: number;
}

export type MetalPricesResponse = Record<string, MetalData>;

// Base values to start the simulation
let currentPrices = {
  gold: 7102.35,
  silver: 89.25,
  platinum: 2500.50,
};

const dayHighLow = {
  gold: { high: 7200, low: 7000 },
  silver: { high: 95, low: 85 },
  platinum: { high: 2600, low: 2400 },
};

// Simulated mock fetch function
export const fetchLivePricesMock = async (): Promise<MetalPricesResponse> => {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 600));

  // Simulate 5% chance of random network failure
  if (Math.random() < 0.05) {
    throw new Error('Network Error: Failed to fetch live prices');
  }

  const now = Date.now();
  
  // Update prices randomly (-0.5% to +0.5%)
  const response: Partial<MetalPricesResponse> = {};
  
  for (const [metal, price] of Object.entries(currentPrices)) {
    const volatility = price * 0.005;
    const change = (Math.random() * volatility * 2) - volatility;
    const newPrice = price + change;
    
    // Update base price for next tick
    currentPrices[metal as keyof typeof currentPrices] = newPrice;
    
    // Calculate 24h mock stats
    const openPrice = price; // Simulating that the previous price was "open" for simplicity in demo
    const actualChange = newPrice - openPrice;
    const changePercent = (actualChange / openPrice) * 100;
    
    // Adjust high/low if broken
    if (newPrice > dayHighLow[metal as keyof typeof dayHighLow].high) {
        dayHighLow[metal as keyof typeof dayHighLow].high = newPrice;
    }
    if (newPrice < dayHighLow[metal as keyof typeof dayHighLow].low) {
        dayHighLow[metal as keyof typeof dayHighLow].low = newPrice;
    }

    response[metal] = {
      price: newPrice,
      change: actualChange,
      changePercent: changePercent,
      currency: 'INR',
      unit: 'gram',
      dayHigh: dayHighLow[metal as keyof typeof dayHighLow].high,
      dayLow: dayHighLow[metal as keyof typeof dayHighLow].low,
      lastUpdated: now,
    };
  }

  return response as MetalPricesResponse;
};
