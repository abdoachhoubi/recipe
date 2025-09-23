import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Info } from 'lucide-react-native';
import { Recipe } from '../types';

interface NutritionPanelProps {
  recipe: Recipe;
  servings: number;
  showNutrition: boolean;
  onToggle: () => void;
}

export default function NutritionPanel({ recipe, servings, showNutrition, onToggle }: NutritionPanelProps) {
  return (
    <>
      <TouchableOpacity 
        style={styles.nutritionToggle}
        onPress={onToggle}
      >
        <View style={styles.nutritionToggleLeft}>
          <Info size={20} color="#64748B" strokeWidth={2} />
          <Text style={styles.nutritionToggleText}>Nutrition & Dietary Info</Text>
        </View>
        <Text style={styles.nutritionToggleIcon}>{showNutrition ? '−' : '+'}</Text>
      </TouchableOpacity>

      {showNutrition && (
        <View style={styles.nutritionPanel}>
          <View style={styles.nutritionGrid}>
            <View style={styles.nutritionCard}>
              <Text style={styles.nutritionValue}>{Math.round(recipe.nutrition.calories * servings / recipe.servings)}</Text>
              <Text style={styles.nutritionLabel}>Calories</Text>
            </View>
            <View style={styles.nutritionCard}>
              <Text style={styles.nutritionValue}>{Math.round(recipe.nutrition.protein * servings / recipe.servings)}g</Text>
              <Text style={styles.nutritionLabel}>Protein</Text>
            </View>
            <View style={styles.nutritionCard}>
              <Text style={styles.nutritionValue}>{Math.round(recipe.nutrition.carbs * servings / recipe.servings)}g</Text>
              <Text style={styles.nutritionLabel}>Carbs</Text>
            </View>
            <View style={styles.nutritionCard}>
              <Text style={styles.nutritionValue}>{Math.round(recipe.nutrition.fat * servings / recipe.servings)}g</Text>
              <Text style={styles.nutritionLabel}>Fat</Text>
            </View>
          </View>
          
          <View style={styles.allergenSection}>
            <Text style={styles.allergenTitle}>Allergens</Text>
            <View style={styles.allergenList}>
              {recipe.allergens.map((allergen, index) => (
                <View key={index} style={styles.allergenTag}>
                  <Text style={styles.allergenText}>{allergen}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  nutritionToggle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
  },
  nutritionToggleLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  nutritionToggleText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E293B',
  },
  nutritionToggleIcon: {
    fontSize: 24,
    fontWeight: '300',
    color: '#64748B',
  },
  nutritionPanel: {
    backgroundColor: '#F8FAFC',
    borderRadius: 20,
    padding: 24,
    marginBottom: 32,
  },
  nutritionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    marginBottom: 24,
  },
  nutritionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    flex: 1,
    minWidth: '22%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  nutritionValue: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 4,
  },
  nutritionLabel: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '600',
    textAlign: 'center',
  },
  allergenSection: {
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    paddingTop: 20,
  },
  allergenTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E293B',
    marginBottom: 12,
  },
  allergenList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  allergenTag: {
    backgroundColor: '#FEF2F2',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: '#FECACA',
  },
  allergenText: {
    fontSize: 12,
    color: '#DC2626',
    fontWeight: '600',
  },
});