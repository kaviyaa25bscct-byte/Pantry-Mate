import { PantryItem, Recipe, ShoppingItem } from '../types/pantry';

export const demoPantry: PantryItem[] = [
  { id: '1', name: 'Avocados', category: 'Fruit', quantity: 4, unit: 'pcs', expiryDate: '2026-12-28', icon: '🥑' },
  { id: '2', name: 'Baby Spinach', category: 'Vegetables', quantity: 1, unit: 'bag', expiryDate: '2026-12-27', icon: '🥬' },
  { id: '3', name: 'Greek Yogurt', category: 'Dairy', quantity: 2, unit: 'cups', expiryDate: '2027-01-04', icon: '🥛' },
  { id: '4', name: 'Cherry Tomatoes', category: 'Vegetables', quantity: 3, unit: 'cups', expiryDate: '2026-12-30', icon: '🍅' },
  { id: '5', name: 'Eggs', category: 'Protein', quantity: 8, unit: 'pcs', expiryDate: '2027-01-12', icon: '🥚' },
  { id: '6', name: 'Brown Rice', category: 'Pantry', quantity: 1, unit: 'bag', expiryDate: '2027-06-01', icon: '🍚' },
  { id: '7', name: 'Almond Milk', category: 'Drinks', quantity: 1, unit: 'carton', expiryDate: '2027-01-03', icon: '🥛' },
];

export const demoShopping: ShoppingItem[] = [
  { id: 's1', name: 'Fresh basil', quantity: '1 bunch', category: 'Vegetables', checked: false },
  { id: 's2', name: 'Wholegrain pasta', quantity: '1 pack', category: 'Pantry', checked: false },
  { id: 's3', name: 'Blueberries', quantity: '250 g', category: 'Fruit', checked: true },
];

export const demoRecipes: Recipe[] = [
  {
    id: 'r1',
    title: 'Creamy Avocado Pasta',
    subtitle: 'Quick, fresh and creamy',
    minutes: 20,
    match: 92,
    icon: '🍝',
    ingredients: ['Avocados', 'Pasta', 'Baby Spinach', 'Cherry Tomatoes'],
  },
  {
    id: 'r2',
    title: 'Spinach Rice Bowl',
    subtitle: 'High-protein pantry dinner',
    minutes: 25,
    match: 86,
    icon: '🥗',
    ingredients: ['Brown Rice', 'Baby Spinach', 'Eggs'],
  },
];
