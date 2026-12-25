import { Ionicons } from '@expo/vector-icons';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { ShoppingItem } from '../types/pantry';
import { theme } from '../theme';

type Props = { items: ShoppingItem[]; onToggle: (id: string) => void; onAdd: () => void };

export function ShoppingScreen({ items, onToggle, onAdd }: Props) {
  const remaining = items.filter((item) => !item.checked).length;
  return (
    <View style={styles.page}>
      <View style={styles.header}>
        <View><Text style={styles.eyebrow}>LIST</Text><Text style={styles.title}>Shopping</Text></View>
        <Pressable onPress={onAdd} style={styles.addButton}><Ionicons name="add" size={22} color="#FFFFFF" /></Pressable>
      </View>
      <View style={styles.progressCard}>
        <View>
          <Text style={styles.progressTitle}>{remaining} items remaining</Text>
          <Text style={styles.progressText}>Smart list synced offline</Text>
        </View>
        <Ionicons name="basket-outline" size={34} color="#FFFFFF" />
      </View>
      <ScrollView contentContainerStyle={styles.list}>
        {items.map((item) => (
          <Pressable key={item.id} onPress={() => onToggle(item.id)} style={[styles.row, item.checked && styles.checkedRow]}>
            <View style={[styles.check, item.checked && styles.checkDone]}>
              {item.checked && <Ionicons name="checkmark" size={16} color="#FFFFFF" />}
            </View>
            <View style={styles.info}>
              <Text style={[styles.name, item.checked && styles.checkedText]}>{item.name}</Text>
              <Text style={styles.meta}>{item.quantity} · {item.category}</Text>
            </View>
            <Ionicons name="ellipsis-horizontal" size={20} color={theme.colors.muted} />
          </Pressable>
        ))}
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
  progressCard: { height: 92, borderRadius: 20, backgroundColor: theme.colors.primary, paddingHorizontal: 18, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  progressTitle: { color: '#FFFFFF', fontWeight: '800', fontSize: 17 },
  progressText: { color: '#DDF1EA', marginTop: 5, fontSize: 12 },
  list: { paddingTop: 12, paddingBottom: 100 },
  row: { backgroundColor: theme.colors.surface, borderRadius: 16, borderWidth: 1, borderColor: theme.colors.border, padding: 12, marginBottom: 9, flexDirection: 'row', alignItems: 'center' },
  checkedRow: { opacity: 0.68 },
  check: { width: 26, height: 26, borderRadius: 13, borderWidth: 2, borderColor: '#CBD7D1', alignItems: 'center', justifyContent: 'center' },
  checkDone: { backgroundColor: theme.colors.primary, borderColor: theme.colors.primary },
  info: { flex: 1, marginLeft: 12 },
  name: { color: theme.colors.text, fontWeight: '800', fontSize: 15 },
  checkedText: { textDecorationLine: 'line-through', color: theme.colors.muted },
  meta: { color: theme.colors.muted, marginTop: 3, fontSize: 12 },
});
