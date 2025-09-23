import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import {
  useHomeSearch,
  dietaryFilters,
  mealTypes,
  popularIngredients,
  HomeHeader,
  SearchBar,
  DietaryFilters,
  MealCategories,
  PopularIngredientsComponent,
  FeaturedRecipes,
} from '../../features/home';

export default function HomeScreen() {
  const {
    searchQuery,
    setSearchQuery,
    selectedDiet,
    setSelectedDiet,
    selectedMeal,
    setSelectedMeal,
    selectedIngredients,
    toggleIngredient,
    getFilteredRecipes,
  } = useHomeSearch();

  const handleRecipePress = (recipeId: number) => {
    router.push(`/recipe/${recipeId}`);
  };

  const handleFilterPress = () => {
    // TODO: Implement filter modal/screen
    console.log('Filter pressed');
  };

  const filteredRecipes = getFilteredRecipes();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <HomeHeader />

        <SearchBar 
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onFilterPress={handleFilterPress}
        />

        <DietaryFilters 
          filters={dietaryFilters}
          selectedDiet={selectedDiet}
          onDietChange={setSelectedDiet}
        />

        <MealCategories 
          mealTypes={mealTypes}
          selectedMeal={selectedMeal}
          onMealChange={setSelectedMeal}
        />

        <PopularIngredientsComponent 
          ingredients={popularIngredients}
          selectedIngredients={selectedIngredients}
          onToggleIngredient={toggleIngredient}
        />

        <FeaturedRecipes 
          recipes={filteredRecipes}
          onRecipePress={handleRecipePress}
        />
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
});