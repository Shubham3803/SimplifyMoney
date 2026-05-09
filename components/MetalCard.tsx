import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { LineChart } from 'react-native-wagmi-charts';
import { TrendingUp, TrendingDown } from 'lucide-react-native';

interface MetalCardProps {
  title: string;
  price: number;
  changePercent: number;
  historyData: { timestamp: number; value: number }[];
  prefix?: string;
  unit?: string;
}

export const MetalCard: React.FC<MetalCardProps> = ({ title, price, changePercent, historyData, prefix = '$', unit = 'oz' }) => {
  const isPositive = changePercent >= 0;
  
  const scale = useSharedValue(1);

  useEffect(() => {
    scale.value = withSpring(1.03, { damping: 10, stiffness: 100 }, () => {
      scale.value = withSpring(1);
    });
  }, [price, scale]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View style={[styles.card, animatedStyle]}>
      <View style={styles.topRow}>
        <Text style={styles.title}>{title}</Text>
        <View style={[styles.badge, isPositive ? styles.badgePos : styles.badgeNeg]}>
          {isPositive ? <TrendingUp size={14} color="#4ade80" /> : <TrendingDown size={14} color="#f87171" />}
          <Text style={[styles.badgeText, isPositive ? styles.textPos : styles.textNeg]}>
            {isPositive ? '+' : ''}{changePercent.toFixed(2)}%
          </Text>
        </View>
      </View>
      
      <Text style={styles.price}>{prefix}{price.toFixed(2)} <Text style={styles.unit}>/{unit}</Text></Text>

      <View style={styles.chartContainer}>
        {historyData && historyData.length > 0 && (
          <LineChart.Provider data={historyData}>
            <LineChart height={60} width={280}>
              <LineChart.Path color={isPositive ? "#4ade80" : "#f87171"} width={2} />
            </LineChart>
          </LineChart.Provider>
        )}
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    borderColor: 'rgba(255, 255, 255, 0.15)',
    borderWidth: 0.5,
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    overflow: 'hidden',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  title: {
    color: '#f8fafc',
    fontSize: 20,
    fontWeight: '600',
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    gap: 4,
  },
  badgePos: { backgroundColor: 'rgba(74, 222, 128, 0.15)' },
  badgeNeg: { backgroundColor: 'rgba(248, 113, 113, 0.15)' },
  badgeText: { fontWeight: 'bold', fontSize: 12 },
  textPos: { color: '#4ade80' },
  textNeg: { color: '#f87171' },
  price: {
    color: '#fff',
    fontSize: 36,
    fontWeight: 'bold',
    marginBottom: 16,
    letterSpacing: -1,
  },
  unit: {
    color: '#64748b',
    fontSize: 16,
    fontWeight: 'normal',
  },
  chartContainer: {
    height: 60,
    marginTop: 8,
    alignItems: 'center',
  }
});
