import { StyleSheet, Text, View } from 'react-native';
import { Item } from '../types';
import { tema } from '../theme';

export default function SeloTipo({ item }: { item: Item }) {
  const resolvido = item.status === 'resolvido';
  const perdido = item.tipo === 'perdido';
  const cor = resolvido ? tema.textoSuave : perdido ? tema.perdido : tema.achado;
  const texto = resolvido ? 'RESOLVIDO' : perdido ? 'PERDIDO' : 'ACHADO';

  return (
    <View style={[styles.selo, { backgroundColor: cor }]}>
      <Text style={styles.texto}>{texto}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  selo: { alignSelf: 'flex-start', paddingVertical: 3, paddingHorizontal: 8, borderRadius: 6 },
  texto: { color: tema.branco, fontSize: 11, fontWeight: 'bold' },
});
