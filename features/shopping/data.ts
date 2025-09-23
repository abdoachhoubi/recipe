import { ShoppingItem, PantryItem } from './types';

export const initialShoppingList: ShoppingItem[] = [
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

export const pantryItems: PantryItem[] = [
  { name: 'Salt', amount: '500g', expiryDays: 365 },
  { name: 'Black pepper', amount: '100g', expiryDays: 180 },
  { name: 'Olive oil', amount: '750ml', expiryDays: 90 },
  { name: 'Garlic powder', amount: '50g', expiryDays: 120 },
  { name: 'Paprika', amount: '30g', expiryDays: 90 },
];