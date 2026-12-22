import { useLocalSearchParams } from 'expo-router';
import { Text, View } from 'react-native';

export default function Detalhes() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Detalhe do item {id}</Text>
    </View>
  );
}
