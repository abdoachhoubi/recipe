import React from 'react';
import { View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  RecipesHeader,
  TabSelector,
  SearchAndFilter,
  Filters,
  RecipeGrid,
  useRecipeFilters,
} from '../../features/recipes';

export default function RecipesScreen() {
  const {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    selectedDifficulty,
    setSelectedDifficulty,
    savedRecipes,
    showFilters,
    setShowFilters,
    activeTab,
    setActiveTab,
    toggleSaved,
    filteredRecipes,
  } = useRecipeFilters();

  return (
    <SafeAreaView style={styles.container}>
      <RecipesHeader filteredCount={filteredRecipes.length} />
      
      <TabSelector
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        savedCount={savedRecipes.length}
      />

      <SearchAndFilter
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        showFilters={showFilters}
        setShowFilters={setShowFilters}
      />

      {showFilters && (
        <Filters
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          selectedDifficulty={selectedDifficulty}
          setSelectedDifficulty={setSelectedDifficulty}
        />
      )}

      <RecipeGrid
        recipes={filteredRecipes}
        savedRecipes={savedRecipes}
        onToggleSaved={toggleSaved}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
});