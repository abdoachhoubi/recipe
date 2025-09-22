import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Heart, Share2, Clock, Users, Star, Minus, Plus, ShoppingCart, Info } from 'lucide-react-native';
import { router, useLocalSearchParams } from 'expo-router';

const recipeData = {
  1: {
    title: 'Fluffy Coconut Pancakes',
    image: 'https://images.pexels.com/photos/376464/pexels-photo-376464.jpeg?auto=compress&cs=tinysrgb&w=600',
    time: '25 min',
    servings: 4,
    rating: 4.8,
    difficulty: 'Easy',
    calories: 520,
    description: 'Light, fluffy, and incredibly delicious coconut pancakes perfect for weekend breakfast. These pancakes are made with coconut milk and shredded coconut for an amazing tropical flavor.',
    ingredients: [
      { name: 'All-purpose flour', amount: '2', unit: 'cups', grams: 240 },
      { name: 'Coconut milk', amount: '1.5', unit: 'cups', grams: 360 },
      { name: 'Large eggs', amount: '2', unit: 'large', grams: 100 },
      { name: 'Sugar', amount: '3', unit: 'tbsp', grams: 36 },
      { name: 'Baking powder', amount: '2', unit: 'tsp', grams: 8 },
      { name: 'Salt', amount: '0.5', unit: 'tsp', grams: 3 },
      { name: 'Shredded coconut', amount: '0.5', unit: 'cup', grams: 40 },
      { name: 'Vanilla extract', amount: '1', unit: 'tsp', grams: 4 },
    ],
    instructions: [
      {
        step: 1,
        title: 'Mix dry ingredients',
        text: 'In a large bowl, whisk together flour, sugar, baking powder, and salt until well combined.',
        image: 'https://images.pexels.com/photos/4198013/pexels-photo-4198013.jpeg?auto=compress&cs=tinysrgb&w=400',
        duration: '2 min',
      },
      {
        step: 2,
        title: 'Combine wet ingredients',
        text: 'In another bowl, combine coconut milk, eggs, and vanilla extract. Whisk until smooth and well blended.',
        image: 'https://images.pexels.com/photos/8105262/pexels-photo-8105262.jpeg?auto=compress&cs=tinysrgb&w=400',
        duration: '3 min',
      },
      {
        step: 3,
        title: 'Make the batter',
        text: 'Pour wet ingredients into dry ingredients and stir until just combined. Don\'t overmix. Fold in shredded coconut.',
        image: 'https://images.pexels.com/photos/5876695/pexels-photo-5876695.jpeg?auto=compress&cs=tinysrgb&w=400',
        duration: '2 min',
      },
      {
        step: 4,
        title: 'Heat the pan',
        text: 'Heat a non-stick pan or griddle over medium heat. Lightly grease with butter or cooking spray.',
        image: 'https://images.pexels.com/photos/8105348/pexels-photo-8105348.jpeg?auto=compress&cs=tinysrgb&w=400',
        duration: '2 min',
      },
      {
        step: 5,
        title: 'Cook the pancakes',
        text: 'Pour 1/4 cup of batter for each pancake. Cook until bubbles form on surface (2-3 min), then flip and cook until golden brown.',
        image: 'https://images.pexels.com/photos/376464/pexels-photo-376464.jpeg?auto=compress&cs=tinysrgb&w=400',
        duration: '4 min per batch',
      },
    ],
    nutrition: {
      calories: 520,
      protein: 12,
      carbs: 65,
      fat: 24,
      fiber: 3,
      sugar: 8,
      sodium: 320,
    },
    allergens: ['Gluten', 'Eggs', 'May contain nuts'],
    tags: ['Breakfast', 'Vegetarian', 'Coconut', 'Pancakes'],
  },
};

export default function RecipeDetailScreen() {
  const { id } = useLocalSearchParams();
  const [servings, setServings] = useState(4);
  const [showNutrition, setShowNutrition] = useState(false);
  const [checkedIngredients, setCheckedIngredients] = useState<number[]>([]);
  const [currentStep, setCurrentStep] = useState(1);

  const recipe = recipeData[1]; // For demo purposes
  
  if (!recipe) {
    return (
      <SafeAreaView style={styles.container}>
        <Text>Recipe not found</Text>
      </SafeAreaView>
    );
  }

  const adjustAmount = (amount: string, originalServings: number, newServings: number) => {
    const numericAmount = parseFloat(amount);
    if (isNaN(numericAmount)) return amount;
    
    const adjustedAmount = (numericAmount * newServings) / originalServings;
    return adjustedAmount % 1 === 0 ? adjustedAmount.toString() : adjustedAmount.toFixed(1);
  };

  const toggleIngredient = (index: number) => {
    setCheckedIngredients(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  const addToShoppingList = () => {
    // In a real app, this would add ingredients to shopping list
    console.log('Added to shopping list');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Header Image */}
        <View style={styles.imageContainer}>
          <Image source={{ uri: recipe.image }} style={styles.headerImage} />
          <View style={styles.headerOverlay}>
            <TouchableOpacity 
              style={styles.backButton}
              onPress={() => router.back()}
            >
              <ArrowLeft size={24} color="#1E293B" strokeWidth={2} />
            </TouchableOpacity>
            <View style={styles.headerActions}>
              <TouchableOpacity style={styles.actionButton}>
                <Heart size={24} color="#1E293B" strokeWidth={2} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionButton}>
                <Share2 size={24} color="#1E293B" strokeWidth={2} />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <View style={styles.contentContainer}>
          {/* Recipe Header */}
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

          {/* Serving Size Adjuster */}
          <View style={styles.servingAdjuster}>
            <Text style={styles.sectionTitle}>Servings</Text>
            <View style={styles.servingControls}>
              <TouchableOpacity 
                style={styles.servingButton}
                onPress={() => setServings(Math.max(1, servings - 1))}
              >
                <Minus size={20} color="#64748B" strokeWidth={2} />
              </TouchableOpacity>
              <Text style={styles.servingCount}>{servings}</Text>
              <TouchableOpacity 
                style={styles.servingButton}
                onPress={() => setServings(servings + 1)}
              >
                <Plus size={20} color="#64748B" strokeWidth={2} />
              </TouchableOpacity>
            </View>
          </View>

          {/* Nutrition Toggle */}
          <TouchableOpacity 
            style={styles.nutritionToggle}
            onPress={() => setShowNutrition(!showNutrition)}
          >
            <View style={styles.nutritionToggleLeft}>
              <Info size={20} color="#64748B" strokeWidth={2} />
              <Text style={styles.nutritionToggleText}>Nutrition & Dietary Info</Text>
            </View>
            <Text style={styles.nutritionToggleIcon}>{showNutrition ? '−' : '+'}</Text>
          </TouchableOpacity>

          {/* Nutrition Panel */}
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

          {/* Ingredients */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Ingredients</Text>
              <TouchableOpacity 
                style={styles.addToCartButton}
                onPress={addToShoppingList}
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
                  onPress={() => toggleIngredient(index)}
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

          {/* Instructions */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Instructions</Text>
            <View style={styles.instructionsList}>
              {recipe.instructions.map((instruction) => (
                <View 
                  key={instruction.step} 
                  style={[
                    styles.instructionItem,
                    currentStep === instruction.step && styles.instructionItemActive
                  ]}
                >
                  <View style={styles.instructionHeader}>
                    <View style={[
                      styles.stepNumber,
                      currentStep === instruction.step && styles.stepNumberActive
                    ]}>
                      <Text style={[
                        styles.stepText,
                        currentStep === instruction.step && styles.stepTextActive
                      ]}>
                        {instruction.step}
                      </Text>
                    </View>
                    <View style={styles.instructionContent}>
                      <Text style={styles.instructionTitle}>{instruction.title}</Text>
                      <Text style={styles.instructionText}>{instruction.text}</Text>
                      <Text style={styles.instructionDuration}>⏱ {instruction.duration}</Text>
                    </View>
                  </View>
                  <Image 
                    source={{ uri: instruction.image }} 
                    style={styles.instructionImage} 
                  />
                  <TouchableOpacity 
                    style={styles.stepCompleteButton}
                    onPress={() => setCurrentStep(instruction.step + 1)}
                  >
                    <Text style={styles.stepCompleteText}>
                      {currentStep === instruction.step ? 'Mark as Complete' : 'Completed ✓'}
                    </Text>
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    flex: 1,
  },
  imageContainer: {
    position: 'relative',
  },
  headerImage: {
    width: '100%',
    height: 300,
  },
  headerOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: 20,
    paddingTop: 60,
  },
  backButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 16,
    padding: 12,
  },
  headerActions: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 16,
    padding: 12,
  },
  contentContainer: {
    padding: 24,
  },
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
  servingAdjuster: {
    backgroundColor: '#F8FAFC',
    borderRadius: 20,
    padding: 24,
    marginBottom: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  servingControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 24,
  },
  servingButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  servingCount: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1E293B',
    minWidth: 40,
    textAlign: 'center',
  },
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
  instructionsList: {
    gap: 24,
  },
  instructionItem: {
    backgroundColor: '#F8FAFC',
    borderRadius: 20,
    padding: 20,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  instructionItemActive: {
    backgroundColor: '#F0F9FF',
    borderColor: '#0EA5E9',
  },
  instructionHeader: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 16,
  },
  stepNumber: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E2E8F0',
  },
  stepNumberActive: {
    backgroundColor: '#0EA5E9',
    borderColor: '#0EA5E9',
  },
  stepText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#64748B',
  },
  stepTextActive: {
    color: '#FFFFFF',
  },
  instructionContent: {
    flex: 1,
  },
  instructionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 8,
    lineHeight: 24,
  },
  instructionText: {
    fontSize: 15,
    color: '#64748B',
    lineHeight: 22,
    marginBottom: 8,
  },
  instructionDuration: {
    fontSize: 13,
    color: '#94A3B8',
    fontWeight: '500',
  },
  instructionImage: {
    width: '100%',
    height: 160,
    borderRadius: 12,
    marginBottom: 16,
  },
  stepCompleteButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  stepCompleteText: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '600',
  },
});