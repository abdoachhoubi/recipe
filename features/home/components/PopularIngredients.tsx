import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';

interface PopularIngredientsProps {
  ingredients: string[];
  selectedIngredients: string[];
  onToggleIngredient: (ingredient: string) => void;
}

export default function PopularIngredientsComponent({ 
  ingredients, 
  selectedIngredients, 
  onToggleIngredient 
}: PopularIngredientsProps) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Popular Ingredients</Text>
      <View style={styles.ingredientsContainer}>
        {ingredients.map((ingredient) => (
          <Pressable
            key={ingredient}
            style={[
              styles.ingredientTag,
              selectedIngredients.includes(ingredient) && styles.ingredientTagActive
            ]}
            onPress={() => onToggleIngredient(ingredient)}
          >
            <Text style={[
              styles.ingredientText,
              selectedIngredients.includes(ingredient) && styles.ingredientTextActive
            ]}>
              {ingredient}
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: 40,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E293B',
    paddingHorizontal: 24,
    marginBottom: 20,
  },
  ingredientsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 24,
    gap: 8,
  },
  ingredientTag: {
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  ingredientTagActive: {
    backgroundColor: '#1E293B',
    borderColor: '#1E293B',
  },
  ingredientText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#64748B',
  },
  ingredientTextActive: {
    color: '#FFFFFF',
  },
});