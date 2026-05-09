import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { WifiOff } from 'lucide-react-native';
import { useMetalStore } from '../store/metalStore';

export const OfflineBanner: React.FC = () => {
  const isOffline = useMetalStore((state) => state.isOffline);
  const translateY = useSharedValue(-100);

  useEffect(() => {
    if (isOffline) {
      translateY.value = withSpring(0, { damping: 12, stiffness: 90 });
    } else {
      translateY.value = withSpring(-100, { damping: 12, stiffness: 90 });
    }
  }, [isOffline, translateY]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <Animated.View style={[styles.container, animatedStyle]}>
      <WifiOff size={16} color="#f8fafc" />
      <Text style={styles.text}>You are offline. Showing last known prices.</Text>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 50,
    left: 20,
    right: 20,
    backgroundColor: '#ef4444',
    borderRadius: 12,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    zIndex: 100,
    shadowColor: '#ef4444',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  text: {
    color: '#f8fafc',
    fontSize: 14,
    fontWeight: '600',
  },
});
