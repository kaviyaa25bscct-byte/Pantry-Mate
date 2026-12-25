import AsyncStorage from '@react-native-async-storage/async-storage';
import { PantryItem, ShoppingItem } from '../types/pantry';

const PANTRY_KEY = '@pantry-mate/pantry';
const SHOPPING_KEY = '@pantry-mate/shopping';

export async function loadJson<T>(key: string, fallback: T): Promise<T> {
  try {
    const value = await AsyncStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
}

export async function saveJson<T>(key: string, value: T): Promise<void> {
  await AsyncStorage.setItem(key, JSON.stringify(value));
}

export const pantryStorage = {
  load: (fallback: PantryItem[]) => loadJson(PANTRY_KEY, fallback),
  save: (items: PantryItem[]) => saveJson(PANTRY_KEY, items),
};

export const shoppingStorage = {
  load: (fallback: ShoppingItem[]) => loadJson(SHOPPING_KEY, fallback),
  save: (items: ShoppingItem[]) => saveJson(SHOPPING_KEY, items),
};
