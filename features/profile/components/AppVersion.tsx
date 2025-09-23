import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface AppVersionProps {
  version: string;
}

export default function AppVersion({ version }: AppVersionProps) {
  return (
    <View style={styles.versionContainer}>
      <Text style={styles.versionText}>{version}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  versionContainer: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  versionText: {
    fontSize: 12,
    color: '#94A3B8',
  },
});