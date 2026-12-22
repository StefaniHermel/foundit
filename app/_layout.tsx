import { Stack } from 'expo-router';

export default function Layout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="item/[id]" options={{ title: 'Detalhes' }} />
      <Stack.Screen name="login" options={{ title: 'Entrar', presentation: 'modal' }} />
      <Stack.Screen name="novo" options={{ title: 'Publicar', presentation: 'modal' }} />
    </Stack>
  );
}