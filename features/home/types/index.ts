export interface DietaryFilter {
  id: string;
  name: string;
  icon: string;
}

export interface MealType {
  id: string;
  name: string;
  icon: string;
}

export interface FeaturedRecipe {
  id: number;
  title: string;
  image: string;
  time: string;
  rating: number;
  calories: number;
  difficulty: string;
  category: string;
}

export type PopularIngredients = string[];

export interface HomeSearchFilters {
  searchQuery: string;
  selectedDiet: string;
  selectedMeal: string;
  selectedIngredients: string[];
}