import { useState } from 'react';
import { Alert } from 'react-native';
import { ShoppingItem, TabType } from './types';
import { initialShoppingList } from './data';

export const useShoppingList = () => {
  const [shoppingList, setShoppingList] = useState<ShoppingItem[]>(initialShoppingList);
  const [newItemName, setNewItemName] = useState('');
  const [newItemAmount, setNewItemAmount] = useState('');
  const [newItemUnit, setNewItemUnit] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<TabType>('shopping');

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

  return {
    shoppingList,
    newItemName,
    setNewItemName,
    newItemAmount,
    setNewItemAmount,
    newItemUnit,
    setNewItemUnit,
    searchQuery,
    setSearchQuery,
    activeTab,
    setActiveTab,
    toggleItem,
    deleteItem,
    addItem,
    clearCompleted,
    filteredItems,
    groupedItems,
    completedCount,
    totalCount,
  };
};