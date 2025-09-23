import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MealType } from '../types';

interface MealCategoriesProps {
  mealTypes: MealType[];
  selectedMeal: string;
  onMealChange: (mealId: string) => void;
}

export default function MealCategories({ mealTypes, selectedMeal, onMealChange }: MealCategoriesProps) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Meal Type</Text>
      <View style={styles.mealGrid}>
        {mealTypes.map((meal) => (
          <TouchableOpacity
            key={meal.id}
            style={[
              styles.mealCard,
              selectedMeal === meal.id && styles.mealCardActive
            ]}
            onPress={() => onMealChange(meal.id)}
          >
            <Text style={styles.mealIcon}>{meal.icon}</Text>
            <Text style={[
              styles.mealText,
              selectedMeal === meal.id && styles.mealTextActive
            ]}>
              {meal.name}
            </Text>
          </TouchableOpacity>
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
  mealGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 24,
    gap: 12,
  },
  mealCard: {
    flex: 1,
    minWidth: '30%',
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  mealCardActive: {
    backgroundColor: '#1E293B',
    borderColor: '#1E293B',
  },
  mealIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  mealText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
    textAlign: 'center',
  },
  mealTextActive: {
    color: '#FFFFFF',
  },
});