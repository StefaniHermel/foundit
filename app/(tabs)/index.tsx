import { router } from 'expo-router';
import { ActivityIndicator, FlatList, StyleSheet, View } from 'react-native';
import Aviso from '../../components/Aviso';
import CartaoItem from '../../components/CartaoItem';
import { useItens } from '../../contexts/ItensContext';
import { tema } from '../../theme';

export default function MuralScreen() {
  const { itens, carregando, erro, recarregar } = useItens();

  // estado 1: carregando pela primeira vez
  if (carregando && itens.length === 0) {
    return <ActivityIndicator size="large" color={tema.primaria} style={{ flex: 1 }} />;
  }

  // estado 2: deu erro (API desligada, IP errado)
  if (erro !== '') {
    return <Aviso mensagem={erro} onTentarDeNovo={recarregar} />;
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={itens}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CartaoItem
            item={item}
            onPress={() => router.push({ pathname: '/item/[id]', params: { id: item.id } })}
          />
        )}
        contentContainerStyle={styles.lista}
        refreshing={carregando}
        onRefresh={recarregar} // puxar a lista para baixo busca de novo
        // estado 3: a lista está vazia
        ListEmptyComponent={<Aviso mensagem="Nada por aqui. Publique o primeiro item!" />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: tema.fundo },
  lista: { padding: 16, gap: 10, paddingBottom: 100 },
});
