import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { ShoppingCart } from 'lucide-react-native';
import { Recipe } from '../types';

interface IngredientsListProps {
  recipe: Recipe;
  servings: number;
  checkedIngredients: number[];
  onToggleIngredient: (index: number) => void;
  onAddToShoppingList: () => void;
  adjustAmount: (amount: string, originalServings: number, newServings: number) => string;
}

export default function IngredientsList({ 
  recipe, 
  servings, 
  checkedIngredients, 
  onToggleIngredient, 
  onAddToShoppingList,
  adjustAmount 
}: IngredientsListProps) {
  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Ingredients</Text>
        <TouchableOpacity 
          style={styles.addToCartButton}
          onPress={onAddToShoppingList}
        >
          <ShoppingCart size={18} color="#1E293B" strokeWidth={2} />
          <Text style={styles.addToCartText}>Add to list</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.ingredientsList}>
        {recipe.ingredients.map((ingredient, index) => (
          <TouchableOpacity 
            key={index}
            style={styles.ingredientItem}
            onPress={() => onToggleIngredient(index)}
          >
            <View style={[
              styles.checkbox,
              checkedIngredients.includes(index) && styles.checkboxChecked
            ]}>
              {checkedIngredients.includes(index) && (
                <View style={styles.checkmark} />
              )}
            </View>
            <View style={styles.ingredientContent}>
              <Text style={[
                styles.ingredientText,
                checkedIngredients.includes(index) && styles.ingredientTextChecked
              ]}>
                {adjustAmount(ingredient.amount, recipe.servings, servings)} {ingredient.unit} {ingredient.name}
              </Text>
              <Text style={styles.ingredientWeight}>
                ~{Math.round(ingredient.grams * servings / recipe.servings)}g
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: 32,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1E293B',
  },
  addToCartButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  addToCartText: {
    fontSize: 14,
    color: '#1E293B',
    fontWeight: '600',
  },
  ingredientsList: {
    gap: 16,
  },
  ingredientItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    padding: 16,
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
    marginTop: 2,
  },
  checkboxChecked: {
    backgroundColor: '#1E293B',
    borderColor: '#1E293B',
  },
  checkmark: {
    width: 8,
    height: 8,
    backgroundColor: '#FFFFFF',
    borderRadius: 4,
  },
  ingredientContent: {
    flex: 1,
  },
  ingredientText: {
    fontSize: 16,
    color: '#1E293B',
    fontWeight: '500',
    lineHeight: 22,
  },
  ingredientTextChecked: {
    textDecorationLine: 'line-through',
    color: '#94A3B8',
  },
  ingredientWeight: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 4,
  },
});