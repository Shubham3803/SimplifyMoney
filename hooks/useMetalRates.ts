import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

const API_KEY = process.env.EXPO_PUBLIC_METALS_API_KEY;

export interface MetalRates {
  gold24k: number;
  gold22k: number;
  silver: number;
  platinum: number;
  palladium: number;
  timestamp: number;
  marketOpen: boolean;
}

// A generator for realistic-looking mock data, used if no API key is set.
const getMockData = (): MetalRates => {
  const baseGold = 2400 + (Math.random() * 20 - 10);
  return {
    gold24k: baseGold,
    gold22k: baseGold * 0.916,
    silver: 30 + (Math.random() * 1 - 0.5),
    platinum: 1000 + (Math.random() * 10 - 5),
    palladium: 950 + (Math.random() * 10 - 5),
    timestamp: Date.now(),
    marketOpen: true,
  };
};

const fetchMetalRates = async (): Promise<MetalRates> => {
  if (!API_KEY) {
    // console.warn('Missing EXPO_PUBLIC_METALS_API_KEY, using mock data.');
    return new Promise((resolve) => {
      setTimeout(() => resolve(getMockData()), 500);
    });
  }

  // Using a hypothetical metals API endpoint, e.g. metals.dev
  const response = await axios.get('https://api.metals.dev/v1/latest', {
    params: { api_key: API_KEY },
  });

  const { rates } = response.data.data; // e.g., {"XAU": 2400, "XAG": 30, "XPT": 1000, "XPD": 950}
  const gold = rates.XAU || 2400;
  return {
    gold24k: gold,
    gold22k: gold * 0.916, // Real 22K derived from 24K spot
    silver: rates.XAG || 30,
    platinum: rates.XPT || 1000,
    palladium: rates.XPD || 950,
    timestamp: Date.now(),
    marketOpen: true, // You could calculate based on actual market hours (e.g. NY/London closed)
  };
};

export const useMetalRates = () => {
  return useQuery({
    queryKey: ['metalRates'],
    queryFn: fetchMetalRates,
    refetchInterval: 60000, // Refresh every 60s
  });
};
