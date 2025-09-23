import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Clock, Users, Star } from 'lucide-react-native';
import { Recipe } from '../types';

interface RecipeInfoProps {
  recipe: Recipe;
  servings: number;
}

export default function RecipeInfo({ recipe, servings }: RecipeInfoProps) {
  return (
    <View style={styles.recipeHeader}>
      <Text style={styles.recipeTitle}>{recipe.title}</Text>
      <Text style={styles.recipeDescription}>{recipe.description}</Text>
      
      <View style={styles.recipeStats}>
        <View style={styles.statItem}>
          <Clock size={16} color="#64748B" strokeWidth={2} />
          <Text style={styles.statText}>{recipe.time}</Text>
        </View>
        <View style={styles.statItem}>
          <Users size={16} color="#64748B" strokeWidth={2} />
          <Text style={styles.statText}>{servings} servings</Text>
        </View>
        <View style={styles.statItem}>
          <Star size={16} color="#F59E0B" fill="#F59E0B" strokeWidth={2} />
          <Text style={styles.statText}>{recipe.rating}</Text>
        </View>
      </View>

      <View style={styles.tagsContainer}>
        {recipe.tags.map((tag, index) => (
          <View key={index} style={styles.tag}>
            <Text style={styles.tagText}>{tag}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  recipeHeader: {
    marginBottom: 32,
  },
  recipeTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 12,
    lineHeight: 34,
  },
  recipeDescription: {
    fontSize: 16,
    color: '#64748B',
    lineHeight: 24,
    marginBottom: 20,
  },
  recipeStats: {
    flexDirection: 'row',
    gap: 24,
    marginBottom: 20,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statText: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '600',
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tag: {
    backgroundColor: '#F1F5F9',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  tagText: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '600',
  },
});