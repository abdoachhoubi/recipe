import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Image, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search, SlidersHorizontal, Clock, Star, Flame } from 'lucide-react-native';
import { router } from 'expo-router';

const dietaryFilters = [
  { id: 'all', name: 'All', icon: '🍽️' },
  { id: 'vegetarian', name: 'Vegetarian', icon: '🥬' },
  { id: 'vegan', name: 'Vegan', icon: '🌱' },
  { id: 'gluten-free', name: 'Gluten Free', icon: '🌾' },
  { id: 'keto', name: 'Keto', icon: '🥑' },
  { id: 'paleo', name: 'Paleo', icon: '🥩' },
];

const mealTypes = [
  { id: 'breakfast', name: 'Breakfast', icon: '🌅' },
  { id: 'lunch', name: 'Lunch', icon: '☀️' },
  { id: 'dinner', name: 'Dinner', icon: '🌙' },
  { id: 'snacks', name: 'Snacks', icon: '🥨' },
  { id: 'dessert', name: 'Dessert', icon: '🍰' },
];

const popularIngredients = [
  'Chicken', 'Salmon', 'Pasta', 'Rice', 'Eggs', 'Avocado', 'Spinach', 'Mushrooms'
];

const featuredRecipes = [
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

export default function HomeScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDiet, setSelectedDiet] = useState('all');
  const [selectedMeal, setSelectedMeal] = useState('breakfast');
  const [selectedIngredients, setSelectedIngredients] = useState<string[]>([]);

  const handleRecipePress = (recipeId: number) => {
    router.push(`/recipe/${recipeId}`);
  };

  const toggleIngredient = (ingredient: string) => {
    setSelectedIngredients(prev => 
      prev.includes(ingredient) 
        ? prev.filter(i => i !== ingredient)
        : [...prev, ingredient]
    );
  };

  const filteredRecipes = featuredRecipes.filter(recipe => {
    const matchesMeal = selectedMeal === 'all' || recipe.category === selectedMeal;
    const matchesSearch = searchQuery === '' || 
      recipe.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesMeal && matchesSearch;
  });

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.greeting}>What are you feeling,</Text>
          <Text style={styles.userName}>John?</Text>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <Search size={20} color="#94A3B8" style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search dishes, ingredients..."
              placeholderTextColor="#94A3B8"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
          <TouchableOpacity style={styles.filterButton}>
            <SlidersHorizontal size={20} color="#64748B" strokeWidth={2} />
          </TouchableOpacity>
        </View>

        {/* Dietary Preferences */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Dietary Preferences</Text>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            style={styles.filtersScroll}
            contentContainerStyle={styles.filtersContainer}
          >
            {dietaryFilters.map((filter) => (
              <TouchableOpacity
                key={filter.id}
                style={[
                  styles.filterChip,
                  selectedDiet === filter.id && styles.filterChipActive
                ]}
                onPress={() => setSelectedDiet(filter.id)}
              >
                <Text style={styles.filterIcon}>{filter.icon}</Text>
                <Text style={[
                  styles.filterText,
                  selectedDiet === filter.id && styles.filterTextActive
                ]}>
                  {filter.name}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Meal Categories */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Meal Type</Text>
          <View style={styles.mealGrid}>
            {mealTypes.map((meal) => (
              <TouchableOpacity
                key={meal.id}
                style={[
                  styles.mealCard,
                  selectedMeal === meal.id && styles.mealCardActive
                ]}
                onPress={() => setSelectedMeal(meal.id)}
              >
                <Text style={styles.mealIcon}>{meal.icon}</Text>
                <Text style={[
                  styles.mealText,
                  selectedMeal === meal.id && styles.mealTextActive
                ]}>
                  {meal.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Popular Ingredients */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Popular Ingredients</Text>
          <View style={styles.ingredientsContainer}>
            {popularIngredients.map((ingredient) => (
              <Pressable
                key={ingredient}
                style={[
                  styles.ingredientTag,
                  selectedIngredients.includes(ingredient) && styles.ingredientTagActive
                ]}
                onPress={() => toggleIngredient(ingredient)}
              >
                <Text style={[
                  styles.ingredientText,
                  selectedIngredients.includes(ingredient) && styles.ingredientTextActive
                ]}>
                  {ingredient}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Featured Recipes */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recommended for You</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>See all</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.recipesGrid}>
            {filteredRecipes.map((recipe) => (
              <TouchableOpacity
                key={recipe.id}
                style={styles.recipeCard}
                onPress={() => handleRecipePress(recipe.id)}
              >
                <Image source={{ uri: recipe.image }} style={styles.recipeImage} />
                <View style={styles.recipeOverlay}>
                  <View style={styles.recipeStats}>
                    <View style={styles.recipeStat}>
                      <Flame size={12} color="#FF6B35" />
                      <Text style={styles.recipeStatText}>{recipe.calories}</Text>
                    </View>
                    <View style={styles.recipeStat}>
                      <Clock size={12} color="#FFFFFF" />
                      <Text style={styles.recipeStatText}>{recipe.time}</Text>
                    </View>
                  </View>
                </View>
                <View style={styles.recipeInfo}>
                  <Text style={styles.recipeTitle} numberOfLines={2}>
                    {recipe.title}
                  </Text>
                  <View style={styles.recipeDetails}>
                    <View style={styles.ratingContainer}>
                      <Star size={14} color="#F59E0B" fill="#F59E0B" />
                      <Text style={styles.ratingText}>{recipe.rating}</Text>
                    </View>
                    <Text style={styles.difficultyText}>{recipe.difficulty}</Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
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
  header: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 32,
  },
  greeting: {
    fontSize: 24,
    fontWeight: '400',
    color: '#64748B',
    marginBottom: 4,
  },
  userName: {
    fontSize: 32,
    fontWeight: '700',
    color: '#1E293B',
  },
  searchContainer: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    marginBottom: 40,
    gap: 16,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 24,
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#1E293B',
    fontWeight: '400',
  },
  filterButton: {
    backgroundColor: '#F8FAFC',
    borderRadius: 24,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 56,
  },
  section: {
    marginBottom: 40,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E293B',
    paddingHorizontal: 24,
    marginBottom: 20,
  },
  seeAll: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '600',
  },
  filtersScroll: {
    paddingLeft: 24,
  },
  filtersContainer: {
    paddingRight: 24,
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  filterChipActive: {
    backgroundColor: '#1E293B',
    borderColor: '#1E293B',
  },
  filterIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  filterText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748B',
  },
  filterTextActive: {
    color: '#FFFFFF',
  },
  mealGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 24,
    gap: 12,
  },
  mealCard: {
    flex: 1,
    minWidth: '30%',
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  mealCardActive: {
    backgroundColor: '#1E293B',
    borderColor: '#1E293B',
  },
  mealIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  mealText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
    textAlign: 'center',
  },
  mealTextActive: {
    color: '#FFFFFF',
  },
  ingredientsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 24,
    gap: 8,
  },
  ingredientTag: {
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  ingredientTagActive: {
    backgroundColor: '#1E293B',
    borderColor: '#1E293B',
  },
  ingredientText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#64748B',
  },
  ingredientTextActive: {
    color: '#FFFFFF',
  },
  recipesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 24,
    gap: 16,
  },
  recipeCard: {
    width: '47%',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  recipeImage: {
    width: '100%',
    height: 140,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  recipeOverlay: {
    position: 'absolute',
    top: 12,
    right: 12,
  },
  recipeStats: {
    flexDirection: 'row',
    gap: 8,
  },
  recipeStat: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    gap: 4,
  },
  recipeStatText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  recipeInfo: {
    padding: 16,
  },
  recipeTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 8,
    lineHeight: 20,
  },
  recipeDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingText: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '600',
  },
  difficultyText: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '500',
  },
});