import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ChevronLeft, Bell, Coins, Shield, Truck, ChevronRight, TrendingUp } from 'lucide-react-native';
import { LineChart } from 'react-native-wagmi-charts';

import { COLORS, SPACING } from '../../constants/theme';
import { PrimaryButton } from '../../components/PrimaryButton';
import { useGoldStore } from '../../store/goldStore';
import { useMetalPrices } from '../../hooks/useMetalPrices';

const sparklineData = [
  { timestamp: 1, value: 7000 },
  { timestamp: 2, value: 7050 },
  { timestamp: 3, value: 7020 },
  { timestamp: 4, value: 7080 },
  { timestamp: 5, value: 7102.35 },
];

export default function GoldScreen() {
  const router = useRouter();
  const { goldBalanceGrams, goldBalanceInr } = useGoldStore();
  const { data: metalPrices } = useMetalPrices();
  
  const goldPrice = metalPrices?.gold?.price || 7102.35;
  const goldChange = metalPrices?.gold?.changePercent || 0.50;

  return (
    <View style={styles.container}>
      {/* Top Green Area */}
      <View style={styles.topSection}>
        <SafeAreaView edges={['top']} />
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.iconBtn}>
            <ChevronLeft size={28} color="#fff" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn}>
            <Bell size={24} color="#fff" />
          </TouchableOpacity>
        </View>
        <View style={styles.heroTextContainer}>
          <Text style={styles.heroTitle}>Digital Gold</Text>
          <Text style={styles.heroSubtitle}>24K 99.99% Pure Gold</Text>
        </View>
        {/* Placeholder for gold bars illustration */}
        <View style={styles.illustrationPlaceholder}>
           <Coins size={64} color={COLORS.gold} />
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Live Gold Price Card */}
        <View style={styles.livePriceCard}>
          <Text style={styles.cardLabel}>Live Gold Price</Text>
          <View style={styles.priceRow}>
            <View>
              <Text style={styles.priceValue}>₹{goldPrice.toFixed(2)} <Text style={styles.perGram}>/ gram</Text></Text>
              <Text style={styles.priceChange}>+{((goldPrice * goldChange) / 100).toFixed(2)} ({goldChange.toFixed(2)}%)</Text>
            </View>
            <View style={styles.chartContainer}>
              <LineChart.Provider data={sparklineData}>
                <LineChart height={40} width={80}>
                  <LineChart.Path color={COLORS.success} width={2} />
                </LineChart>
              </LineChart.Provider>
            </View>
          </View>
        </View>

        {/* Features Row */}
        <View style={styles.featuresRow}>
          <View style={styles.featureItem}>
            <View style={styles.featureIcon}>
              <Coins size={20} color={COLORS.primary} />
            </View>
            <Text style={styles.featureText}>24K{'\n'}Pure Gold</Text>
          </View>
          <View style={styles.featureItem}>
            <View style={styles.featureIcon}>
              <Shield size={20} color={COLORS.primary} />
            </View>
            <Text style={styles.featureText}>Secure{'\n'}Storage</Text>
          </View>
          <View style={styles.featureItem}>
            <View style={styles.featureIcon}>
              <Truck size={20} color={COLORS.primary} />
            </View>
            <Text style={styles.featureText}>Instant{'\n'}Delivery</Text>
          </View>
        </View>

        {/* Your Gold Balance */}
        <TouchableOpacity style={styles.balanceCard}>
          <View>
            <Text style={styles.cardLabel}>Your Gold Balance</Text>
            <Text style={styles.balanceGrams}>{goldBalanceGrams.toFixed(3)} g</Text>
            <Text style={styles.balanceInr}>₹{goldBalanceInr.toFixed(2)}</Text>
          </View>
          <ChevronRight size={24} color={COLORS.textSecondary} />
        </TouchableOpacity>
      </ScrollView>

      {/* Bottom Fixed Area */}
      <View style={styles.bottomBar}>
        <PrimaryButton title="Buy Gold" onPress={() => router.push('/gold/buy')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  topSection: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.md,
    paddingBottom: 40,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
  },
  iconBtn: {
    padding: SPACING.xs,
  },
  heroTextContainer: {
    marginTop: SPACING.md,
    marginBottom: SPACING.xl,
  },
  heroTitle: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
  },
  heroSubtitle: {
    color: '#e2e8f0',
    fontSize: 16,
    marginTop: 4,
  },
  illustrationPlaceholder: {
    position: 'absolute',
    bottom: -20,
    right: 20,
    opacity: 0.8,
  },
  scrollContent: {
    padding: SPACING.md,
    paddingBottom: 100, // Space for bottom bar
  },
  livePriceCard: {
    backgroundColor: COLORS.surface,
    padding: SPACING.md,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginTop: -30, // Overlap the green header
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  cardLabel: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginBottom: SPACING.sm,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  priceValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  perGram: {
    fontSize: 14,
    fontWeight: 'normal',
    color: COLORS.textSecondary,
  },
  priceChange: {
    fontSize: 14,
    color: COLORS.success,
    fontWeight: '600',
    marginTop: 4,
  },
  chartContainer: {
    marginBottom: 4,
  },
  featuresRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: SPACING.lg,
  },
  featureItem: {
    alignItems: 'center',
    flex: 1,
  },
  featureIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: COLORS.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  featureText: {
    fontSize: 12,
    color: COLORS.text,
    textAlign: 'center',
    fontWeight: '500',
  },
  balanceCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    padding: SPACING.md,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  balanceGrams: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 4,
  },
  balanceInr: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: SPACING.md,
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
});
