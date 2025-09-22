import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search, Filter, Clock, Star, Bookmark, Heart } from 'lucide-react-native';
import { router } from 'expo-router';

const allRecipes = [
  {
    id: 1,
    title: 'Fluffy Coconut Pancakes',
    image: 'https://images.pexels.com/photos/376464/pexels-photo-376464.jpeg?auto=compress&cs=tinysrgb&w=400',
    time: '25 min',
    rating: 4.8,
    calories: 520,
    difficulty: 'Easy',
    category: 'breakfast',
    tags: ['vegetarian', 'coconut'],
    saved: true,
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
    tags: ['vegetarian', 'salad'],
    saved: false,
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
    tags: ['seafood', 'healthy'],
    saved: true,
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
    tags: ['vegan', 'chocolate'],
    saved: false,
  },
  {
    id: 5,
    title: 'Mediterranean Quinoa Bowl',
    image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400',
    time: '20 min',
    rating: 4.5,
    calories: 350,
    difficulty: 'Easy',
    category: 'lunch',
    tags: ['vegan', 'healthy'],
    saved: true,
  },
  {
    id: 6,
    title: 'Classic Beef Tacos',
    image: 'https://images.pexels.com/photos/4958792/pexels-photo-4958792.jpeg?auto=compress&cs=tinysrgb&w=400',
    time: '35 min',
    rating: 4.4,
    calories: 480,
    difficulty: 'Medium',
    category: 'dinner',
    tags: ['mexican', 'beef'],
    saved: false,
  },
  {
    id: 7,
    title: 'Blueberry Overnight Oats',
    image: 'https://images.pexels.com/photos/704971/pexels-photo-704971.jpeg?auto=compress&cs=tinysrgb&w=400',
    time: '5 min',
    rating: 4.3,
    calories: 320,
    difficulty: 'Easy',
    category: 'breakfast',
    tags: ['healthy', 'overnight'],
    saved: true,
  },
  {
    id: 8,
    title: 'Thai Green Curry',
    image: 'https://images.pexels.com/photos/2664216/pexels-photo-2664216.jpeg?auto=compress&cs=tinysrgb&w=400',
    time: '45 min',
    rating: 4.6,
    calories: 390,
    difficulty: 'Hard',
    category: 'dinner',
    tags: ['thai', 'spicy'],
    saved: false,
  },
];

const categories = [
  { id: 'all', name: 'All', icon: '🍽️' },
  { id: 'breakfast', name: 'Breakfast', icon: '🌅' },
  { id: 'lunch', name: 'Lunch', icon: '☀️' },
  { id: 'dinner', name: 'Dinner', icon: '🌙' },
  { id: 'dessert', name: 'Dessert', icon: '🍰' },
];

const difficulties = ['All', 'Easy', 'Medium', 'Hard'];

export default function RecipesScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [savedRecipes, setSavedRecipes] = useState<number[]>([1, 3, 5, 7]);
  const [showFilters, setShowFilters] = useState(false);
  const [activeTab, setActiveTab] = useState<'all' | 'saved'>('all');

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

  const handleRecipePress = (recipeId: number) => {
    router.push(`/recipe/${recipeId}`);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Recipe Collection</Text>
        <Text style={styles.subtitle}>{filteredRecipes.length} recipes available</Text>
      </View>

      {/* Tab Selector */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'all' && styles.tabActive]}
          onPress={() => setActiveTab('all')}
        >
          <Text style={[styles.tabText, activeTab === 'all' && styles.tabTextActive]}>
            All Recipes
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'saved' && styles.tabActive]}
          onPress={() => setActiveTab('saved')}
        >
          <Heart size={16} color={activeTab === 'saved' ? '#FFFFFF' : '#64748B'} strokeWidth={2} />
          <Text style={[styles.tabText, activeTab === 'saved' && styles.tabTextActive]}>
            Saved ({savedRecipes.length})
          </Text>
        </TouchableOpacity>
      </View>

      {/* Search and Filter */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Search size={20} color="#94A3B8" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search recipes..."
            placeholderTextColor="#94A3B8"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
        <TouchableOpacity 
          style={[styles.filterButton, showFilters && styles.filterButtonActive]}
          onPress={() => setShowFilters(!showFilters)}
        >
          <Filter size={20} color={showFilters ? '#FFFFFF' : '#64748B'} strokeWidth={2} />
        </TouchableOpacity>
      </View>

      {/* Filters */}
      {showFilters && (
        <View style={styles.filtersContainer}>
          {/* Categories */}
          <View style={styles.filterSection}>
            <Text style={styles.filterSectionTitle}>Category</Text>
            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.filterScrollContainer}
            >
              {categories.map((category) => (
                <TouchableOpacity
                  key={category.id}
                  style={[
                    styles.filterChip,
                    selectedCategory === category.id && styles.filterChipActive
                  ]}
                  onPress={() => setSelectedCategory(category.id)}
                >
                  <Text style={styles.filterChipIcon}>{category.icon}</Text>
                  <Text style={[
                    styles.filterChipText,
                    selectedCategory === category.id && styles.filterChipTextActive
                  ]}>
                    {category.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* Difficulty */}
          <View style={styles.filterSection}>
            <Text style={styles.filterSectionTitle}>Difficulty</Text>
            <View style={styles.difficultyFilters}>
              {difficulties.map((difficulty) => (
                <TouchableOpacity
                  key={difficulty}
                  style={[
                    styles.difficultyChip,
                    selectedDifficulty === difficulty && styles.difficultyChipActive
                  ]}
                  onPress={() => setSelectedDifficulty(difficulty)}
                >
                  <Text style={[
                    styles.difficultyChipText,
                    selectedDifficulty === difficulty && styles.difficultyChipTextActive
                  ]}>
                    {difficulty}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>
      )}

      {/* Recipe Grid */}
      <ScrollView 
        style={styles.content} 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.recipesContainer}
      >
        {filteredRecipes.map((recipe) => (
          <TouchableOpacity
            key={recipe.id}
            style={styles.recipeCard}
            onPress={() => handleRecipePress(recipe.id)}
          >
            <Image source={{ uri: recipe.image }} style={styles.recipeImage} />
            
            {/* Recipe Overlay */}
            <View style={styles.recipeOverlay}>
              <TouchableOpacity
                style={styles.saveButton}
                onPress={() => toggleSaved(recipe.id)}
              >
                <Heart 
                  size={20} 
                  color={savedRecipes.includes(recipe.id) ? '#EF4444' : '#FFFFFF'}
                  fill={savedRecipes.includes(recipe.id) ? '#EF4444' : 'transparent'}
                  strokeWidth={2}
                />
              </TouchableOpacity>
            </View>

            {/* Recipe Info */}
            <View style={styles.recipeInfo}>
              <Text style={styles.recipeTitle} numberOfLines={2}>
                {recipe.title}
              </Text>
              
              <View style={styles.recipeDetails}>
                <View style={styles.recipeDetailItem}>
                  <Clock size={14} color="#64748B" strokeWidth={2} />
                  <Text style={styles.recipeDetailText}>{recipe.time}</Text>
                </View>
                <View style={styles.recipeDetailItem}>
                  <Star size={14} color="#F59E0B" fill="#F59E0B" strokeWidth={2} />
                  <Text style={styles.recipeDetailText}>{recipe.rating}</Text>
                </View>
              </View>

              <View style={styles.recipeMetadata}>
                <Text style={styles.recipeCalories}>{recipe.calories} cal</Text>
                <View style={[
                  styles.difficultyBadge,
                  recipe.difficulty === 'Easy' && styles.difficultyEasy,
                  recipe.difficulty === 'Medium' && styles.difficultyMedium,
                  recipe.difficulty === 'Hard' && styles.difficultyHard,
                ]}>
                  <Text style={[
                    styles.difficultyText,
                    recipe.difficulty === 'Easy' && styles.difficultyTextEasy,
                    recipe.difficulty === 'Medium' && styles.difficultyTextMedium,
                    recipe.difficulty === 'Hard' && styles.difficultyTextHard,
                  ]}>
                    {recipe.difficulty}
                  </Text>
                </View>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#64748B',
  },
  tabContainer: {
    flexDirection: 'row',
    marginHorizontal: 24,
    marginBottom: 20,
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    padding: 4,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    gap: 6,
  },
  tabActive: {
    backgroundColor: '#1E293B',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748B',
  },
  tabTextActive: {
    color: '#FFFFFF',
  },
  searchContainer: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    marginBottom: 20,
    gap: 12,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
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
  },
  filterButton: {
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterButtonActive: {
    backgroundColor: '#1E293B',
    borderColor: '#1E293B',
  },
  filtersContainer: {
    paddingHorizontal: 24,
    paddingBottom: 20,
    backgroundColor: '#F8FAFC',
    marginHorizontal: 24,
    marginBottom: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  filterSection: {
    paddingVertical: 16,
  },
  filterSectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 12,
  },
  filterScrollContainer: {
    gap: 12,
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 6,
  },
  filterChipActive: {
    backgroundColor: '#1E293B',
    borderColor: '#1E293B',
  },
  filterChipIcon: {
    fontSize: 14,
  },
  filterChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
  },
  filterChipTextActive: {
    color: '#FFFFFF',
  },
  difficultyFilters: {
    flexDirection: 'row',
    gap: 8,
  },
  difficultyChip: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  difficultyChipActive: {
    backgroundColor: '#1E293B',
    borderColor: '#1E293B',
  },
  difficultyChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
  },
  difficultyChipTextActive: {
    color: '#FFFFFF',
  },
  content: {
    flex: 1,
  },
  recipesContainer: {
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  recipeCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    marginBottom: 20,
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
    height: 180,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  recipeOverlay: {
    position: 'absolute',
    top: 12,
    right: 12,
  },
  saveButton: {
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    borderRadius: 20,
    padding: 8,
  },
  recipeInfo: {
    padding: 20,
  },
  recipeTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 12,
    lineHeight: 24,
  },
  recipeDetails: {
    flexDirection: 'row',
    gap: 20,
    marginBottom: 12,
  },
  recipeDetailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  recipeDetailText: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '500',
  },
  recipeMetadata: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  recipeCalories: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '600',
  },
  difficultyBadge: {
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  difficultyEasy: {
    backgroundColor: '#DCFCE7',
  },
  difficultyMedium: {
    backgroundColor: '#FEF3C7',
  },
  difficultyHard: {
    backgroundColor: '#FEE2E2',
  },
  difficultyText: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  difficultyTextEasy: {
    color: '#166534',
  },
  difficultyTextMedium: {
    color: '#92400E',
  },
  difficultyTextHard: {
    color: '#991B1B',
  },
});