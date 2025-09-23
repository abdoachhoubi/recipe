import React from 'react';
import { View, TouchableOpacity, Image, Text, StyleSheet } from 'react-native';
import { Clock, Star, Heart } from 'lucide-react-native';
import { Recipe } from '../types';

interface RecipeCardProps {
  recipe: Recipe;
  onPress: () => void;
  onToggleSaved: () => void;
  isSaved: boolean;
}

export const RecipeCard: React.FC<RecipeCardProps> = ({
  recipe,
  onPress,
  onToggleSaved,
  isSaved,
}) => {
  return (
    <TouchableOpacity style={styles.recipeCard} onPress={onPress}>
      <Image source={{ uri: recipe.image }} style={styles.recipeImage} />
      
      {/* Recipe Overlay */}
      <View style={styles.recipeOverlay}>
        <TouchableOpacity style={styles.saveButton} onPress={onToggleSaved}>
          <Heart 
            size={20} 
            color={isSaved ? '#EF4444' : '#FFFFFF'}
            fill={isSaved ? '#EF4444' : 'transparent'}
            strokeWidth={2}
          />
        </TouchableOpacity>
      </View>

      {/* Recipe Info */}
      <View style={styles.recipeInfo}>
        <Text style={styles.recipeTitle} numberOfLines={2}>
          {recipe.title}
        </Text>
        
        <View style={styles.recipeDetails}>
          <View style={styles.recipeDetailItem}>
            <Clock size={14} color="#64748B" strokeWidth={2} />
            <Text style={styles.recipeDetailText}>{recipe.time}</Text>
          </View>
          <View style={styles.recipeDetailItem}>
            <Star size={14} color="#F59E0B" fill="#F59E0B" strokeWidth={2} />
            <Text style={styles.recipeDetailText}>{recipe.rating}</Text>
          </View>
        </View>

        <View style={styles.recipeMetadata}>
          <Text style={styles.recipeCalories}>{recipe.calories} cal</Text>
          <View style={[
            styles.difficultyBadge,
            recipe.difficulty === 'Easy' && styles.difficultyEasy,
            recipe.difficulty === 'Medium' && styles.difficultyMedium,
            recipe.difficulty === 'Hard' && styles.difficultyHard,
          ]}>
            <Text style={[
              styles.difficultyText,
              recipe.difficulty === 'Easy' && styles.difficultyTextEasy,
              recipe.difficulty === 'Medium' && styles.difficultyTextMedium,
              recipe.difficulty === 'Hard' && styles.difficultyTextHard,
            ]}>
              {recipe.difficulty}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  recipeCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    marginBottom: 20,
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
    height: 180,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  recipeOverlay: {
    position: 'absolute',
    top: 12,
    right: 12,
  },
  saveButton: {
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    borderRadius: 20,
    padding: 8,
  },
  recipeInfo: {
    padding: 20,
  },
  recipeTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 12,
    lineHeight: 24,
  },
  recipeDetails: {
    flexDirection: 'row',
    gap: 20,
    marginBottom: 12,
  },
  recipeDetailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  recipeDetailText: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '500',
  },
  recipeMetadata: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  recipeCalories: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '600',
  },
  difficultyBadge: {
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  difficultyEasy: {
    backgroundColor: '#DCFCE7',
  },
  difficultyMedium: {
    backgroundColor: '#FEF3C7',
  },
  difficultyHard: {
    backgroundColor: '#FEE2E2',
  },
  difficultyText: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  difficultyTextEasy: {
    color: '#166534',
  },
  difficultyTextMedium: {
    color: '#92400E',
  },
  difficultyTextHard: {
    color: '#991B1B',
  },
});