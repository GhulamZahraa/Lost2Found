import { Stack } from 'expo-router';
import { AppProvider } from '../context/AppContext';

export default function RootLayout() {
  return (
    <AppProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen
          name="item/[id]"
          options={{ headerShown: true, title: 'Item Details & Chat' }}
        />
        <Stack.Screen
          name="user/[username]"
          options={{ headerShown: true, title: 'User Profile' }}
        />
      </Stack>
    </AppProvider>
  );
}