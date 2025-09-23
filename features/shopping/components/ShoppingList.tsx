import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { ShoppingItem } from '../types';
import { ShoppingItemCard } from './ShoppingItemCard';

interface ShoppingListProps {
  groupedItems: Record<string, ShoppingItem[]>;
  onToggleItem: (id: number) => void;
  onDeleteItem: (id: number) => void;
}

export const ShoppingList: React.FC<ShoppingListProps> = ({
  groupedItems,
  onToggleItem,
  onDeleteItem,
}) => {
  return (
    <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
      {Object.entries(groupedItems).map(([category, items]) => (
        <View key={category} style={styles.categorySection}>
          <Text style={styles.categoryTitle}>{category}</Text>
          <View style={styles.categoryItems}>
            {items.map((item) => (
              <ShoppingItemCard
                key={item.id}
                item={item}
                onToggle={() => onToggleItem(item.id)}
                onDelete={() => onDeleteItem(item.id)}
              />
            ))}
          </View>
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  content: {
    flex: 1,
  },
  categorySection: {
    marginBottom: 32,
  },
  categoryTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E293B',
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  categoryItems: {
    paddingHorizontal: 24,
    gap: 12,
  },
});