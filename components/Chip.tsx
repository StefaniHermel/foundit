import { Pressable, StyleSheet, Text } from 'react-native';
import { tema } from '../theme';

type ChipProps = {
  texto: string;
  ativo: boolean;
  onPress: () => void;
  cor?: string; // opcional: cor quando ativo
};

export default function Chip({ texto, ativo, onPress, cor = tema.primaria }: ChipProps) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.chip, ativo && { backgroundColor: cor, borderColor: cor }]}
      accessibilityRole="button"
      accessibilityState={{ selected: ativo }}
    >
      <Text style={[styles.texto, ativo && styles.textoAtivo]}>{texto}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: tema.borda,
    backgroundColor: tema.cartao,
  },
  texto: { color: tema.texto, fontSize: 14 },
  textoAtivo: { color: tema.branco, fontWeight: 'bold' },
});
