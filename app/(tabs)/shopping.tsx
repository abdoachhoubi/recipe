import React from 'react';
import { View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ShoppingHeader,
  TabSelector,
  SearchAndClear,
  AddItemForm,
  ShoppingList,
  PantryView,
  useShoppingList,
} from '../../features/shopping';

export default function ShoppingScreen() {
  const {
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
    groupedItems,
    completedCount,
    totalCount,
  } = useShoppingList();

  return (
    <SafeAreaView style={styles.container}>
      <ShoppingHeader 
        completedCount={completedCount}
        totalCount={totalCount}
      />

      <TabSelector
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {activeTab === 'shopping' ? (
        <>
          <SearchAndClear
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            completedCount={completedCount}
            onClearCompleted={clearCompleted}
          />

          <AddItemForm
            newItemName={newItemName}
            setNewItemName={setNewItemName}
            newItemAmount={newItemAmount}
            setNewItemAmount={setNewItemAmount}
            newItemUnit={newItemUnit}
            setNewItemUnit={setNewItemUnit}
            onAddItem={addItem}
          />

          <ShoppingList
            groupedItems={groupedItems}
            onToggleItem={toggleItem}
            onDeleteItem={deleteItem}
          />
        </>
      ) : (
        <PantryView />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
});