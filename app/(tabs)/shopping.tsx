import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search, Plus, Trash2, Check, ShoppingCart, Package } from 'lucide-react-native';

interface ShoppingItem {
  id: number;
  name: string;
  amount: string;
  unit: string;
  category: string;
  completed: boolean;
  recipe?: string;
}

const initialShoppingList: ShoppingItem[] = [
  { id: 1, name: 'All-purpose flour', amount: '2', unit: 'cups', category: 'Baking', completed: false, recipe: 'Coconut Pancakes' },
  { id: 2, name: 'Coconut milk', amount: '1.5', unit: 'cups', category: 'Dairy', completed: true, recipe: 'Coconut Pancakes' },
  { id: 3, name: 'Large eggs', amount: '2', unit: 'large', category: 'Dairy', completed: false, recipe: 'Coconut Pancakes' },
  { id: 4, name: 'Sugar', amount: '3', unit: 'tbsp', category: 'Baking', completed: false, recipe: 'Coconut Pancakes' },
  { id: 5, name: 'Baking powder', amount: '2', unit: 'tsp', category: 'Baking', completed: false },
  { id: 6, name: 'Shredded coconut', amount: '0.5', unit: 'cup', category: 'Baking', completed: false },
  { id: 7, name: 'Vanilla extract', amount: '1', unit: 'tsp', category: 'Baking', completed: false },
  { id: 8, name: 'Salmon fillets', amount: '4', unit: 'pieces', category: 'Seafood', completed: false, recipe: 'Herb-Crusted Salmon' },
  { id: 9, name: 'Fresh herbs', amount: '1', unit: 'bunch', category: 'Produce', completed: false },
  { id: 10, name: 'Olive oil', amount: '2', unit: 'tbsp', category: 'Oils', completed: true },
];

const pantryItems = [
  { name: 'Salt', amount: '500g', expiryDays: 365 },
  { name: 'Black pepper', amount: '100g', expiryDays: 180 },
  { name: 'Olive oil', amount: '750ml', expiryDays: 90 },
  { name: 'Garlic powder', amount: '50g', expiryDays: 120 },
  { name: 'Paprika', amount: '30g', expiryDays: 90 },
];

export default function ShoppingScreen() {
  const [shoppingList, setShoppingList] = useState<ShoppingItem[]>(initialShoppingList);
  const [newItemName, setNewItemName] = useState('');
  const [newItemAmount, setNewItemAmount] = useState('');
  const [newItemUnit, setNewItemUnit] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'shopping' | 'pantry'>('shopping');

  const toggleItem = (id: number) => {
    setShoppingList(prev => 
      prev.map(item => 
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const deleteItem = (id: number) => {
    Alert.alert(
      'Delete Item',
      'Are you sure you want to remove this item?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => {
          setShoppingList(prev => prev.filter(item => item.id !== id));
        }},
      ]
    );
  };

  const addItem = () => {
    if (!newItemName.trim()) return;

    const newItem: ShoppingItem = {
      id: Date.now(),
      name: newItemName.trim(),
      amount: newItemAmount || '1',
      unit: newItemUnit || 'piece',
      category: 'Other',
      completed: false,
    };

    setShoppingList(prev => [...prev, newItem]);
    setNewItemName('');
    setNewItemAmount('');
    setNewItemUnit('');
  };

  const clearCompleted = () => {
    Alert.alert(
      'Clear Completed',
      'Remove all completed items from your list?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Clear', onPress: () => {
          setShoppingList(prev => prev.filter(item => !item.completed));
        }},
      ]
    );
  };

  const filteredItems = shoppingList.filter(item =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (item.recipe && item.recipe.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const groupedItems = filteredItems.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, ShoppingItem[]>);

  const completedCount = shoppingList.filter(item => item.completed).length;
  const totalCount = shoppingList.length;

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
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

      {/* Tab Selector */}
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

      {activeTab === 'shopping' ? (
        <>
          {/* Search Bar */}
          <View style={styles.searchContainer}>
            <View style={styles.searchBar}>
              <Search size={20} color="#94A3B8" style={styles.searchIcon} />
              <TextInput
                style={styles.searchInput}
                placeholder="Search shopping list..."
                placeholderTextColor="#94A3B8"
                value={searchQuery}
                onChangeText={setSearchQuery}
              />
            </View>
            {completedCount > 0 && (
              <TouchableOpacity style={styles.clearButton} onPress={clearCompleted}>
                <Trash2 size={18} color="#EF4444" strokeWidth={2} />
              </TouchableOpacity>
            )}
          </View>

          {/* Add New Item */}
          <View style={styles.addItemContainer}>
            <View style={styles.addItemInputs}>
              <TextInput
                style={[styles.addItemInput, styles.addItemInputMain]}
                placeholder="Add item..."
                placeholderTextColor="#94A3B8"
                value={newItemName}
                onChangeText={setNewItemName}
              />
              <TextInput
                style={styles.addItemInput}
                placeholder="Amount"
                placeholderTextColor="#94A3B8"
                value={newItemAmount}
                onChangeText={setNewItemAmount}
              />
              <TextInput
                style={styles.addItemInput}
                placeholder="Unit"
                placeholderTextColor="#94A3B8"
                value={newItemUnit}
                onChangeText={setNewItemUnit}
              />
            </View>
            <TouchableOpacity style={styles.addButton} onPress={addItem}>
              <Plus size={24} color="#FFFFFF" strokeWidth={2} />
            </TouchableOpacity>
          </View>

          {/* Shopping List */}
          <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
            {Object.entries(groupedItems).map(([category, items]) => (
              <View key={category} style={styles.categorySection}>
                <Text style={styles.categoryTitle}>{category}</Text>
                <View style={styles.categoryItems}>
                  {items.map((item) => (
                    <View key={item.id} style={styles.shoppingItem}>
                      <TouchableOpacity
                        style={styles.itemLeft}
                        onPress={() => toggleItem(item.id)}
                      >
                        <View style={[
                          styles.checkbox,
                          item.completed && styles.checkboxChecked
                        ]}>
                          {item.completed && (
                            <Check size={16} color="#FFFFFF" strokeWidth={2} />
                          )}
                        </View>
                        <View style={styles.itemContent}>
                          <Text style={[
                            styles.itemName,
                            item.completed && styles.itemNameCompleted
                          ]}>
                            {item.amount} {item.unit} {item.name}
                          </Text>
                          {item.recipe && (
                            <Text style={styles.itemRecipe}>from {item.recipe}</Text>
                          )}
                        </View>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={styles.deleteButton}
                        onPress={() => deleteItem(item.id)}
                      >
                        <Trash2 size={18} color="#EF4444" strokeWidth={2} />
                      </TouchableOpacity>
                    </View>
                  ))}
                </View>
              </View>
            ))}
          </ScrollView>
        </>
      ) : (
        // Pantry Tab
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
      )}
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
  clearButton: {
    backgroundColor: '#FEF2F2',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#FECACA',
    justifyContent: 'center',
    alignItems: 'center',
  },
  addItemContainer: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    marginBottom: 24,
    gap: 12,
  },
  addItemInputs: {
    flex: 1,
    flexDirection: 'row',
    gap: 8,
  },
  addItemInput: {
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 14,
    color: '#1E293B',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    flex: 1,
  },
  addItemInputMain: {
    flex: 2,
  },
  addButton: {
    backgroundColor: '#1E293B',
    borderRadius: 12,
    padding: 12,
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 48,
  },
  content: {
    flex: 1,
  },
  categorySection: {
    marginBottom: 32,
  },
  categoryTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E293B',
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  categoryItems: {
    paddingHorizontal: 24,
    gap: 12,
  },
  shoppingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  itemLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#CBD5E1',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxChecked: {
    backgroundColor: '#10B981',
    borderColor: '#10B981',
  },
  itemContent: {
    flex: 1,
  },
  itemName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1E293B',
    lineHeight: 22,
  },
  itemNameCompleted: {
    textDecorationLine: 'line-through',
    color: '#94A3B8',
  },
  itemRecipe: {
    fontSize: 12,
    color: '#64748B',
    fontStyle: 'italic',
    marginTop: 2,
  },
  deleteButton: {
    padding: 4,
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