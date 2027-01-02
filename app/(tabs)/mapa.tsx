import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import Mapa from '../../components/Mapa';
import { useItens } from '../../contexts/ItensContext';
import { tema } from '../../theme';

export default function MapaScreen() {
  const { itens } = useItens();
  const abertos = itens.filter((item) => item.status === 'aberto');

  return (
    <View style={styles.tela}>
      <Mapa
        itens={abertos}
        onSelecionar={(item) => router.push(`/item/${item.id}`)}
      />

      <View style={styles.legenda}>
        <Text style={{ color: tema.perdido }}>● Perdidos</Text>
        <Text style={{ color: tema.achado }}>● Achados</Text>
      </View>
      <Text style={styles.ajuda}>Toque no balão para ver os detalhes</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tela: { flex: 1, padding: 12, gap: 8 },
  legenda: { flexDirection: 'row', gap: 16 },
  ajuda: { fontSize: 12, color: tema.textoSuave },
});

