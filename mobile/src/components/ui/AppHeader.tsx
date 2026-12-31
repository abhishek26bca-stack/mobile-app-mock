import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';

export function AppHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  const { colors, mode, toggleTheme } = useTheme();
  return (
    <View style={styles.row}>
      <View style={styles.copy}>
        <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
        {subtitle ? <Text style={[styles.subtitle, { color: colors.textMuted }]}>{subtitle}</Text> : null}
      </View>
      <Pressable
        accessibilityLabel={`Switch to ${mode === 'light' ? 'dark' : 'light'} theme`}
        accessibilityRole="button"
        onPress={toggleTheme}
        style={[styles.themeButton, { backgroundColor: colors.surfaceMuted }]}
      >
        <Text style={[styles.themeText, { color: colors.primaryStrong }]}>
          {mode === 'light' ? 'Moon' : 'Sun'}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between' },
  copy: { flex: 1 },
  title: { fontSize: 28, fontWeight: '800' },
  subtitle: { fontSize: 15, marginTop: 4 },
  themeButton: { borderRadius: 999, paddingHorizontal: 14, paddingVertical: 10 },
  themeText: { fontSize: 13, fontWeight: '800' },
});
