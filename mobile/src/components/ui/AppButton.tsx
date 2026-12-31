import { Pressable, StyleSheet, Text, type PressableProps } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import { radii } from '../../theme/tokens';

type AppButtonProps = PressableProps & {
  label: string;
  tone?: 'primary' | 'secondary';
};

export function AppButton({ label, tone = 'primary', style, disabled, ...props }: AppButtonProps) {
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: tone === 'primary' ? colors.primary : colors.surfaceMuted,
          opacity: disabled ? 0.55 : pressed ? 0.82 : 1,
        },
        typeof style === 'function' ? style({ pressed }) : style,
      ]}
      {...props}
    >
      <Text style={[styles.label, { color: tone === 'primary' ? colors.onPrimary : colors.primaryStrong }]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    borderRadius: radii.md,
    justifyContent: 'center',
    minHeight: 48,
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  label: {
    fontSize: 16,
    fontWeight: '800',
  },
});
