import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { AppErrorBoundary } from '../src/components/AppErrorBoundary';
import { RainwaterProvider } from '../src/state/RainwaterContext';

export default function RootLayout() {
  return (
    <AppErrorBoundary>
      <RainwaterProvider>
        <StatusBar style="light" />
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="+not-found" options={{ title: 'Not found' }} />
        </Stack>
      </RainwaterProvider>
    </AppErrorBoundary>
  );
}
