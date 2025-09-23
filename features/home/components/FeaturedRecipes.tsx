import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Clock, Star, Flame } from 'lucide-react-native';
import { FeaturedRecipe } from '../types';

interface FeaturedRecipesProps {
  recipes: FeaturedRecipe[];
  onRecipePress: (recipeId: number) => void;
}

export default function FeaturedRecipes({ recipes, onRecipePress }: FeaturedRecipesProps) {
  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Recommended for You</Text>
        <TouchableOpacity>
          <Text style={styles.seeAll}>See all</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.recipesGrid}>
        {recipes.map((recipe) => (
          <TouchableOpacity
            key={recipe.id}
            style={styles.recipeCard}
            onPress={() => onRecipePress(recipe.id)}
          >
            <Image source={{ uri: recipe.image }} style={styles.recipeImage} />
            <View style={styles.recipeOverlay}>
              <View style={styles.recipeStats}>
                <View style={styles.recipeStat}>
                  <Flame size={12} color="#FF6B35" />
                  <Text style={styles.recipeStatText}>{recipe.calories}</Text>
                </View>
                <View style={styles.recipeStat}>
                  <Clock size={12} color="#FFFFFF" />
                  <Text style={styles.recipeStatText}>{recipe.time}</Text>
                </View>
              </View>
            </View>
            <View style={styles.recipeInfo}>
              <Text style={styles.recipeTitle} numberOfLines={2}>
                {recipe.title}
              </Text>
              <View style={styles.recipeDetails}>
                <View style={styles.ratingContainer}>
                  <Star size={14} color="#F59E0B" fill="#F59E0B" />
                  <Text style={styles.ratingText}>{recipe.rating}</Text>
                </View>
                <Text style={styles.difficultyText}>{recipe.difficulty}</Text>
              </View>
            </View>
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
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E293B',
  },
  seeAll: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '600',
  },
  recipesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 24,
    gap: 16,
  },
  recipeCard: {
    width: '47%',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  recipeImage: {
    width: '100%',
    height: 140,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  recipeOverlay: {
    position: 'absolute',
    top: 12,
    right: 12,
  },
  recipeStats: {
    flexDirection: 'row',
    gap: 8,
  },
  recipeStat: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    gap: 4,
  },
  recipeStatText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  recipeInfo: {
    padding: 16,
  },
  recipeTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 8,
    lineHeight: 20,
  },
  recipeDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingText: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '600',
  },
  difficultyText: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '500',
  },
});