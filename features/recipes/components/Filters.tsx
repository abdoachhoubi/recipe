import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { Category, DifficultyFilter } from '../types';
import { categories, difficulties } from '../data';

interface FiltersProps {
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  selectedDifficulty: DifficultyFilter;
  setSelectedDifficulty: (difficulty: DifficultyFilter) => void;
}

export const Filters: React.FC<FiltersProps> = ({
  selectedCategory,
  setSelectedCategory,
  selectedDifficulty,
  setSelectedDifficulty,
}) => {
  return (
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
              onPress={() => setSelectedDifficulty(difficulty as DifficultyFilter)}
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
  );
};

const styles = StyleSheet.create({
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
});