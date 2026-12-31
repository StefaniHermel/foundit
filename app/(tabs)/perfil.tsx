import { router } from 'expo-router';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import Aviso from '../../components/Aviso';
import BotaoAcao from '../../components/BotaoAcao';
import CartaoItem from '../../components/CartaoItem';
import { useAuth } from '../../contexts/AuthContext';
import { useItens } from '../../contexts/ItensContext';
import { tema } from '../../theme';

export default function PerfilScreen() {
  const { usuario, sair } = useAuth();
  const { itens, carregando, recarregar } = useItens();

  // sem login: convite para entrar
  if (!usuario) {
    return (
      <View style={styles.semLogin}>
        <Aviso mensagem="Entre para ver os seus anúncios." />
        <BotaoAcao titulo="Entrar" onPress={() => router.push('/login')} />
      </View>
    );
  }

  const meusItens = itens.filter((item) => item.usuarioId === usuario.id);

  return (
    <FlatList
      style={styles.container}
      contentContainerStyle={styles.lista}
      data={meusItens}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <CartaoItem
          item={item}
          onPress={() => router.push({ pathname: '/item/[id]', params: { id: item.id } })}
        />
      )}
      refreshing={carregando}
      onRefresh={recarregar}
      ListHeaderComponent={
        <View style={styles.cabecalho}>
          <Text style={styles.ola}>Olá, {usuario.nome}</Text>
          <Text style={styles.subtitulo}>Meus anúncios</Text>
        </View>
      }
      ListEmptyComponent={<Aviso mensagem="Você ainda não publicou nenhum item." />}
      ListFooterComponent={<BotaoAcao titulo="Sair" onPress={sair} vazado />}
    />
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: tema.fundo },
  lista: { padding: 16, gap: 10 },
  semLogin: { flex: 1, justifyContent: 'center', padding: 24, gap: 12, backgroundColor: tema.fundo },
  cabecalho: { gap: 4 },
  ola: { fontSize: 24, fontWeight: 'bold', color: tema.primaria },
  subtitulo: { fontSize: 18, fontWeight: 'bold', color: tema.texto },
});
