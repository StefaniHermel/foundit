import { Image, Text, View } from 'react-native';
import { Item } from '../types';
import { ICONES_CATEGORIA } from '../utils/itens';
import { tema } from '../theme';

type FotoProps = {
  item: Item;
  tamanho: number;
};

export default function Foto({ item, tamanho }: FotoProps) {
  const estilo = { width: tamanho, height: tamanho, borderRadius: 12 };

  if (item.foto) {
    return <Image source={{ uri: item.foto }} style={estilo} />;
  }
  return (
    <View style={[estilo, { backgroundColor: tema.fundo, justifyContent: 'center', alignItems: 'center' }]}>
      <Text style={{ fontSize: tamanho * 0.45 }}>{ICONES_CATEGORIA[item.categoria]}</Text>
    </View>
  );
}
