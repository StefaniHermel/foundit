import { Link } from 'expo-router';
import { Text, View } from 'react-native';

export default function Mural() {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 20 }}>
      <Text>FoundIt! está vivo</Text>

      <Link href={{ pathname: '/item/[id]', params: { id: '1' } }}>Abrir item 1</Link>
      <Link href="/novo">Publicar</Link>
    </View>
  );
}
