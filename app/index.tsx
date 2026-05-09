import React, { useCallback } from 'react';
import { View, StyleSheet, ScrollView, RefreshControl, ActivityIndicator, Text } from 'react-native';
import { Header } from '../components/Header';
import { MetalCard } from '../components/MetalCard';
import { useMetalRates } from '../hooks/useMetalRates';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

// Helper to generate a realistic mock sparkline trace centered around the real price
const generateSparkline = (currentPrice: number) => {
  let prev = currentPrice * 0.99;
  const data = [];
  for (let i = 0; i < 15; i++) {
    const val = prev + (Math.random() * (currentPrice * 0.01) - (currentPrice * 0.005));
    data.push({ timestamp: i, value: val });
    prev = val;
  }
  data.push({ timestamp: 15, value: currentPrice });
  return data;
};

export default function Index() {
  const { data, isLoading, isError, refetch, isRefetching } = useMetalRates();

  const onRefresh = useCallback(() => {
    refetch();
  }, [refetch]);

  if (isLoading && !data) {
    return (
      <View style={[styles.container, styles.centered]}>
        <ActivityIndicator size="large" color="#4ade80" />
      </View>
    );
  }

  if (isError || !data) {
    return (
      <View style={[styles.container, styles.centered]}>
        <Text style={styles.errorText}>Failed to load metal rates</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl 
            refreshing={isRefetching} 
            onRefresh={onRefresh} 
            tintColor="#4ade80"
          />
        }
      >
        <Header marketOpen={data.marketOpen} />
        
        <MetalCard
          title="Gold (24K)"
          price={data.gold24k}
          changePercent={0.45} // Static mock for visual effect since real api spot doesnt return history/change
          historyData={generateSparkline(data.gold24k)}
        />
        <MetalCard
          title="Gold (22K)"
          price={data.gold22k}
          changePercent={0.38}
          historyData={generateSparkline(data.gold22k)}
        />
        <MetalCard
          title="Silver"
          price={data.silver}
          changePercent={-0.12}
          historyData={generateSparkline(data.silver)}
        />
        <MetalCard
          title="Platinum"
          price={data.platinum}
          changePercent={1.12}
          historyData={generateSparkline(data.platinum)}
        />
        <MetalCard
          title="Palladium"
          price={data.palladium}
          changePercent={-0.85}
          historyData={generateSparkline(data.palladium)}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
  centered: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  errorText: {
    color: '#f87171',
    fontSize: 16,
  }
});
