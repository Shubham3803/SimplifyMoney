import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ChevronLeft, Coins, ArrowDownToLine, ArrowUpFromLine, CalendarClock, BellRing } from 'lucide-react-native';

import { COLORS, SPACING } from '../../constants/theme';
import { useGoldStore } from '../../store/goldStore';
import { useMetalPrices } from '../../hooks/useMetalPrices';

export default function GoldBalanceScreen() {
  const router = useRouter();
  const { goldBalanceGrams, goldBalanceInr, transactions } = useGoldStore();
  const { data: metalPrices } = useMetalPrices();
  
  const goldPrice = metalPrices?.gold?.price || 7102.35;
  const goldChange = metalPrices?.gold?.changePercent || 0.50;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.iconBtn}>
          <ChevronLeft size={28} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Digital Gold</Text>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Total Balance Card */}
        <View style={styles.balanceCard}>
          <View style={styles.balanceLeft}>
            <Text style={styles.cardLabel}>Total Gold Balance</Text>
            <Text style={styles.balanceGrams}>{goldBalanceGrams.toFixed(4)} g</Text>
            <Text style={styles.balanceInr}>₹{goldBalanceInr.toFixed(2)}</Text>
          </View>
          <View style={styles.illustrationBox}>
             <Coins size={48} color={COLORS.gold} />
          </View>
        </View>

        {/* Live Price Mini Card */}
        <View style={styles.livePriceCard}>
          <View>
            <Text style={styles.miniLabel}>Live Gold Price (24K)</Text>
            <Text style={styles.miniValue}>₹{goldPrice.toFixed(2)} / g</Text>
            <Text style={styles.miniChange}>+{((goldPrice * goldChange) / 100).toFixed(2)} ({goldChange.toFixed(2)}%)</Text>
          </View>
          {/* Mock sparkline icon */}
          <ArrowUpFromLine size={24} color={COLORS.success} />
        </View>

        {/* Action Row */}
        <View style={styles.actionRow}>
          <TouchableOpacity style={styles.actionBtn} onPress={() => router.push('/gold/buy')}>
            <View style={styles.actionIconBox}>
              <ArrowDownToLine size={20} color={COLORS.primary} />
            </View>
            <Text style={styles.actionText}>Buy Gold</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionBtn}>
            <View style={styles.actionIconBox}>
              <ArrowUpFromLine size={20} color={COLORS.primary} />
            </View>
            <Text style={styles.actionText}>Sell Gold</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionBtn}>
            <View style={styles.actionIconBox}>
              <CalendarClock size={20} color={COLORS.primary} />
            </View>
            <Text style={styles.actionText}>Gold SIP</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionBtn}>
            <View style={styles.actionIconBox}>
              <BellRing size={20} color={COLORS.primary} />
            </View>
            <Text style={styles.actionText}>Price Alert</Text>
          </TouchableOpacity>
        </View>

        {/* Recent Transactions */}
        <View style={styles.txHeader}>
          <Text style={styles.sectionTitle}>Recent Transactions</Text>
          <TouchableOpacity>
            <Text style={styles.viewAll}>View All</Text>
          </TouchableOpacity>
        </View>

        {transactions.length === 0 ? (
          <Text style={styles.emptyText}>No transactions yet.</Text>
        ) : (
          transactions.map((tx) => (
            <TouchableOpacity 
              key={tx.id} 
              style={styles.txItem}
              onPress={() => router.push({ pathname: '/gold/history', params: { id: tx.id } })}
            >
              <View>
                <Text style={styles.txType}>{tx.type === 'buy' ? 'Buy Gold' : 'Sell Gold'}</Text>
                <Text style={styles.txDate}>{new Date(tx.date).toLocaleString()}</Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={[styles.txGrams, { color: tx.type === 'buy' ? COLORS.success : COLORS.danger }]}>
                  {tx.type === 'buy' ? '+' : '-'}{tx.grams.toFixed(4)} g
                </Text>
                <Text style={styles.txAmount}>₹{tx.amount.toFixed(2)}</Text>
              </View>
            </TouchableOpacity>
          ))
        )}

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  iconBtn: {
    padding: SPACING.xs,
    marginLeft: -SPACING.xs,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  scrollContent: {
    padding: SPACING.md,
    paddingBottom: 40,
  },
  balanceCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    padding: SPACING.xl,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: SPACING.md,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.02,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  balanceLeft: {
    flex: 1,
  },
  cardLabel: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginBottom: SPACING.sm,
  },
  balanceGrams: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 4,
  },
  balanceInr: {
    fontSize: 16,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  illustrationBox: {
    padding: SPACING.sm,
  },
  livePriceCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    padding: SPACING.md,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: SPACING.lg,
  },
  miniLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginBottom: 2,
  },
  miniValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  miniChange: {
    fontSize: 12,
    color: COLORS.success,
    fontWeight: '600',
    marginTop: 2,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.xl,
  },
  actionBtn: {
    alignItems: 'center',
    flex: 1,
  },
  actionIconBox: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: COLORS.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  actionText: {
    fontSize: 12,
    color: COLORS.text,
    fontWeight: '500',
  },
  txHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  viewAll: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: '600',
  },
  emptyText: {
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: SPACING.xl,
  },
  txItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  txType: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 4,
  },
  txDate: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  txGrams: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  txAmount: {
    fontSize: 14,
    color: COLORS.text,
    fontWeight: '500',
  },
});
