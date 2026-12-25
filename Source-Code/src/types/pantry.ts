export type Category =
  | 'Vegetables'
  | 'Fruit'
  | 'Dairy'
  | 'Protein'
  | 'Pantry'
  | 'Drinks';

export type PantryItem = {
  id: string;
  name: string;
  category: Category;
  quantity: number;
  unit: string;
  expiryDate: string;
  icon: string;
};

export type ShoppingItem = {
  id: string;
  name: string;
  quantity: string;
  category: Category;
  checked: boolean;
};

export type Recipe = {
  id: string;
  title: string;
  subtitle: string;
  minutes: number;
  match: number;
  icon: string;
  ingredients: string[];
};
