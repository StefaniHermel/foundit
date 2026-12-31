import { Control, Controller, FieldError } from 'react-hook-form';
import { StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';
import { ItemForm } from '../schemas/item';
import { tema } from '../theme';

type CampoTextoProps = TextInputProps & {
  control: Control<ItemForm>;
  name: 'titulo' | 'descricao' | 'local'; // só os campos de texto
  rotulo: string;
  erro?: FieldError;
};

export default function CampoTexto({ control, name, rotulo, erro, style, ...props }: CampoTextoProps) {
  return (
    <View style={{ gap: 6 }}>
      <Text style={styles.rotulo}>{rotulo}</Text>
      <Controller
        control={control}
        name={name}
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            accessibilityLabel={rotulo}
            style={[styles.input, style, erro && { borderColor: tema.erro }]}
            {...props}
          />
        )}
      />
      {erro && <Text style={styles.erro}>{erro.message}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  rotulo: { fontWeight: 'bold', color: tema.texto },
  input: { backgroundColor: tema.cartao, borderWidth: 1, borderColor: tema.borda, borderRadius: 10, padding: 12, fontSize: 15 },
  erro: { color: tema.erro, fontSize: 13 },
});
