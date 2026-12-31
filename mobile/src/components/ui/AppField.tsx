import { StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';

type AppFieldProps = TextInputProps & {
  label: string;
  hint?: string;
};

export function AppField({ label, hint, style, ...props }: AppFieldProps) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        keyboardType="decimal-pad"
        placeholderTextColor="#8AA0A1"
        style={[styles.input, style]}
        {...props}
      />
      {hint ? <Text style={styles.hint}>{hint}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    gap: 7,
  },
  label: {
    color: '#173537',
    fontSize: 15,
    fontWeight: '700',
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderColor: '#C9DADA',
    borderRadius: 14,
    borderWidth: 1,
    color: '#173537',
    fontSize: 18,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  hint: {
    color: '#6C8081',
    fontSize: 13,
  },
});
