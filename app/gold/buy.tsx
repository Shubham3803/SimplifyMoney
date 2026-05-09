import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ChevronLeft, Coins } from 'lucide-react-native';

import { COLORS, SPACING } from '../../constants/theme';
import { PrimaryButton } from '../../components/PrimaryButton';
import { useGoldStore } from '../../store/goldStore';
import { useMetalPrices } from '../../hooks/useMetalPrices';

const PRESET_AMOUNTS = [500, 1000, 2000, 5000];

export default function BuyGoldScreen() {
  const router = useRouter();
  const setOrder = useGoldStore((state) => state.setOrder);
  const { data: metalPrices } = useMetalPrices();
  
  const goldPrice = metalPrices?.gold?.price || 7102.35;
  const goldChange = metalPrices?.gold?.changePercent || 0.50;

  const [mode, setMode] = useState<'amount' | 'weight'>('amount');
  const [inputValue, setInputValue] = useState('');

  const parsedValue = parseFloat(inputValue) || 0;
  
  let approxGrams = 0;
  if (mode === 'amount') {
    approxGrams = parsedValue > 0 ? parsedValue / goldPrice : 0;
  } else {
    approxGrams = parsedValue;
  }

  const handleProceed = () => {
    if (parsedValue > 0) {
      const amount = mode === 'amount' ? parsedValue : parsedValue * goldPrice;
      const grams = mode === 'amount' ? approxGrams : parsedValue;
      setOrder(amount, grams);
      router.push('/gold/confirm');
    }
  };

  const handlePreset = (val: number) => {
    setMode('amount');
    const current = parseFloat(inputValue) || 0;
    setInputValue((current + val).toString());
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.iconBtn}>
          <ChevronLeft size={28} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Buy Gold</Text>
        <View style={{ width: 44 }} /> {/* Empty view for centering */}
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Live Price Header */}
        <View style={styles.priceHeader}>
          <Text style={styles.cardLabel}>Live Price (24K)</Text>
          <Text style={styles.priceValue}>₹{goldPrice.toFixed(2)} <Text style={styles.perGram}>/ gram</Text></Text>
          <Text style={styles.priceChange}>+{((goldPrice * goldChange) / 100).toFixed(2)} ({goldChange.toFixed(2)}%)</Text>
        </View>

        {/* Toggle Mode */}
        <View style={styles.toggleContainer}>
          <TouchableOpacity 
            style={[styles.toggleBtn, mode === 'amount' && styles.toggleBtnActive]}
            onPress={() => setMode('amount')}
          >
            <Text style={[styles.toggleText, mode === 'amount' && styles.toggleTextActive]}>By Amount</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.toggleBtn, mode === 'weight' && styles.toggleBtnActive]}
            onPress={() => setMode('weight')}
          >
            <Text style={[styles.toggleText, mode === 'weight' && styles.toggleTextActive]}>By Weight</Text>
          </TouchableOpacity>
        </View>

        {/* Input Area */}
        <View style={styles.inputSection}>
          <Text style={styles.cardLabel}>Enter {mode === 'amount' ? 'Amount' : 'Weight'}</Text>
          <View style={styles.inputWrapper}>
            <Text style={styles.currencyPrefix}>{mode === 'amount' ? '₹' : ''}</Text>
            <TextInput
              style={styles.input}
              keyboardType="decimal-pad"
              placeholder="0"
              placeholderTextColor={COLORS.textSecondary}
              value={inputValue}
              onChangeText={setInputValue}
              autoFocus
            />
            <Text style={styles.weightSuffix}>{mode === 'weight' ? 'g' : ''}</Text>
          </View>
        </View>

        {/* Presets */}
        {mode === 'amount' && (
          <View style={styles.presetRow}>
            {PRESET_AMOUNTS.map((amt) => (
              <TouchableOpacity key={amt} style={styles.presetChip} onPress={() => handlePreset(amt)}>
                <Text style={styles.presetText}>+₹{amt}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Approx Result Card */}
        <View style={styles.resultCard}>
          <View>
            <Text style={styles.cardLabel}>You will get (approx)</Text>
            <Text style={styles.resultGrams}>{approxGrams.toFixed(4)} g</Text>
          </View>
          <View style={styles.resultIconBox}>
             <Coins size={32} color={COLORS.gold} />
          </View>
        </View>

      </ScrollView>

      {/* Bottom Bar */}
      <View style={styles.bottomBar}>
        <PrimaryButton 
          title="Proceed" 
          onPress={handleProceed} 
          style={{ opacity: parsedValue > 0 ? 1 : 0.5 }}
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
  priceHeader: {
    marginBottom: SPACING.xl,
  },
  cardLabel: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  priceValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  perGram: {
    fontSize: 14,
    fontWeight: 'normal',
    color: COLORS.textSecondary,
  },
  priceChange: {
    fontSize: 12,
    color: COLORS.success,
    fontWeight: '600',
    marginTop: 2,
  },
  toggleContainer: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: 4,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: SPACING.lg,
  },
  toggleBtn: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 8,
  },
  toggleBtnActive: {
    backgroundColor: COLORS.primaryLight,
  },
  toggleText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  toggleTextActive: {
    color: COLORS.primary,
  },
  inputSection: {
    marginBottom: SPACING.md,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: COLORS.primary,
    paddingVertical: SPACING.sm,
  },
  currencyPrefix: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.text,
    marginRight: 4,
  },
  input: {
    flex: 1,
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  weightSuffix: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.text,
    marginLeft: 4,
  },
  presetRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.xl,
  },
  presetChip: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
  },
  presetText: {
    fontSize: 12,
    color: COLORS.text,
    fontWeight: '600',
  },
  resultCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    padding: SPACING.md,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  resultGrams: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  resultIconBox: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.goldLight,
    justifyContent: 'center',
    alignItems: 'center',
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
