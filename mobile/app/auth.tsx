import { useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '../src/auth/AuthContext';
import { AppButton } from '../src/components/ui/AppButton';
import { AppField } from '../src/components/ui/AppField';
import { AppScreen } from '../src/components/ui/AppScreen';
import { useTheme } from '../src/theme/ThemeContext';

export default function AuthScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { configured, signIn, signUp, resetPassword } = useAuth();
  const [mode, setMode] = useState<'login' | 'register' | 'reset'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  async function submit() {
    if (!configured) {
      Alert.alert('Configuration required', 'Set the public Supabase URL and anon key in your environment.');
      return;
    }
    const error =
      mode === 'register'
        ? await signUp(email.trim(), password)
        : mode === 'reset'
          ? await resetPassword(email.trim())
          : await signIn(email.trim(), password);
    if (error) Alert.alert('Authentication', error);
    else if (mode === 'reset') Alert.alert('Check your email', 'Password reset instructions were requested.');
    else router.replace('/profile');
  }

  return (
    <AppScreen>
      <View style={[styles.hero, { backgroundColor: colors.primary }]}>
        <Text style={styles.eyebrow}>NATIVE PLANT FINDER</Text>
        <Text style={styles.title}>{mode === 'register' ? 'Create account' : mode === 'reset' ? 'Reset password' : 'Welcome back'}</Text>
      </View>
      <AppField label="Email" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
      {mode !== 'reset' ? (
        <AppField label="Password" value={password} onChangeText={setPassword} secureTextEntry />
      ) : null}
      <AppButton label={mode === 'register' ? 'Register' : mode === 'reset' ? 'Send reset link' : 'Login'} onPress={submit} />
      {mode !== 'register' ? (
        <AppButton label="Create account" tone="secondary" onPress={() => setMode('register')} />
      ) : (
        <AppButton label="Back to login" tone="secondary" onPress={() => setMode('login')} />
      )}
      {mode !== 'reset' ? (
        <AppButton label="Forgot password" tone="secondary" onPress={() => setMode('reset')} />
      ) : (
        <AppButton label="Back to login" tone="secondary" onPress={() => setMode('login')} />
      )}
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  hero: { borderRadius: 24, padding: 24 },
  eyebrow: { color: '#DDEBDD', fontSize: 12, fontWeight: '800', letterSpacing: 1 },
  title: { color: '#FFFFFF', fontSize: 28, fontWeight: '900', marginTop: 8 },
});
