import { Pressable, StyleSheet, Text, type PressableProps } from 'react-native';

type AppButtonProps = PressableProps & {
  label: string;
  tone?: 'primary' | 'secondary';
};

export function AppButton({ label, tone = 'primary', style, ...props }: AppButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.button,
        tone === 'secondary' && styles.secondary,
        pressed && styles.pressed,
        typeof style === 'function' ? style({ pressed }) : style,
      ]}
      {...props}
    >
      <Text style={[styles.label, tone === 'secondary' && styles.secondaryLabel]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    backgroundColor: '#177B86',
    borderRadius: 14,
    paddingHorizontal: 18,
    paddingVertical: 14,
  },
  secondary: {
    backgroundColor: '#DCEEEE',
  },
  pressed: {
    opacity: 0.82,
  },
  label: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
  secondaryLabel: {
    color: '#177B86',
  },
});
