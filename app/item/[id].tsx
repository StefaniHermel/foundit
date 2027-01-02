import { useState } from 'react';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { Linking, ScrollView, Share, StyleSheet, Text, View } from 'react-native';
import Aviso from '../../components/Aviso';
import BotaoAcao from '../../components/BotaoAcao';
import Foto from '../../components/Foto';
import Mapa from '../../components/Mapa';
import SeloTipo from '../../components/SeloTipo';
import { useAuth } from '../../contexts/AuthContext';
import { useItens } from '../../contexts/ItensContext';
import { tema } from '../../theme';
import { montarLinkWhatsApp } from '../../utils/whatsapp';

export default function DetalheScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { itens, marcarResolvido, apagar } = useItens();
  const { usuario } = useAuth();
  const [confirmarApagar, setConfirmarApagar] = useState(false);
  const [erroAcao, setErroAcao] = useState('');
  const item = itens.find((i) => i.id === id);

  if (!item) {
    return <Aviso mensagem="Este item não existe mais." />;
  }

  const aberto = item.status === 'aberto';
  const ehDono = usuario?.id === item.usuarioId; // só quem publicou

  async function chamarNoWhatsApp() {
    if (!item) return;

    try {
      await Linking.openURL(montarLinkWhatsApp(item));
    } catch {
      alert('Não foi possível abrir o WhatsApp.');
    }
  }

  async function compartilhar() {
    if (!item) return;

    const tipo = item.tipo === 'perdido' ? 'Perdido' : 'Achado';

    try {
      await Share.share({ message: `FoundIt! ${tipo}: ${item.titulo}` });
    } catch (erro) {
      alert(String(erro));
    }
  }

  async function resolver() {
    if (!item) return;
    setErroAcao('');

    try {
      await marcarResolvido(item.id);
    } catch {
      setErroAcao('Não foi possível marcar como resolvido. A API está ligada?');
    }
  }

  async function apagarAnuncio() {
    if (!item) return;

    // primeiro toque: só pede confirmação
    if (!confirmarApagar) {
      setConfirmarApagar(true);
      return;
    }

    setErroAcao('');

    try {
      await apagar(item.id);
      router.back();
    } catch {
      setConfirmarApagar(false);
      setErroAcao('Não foi possível apagar. A API está ligada?');
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Stack.Screen options={{ title: item.tipo === 'perdido' ? 'Perdido' : 'Achado' }} />
      <View style={{ alignItems: 'center' }}>
        <Foto item={item} tamanho={220} />
      </View>
      <SeloTipo item={item} />
      <Text style={styles.titulo}>{item.titulo}</Text>
      <Text>{item.descricao}</Text>

      <View style={styles.cartao}>
        <Text>🏷️ {item.categoria}</Text>
        <Text>📍 {item.local}</Text>
        <Text>
          🕒 Publicado em {new Date(item.criadoEm).toLocaleDateString('pt-BR')} por {item.nomeContato}
        </Text>
        {!aberto && <Text>✅ Resolvido</Text>}
      </View>

      {item.coordenada && <Mapa itens={[item]} zoomPerto altura={180} />}

      {aberto && !ehDono && (
        <BotaoAcao
          titulo={item.tipo === 'achado' ? 'É meu! Chamar no WhatsApp' : 'Eu achei! Chamar no WhatsApp'}
          cor={tema.whatsapp}
          onPress={chamarNoWhatsApp}
        />
      )}
      {aberto && <BotaoAcao titulo="Compartilhar" onPress={compartilhar} vazado />}

      {ehDono && aberto && (
        <BotaoAcao titulo="✅ Marcar como resolvido" cor={tema.achado} onPress={resolver} />
      )}
      {ehDono && (
        <BotaoAcao
          titulo={confirmarApagar ? 'Toque de novo para apagar' : '🗑️ Apagar anúncio'}
          cor={tema.erro}
          onPress={apagarAnuncio}
          vazado
        />
      )}
      {erroAcao !== '' && <Text style={styles.erro}>{erroAcao}</Text>}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 12, backgroundColor: tema.fundo },
  titulo: { fontSize: 22, fontWeight: 'bold', color: tema.texto },
  cartao: { backgroundColor: tema.cartao, borderRadius: 12, padding: 12, gap: 4 },
  erro: { color: tema.erro, fontSize: 13 },
});
