export interface Ingredient {
  name: string;
  amount: string;
  unit: string;
  grams: number;
}

export interface Instruction {
  step: number;
  title: string;
  text: string;
  image: string;
  duration: string;
}

export interface Nutrition {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  sugar: number;
  sodium: number;
}

export interface Recipe {
  id: number;
  title: string;
  image: string;
  time: string;
  servings: number;
  rating: number;
  difficulty: string;
  calories: number;
  description: string;
  ingredients: Ingredient[];
  instructions: Instruction[];
  nutrition: Nutrition;
  allergens: string[];
  tags: string[];
}

export type RecipeData = Recipe[];