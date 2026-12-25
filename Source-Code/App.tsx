import { useEffect, useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { Modal, Pressable, SafeAreaView, StyleSheet, Text, TextInput, View } from 'react-native';
import { demoPantry, demoRecipes, demoShopping } from './src/data/demo';
import { pantryStorage, shoppingStorage } from './src/lib/storage';
import { HomeScreen } from './src/screens/HomeScreen';
import { PantryScreen } from './src/screens/PantryScreen';
import { ProfileScreen } from './src/screens/ProfileScreen';
import { RecipesScreen } from './src/screens/RecipesScreen';
import { ShoppingScreen } from './src/screens/ShoppingScreen';
import { theme } from './src/theme';
import { Category, PantryItem, ShoppingItem } from './src/types/pantry';

type Tab = 'home' | 'pantry' | 'shopping' | 'recipes' | 'profile';

const tabs: { id: Tab; label: string; icon: keyof typeof Ionicons.glyphMap }[] = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'pantry', label: 'Pantry', icon: 'cube' },
  { id: 'shopping', label: 'Shop', icon: 'cart' },
  { id: 'recipes', label: 'Recipes', icon: 'restaurant' },
  { id: 'profile', label: 'Profile', icon: 'person' },
];

export default function App() {
  const [tab, setTab] = useState<Tab>('home');
  const [pantry, setPantry] = useState<PantryItem[]>(demoPantry);
  const [shopping, setShopping] = useState<ShoppingItem[]>(demoShopping);
  const [addMode, setAddMode] = useState<'pantry' | 'shopping' | null>(null);
  const [itemName, setItemName] = useState('');
  const [itemQuantity, setItemQuantity] = useState('1');

  useEffect(() => {
    pantryStorage.load(demoPantry).then(setPantry);
    shoppingStorage.load(demoShopping).then(setShopping);
  }, []);

  const savePantry = async (items: PantryItem[]) => {
    setPantry(items);
    await pantryStorage.save(items);
  };

  const saveShopping = async (items: ShoppingItem[]) => {
    setShopping(items);
    await shoppingStorage.save(items);
  };

  const toggleShopping = (id: string) => {
    void saveShopping(shopping.map((item) => item.id === id ? { ...item, checked: !item.checked } : item));
  };

  const addItem = async () => {
    const name = itemName.trim();
    if (!name) return;
    if (addMode === 'pantry') {
      const quantity = Number(itemQuantity);
      await savePantry([
        ...pantry,
        {
          id: `pantry-${Date.now()}`,
          name,
          category: 'Pantry',
          quantity: Number.isFinite(quantity) ? quantity : 1,
          unit: 'pcs',
          expiryDate: '2027-01-15',
          icon: '📦',
        },
      ]);
    } else if (addMode === 'shopping') {
      await saveShopping([
        ...shopping,
        {
          id: `shopping-${Date.now()}`,
          name,
          quantity: itemQuantity ? `${itemQuantity} pcs` : '1 pcs',
          category: 'Pantry' as Category,
          checked: false,
        },
      ]);
    }
    setItemName('');
    setItemQuantity('1');
    setAddMode(null);
  };

  const screen = () => {
    if (tab === 'pantry') return <PantryScreen items={pantry} onAdd={() => setAddMode('pantry')} />;
    if (tab === 'shopping') return <ShoppingScreen items={shopping} onToggle={toggleShopping} onAdd={() => setAddMode('shopping')} />;
    if (tab === 'recipes') return <RecipesScreen recipes={demoRecipes} />;
    if (tab === 'profile') return <ProfileScreen />;
    return (
      <HomeScreen
        items={pantry}
        onOpenPantry={() => setTab('pantry')}
        onOpenShopping={() => setTab('shopping')}
        onAdd={() => setAddMode('pantry')}
      />
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />
      <View style={styles.app}>{screen()}</View>
      <View style={styles.nav}>
        {tabs.map((item) => {
          const active = tab === item.id;
          return (
            <Pressable key={item.id} onPress={() => setTab(item.id)} style={styles.navItem} accessibilityRole="button">
              <Ionicons name={item.icon} size={21} color={active ? theme.colors.primary : theme.colors.muted} />
              <Text style={[styles.navLabel, active && styles.navLabelActive]}>{item.label}</Text>
            </Pressable>
          );
        })}
      </View>

      <Modal visible={addMode !== null} transparent animationType="fade" onRequestClose={() => setAddMode(null)}>
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Add {addMode === 'shopping' ? 'shopping item' : 'pantry item'}</Text>
              <Pressable onPress={() => setAddMode(null)}><Ionicons name="close" size={22} color={theme.colors.muted} /></Pressable>
            </View>
            <Text style={styles.fieldLabel}>Name</Text>
            <TextInput value={itemName} onChangeText={setItemName} placeholder="e.g. Tomatoes" placeholderTextColor={theme.colors.muted} style={styles.field} />
            <Text style={styles.fieldLabel}>Quantity</Text>
            <TextInput value={itemQuantity} onChangeText={setItemQuantity} keyboardType="numeric" style={styles.field} />
            <Pressable onPress={addItem} style={styles.saveButton}>
              <Text style={styles.saveText}>Save item</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.background },
  app: { flex: 1 },
  nav: { position: 'absolute', left: 12, right: 12, bottom: 12, height: 70, borderRadius: 22, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: theme.colors.border, flexDirection: 'row', alignItems: 'center', shadowColor: '#17352C', shadowOpacity: 0.08, shadowRadius: 16, elevation: 8 },
  navItem: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 3 },
  navLabel: { color: theme.colors.muted, fontSize: 10, fontWeight: '700' },
  navLabelActive: { color: theme.colors.primary },
  modalBackdrop: { flex: 1, backgroundColor: 'rgba(23,53,44,0.35)', justifyContent: 'flex-end' },
  modalCard: { backgroundColor: '#FFFFFF', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20, paddingBottom: 34 },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 },
  modalTitle: { color: theme.colors.text, fontSize: 20, fontWeight: '800' },
  fieldLabel: { color: theme.colors.text, fontWeight: '700', marginTop: 8, marginBottom: 7 },
  field: { height: 52, borderRadius: 14, borderWidth: 1, borderColor: theme.colors.border, backgroundColor: '#FAFBF7', paddingHorizontal: 14, color: theme.colors.text },
  saveButton: { height: 54, borderRadius: 16, backgroundColor: theme.colors.primary, alignItems: 'center', justifyContent: 'center', marginTop: 18 },
  saveText: { color: '#FFFFFF', fontWeight: '800', fontSize: 16 },
});
