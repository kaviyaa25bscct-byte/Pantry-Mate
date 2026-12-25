import { useMemo, useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { PantryItem } from '../types/pantry';
import { theme } from '../theme';

type Props = { items: PantryItem[]; onAdd: () => void };

export function PantryScreen({ items, onAdd }: Props) {
  const [query, setQuery] = useState('');
  const filtered = useMemo(() => items.filter((item) => item.name.toLowerCase().includes(query.toLowerCase())), [items, query]);

  return (
    <View style={styles.page}>
      <View style={styles.header}>
        <View><Text style={styles.eyebrow}>INVENTORY</Text><Text style={styles.title}>My Pantry</Text></View>
        <Pressable onPress={onAdd} style={styles.addButton}><Ionicons name="add" size={22} color="#FFFFFF" /></Pressable>
      </View>
      <View style={styles.search}>
        <Ionicons name="search" size={19} color={theme.colors.muted} />
        <TextInput value={query} onChangeText={setQuery} placeholder="Search your pantry" placeholderTextColor={theme.colors.muted} style={styles.input} />
      </View>
      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        {filtered.map((item) => {
          const days = Math.ceil((new Date(item.expiryDate).getTime() - Date.now()) / 86400000);
          return (
            <View key={item.id} style={styles.card}>
              <View style={styles.emojiBox}><Text style={styles.emoji}>{item.icon}</Text></View>
              <View style={styles.info}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.meta}>{item.quantity} {item.unit} · {item.category}</Text>
              </View>
              <View style={[styles.badge, days <= 7 && styles.badgeWarning]}>
                <Text style={[styles.badgeText, days <= 7 && styles.badgeTextWarning]}>{days < 0 ? 'Expired' : `${days}d`}</Text>
              </View>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: theme.colors.background, padding: 20 },
  header: { marginTop: 12, marginBottom: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  eyebrow: { color: theme.colors.primary, fontSize: 11, fontWeight: '800', letterSpacing: 1.2 },
  title: { color: theme.colors.text, fontSize: 28, fontWeight: '800', marginTop: 3 },
  addButton: { width: 44, height: 44, borderRadius: 22, backgroundColor: theme.colors.primary, alignItems: 'center', justifyContent: 'center' },
  search: { height: 50, borderRadius: 16, backgroundColor: theme.colors.surface, borderWidth: 1, borderColor: theme.colors.border, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14 },
  input: { flex: 1, marginLeft: 8, color: theme.colors.text },
  list: { paddingTop: 12, paddingBottom: 100 },
  card: { backgroundColor: theme.colors.surface, borderRadius: 18, borderWidth: 1, borderColor: theme.colors.border, padding: 10, marginBottom: 9, flexDirection: 'row', alignItems: 'center' },
  emojiBox: { width: 52, height: 52, borderRadius: 15, backgroundColor: '#F2F5EF', alignItems: 'center', justifyContent: 'center' },
  emoji: { fontSize: 27 },
  info: { flex: 1, marginLeft: 12 },
  name: { color: theme.colors.text, fontSize: 16, fontWeight: '800' },
  meta: { color: theme.colors.muted, fontSize: 12, marginTop: 4 },
  badge: { backgroundColor: '#EDF5F1', borderRadius: 10, paddingHorizontal: 9, paddingVertical: 7 },
  badgeWarning: { backgroundColor: '#FFF1DE' },
  badgeText: { color: theme.colors.primary, fontWeight: '800', fontSize: 12 },
  badgeTextWarning: { color: '#B66F1D' },
});
