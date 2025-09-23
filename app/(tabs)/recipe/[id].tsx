import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams } from 'expo-router';
import { 
  getRecipeById, 
  useRecipeState,
  RecipeHeader,
  RecipeInfo,
  ServingAdjuster,
  NutritionPanel,
  IngredientsList,
  InstructionsList
} from '../../../features/recipe';

export default function RecipeDetailScreen() {
  const { id } = useLocalSearchParams();
  const recipeId = parseInt(id as string, 10) || 1;
  const recipe = getRecipeById(recipeId);
  
  const {
    servings,
    showNutrition,
    checkedIngredients,
    currentStep,
    adjustAmount,
    toggleIngredient,
    addToShoppingList,
    incrementServings,
    decrementServings,
    toggleNutrition,
    completeStep,
  } = useRecipeState(recipe?.servings || 4);

  if (!recipe) {
    return (
      <SafeAreaView style={styles.container}>
        <Text>Recipe not found</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <RecipeHeader recipe={recipe} />

        <View style={styles.contentContainer}>
          <RecipeInfo recipe={recipe} servings={servings} />

          <ServingAdjuster 
            servings={servings}
            onIncrement={incrementServings}
            onDecrement={decrementServings}
          />

          <NutritionPanel 
            recipe={recipe}
            servings={servings}
            showNutrition={showNutrition}
            onToggle={toggleNutrition}
          />

          <IngredientsList 
            recipe={recipe}
            servings={servings}
            checkedIngredients={checkedIngredients}
            onToggleIngredient={toggleIngredient}
            onAddToShoppingList={addToShoppingList}
            adjustAmount={adjustAmount}
          />

          <InstructionsList 
            recipe={recipe}
            currentStep={currentStep}
            onCompleteStep={completeStep}
          />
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
  contentContainer: {
    padding: 24,
  },
});