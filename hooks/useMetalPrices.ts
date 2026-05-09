import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import NetInfo from '@react-native-community/netinfo';
import { fetchLivePricesMock, MetalPricesResponse } from '../services/api';
import { useMetalStore } from '../store/metalStore';

export const useMetalPrices = () => {
  const setPrices = useMetalStore((state) => state.setPrices);
  const setOffline = useMetalStore((state) => state.setOffline);

  // Monitor network status
  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      setOffline(!(state.isConnected && state.isInternetReachable !== false));
    });

    return () => unsubscribe();
  }, [setOffline]);

  const query = useQuery<MetalPricesResponse>({
    queryKey: ['metalPricesLive'],
    queryFn: async () => {
      const data = await fetchLivePricesMock();
      // Sync fetched data to global store
      setPrices(data);
      return data;
    },
    refetchInterval: 5000, // Refresh every 5 seconds
    retry: 3, // Retry handling
    retryDelay: 1000,
    staleTime: 4000, // Consider data stale slightly before refetch
  });

  return query;
};
