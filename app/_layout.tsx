import { ItensProvider } from '../contexts/ItensContext';
import { Stack } from 'expo-router';
import { tema } from '../theme';

export default function Layout() {
  return (
    <ItensProvider>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: tema.primariaEscura },
          headerTintColor: '#fff',
          contentStyle: { backgroundColor: tema.fundo },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="item/[id]" options={{ title: 'Detalhes' }} />
        <Stack.Screen name="login" options={{ title: 'Entrar', presentation: 'modal' }} />
        <Stack.Screen name="novo" options={{ title: 'Publicar', presentation: 'modal' }} />
      </Stack>
    </ItensProvider>
  );
}
