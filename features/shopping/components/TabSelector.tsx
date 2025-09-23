import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { ShoppingCart, Package } from 'lucide-react-native';
import { TabType } from '../types';

interface TabSelectorProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
}

export const TabSelector: React.FC<TabSelectorProps> = ({
  activeTab,
  setActiveTab,
}) => {
  return (
    <View style={styles.tabContainer}>
      <TouchableOpacity
        style={[styles.tab, activeTab === 'shopping' && styles.tabActive]}
        onPress={() => setActiveTab('shopping')}
      >
        <ShoppingCart size={20} color={activeTab === 'shopping' ? '#FFFFFF' : '#64748B'} strokeWidth={2} />
        <Text style={[styles.tabText, activeTab === 'shopping' && styles.tabTextActive]}>
          Shopping List
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.tab, activeTab === 'pantry' && styles.tabActive]}
        onPress={() => setActiveTab('pantry')}
      >
        <Package size={20} color={activeTab === 'pantry' ? '#FFFFFF' : '#64748B'} strokeWidth={2} />
        <Text style={[styles.tabText, activeTab === 'pantry' && styles.tabTextActive]}>
          Pantry
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  tabContainer: {
    flexDirection: 'row',
    marginHorizontal: 24,
    marginBottom: 24,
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
    gap: 8,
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
});