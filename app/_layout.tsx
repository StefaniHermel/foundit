import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, View } from 'react-native';
import { AuthProvider, useAuth } from '../contexts/AuthContext';
import { ItensProvider } from '../contexts/ItensContext';
import { tema } from '../theme';

function Rotas() {
  const { usuario, carregando } = useAuth();

  if (carregando) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', backgroundColor: tema.fundo }}>
        <ActivityIndicator size="large" color={tema.primaria} />
      </View>
    );
  }

  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: tema.primariaEscura },
        headerTintColor: tema.branco,
        contentStyle: { backgroundColor: tema.fundo },
      }}
    >
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="item/[id]" options={{ title: 'Detalhes' }} />

      {/* só quem NÃO está logado vê o login */}
      <Stack.Protected guard={!usuario}>
        <Stack.Screen name="login" options={{ title: 'Entrar', presentation: 'modal' }} />
      </Stack.Protected>

      {/* só quem ESTÁ logado publica */}
      <Stack.Protected guard={!!usuario}>
        <Stack.Screen name="novo" options={{ title: 'Publicar', presentation: 'modal' }} />
      </Stack.Protected>
    </Stack>
  );
}

export default function Layout() {
  return (
    <AuthProvider>
      <ItensProvider>
        <Rotas />
        <StatusBar style="light" />
      </ItensProvider>
    </AuthProvider>
  );
}
