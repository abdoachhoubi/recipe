import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Minus, Plus } from 'lucide-react-native';

interface ServingAdjusterProps {
  servings: number;
  onIncrement: () => void;
  onDecrement: () => void;
}

export default function ServingAdjuster({ servings, onIncrement, onDecrement }: ServingAdjusterProps) {
  return (
    <View style={styles.servingAdjuster}>
      <Text style={styles.sectionTitle}>Servings</Text>
      <View style={styles.servingControls}>
        <TouchableOpacity 
          style={styles.servingButton}
          onPress={onDecrement}
        >
          <Minus size={20} color="#64748B" strokeWidth={2} />
        </TouchableOpacity>
        <Text style={styles.servingCount}>{servings}</Text>
        <TouchableOpacity 
          style={styles.servingButton}
          onPress={onIncrement}
        >
          <Plus size={20} color="#64748B" strokeWidth={2} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  servingAdjuster: {
    backgroundColor: '#F8FAFC',
    borderRadius: 20,
    padding: 24,
    marginBottom: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1E293B',
  },
  servingControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 24,
  },
  servingButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  servingCount: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1E293B',
    minWidth: 40,
    textAlign: 'center',
  },
});