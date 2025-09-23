import { useState } from 'react';
import { Recipe, TabType, DifficultyFilter } from './types';
import { allRecipes } from './data';

export const useRecipeFilters = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<DifficultyFilter>('All');
  const [savedRecipes, setSavedRecipes] = useState<number[]>([1, 3, 5, 7]);
  const [showFilters, setShowFilters] = useState(false);
  const [activeTab, setActiveTab] = useState<TabType>('all');

  const toggleSaved = (recipeId: number) => {
    setSavedRecipes(prev => 
      prev.includes(recipeId) 
        ? prev.filter(id => id !== recipeId)
        : [...prev, recipeId]
    );
  };

  const filteredRecipes = allRecipes.filter(recipe => {
    const matchesSearch = searchQuery === '' || 
      recipe.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      recipe.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesCategory = selectedCategory === 'all' || recipe.category === selectedCategory;
    const matchesDifficulty = selectedDifficulty === 'All' || recipe.difficulty === selectedDifficulty;
    const matchesTab = activeTab === 'all' || savedRecipes.includes(recipe.id);

    return matchesSearch && matchesCategory && matchesDifficulty && matchesTab;
  });

  return {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    selectedDifficulty,
    setSelectedDifficulty,
    savedRecipes,
    setSavedRecipes,
    showFilters,
    setShowFilters,
    activeTab,
    setActiveTab,
    toggleSaved,
    filteredRecipes,
  };
};