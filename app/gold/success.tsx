import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ChevronLeft, Check, Coins, ArrowRight } from 'lucide-react-native';

import { COLORS, SPACING } from '../../constants/theme';
import { PrimaryButton } from '../../components/PrimaryButton';
import { useGoldStore } from '../../store/goldStore';

export default function SuccessScreen() {
  const router = useRouter();
  const currentOrder = useGoldStore((state) => state.currentOrder);
  const addTransaction = useGoldStore((state) => state.addTransaction);
  const clearOrder = useGoldStore((state) => state.clearOrder);
  const goldBalanceGrams = useGoldStore((state) => state.goldBalanceGrams);
  const goldBalanceInr = useGoldStore((state) => state.goldBalanceInr);

  const [step, setStep] = useState<1 | 2>(1);

  // Process the order on mount
  useEffect(() => {
    if (currentOrder && step === 1) {
      // Simulate network delay for processing payment to gold
      const timer = setTimeout(() => {
        addTransaction({
          id: `SMG${Date.now()}`,
          type: 'buy',
          amount: currentOrder.amount * 1.03, // Include GST
          grams: currentOrder.grams,
          date: Date.now(),
        });
        clearOrder();
        setStep(2);
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [currentOrder, step, addTransaction, clearOrder]);

  const displayAmount = currentOrder ? (currentOrder.amount * 1.03) : 0;
  const displayGrams = currentOrder ? currentOrder.grams : 0;

  return (
    <View style={styles.container}>
      {/* Top Green Hero */}
      <View style={styles.topSection}>
        <SafeAreaView edges={['top']} />
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.replace('/(tabs)')} style={styles.iconBtn}>
            <ChevronLeft size={28} color="#fff" />
          </TouchableOpacity>
        </View>

        {step === 1 ? (
          <View style={styles.heroContent}>
            <View style={styles.circleIcon}>
              <Check size={40} color={COLORS.primary} strokeWidth={3} />
            </View>
            <Text style={styles.heroTitle}>Payment Successful!</Text>
            <Text style={styles.heroAmount}>₹{displayAmount.toFixed(2)}</Text>
            <Text style={styles.heroSub}>Paid to SIMPLIFY MONEY</Text>
            <Text style={styles.heroSubSmall}>07 May 2025, 04:38 PM</Text>
            <Text style={styles.heroSubSmall}>UPI Ref No: 512345678901</Text>
          </View>
        ) : (
          <View style={styles.heroContent}>
             <Coins size={80} color={COLORS.gold} />
          </View>
        )}
      </View>

      {/* Bottom Content Area */}
      <View style={styles.bottomContent}>
        {step === 1 ? (
          <View style={styles.statusCard}>
             <View style={styles.statusHeader}>
                <View style={styles.smallIconBox}>
                  <Check size={16} color="#fff" />
                </View>
                <Text style={styles.statusTitle}>Gold is on its way!</Text>
             </View>
             <Text style={styles.statusValue}>{displayGrams.toFixed(4)} g</Text>
             <Text style={styles.statusDesc}>Will be added to your gold balance instantly.</Text>
          </View>
        ) : (
          <View style={styles.addedState}>
             <Text style={styles.addedTitle}>Gold Added Successfully!</Text>
             <Text style={styles.addedValue}>{displayGrams.toFixed(4)} g</Text>
             <Text style={styles.addedDesc}>has been added to your gold balance.</Text>

             <TouchableOpacity style={styles.balancePreviewCard} onPress={() => router.push('/gold/balance')}>
                <View>
                  <Text style={styles.previewLabel}>Updated Gold Balance</Text>
                  <Text style={styles.previewGrams}>{goldBalanceGrams.toFixed(4)} g</Text>
                  <Text style={styles.previewInr}>₹{goldBalanceInr.toFixed(2)}</Text>
                </View>
                <ChevronRight size={24} color={COLORS.textSecondary} />
             </TouchableOpacity>
          </View>
        )}

        <View style={{ flex: 1 }} />

        {/* Bottom Actions */}
        <PrimaryButton 
          title="View Gold Balance" 
          onPress={() => router.push('/gold/balance')} 
        />
        <TouchableOpacity style={styles.textLink} onPress={() => router.replace('/(tabs)')}>
          <Text style={styles.textLinkText}>{step === 1 ? 'Back to Home' : 'Continue Investing'}</Text>
        </TouchableOpacity>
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
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    height: '55%',
  },
  header: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  iconBtn: {
    padding: SPACING.xs,
  },
  heroContent: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    paddingBottom: SPACING.xl,
  },
  circleIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: SPACING.md,
  },
  heroAmount: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: SPACING.md,
  },
  heroSub: {
    fontSize: 14,
    color: '#e2e8f0',
    marginBottom: 4,
  },
  heroSubSmall: {
    fontSize: 12,
    color: '#cbd5e1',
    marginBottom: 2,
  },
  bottomContent: {
    flex: 1,
    padding: SPACING.xl,
    marginTop: -40, // overlap
  },
  statusCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: SPACING.lg,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  statusHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  smallIconBox: {
    width: 24,
    height: 24,
    borderRadius: 8,
    backgroundColor: COLORS.success,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statusTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
  },
  statusValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  statusDesc: {
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },
  addedState: {
    alignItems: 'center',
    marginTop: SPACING.xl,
  },
  addedTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
  addedValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 8,
  },
  addedDesc: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xl,
  },
  balancePreviewCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    padding: SPACING.lg,
    borderRadius: 16,
    width: '100%',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  previewLabel: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  previewGrams: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  previewInr: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  textLink: {
    paddingVertical: SPACING.md,
    alignItems: 'center',
    marginTop: SPACING.sm,
  },
  textLinkText: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.primary,
  },
});
