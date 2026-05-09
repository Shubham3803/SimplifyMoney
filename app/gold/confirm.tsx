import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ChevronLeft } from 'lucide-react-native';

import { COLORS, SPACING } from '../../constants/theme';
import { PrimaryButton } from '../../components/PrimaryButton';
import { useGoldStore } from '../../store/goldStore';
import { useMetalPrices } from '../../hooks/useMetalPrices';

export default function ConfirmOrderScreen() {
  const router = useRouter();
  const currentOrder = useGoldStore((state) => state.currentOrder);
  const { data: metalPrices } = useMetalPrices();
  
  const goldPrice = metalPrices?.gold?.price || 7102.35;

  // Fallback if no order is found (e.g. direct navigation)
  if (!currentOrder) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={{textAlign: 'center', marginTop: 50}}>No active order found.</Text>
        <PrimaryButton title="Go Back" onPress={() => router.back()} style={{margin: 20}} />
      </SafeAreaView>
    );
  }

  const youPay = currentOrder.amount;
  const makingCharges = 0.00;
  const gst = youPay * 0.03; // 3% GST
  const totalPayable = youPay + makingCharges + gst;

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.iconBtn}>
          <ChevronLeft size={28} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Confirm Order</Text>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Order Summary Card */}
        <View style={styles.summaryCard}>
          <Text style={styles.cardTitle}>Order Summary</Text>
          
          <View style={styles.row}>
            <Text style={styles.rowLabel}>Gold Price (24K)</Text>
            <Text style={styles.rowValue}>₹{goldPrice.toFixed(2)} / g</Text>
          </View>
          
          <View style={styles.row}>
            <Text style={styles.rowLabel}>You Pay</Text>
            <Text style={styles.rowValue}>₹{youPay.toFixed(2)}</Text>
          </View>
          
          <View style={styles.row}>
            <Text style={styles.rowLabel}>Making Charges</Text>
            <Text style={styles.rowValue}>₹{makingCharges.toFixed(2)}</Text>
          </View>
          
          <View style={styles.row}>
            <Text style={styles.rowLabel}>GST (3%)</Text>
            <Text style={styles.rowValue}>₹{gst.toFixed(2)}</Text>
          </View>

          <View style={styles.divider} />
          
          <View style={styles.row}>
            <Text style={styles.totalLabel}>Total Payable</Text>
            <Text style={styles.totalValue}>₹{totalPayable.toFixed(2)}</Text>
          </View>
        </View>

        {/* Info Box */}
        <View style={styles.infoBox}>
          <Text style={styles.infoText}>
            Gold will be added to your account instantly after payment.
          </Text>
        </View>

      </ScrollView>

      {/* Bottom Bar */}
      <View style={styles.bottomBar}>
        <PrimaryButton 
          title="Continue to Pay" 
          onPress={() => router.push('/gold/payment')} 
        />
      </View>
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
    paddingBottom: 100,
  },
  summaryCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: '#000',
    shadowOpacity: 0.02,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
    marginBottom: SPACING.xl,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.md,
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
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.md,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  totalValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  infoBox: {
    padding: SPACING.lg,
    alignItems: 'center',
  },
  infoText: {
    textAlign: 'center',
    color: COLORS.textSecondary,
    fontSize: 14,
    lineHeight: 20,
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
