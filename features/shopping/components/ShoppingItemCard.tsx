import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Check, Trash2 } from 'lucide-react-native';
import { ShoppingItem } from '../types';

interface ShoppingItemCardProps {
  item: ShoppingItem;
  onToggle: () => void;
  onDelete: () => void;
}

export const ShoppingItemCard: React.FC<ShoppingItemCardProps> = ({
  item,
  onToggle,
  onDelete,
}) => {
  return (
    <View style={styles.shoppingItem}>
      <TouchableOpacity style={styles.itemLeft} onPress={onToggle}>
        <View style={[
          styles.checkbox,
          item.completed && styles.checkboxChecked
        ]}>
          {item.completed && (
            <Check size={16} color="#FFFFFF" strokeWidth={2} />
          )}
        </View>
        <View style={styles.itemContent}>
          <Text style={[
            styles.itemName,
            item.completed && styles.itemNameCompleted
          ]}>
            {item.amount} {item.unit} {item.name}
          </Text>
          {item.recipe && (
            <Text style={styles.itemRecipe}>from {item.recipe}</Text>
          )}
        </View>
      </TouchableOpacity>
      <TouchableOpacity style={styles.deleteButton} onPress={onDelete}>
        <Trash2 size={18} color="#EF4444" strokeWidth={2} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  shoppingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  itemLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#CBD5E1',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxChecked: {
    backgroundColor: '#10B981',
    borderColor: '#10B981',
  },
  itemContent: {
    flex: 1,
  },
  itemName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1E293B',
    lineHeight: 22,
  },
  itemNameCompleted: {
    textDecorationLine: 'line-through',
    color: '#94A3B8',
  },
  itemRecipe: {
    fontSize: 12,
    color: '#64748B',
    fontStyle: 'italic',
    marginTop: 2,
  },
  deleteButton: {
    padding: 4,
  },
});