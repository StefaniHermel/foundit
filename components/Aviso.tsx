import { StyleSheet, Text, View } from 'react-native';
import { tema } from '../theme';
import BotaoAcao from './BotaoAcao';

type AvisoProps = {
  mensagem: string;
  onTentarDeNovo?: () => void;
};

export default function Aviso({ mensagem, onTentarDeNovo }: AvisoProps) {
  return (
    <View style={styles.caixa}>
      <Text style={styles.mensagem}>{mensagem}</Text>

      {onTentarDeNovo && (
        <BotaoAcao titulo="Tentar de novo" onPress={onTentarDeNovo} vazado />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  caixa: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 16,
  },
  mensagem: {
    color: tema.textoSuave,
    fontSize: 16,
    textAlign: 'center',
  },
});
