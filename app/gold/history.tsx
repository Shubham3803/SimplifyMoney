import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { ChevronLeft, CheckCircle2, Coins } from 'lucide-react-native';

import { COLORS, SPACING } from '../../constants/theme';
import { useGoldStore } from '../../store/goldStore';

export default function OrderHistoryScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const transactions = useGoldStore((state) => state.transactions);
  
  const tx = transactions.find(t => t.id === id) || transactions[0];

  if (!tx) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={{textAlign: 'center', marginTop: 50}}>Transaction not found.</Text>
        <TouchableOpacity onPress={() => router.back()} style={{padding: 20}}>
            <Text style={{color: COLORS.primary, textAlign: 'center'}}>Go Back</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  // Back calculate for the receipt display
  const totalPaid = tx.amount;
  const makingCharges = 0;
  const gst = totalPaid * 0.03;
  const youPaid = totalPaid - gst;
  const goldPrice = youPaid / tx.grams;

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.iconBtn}>
          <ChevronLeft size={28} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Order Details</Text>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Status Header */}
        <View style={styles.statusSection}>
          <View style={styles.statusRow}>
            <CheckCircle2 size={20} color={COLORS.success} />
            <Text style={styles.statusText}>Completed</Text>
          </View>
          <View style={styles.metaInfo}>
            <Text style={styles.metaLabel}>Order ID</Text>
            <Text style={styles.metaValue}>{tx.id}</Text>
          </View>
          <Text style={styles.dateText}>{new Date(tx.date).toLocaleString()}</Text>
        </View>

        <View style={styles.divider} />

        {/* Order Summary */}
        <Text style={styles.sectionTitle}>Order Summary</Text>
        
        <View style={styles.summaryCard}>
          <View style={styles.row}>
            <Text style={styles.rowLabel}>Gold Price (24K)</Text>
            <Text style={styles.rowValue}>₹{goldPrice.toFixed(2)} / g</Text>
          </View>
          
          <View style={styles.row}>
            <Text style={styles.rowLabel}>You Paid</Text>
            <Text style={styles.rowValue}>₹{youPaid.toFixed(2)}</Text>
          </View>
          
          <View style={styles.row}>
            <Text style={styles.rowLabel}>Making Charges</Text>
            <Text style={styles.rowValue}>₹{makingCharges.toFixed(2)}</Text>
          </View>
          
          <View style={styles.row}>
            <Text style={styles.rowLabel}>GST (3%)</Text>
            <Text style={styles.rowValue}>₹{gst.toFixed(2)}</Text>
          </View>

          <View style={styles.dividerInner} />
          
          <View style={styles.row}>
            <Text style={styles.totalLabel}>Total Paid</Text>
            <Text style={styles.totalValue}>₹{totalPaid.toFixed(2)}</Text>
          </View>
        </View>

        {/* Gold Received */}
        <View style={styles.goldReceivedCard}>
          <View>
            <Text style={styles.goldReceivedLabel}>Gold Received</Text>
            <Text style={styles.goldReceivedValue}>{tx.grams.toFixed(4)} g</Text>
          </View>
          <Coins size={32} color={COLORS.gold} />
        </View>

        {/* Payment Method */}
        <View style={styles.paymentMethodSection}>
          <Text style={styles.rowLabel}>Payment Method</Text>
          <View style={styles.paymentMethodRow}>
             <Text style={styles.rowValue}>UPI</Text>
             <View style={styles.upiBadge}>
                <Text style={styles.upiBadgeText}>UPI</Text>
             </View>
          </View>
          <View style={{marginTop: SPACING.md}}>
            <Text style={styles.metaLabel}>UPI Ref No:</Text>
            <Text style={styles.metaValue}>S12345678901</Text>
          </View>
        </View>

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
    padding: SPACING.xl,
  },
  statusSection: {
    marginBottom: SPACING.lg,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    marginBottom: SPACING.md,
  },
  statusText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.success,
  },
  metaInfo: {
    marginBottom: 4,
  },
  metaLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginBottom: 2,
  },
  metaValue: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
  },
  dateText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.lg,
  },
  dividerInner: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.md,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
  summaryCard: {
    marginBottom: SPACING.xl,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.sm,
  },
  rowLabel: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  rowValue: {
    fontSize: 14,
    color: COLORS.text,
    fontWeight: '500',
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  totalValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  goldReceivedCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.goldLight,
    padding: SPACING.lg,
    borderRadius: 12,
    marginBottom: SPACING.xl,
  },
  goldReceivedLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  goldReceivedValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  paymentMethodSection: {
    paddingTop: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  paymentMethodRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: SPACING.xs,
  },
  upiBadge: {
    borderWidth: 1,
    borderColor: COLORS.textSecondary,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  upiBadgeText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontWeight: 'bold',
  },
});
