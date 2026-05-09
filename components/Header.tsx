import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Menu, Bell } from 'lucide-react-native';
import { COLORS } from '../constants/theme';

export const Header: React.FC = () => {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.iconButton}>
        <Menu size={24} color={COLORS.text} />
      </TouchableOpacity>
      
      <Text style={styles.title}>Simplify Money</Text>
      
      <TouchableOpacity style={styles.iconButton}>
        <Bell size={24} color={COLORS.text} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: COLORS.background,
  },
  title: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: '700',
  },
  iconButton: {
    padding: 4,
  },
});
