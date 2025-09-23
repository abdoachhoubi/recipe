import { recipeData } from './recipes';
import { Recipe } from '../types';

export const getRecipeById = (id: number): Recipe | undefined => {
  return recipeData.find(recipe => recipe.id === id);
};

export const getAllRecipes = (): Recipe[] => {
  return recipeData;
};

export * from './recipes';