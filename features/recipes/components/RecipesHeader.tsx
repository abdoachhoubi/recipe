import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface RecipesHeaderProps {
  filteredCount: number;
}

export const RecipesHeader: React.FC<RecipesHeaderProps> = ({ filteredCount }) => {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>Recipe Collection</Text>
      <Text style={styles.subtitle}>{filteredCount} recipes available</Text>
    </View>
  );
};

const styles = StyleSheet.create({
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
});