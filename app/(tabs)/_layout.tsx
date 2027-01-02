
import { ComponentProps } from 'react';
import Ionicons from '@react-native-vector-icons/ionicons';
import { Tabs } from 'expo-router/js-tabs';
import { tema } from '../../theme';

type NomeIcone = ComponentProps<typeof Ionicons>['name'];

const icones: Record<string, { cheio: NomeIcone; vazado: NomeIcone }> = {
  index: { cheio: 'search', vazado: 'search-outline' },
  mapa: { cheio: 'map', vazado: 'map-outline' },
  perfil: { cheio: 'person', vazado: 'person-outline' },
};

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerStyle: { backgroundColor: tema.primariaEscura },
        headerTintColor: tema.branco,
        sceneStyle: { backgroundColor: tema.fundo },
        tabBarActiveTintColor: tema.primaria,
        tabBarInactiveTintColor: tema.textoSuave,
        tabBarIcon: ({ color, size, focused }) => (
          <Ionicons
            name={focused ? icones[route.name].cheio : icones[route.name].vazado}
            size={size}
            color={color}
          />
        ),
      })}
    >
      <Tabs.Screen name="index" options={{ title: 'FoundIt!', tabBarLabel: 'Mural' }} />
      <Tabs.Screen name="mapa" options={{ title: 'Mapa do bairro', tabBarLabel: 'Mapa' }} />
      <Tabs.Screen name="perfil" options={{ title: 'Meu perfil', tabBarLabel: 'Perfil' }} />
    </Tabs>
  );
}
