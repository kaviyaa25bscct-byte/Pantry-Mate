import { Ionicons } from '@expo/vector-icons';
import { ScrollView, StyleSheet, Text, View, Pressable } from 'react-native';
import { PantryItem } from '../types/pantry';
import { theme } from '../theme';

type Props = {
  items: PantryItem[];
  onOpenPantry: () => void;
  onOpenShopping: () => void;
  onAdd: () => void;
};

export function HomeScreen({ items, onOpenPantry, onOpenShopping, onAdd }: Props) {
  const soon = items.filter((item) => {
    const days = Math.ceil((new Date(item.expiryDate).getTime() - Date.now()) / 86400000);
    return days <= 7;
  }).length;

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Good morning, Alex</Text>
          <Text style={styles.title}>Your pantry</Text>
        </View>
        <Pressable accessibilityRole="button" style={styles.avatar}>
          <Text style={styles.avatarText}>A</Text>
        </Pressable>
      </View>

      <View style={styles.hero}>
        <View>
          <Text style={styles.heroLabel}>PANTRY HEALTH</Text>
          <Text style={styles.heroValue}>{items.length} items</Text>
          <Text style={styles.heroHint}>{soon} need attention this week</Text>
        </View>
        <View style={styles.healthRing}>
          <Text style={styles.healthNumber}>82</Text>
          <Text style={styles.healthLabel}>score</Text>
        </View>
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Quick actions</Text>
      </View>
      <View style={styles.actions}>
        <Pressable style={styles.action} onPress={onAdd}>
          <View style={[styles.actionIcon, { backgroundColor: '#E5F3EE' }]}>
            <Ionicons name="add" size={24} color={theme.colors.primary} />
          </View>
          <Text style={styles.actionText}>Add item</Text>
        </Pressable>
        <Pressable style={styles.action} onPress={onOpenPantry}>
          <View style={[styles.actionIcon, { backgroundColor: '#FFF2DC' }]}>
            <Ionicons name="cube-outline" size={24} color="#B97720" />
          </View>
          <Text style={styles.actionText}>Pantry</Text>
        </Pressable>
        <Pressable style={styles.action} onPress={onOpenShopping}>
          <View style={[styles.actionIcon, { backgroundColor: '#EAF0FF' }]}>
            <Ionicons name="cart-outline" size={24} color="#5570B8" />
          </View>
          <Text style={styles.actionText}>Shopping</Text>
        </Pressable>
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Use soon</Text>
        <Pressable onPress={onOpenPantry}><Text style={styles.link}>See all</Text></Pressable>
      </View>
      {items.slice(0, 4).map((item) => (
        <View key={item.id} style={styles.itemRow}>
          <View style={styles.emojiBox}><Text style={styles.emoji}>{item.icon}</Text></View>
          <View style={styles.itemInfo}>
            <Text style={styles.itemName}>{item.name}</Text>
            <Text style={styles.itemMeta}>{item.quantity} {item.unit} · {item.category}</Text>
          </View>
          <Text style={styles.expiry}>{item.expiryDate.slice(5)}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: theme.colors.background },
  content: { padding: 20, paddingBottom: 100 },
  header: { marginTop: 12, marginBottom: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  greeting: { color: theme.colors.muted, fontSize: 14 },
  title: { color: theme.colors.text, fontSize: 28, fontWeight: '800', marginTop: 2 },
  avatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#DCEBE5', alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: theme.colors.primaryDark, fontWeight: '800', fontSize: 17 },
  hero: { backgroundColor: theme.colors.primary, borderRadius: 24, padding: 20, minHeight: 150, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  heroLabel: { color: '#DFF3EA', fontSize: 11, fontWeight: '800', letterSpacing: 1.2 },
  heroValue: { color: '#FFFFFF', fontSize: 26, fontWeight: '800', marginTop: 8 },
  heroHint: { color: '#DFF3EA', marginTop: 6 },
  healthRing: { width: 86, height: 86, borderRadius: 43, borderWidth: 8, borderColor: '#75C7A9', alignItems: 'center', justifyContent: 'center', backgroundColor: '#258F73' },
  healthNumber: { color: '#FFFFFF', fontSize: 21, fontWeight: '800' },
  healthLabel: { color: '#DFF3EA', fontSize: 10 },
  sectionHeader: { marginTop: 24, marginBottom: 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  sectionTitle: { color: theme.colors.text, fontSize: 18, fontWeight: '800' },
  link: { color: theme.colors.primary, fontWeight: '700' },
  actions: { flexDirection: 'row', gap: 10 },
  action: { flex: 1, backgroundColor: theme.colors.surface, borderRadius: 16, padding: 12, alignItems: 'center', borderWidth: 1, borderColor: theme.colors.border },
  actionIcon: { width: 46, height: 46, borderRadius: 23, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  actionText: { color: theme.colors.text, fontWeight: '700', fontSize: 12 },
  itemRow: { backgroundColor: theme.colors.surface, borderRadius: 16, padding: 10, marginBottom: 8, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: theme.colors.border },
  emojiBox: { width: 48, height: 48, borderRadius: 14, backgroundColor: '#F3F5EF', alignItems: 'center', justifyContent: 'center' },
  emoji: { fontSize: 24 },
  itemInfo: { flex: 1, marginLeft: 12 },
  itemName: { color: theme.colors.text, fontWeight: '800', fontSize: 15 },
  itemMeta: { color: theme.colors.muted, marginTop: 3, fontSize: 12 },
  expiry: { color: theme.colors.warning, fontWeight: '800', backgroundColor: '#FFF5E7', paddingHorizontal: 8, paddingVertical: 5, borderRadius: 8 },
});
