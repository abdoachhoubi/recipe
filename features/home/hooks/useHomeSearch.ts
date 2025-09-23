import { useState } from 'react';
import { HomeSearchFilters, FeaturedRecipe } from '../types';
import { featuredRecipes } from '../data';

export const useHomeSearch = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDiet, setSelectedDiet] = useState('all');
  const [selectedMeal, setSelectedMeal] = useState('breakfast');
  const [selectedIngredients, setSelectedIngredients] = useState<string[]>([]);

  const toggleIngredient = (ingredient: string) => {
    setSelectedIngredients(prev => 
      prev.includes(ingredient) 
        ? prev.filter(i => i !== ingredient)
        : [...prev, ingredient]
    );
  };

  const getFilteredRecipes = (): FeaturedRecipe[] => {
    return featuredRecipes.filter(recipe => {
      const matchesMeal = selectedMeal === 'all' || recipe.category === selectedMeal;
      const matchesSearch = searchQuery === '' || 
        recipe.title.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesMeal && matchesSearch;
    });
  };

  const clearSearch = () => {
    setSearchQuery('');
    setSelectedDiet('all');
    setSelectedMeal('breakfast');
    setSelectedIngredients([]);
  };

  return {
    searchQuery,
    setSearchQuery,
    selectedDiet,
    setSelectedDiet,
    selectedMeal,
    setSelectedMeal,
    selectedIngredients,
    toggleIngredient,
    getFilteredRecipes,
    clearSearch,
  };
};