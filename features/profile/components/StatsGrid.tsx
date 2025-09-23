import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { ProfileStat } from '../types';

interface StatsGridProps {
  stats: ProfileStat[];
}

export default function StatsGrid({ stats }: StatsGridProps) {
  return (
    <View style={styles.statsContainer}>
      {stats.map((stat, index) => (
        <TouchableOpacity key={index} style={styles.statCard}>
          <View style={[styles.statIcon, { backgroundColor: `${stat.color}15` }]}>
            <stat.icon size={20} color={stat.color} strokeWidth={2} />
          </View>
          <Text style={styles.statValue}>{stat.value}</Text>
          <Text style={styles.statLabel}>{stat.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    marginBottom: 32,
    gap: 16,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  statIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 11,
    color: '#64748B',
    fontWeight: '500',
    textAlign: 'center',
    lineHeight: 14,
  },
});