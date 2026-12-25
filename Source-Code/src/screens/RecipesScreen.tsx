import { Ionicons } from '@expo/vector-icons';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Recipe } from '../types/pantry';
import { theme } from '../theme';

type Props = { recipes: Recipe[] };

export function RecipesScreen({ recipes }: Props) {
  return (
    <View style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.eyebrow}>FROM YOUR PANTRY</Text>
        <Text style={styles.title}>Recipe ideas</Text>
      </View>
      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        {recipes.map((recipe) => (
          <View key={recipe.id} style={styles.card}>
            <View style={styles.image}><Text style={styles.imageEmoji}>{recipe.icon}</Text></View>
            <View style={styles.body}>
              <View style={styles.matchRow}>
                <Text style={styles.match}>{recipe.match}% match</Text>
              </View>
              <Text style={styles.name}>{recipe.title}</Text>
              <Text style={styles.subtitle}>{recipe.subtitle}</Text>
              <View style={styles.footer}>
                <View style={styles.meta}><Ionicons name="time-outline" size={15} color={theme.colors.muted} /><Text style={styles.metaText}>{recipe.minutes} min</Text></View>
                <Ionicons name="chevron-forward" size={20} color={theme.colors.primary} />
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: theme.colors.background, padding: 20 },
  header: { marginTop: 12, marginBottom: 16 },
  eyebrow: { color: theme.colors.primary, fontSize: 11, fontWeight: '800', letterSpacing: 1.2 },
  title: { color: theme.colors.text, fontSize: 28, fontWeight: '800', marginTop: 3 },
  list: { paddingBottom: 100 },
  card: { backgroundColor: theme.colors.surface, borderRadius: 20, borderWidth: 1, borderColor: theme.colors.border, marginBottom: 12, overflow: 'hidden' },
  image: { height: 120, backgroundColor: '#EAF3E8', alignItems: 'center', justifyContent: 'center' },
  imageEmoji: { fontSize: 64 },
  body: { padding: 14 },
  matchRow: { flexDirection: 'row', marginBottom: 5 },
  match: { color: theme.colors.primary, backgroundColor: '#E8F3EE', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8, fontSize: 11, fontWeight: '800' },
  name: { color: theme.colors.text, fontSize: 18, fontWeight: '800', marginTop: 4 },
  subtitle: { color: theme.colors.muted, marginTop: 4 },
  footer: { marginTop: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  meta: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  metaText: { color: theme.colors.muted, fontSize: 12 },
});
