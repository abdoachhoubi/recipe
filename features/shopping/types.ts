export interface ShoppingItem {
  id: number;
  name: string;
  amount: string;
  unit: string;
  category: string;
  completed: boolean;
  recipe?: string;
}

export interface PantryItem {
  name: string;
  amount: string;
  expiryDays: number;
}

export type TabType = 'shopping' | 'pantry';