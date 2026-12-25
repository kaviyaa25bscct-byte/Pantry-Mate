import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { theme } from '../theme';

const settings = [
  { icon: 'notifications-outline' as const, title: 'Expiry reminders', detail: 'On · 3 days before' },
  { icon: 'cloud-offline-outline' as const, title: 'Offline storage', detail: 'Local data is protected' },
  { icon: 'shield-checkmark-outline' as const, title: 'Privacy', detail: 'Manage permissions' },
];

export function ProfileScreen() {
  return (
    <View style={styles.page}>
      <Text style={styles.title}>Profile</Text>
      <View style={styles.profile}>
        <View style={styles.avatar}><Text style={styles.avatarText}>A</Text></View>
        <View><Text style={styles.name}>Alex Morgan</Text><Text style={styles.email}>alex@example.com</Text></View>
      </View>
      <View style={styles.stats}>
        <View style={styles.stat}><Text style={styles.statValue}>7</Text><Text style={styles.statLabel}>Items</Text></View>
        <View style={styles.divider} />
        <View style={styles.stat}><Text style={styles.statValue}>82</Text><Text style={styles.statLabel}>Score</Text></View>
        <View style={styles.divider} />
        <View style={styles.stat}><Text style={styles.statValue}>14</Text><Text style={styles.statLabel}>Saved</Text></View>
      </View>
      <View style={styles.settings}>
        {settings.map((setting) => (
          <Pressable key={setting.title} style={styles.row}>
            <View style={styles.iconBox}><Ionicons name={setting.icon} size={20} color={theme.colors.primary} /></View>
            <View style={styles.settingText}><Text style={styles.settingTitle}>{setting.title}</Text><Text style={styles.settingDetail}>{setting.detail}</Text></View>
            <Ionicons name="chevron-forward" size={20} color={theme.colors.muted} />
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: theme.colors.background, padding: 20 },
  title: { color: theme.colors.text, fontSize: 28, fontWeight: '800', marginTop: 12, marginBottom: 18 },
  profile: { flexDirection: 'row', alignItems: 'center', backgroundColor: theme.colors.surface, borderRadius: 20, borderWidth: 1, borderColor: theme.colors.border, padding: 14 },
  avatar: { width: 58, height: 58, borderRadius: 29, backgroundColor: '#DCEBE5', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  avatarText: { color: theme.colors.primaryDark, fontSize: 21, fontWeight: '800' },
  name: { color: theme.colors.text, fontSize: 17, fontWeight: '800' },
  email: { color: theme.colors.muted, marginTop: 4 },
  stats: { height: 86, marginTop: 12, borderRadius: 18, backgroundColor: theme.colors.primary, flexDirection: 'row', alignItems: 'center' },
  stat: { flex: 1, alignItems: 'center' },
  statValue: { color: '#FFFFFF', fontSize: 20, fontWeight: '800' },
  statLabel: { color: '#DFF3EA', marginTop: 4, fontSize: 11 },
  divider: { width: 1, height: 42, backgroundColor: '#64B79D' },
  settings: { marginTop: 16 },
  row: { height: 68, backgroundColor: theme.colors.surface, borderRadius: 16, borderWidth: 1, borderColor: theme.colors.border, paddingHorizontal: 10, marginBottom: 8, flexDirection: 'row', alignItems: 'center' },
  iconBox: { width: 42, height: 42, borderRadius: 12, backgroundColor: '#EAF3EE', alignItems: 'center', justifyContent: 'center' },
  settingText: { flex: 1, marginLeft: 11 },
  settingTitle: { color: theme.colors.text, fontWeight: '800' },
  settingDetail: { color: theme.colors.muted, fontSize: 12, marginTop: 3 },
});
