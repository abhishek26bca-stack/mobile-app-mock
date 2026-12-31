import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';

export function EmptyState({ title, message }: { title: string; message: string }) {
  const { colors } = useTheme();
  return (
    <View style={[styles.container, { backgroundColor: colors.surfaceMuted }]}>
      <Text style={styles.icon}>⌕</Text>
      <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
      <Text style={[styles.message, { color: colors.textMuted }]}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', borderRadius: 24, paddingHorizontal: 24, paddingVertical: 36 },
  icon: { fontSize: 34 },
  title: { fontSize: 18, fontWeight: '800', marginTop: 8 },
  message: { fontSize: 14, lineHeight: 21, marginTop: 6, textAlign: 'center' },
});
