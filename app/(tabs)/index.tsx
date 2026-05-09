import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { LineChart } from 'react-native-wagmi-charts';
import { ChevronRight, Coins, ShieldCheck, Banknote, Briefcase } from 'lucide-react-native';

import { Header } from '../../components/Header';
import { COLORS, SPACING } from '../../constants/theme';
import { useGoldStore } from '../../store/goldStore';

// Mock chart data for Total Investment
const chartData = [
  { timestamp: 1, value: 40000 },
  { timestamp: 2, value: 41000 },
  { timestamp: 3, value: 40500 },
  { timestamp: 4, value: 43000 },
  { timestamp: 5, value: 42500 },
  { timestamp: 6, value: 45250.75 },
];

export default function HomeScreen() {
  const router = useRouter();
  const { goldBalanceGrams, goldBalanceInr } = useGoldStore();

  return (
    <SafeAreaView style={styles.container}>
      <Header />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* Total Investment Section */}
        <View style={styles.investmentCard}>
          <View style={styles.investmentHeader}>
            <Text style={styles.sectionTitle}>Total Investment</Text>
            <TouchableOpacity>
              <Text style={styles.allOrdersText}>All Orders {'>'}</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.investmentAmount}>₹45,250.75</Text>
          <Text style={styles.investmentReturn}>+₹3,250.75 (7.74%)</Text>
          
          <View style={styles.chartContainer}>
            <LineChart.Provider data={chartData}>
              <LineChart height={80} width={320}>
                <LineChart.Path color={COLORS.success} width={2} />
              </LineChart>
            </LineChart.Provider>
          </View>
        </View>

        {/* Invest & Grow Grid */}
        <Text style={styles.sectionHeader}>Invest & Grow</Text>
        <View style={styles.gridContainer}>
          <TouchableOpacity style={styles.gridItem}>
            <View style={[styles.iconBox, { backgroundColor: '#e0f2fe' }]}>
              <Briefcase size={24} color="#0284c7" />
            </View>
            <Text style={styles.gridItemTitle}>Mutual Funds</Text>
            <Text style={styles.gridItemSub}>SIP & Lumpsum</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.gridItem} onPress={() => router.push('/gold')}>
            <View style={[styles.iconBox, { backgroundColor: COLORS.goldLight }]}>
              <Coins size={24} color={COLORS.gold} />
            </View>
            <Text style={styles.gridItemTitle}>Digital Gold</Text>
            <Text style={styles.gridItemSub}>24K Pure Gold</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.gridItem}>
            <View style={[styles.iconBox, { backgroundColor: '#e0e7ff' }]}>
              <ShieldCheck size={24} color="#4f46e5" />
            </View>
            <Text style={styles.gridItemTitle}>NPS</Text>
            <Text style={styles.gridItemSub}>Retirement Planning</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.gridItem}>
            <View style={[styles.iconBox, { backgroundColor: '#fee2e2' }]}>
              <Banknote size={24} color="#dc2626" />
            </View>
            <Text style={styles.gridItemTitle}>Fixed Deposit</Text>
            <Text style={styles.gridItemSub}>Higher Returns</Text>
          </TouchableOpacity>
        </View>

        {/* Your Gold Holdings */}
        <Text style={styles.sectionHeader}>Your Gold Holdings</Text>
        <TouchableOpacity style={styles.goldHoldingsCard} onPress={() => router.push('/gold')}>
          <View style={styles.goldHoldingsLeft}>
            <View style={styles.goldHoldingsIcon}>
              <Coins size={20} color={COLORS.gold} />
            </View>
            <Text style={styles.goldHoldingsGrams}>{goldBalanceGrams.toFixed(3)} g</Text>
          </View>
          <View style={styles.goldHoldingsRight}>
            <Text style={styles.goldHoldingsLabel}>Current Value</Text>
            <Text style={styles.goldHoldingsValue}>₹{goldBalanceInr.toFixed(2)}</Text>
          </View>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    padding: SPACING.md,
    paddingBottom: SPACING.xl * 2,
  },
  investmentCard: {
    marginBottom: SPACING.lg,
  },
  investmentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  sectionTitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  allOrdersText: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  investmentAmount: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 4,
  },
  investmentReturn: {
    fontSize: 14,
    color: COLORS.success,
    fontWeight: '600',
    marginBottom: SPACING.md,
  },
  chartContainer: {
    alignItems: 'center',
    marginTop: SPACING.md,
  },
  sectionHeader: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.md,
    marginTop: SPACING.sm,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.md,
    justifyContent: 'space-between',
    marginBottom: SPACING.lg,
  },
  gridItem: {
    width: '47%',
    backgroundColor: COLORS.surface,
    padding: SPACING.md,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  gridItemTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 2,
  },
  gridItemSub: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  goldHoldingsCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    padding: SPACING.md,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  goldHoldingsLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  goldHoldingsIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.goldLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  goldHoldingsGrams: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  goldHoldingsRight: {
    alignItems: 'flex-end',
  },
  goldHoldingsLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginBottom: 2,
  },
  goldHoldingsValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
  },
});
