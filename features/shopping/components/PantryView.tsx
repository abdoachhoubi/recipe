import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { pantryItems } from '../data';

export const PantryView: React.FC = () => {
  return (
    <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.pantryContainer}>
        <Text style={styles.pantryTitle}>Pantry Essentials</Text>
        <Text style={styles.pantrySubtitle}>Keep track of your basic ingredients</Text>
        
        <View style={styles.pantryList}>
          {pantryItems.map((item, index) => (
            <View key={index} style={styles.pantryItem}>
              <View style={styles.pantryItemContent}>
                <Text style={styles.pantryItemName}>{item.name}</Text>
                <Text style={styles.pantryItemAmount}>{item.amount}</Text>
              </View>
              <View style={styles.pantryItemStatus}>
                <View style={[
                  styles.statusIndicator,
                  { backgroundColor: item.expiryDays > 90 ? '#10B981' : item.expiryDays > 30 ? '#F59E0B' : '#EF4444' }
                ]} />
                <Text style={styles.expiryText}>
                  {item.expiryDays > 90 ? 'Fresh' : item.expiryDays > 30 ? 'Use soon' : 'Expires soon'}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  content: {
    flex: 1,
  },
  pantryContainer: {
    padding: 24,
  },
  pantryTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 8,
  },
  pantrySubtitle: {
    fontSize: 14,
    color: '#64748B',
    marginBottom: 24,
  },
  pantryList: {
    gap: 16,
  },
  pantryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  pantryItemContent: {
    flex: 1,
  },
  pantryItemName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E293B',
    marginBottom: 4,
  },
  pantryItemAmount: {
    fontSize: 14,
    color: '#64748B',
  },
  pantryItemStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statusIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  expiryText: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '500',
  },
});