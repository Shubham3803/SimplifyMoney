import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ChevronLeft, ChevronRight, ShieldCheck, Smartphone, CreditCard, Building, Wallet } from 'lucide-react-native';

import { COLORS, SPACING } from '../../constants/theme';
import { useGoldStore } from '../../store/goldStore';

export default function PaymentScreen() {
  const router = useRouter();
  const currentOrder = useGoldStore((state) => state.currentOrder);
  
  if (!currentOrder) {
    return null;
  }

  const totalPayable = currentOrder.amount * 1.03; // Including simulated GST from previous screen

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.iconBtn}>
          <ChevronLeft size={28} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Payment</Text>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Payable Card */}
        <View style={styles.payableCard}>
          <Text style={styles.cardLabel}>Total Payable</Text>
          <Text style={styles.payableValue}>₹{totalPayable.toFixed(2)}</Text>
        </View>

        {/* UPI Option */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>UPI</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>Recommended</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.optionCard} onPress={() => router.push('/gold/upi')}>
          <View style={styles.optionLeft}>
            <View style={styles.optionIconBox}>
              <Smartphone size={24} color={COLORS.primary} />
            </View>
            <View>
              <Text style={styles.optionTitle}>Pay via UPI</Text>
              <Text style={styles.optionSub}>Instant payment via any UPI app</Text>
            </View>
          </View>
          <ChevronRight size={20} color={COLORS.textSecondary} />
        </TouchableOpacity>

        {/* More Options */}
        <Text style={[styles.sectionTitle, { marginTop: SPACING.xl, marginBottom: SPACING.md }]}>
          More Options
        </Text>

        <TouchableOpacity style={styles.optionCard}>
          <View style={styles.optionLeft}>
            <View style={styles.optionIconBox}>
              <CreditCard size={24} color={COLORS.primary} />
            </View>
            <Text style={styles.optionTitle}>Debit / Credit Card</Text>
          </View>
          <ChevronRight size={20} color={COLORS.textSecondary} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.optionCard}>
          <View style={styles.optionLeft}>
            <View style={styles.optionIconBox}>
              <Building size={24} color={COLORS.primary} />
            </View>
            <Text style={styles.optionTitle}>Net Banking</Text>
          </View>
          <ChevronRight size={20} color={COLORS.textSecondary} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.optionCard}>
          <View style={styles.optionLeft}>
            <View style={styles.optionIconBox}>
              <Wallet size={24} color={COLORS.primary} />
            </View>
            <Text style={styles.optionTitle}>Wallets</Text>
          </View>
          <ChevronRight size={20} color={COLORS.textSecondary} />
        </TouchableOpacity>

      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <ShieldCheck size={16} color={COLORS.success} />
        <Text style={styles.footerText}>100% Secure Payments</Text>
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
  },
  payableCard: {
    paddingVertical: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    marginBottom: SPACING.xl,
  },
  cardLabel: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
  },
  payableValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  sectionHeader: {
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
  badge: {
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    color: COLORS.primary,
    fontSize: 10,
    fontWeight: 'bold',
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.surface,
    padding: SPACING.md,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: SPACING.sm,
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  optionIconBox: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: COLORS.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  optionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
  },
  optionSub: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: SPACING.lg,
    gap: 6,
  },
  footerText: {
    color: COLORS.success,
    fontSize: 12,
    fontWeight: '600',
  },
});
