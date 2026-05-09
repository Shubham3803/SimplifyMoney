import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ChevronLeft, ChevronDown, QrCode } from 'lucide-react-native';

import { COLORS, SPACING } from '../../constants/theme';
import { useGoldStore } from '../../store/goldStore';

export default function UPIPaymentScreen() {
  const router = useRouter();
  const currentOrder = useGoldStore((state) => state.currentOrder);
  
  if (!currentOrder) {
    return null;
  }

  const totalPayable = currentOrder.amount * 1.03;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.iconBtn}>
          <ChevronLeft size={28} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>UPI Payment</Text>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Recipient Info */}
        <View style={styles.infoSection}>
          <Text style={styles.label}>Paying to</Text>
          <Text style={styles.merchantName}>SIMPLIFY MONEY</Text>
          <Text style={styles.upiId}>simplifymoney@upi</Text>
        </View>

        {/* Amount */}
        <View style={styles.amountSection}>
          <Text style={styles.label}>Amount</Text>
          <Text style={styles.amountValue}>₹{totalPayable.toFixed(2)}</Text>
        </View>

        {/* View Details Accordion */}
        <TouchableOpacity style={styles.accordion}>
          <Text style={styles.accordionText}>View Details</Text>
          <ChevronDown size={20} color={COLORS.textSecondary} />
        </TouchableOpacity>

        {/* QR Code Area */}
        <View style={styles.qrContainer}>
          {/* Simulated QR Code using Icon */}
          <View style={styles.qrBox}>
            <QrCode size={200} color={COLORS.text} strokeWidth={1} />
            <View style={styles.qrLogo}>
               {/* Small logo in middle of QR */}
               <View style={{width: 32, height: 32, backgroundColor: COLORS.primary, borderRadius: 8}} />
            </View>
          </View>
          <Text style={styles.scanText}>Scan & Pay with any UPI App</Text>
        </View>

        {/* Having Trouble */}
        <View style={styles.troubleSection}>
          <Text style={styles.troubleText}>Having trouble?</Text>
          <TouchableOpacity onPress={() => router.push('/gold/success')}>
             {/* We use this as a secret button to advance the flow to success */}
            <Text style={styles.troubleLink}>Try another payment option (Simulate Success)</Text>
          </TouchableOpacity>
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
  infoSection: {
    marginBottom: SPACING.xl,
  },
  label: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  merchantName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  upiId: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  amountSection: {
    marginBottom: SPACING.lg,
  },
  amountValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  accordion: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    marginBottom: SPACING.xl * 2,
  },
  accordionText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
  },
  qrContainer: {
    alignItems: 'center',
    marginBottom: SPACING.xl * 2,
  },
  qrBox: {
    padding: SPACING.lg,
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    marginBottom: SPACING.lg,
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  qrLogo: {
    position: 'absolute',
    backgroundColor: '#fff',
    padding: 4,
    borderRadius: 12,
  },
  scanText: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
  },
  troubleSection: {
    alignItems: 'center',
  },
  troubleText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  troubleLink: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: '600',
  },
});
