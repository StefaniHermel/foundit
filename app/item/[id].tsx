import { Stack, useLocalSearchParams } from 'expo-router';
import { Linking, ScrollView, Share, StyleSheet, Text, View } from 'react-native';
import Aviso from '../../components/Aviso';
import BotaoAcao from '../../components/BotaoAcao';
import Foto from '../../components/Foto';
import SeloTipo from '../../components/SeloTipo';
import { useItens } from '../../contexts/ItensContext';
import { montarLinkWhatsApp } from '../../utils/whatsapp';
import { tema } from '../../theme';

export default function DetalheScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { itens } = useItens();
  const item = itens.find((i) => i.id === id);

  if (!item) {
    return <Aviso mensagem="Este item não existe mais." />;
  }

  const aberto = item.status === 'aberto';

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

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Stack.Screen options={{ title: item.tipo === 'perdido' ? 'Perdido' : 'Achado' }} />
      <View style={{ alignItems: 'center' }}>
        <Foto item={item} tamanho={220} />
      </View>
      <SeloTipo item={item} />
      <Text style={styles.titulo}>{item.titulo}</Text>
      <Text>{item.descricao}</Text>
      {/* TODO 3: um cartão com categoria, local, data e quem publicou (nomeContato) */}

      {aberto && (
        <BotaoAcao
          titulo={item.tipo === 'achado' ? 'É meu! Chamar no WhatsApp' : 'Eu achei! Chamar no WhatsApp'}
          cor={tema.whatsapp}
          onPress={chamarNoWhatsApp}
        />
      )}
     {aberto && <BotaoAcao titulo="Compartilhar" onPress={compartilhar} vazado />}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 12, backgroundColor: tema.fundo },
  titulo: { fontSize: 22, fontWeight: 'bold', color: tema.texto },
});

