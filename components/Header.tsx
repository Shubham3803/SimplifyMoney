import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Scale } from 'lucide-react-native';

interface HeaderProps {
  marketOpen: boolean;
}

export const Header: React.FC<HeaderProps> = ({ marketOpen }) => {
  return (
    <View style={styles.container}>
      <View style={styles.left}>
        <Scale color="#fff" size={28} />
        <Text style={styles.title}>Metals Tracker</Text>
      </View>
      <View style={styles.status}>
        <View style={[styles.dot, { backgroundColor: marketOpen ? '#4ade80' : '#f87171' }]} />
        <Text style={styles.statusText}>{marketOpen ? 'Market Open' : 'Market Closed'}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  title: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  status: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255,255,255,0.05)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderColor: 'rgba(255,255,255,0.1)',
    borderWidth: 0.5,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statusText: {
    color: '#cbd5e1',
    fontSize: 12,
    fontWeight: '600',
  }
});
