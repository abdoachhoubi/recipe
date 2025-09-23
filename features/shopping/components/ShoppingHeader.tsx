import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface ShoppingHeaderProps {
  completedCount: number;
  totalCount: number;
}

export const ShoppingHeader: React.FC<ShoppingHeaderProps> = ({
  completedCount,
  totalCount,
}) => {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>Shopping & Pantry</Text>
      <View style={styles.progressContainer}>
        <Text style={styles.progressText}>
          {completedCount} of {totalCount} items
        </Text>
        <View style={styles.progressBar}>
          <View 
            style={[
              styles.progressFill, 
              { width: `${totalCount > 0 ? (completedCount / totalCount) * 100 : 0}%` }
            ]} 
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 16,
  },
  progressContainer: {
    marginTop: 8,
  },
  progressText: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '500',
    marginBottom: 8,
  },
  progressBar: {
    height: 4,
    backgroundColor: '#E2E8F0',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#10B981',
  },
});