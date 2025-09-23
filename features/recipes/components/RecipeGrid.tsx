import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { Recipe } from '../types';
import { RecipeCard } from './RecipeCard';

interface RecipeGridProps {
  recipes: Recipe[];
  savedRecipes: number[];
  onToggleSaved: (recipeId: number) => void;
}

export const RecipeGrid: React.FC<RecipeGridProps> = ({
  recipes,
  savedRecipes,
  onToggleSaved,
}) => {
  const handleRecipePress = (recipeId: number) => {
    router.push(`/recipe/${recipeId}`);
  };

  return (
    <ScrollView 
      style={styles.content} 
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.recipesContainer}
    >
      {recipes.map((recipe) => (
        <RecipeCard
          key={recipe.id}
          recipe={recipe}
          onPress={() => handleRecipePress(recipe.id)}
          onToggleSaved={() => onToggleSaved(recipe.id)}
          isSaved={savedRecipes.includes(recipe.id)}
        />
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  content: {
    flex: 1,
  },
  recipesContainer: {
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
});