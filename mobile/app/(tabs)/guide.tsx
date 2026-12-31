import { StyleSheet, Text } from 'react-native';
import { AppCard } from '../../src/components/ui/AppCard';
import { AppHeader } from '../../src/components/ui/AppHeader';
import { AppScreen } from '../../src/components/ui/AppScreen';
import { useTheme } from '../../src/theme/ThemeContext';

export default function GuideScreen() {
  const { colors } = useTheme();
  return (
    <AppScreen>
      <AppHeader title="Field guide" subtitle="Observe responsibly" />
      <AppCard>
        <Text style={[styles.heading, { color: colors.text }]}>Use local references</Text>
        <Text style={[styles.text, { color: colors.textMuted }]}>Confirm identification with regional field guides and local botanical experts.</Text>
      </AppCard>
      <AppCard>
        <Text style={[styles.heading, { color: colors.text }]}>Look at the whole plant</Text>
        <Text style={[styles.text, { color: colors.textMuted }]}>Compare leaves, stems, flowers, habitat, bloom time, and growth form.</Text>
      </AppCard>
      <AppCard style={{ backgroundColor: colors.warning }}>
        <Text style={[styles.heading, { color: colors.text }]}>Leave wild plants in place</Text>
        <Text style={[styles.text, { color: colors.textMuted }]}>Avoid disturbing protected species or removing plants, seeds, or roots from natural areas.</Text>
      </AppCard>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  heading: { fontSize: 17, fontWeight: '800' },
  text: { fontSize: 14, lineHeight: 21, marginTop: 6 },
});
