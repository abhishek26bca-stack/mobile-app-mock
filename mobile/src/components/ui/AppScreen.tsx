import { ScrollView, StyleSheet, type ScrollViewProps } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import { spacing } from '../../theme/tokens';

export function AppScreen({ contentContainerStyle, ...props }: ScrollViewProps) {
  const { colors } = useTheme();
  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={[styles.content, { backgroundColor: colors.background }, contentContainerStyle]}
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    gap: spacing.md,
    padding: spacing.lg,
    paddingBottom: 40,
  },
});
