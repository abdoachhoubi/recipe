import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface HomeHeaderProps {
  userName?: string;
}

export default function HomeHeader({ userName = 'John' }: HomeHeaderProps) {
  return (
    <View style={styles.header}>
      <Text style={styles.greeting}>What are you feeling,</Text>
      <Text style={styles.userName}>{userName}?</Text>
    </View>
  );
}

const styles = StyleSheet.create({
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
});