import { DietaryFilter, MealType, FeaturedRecipe, PopularIngredients } from '../types';

export const dietaryFilters: DietaryFilter[] = [
  { id: 'all', name: 'All', icon: '🍽️' },
  { id: 'vegetarian', name: 'Vegetarian', icon: '🥬' },
  { id: 'vegan', name: 'Vegan', icon: '🌱' },
  { id: 'gluten-free', name: 'Gluten Free', icon: '🌾' },
  { id: 'keto', name: 'Keto', icon: '🥑' },
  { id: 'paleo', name: 'Paleo', icon: '🥩' },
];

export const mealTypes: MealType[] = [
  { id: 'breakfast', name: 'Breakfast', icon: '🌅' },
  { id: 'lunch', name: 'Lunch', icon: '☀️' },
  { id: 'dinner', name: 'Dinner', icon: '🌙' },
  { id: 'snacks', name: 'Snacks', icon: '🥨' },
  { id: 'dessert', name: 'Dessert', icon: '🍰' },
];

export const popularIngredients: PopularIngredients = [
  'Chicken', 'Salmon', 'Pasta', 'Rice', 'Eggs', 'Avocado', 'Spinach', 'Mushrooms'
];

export const featuredRecipes: FeaturedRecipe[] = [
  {
    id: 1,
    title: 'Fluffy Coconut Pancakes',
    image: 'https://images.pexels.com/photos/376464/pexels-photo-376464.jpeg?auto=compress&cs=tinysrgb&w=400',
    time: '25 min',
    rating: 4.8,
    calories: 520,
    difficulty: 'Easy',
    category: 'breakfast',
  },
  {
    id: 2,
    title: 'Fresh Caesar Salad',
    image: 'https://images.pexels.com/photos/1213710/pexels-photo-1213710.jpeg?auto=compress&cs=tinysrgb&w=400',
    time: '15 min',
    rating: 4.6,
    calories: 290,
    difficulty: 'Easy',
    category: 'lunch',
  },
  {
    id: 3,
    title: 'Herb-Crusted Salmon',
    image: 'https://images.pexels.com/photos/3622479/pexels-photo-3622479.jpeg?auto=compress&cs=tinysrgb&w=400',
    time: '30 min',
    rating: 4.9,
    calories: 420,
    difficulty: 'Medium',
    category: 'dinner',
  },
  {
    id: 4,
    title: 'Chocolate Avocado Mousse',
    image: 'https://images.pexels.com/photos/4099238/pexels-photo-4099238.jpeg?auto=compress&cs=tinysrgb&w=400',
    time: '10 min',
    rating: 4.7,
    calories: 180,
    difficulty: 'Easy',
    category: 'dessert',
  },
];