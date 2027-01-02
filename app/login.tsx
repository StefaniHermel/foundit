import { useState } from 'react';
import { KeyboardAvoidingView, ScrollView, StyleSheet, Text, TextInput } from 'react-native';
import BotaoAcao from '../components/BotaoAcao';
import { useAuth } from '../contexts/AuthContext';
import { tema } from '../theme';

export default function LoginScreen() {
  const { entrar } = useAuth();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');

  async function aoTocarEmEntrar() {
    if (!email.trim() || !senha) {
      setErro('Preencha o e-mail e a senha.');
      return;
    }

    setErro('');
    try {
      await entrar(email.trim(), senha);
    } catch (e) {
      setErro(e instanceof Error ? e.message : 'Não foi possível entrar.');
    }
  }

  return (
    <KeyboardAvoidingView style={styles.tela} behavior="padding">
      <ScrollView contentContainerStyle={styles.conteudo} keyboardShouldPersistTaps="handled">
        <Text style={styles.titulo}>FoundIt!</Text>
        <TextInput
          style={styles.campo}
          placeholder="E-mail"
          accessibilityLabel="E-mail"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <TextInput
          style={styles.campo}
          placeholder="Senha"
          accessibilityLabel="Senha"
          value={senha}
          onChangeText={setSenha}
          secureTextEntry
          returnKeyType="done"
          onSubmitEditing={aoTocarEmEntrar}
        />
        {erro !== '' && <Text style={styles.erro}>{erro}</Text>}
        <BotaoAcao titulo="Entrar" onPress={aoTocarEmEntrar} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  tela: { flex: 1, backgroundColor: tema.fundo },
  conteudo: { flexGrow: 1, justifyContent: 'center', padding: 24, gap: 12 },
  titulo: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', color: tema.primaria },
  campo: { backgroundColor: tema.cartao, borderWidth: 1, borderColor: tema.borda, borderRadius: 10, padding: 12 },
  erro: { color: tema.erro, textAlign: 'center' },
});
