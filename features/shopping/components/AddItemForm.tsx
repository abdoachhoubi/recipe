import React from 'react';
import { View, TouchableOpacity, TextInput, StyleSheet } from 'react-native';
import { Plus } from 'lucide-react-native';

interface AddItemFormProps {
  newItemName: string;
  setNewItemName: (name: string) => void;
  newItemAmount: string;
  setNewItemAmount: (amount: string) => void;
  newItemUnit: string;
  setNewItemUnit: (unit: string) => void;
  onAddItem: () => void;
}

export const AddItemForm: React.FC<AddItemFormProps> = ({
  newItemName,
  setNewItemName,
  newItemAmount,
  setNewItemAmount,
  newItemUnit,
  setNewItemUnit,
  onAddItem,
}) => {
  return (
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
      <TouchableOpacity style={styles.addButton} onPress={onAddItem}>
        <Plus size={24} color="#FFFFFF" strokeWidth={2} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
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
});