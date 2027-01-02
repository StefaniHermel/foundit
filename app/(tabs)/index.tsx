import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import Aviso from '../../components/Aviso';
import CartaoItem from '../../components/CartaoItem';
import Chip from '../../components/Chip';
import { useAuth } from '../../contexts/AuthContext';
import { useItens } from '../../contexts/ItensContext';
import { tema } from '../../theme';
import { FiltroTipo } from '../../types';
import { filtrarItens } from '../../utils/itens';

const FILTROS: { valor: FiltroTipo; texto: string }[] = [
  { valor: 'todos', texto: 'Todos' },
  { valor: 'perdido', texto: 'Perdidos' },
  { valor: 'achado', texto: 'Achados' },
];

export default function MuralScreen() {
  const { usuario } = useAuth();
  const { itens, carregando, erro, offline, recarregar } = useItens();
  const [filtro, setFiltro] = useState<FiltroTipo>('todos');
  const [busca, setBusca] = useState('');
  // useMemo: só filtra de novo quando a lista, o filtro ou a busca mudam
  const visiveis = useMemo(() => filtrarItens(itens, filtro, busca), [itens, filtro, busca]);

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
      <View style={styles.topo}>
        <TextInput
          value={busca}
          onChangeText={setBusca}
          accessibilityLabel="Buscar itens"          
          placeholder="Buscar: chave, carteira, gato..."
          placeholderTextColor={tema.textoSuave}
          style={styles.busca}
        />
        <View style={styles.filtros}>
          {FILTROS.map((f) => (
            <Chip
              key={f.valor}
              texto={f.texto}
              ativo={filtro === f.valor}
              onPress={() => setFiltro(f.valor)}
            />
          ))}
        </View>
        {offline && (
          <View style={styles.faixaOffline}>
            <Text style={styles.textoOffline}>
              Você está offline. Mostrando o mural salvo. Puxe para atualizar.
            </Text>
          </View>
        )}
      </View>

      <FlatList
        data={visiveis}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CartaoItem
            item={item}
            onPress={() => router.push({ pathname: '/item/[id]', params: { id: item.id } })}
          />
        )}
        contentContainerStyle={styles.lista}
        keyboardShouldPersistTaps="handled"
        refreshing={carregando}
        onRefresh={recarregar} // puxar a lista para baixo busca de novo
        // estado 3: a lista está vazia
        ListEmptyComponent={
          <Aviso
            mensagem={
              itens.length === 0
                ? 'Nada por aqui. Publique o primeiro item!'
                : 'Nenhum item encontrado.'
            }
          />
        }
      />

      <Pressable
        style={styles.botaoPublicar}
        onPress={() => router.push(usuario ? '/novo' : '/login')}
        accessibilityRole="button"
        accessibilityLabel="Publicar item"
      >
        <Text style={styles.textoPublicar}>+ Publicar</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: tema.fundo },
  topo: { padding: 16, paddingBottom: 0, gap: 10 },
  busca: {
    backgroundColor: tema.cartao,
    borderColor: tema.borda,
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
    color: tema.texto,
  },
  filtros: { flexDirection: 'row', gap: 8 },
  faixaOffline: { backgroundColor: tema.avisoFundo, borderRadius: 10, padding: 10 },
  textoOffline: { color: tema.texto, fontSize: 13 },
  lista: { padding: 16, gap: 10, paddingBottom: 100 },
  botaoPublicar: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    backgroundColor: tema.primaria,
    borderRadius: 30,
    paddingVertical: 14,
    paddingHorizontal: 20,
    elevation: 4,
  },
  textoPublicar: { color: tema.branco, fontWeight: 'bold', fontSize: 16 },
});
