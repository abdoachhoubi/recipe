import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { DietaryPreference } from '../types';

interface DietaryPreferencesProps {
  preferences: DietaryPreference[];
}

export default function DietaryPreferences({ preferences }: DietaryPreferencesProps) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Current Preferences</Text>
      <View style={styles.preferencesContainer}>
        {preferences.map((preference) => (
          <View key={preference.id} style={styles.preferenceChip}>
            <Text style={styles.preferenceText}>
              {preference.emoji} {preference.name}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E293B',
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  preferencesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 24,
    gap: 12,
  },
  preferenceChip: {
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  preferenceText: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '500',
  },
});