import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSpring, withSequence, withTiming } from 'react-native-reanimated';
import { LineChart } from 'react-native-wagmi-charts';
import { TrendingUp, TrendingDown, Clock, ArrowUp, ArrowDown } from 'lucide-react-native';

interface MetalCardProps {
  title: string;
  price: number;
  change: number;
  changePercent: number;
  historyData: { timestamp: number; value: number }[];
  dayHigh: number;
  dayLow: number;
  lastUpdated: number;
  prefix?: string;
  unit?: string;
}

export const MetalCard: React.FC<MetalCardProps> = ({ 
  title, 
  price, 
  change,
  changePercent, 
  historyData, 
  dayHigh,
  dayLow,
  lastUpdated,
  prefix = '₹', 
  unit = 'gram' 
}) => {
  const isPositive = changePercent >= 0;
  
  const scale = useSharedValue(1);
  const bgOpacity = useSharedValue(0.06);

  useEffect(() => {
    // Pulse animation on price update
    scale.value = withSequence(
      withSpring(1.02, { damping: 10, stiffness: 100 }),
      withSpring(1)
    );
    
    // Flash background slightly green or red based on change
    bgOpacity.value = withSequence(
      withTiming(0.15, { duration: 200 }),
      withTiming(0.06, { duration: 500 })
    );
  }, [price, scale, bgOpacity]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    backgroundColor: isPositive 
      ? `rgba(74, 222, 128, ${bgOpacity.value})` 
      : `rgba(248, 113, 113, ${bgOpacity.value})`,
  }));

  const timeString = new Date(lastUpdated).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });

  return (
    <Animated.View style={[styles.card, animatedStyle]}>
      <View style={styles.topRow}>
        <Text style={styles.title}>{title}</Text>
        <View style={[styles.badge, isPositive ? styles.badgePos : styles.badgeNeg]}>
          {isPositive ? <TrendingUp size={14} color="#4ade80" /> : <TrendingDown size={14} color="#f87171" />}
          <Text style={[styles.badgeText, isPositive ? styles.textPos : styles.textNeg]}>
            {isPositive ? '+' : ''}{prefix}{Math.abs(change).toFixed(2)} ({Math.abs(changePercent).toFixed(2)}%)
          </Text>
        </View>
      </View>
      
      <Text style={styles.price}>{prefix}{price.toFixed(2)} <Text style={styles.unit}>/{unit}</Text></Text>

      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <ArrowUp size={12} color="#94a3b8" />
          <Text style={styles.statText}>H: {prefix}{dayHigh.toFixed(2)}</Text>
        </View>
        <View style={styles.statItem}>
          <ArrowDown size={12} color="#94a3b8" />
          <Text style={styles.statText}>L: {prefix}{dayLow.toFixed(2)}</Text>
        </View>
        <View style={styles.statItem}>
          <Clock size={12} color="#94a3b8" />
          <Text style={styles.statText}>{timeString}</Text>
        </View>
      </View>

      <View style={styles.chartContainer}>
        {historyData && historyData.length > 0 && (
          <LineChart.Provider data={historyData}>
            <LineChart height={60} width={280}>
              <LineChart.Path color={isPositive ? "#4ade80" : "#f87171"} width={2}>
                 <LineChart.Gradient color={isPositive ? "#4ade80" : "#f87171"} />
              </LineChart.Path>
              <LineChart.CursorCrosshair color="#fff" />
            </LineChart>
          </LineChart.Provider>
        )}
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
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
    textTransform: 'capitalize',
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
    marginBottom: 12,
    letterSpacing: -1,
  },
  unit: {
    color: '#64748b',
    fontSize: 16,
    fontWeight: 'normal',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 12,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statText: {
    color: '#94a3b8',
    fontSize: 12,
  },
  chartContainer: {
    height: 60,
    marginTop: 4,
    alignItems: 'center',
  }
});
