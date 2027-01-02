import { tema } from '../theme';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Item } from '../types';
import Foto from './Foto';
import SeloTipo from './SeloTipo';

type Props = {
  item: Item;
  onPress: () => void;
};

export default function CartaoItem({ item, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.cartao, item.status === 'resolvido' && styles.resolvido]}
    >
      <Foto item={item} tamanho={72} />
      <View style={styles.textos}>
        <SeloTipo item={item} />
        <Text style={styles.titulo} numberOfLines={1}>{item.titulo}</Text>
        <Text numberOfLines={1}>📍 {item.local}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  cartao: {
    flexDirection: 'row',
    gap: 12,
    padding: 12,
    borderRadius: 12,
    backgroundColor: tema.cartao,
  },
  resolvido: { opacity: 0.55 },
  textos: { flex: 1, gap: 4 },
  titulo: { fontSize: 16, fontWeight: 'bold' },
});
