export interface Recipe {
  id: number;
  title: string;
  image: string;
  time: string;
  rating: number;
  calories: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  category: 'breakfast' | 'lunch' | 'dinner' | 'dessert';
  tags: string[];
  saved: boolean;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
}

export type TabType = 'all' | 'saved';
export type DifficultyFilter = 'All' | 'Easy' | 'Medium' | 'Hard';