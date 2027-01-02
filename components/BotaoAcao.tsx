import { useRef } from 'react';
import { ActivityIndicator, Animated, Pressable, StyleSheet, Text } from 'react-native';
import { tema } from '../theme';

type BotaoAcaoProps = {
  titulo: string;
  onPress: () => void;
  cor?: string;
  carregando?: boolean; // mostra a rodinha e não deixa tocar duas vezes
  vazado?: boolean; // só a borda, sem fundo
};

export default function BotaoAcao({ titulo, onPress, cor = tema.primaria, carregando = false, vazado = false }: BotaoAcaoProps) {
  const escala = useRef(new Animated.Value(1)).current;

  function animar(valor: number) {
    Animated.spring(escala, { toValue: valor, useNativeDriver: true }).start();
  }

  return (
    <Pressable
      onPress={onPress}
      disabled={carregando}
      onPressIn={() => animar(0.95)}
      onPressOut={() => animar(1)}
      accessibilityRole="button"
    >
      <Animated.View
        style={[
          styles.botao,
          vazado ? { borderColor: cor, borderWidth: 2 } : { backgroundColor: cor },
          { transform: [{ scale: escala }] },
        ]}
      >
        {carregando ? (
          <ActivityIndicator color={vazado ? cor : tema.branco} />
        ) : (
          <Text style={[styles.texto, vazado && { color: cor }]}>{titulo}</Text>
        )}
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  botao: { paddingVertical: 14, paddingHorizontal: 18, borderRadius: 12, alignItems: 'center' },
  texto: { color: tema.branco, fontSize: 16, fontWeight: 'bold' },
});
