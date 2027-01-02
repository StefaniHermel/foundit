import { useState } from 'react';
import { router } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import BotaoAcao from '../components/BotaoAcao';
import CameraCaptura from '../components/CameraCaptura';
import CampoTexto from '../components/CampoTexto';
import Chip from '../components/Chip';
import { useAuth } from '../contexts/AuthContext';
import { useItens } from '../contexts/ItensContext';
import { useLocalizacao } from '../hooks/useLocalizacao';
import { CATEGORIAS, ItemForm, itemSchema } from '../schemas/item';
import { tema } from '../theme';

const EMOJIS: Record<ItemForm['categoria'], string> = {
  Documentos: '🪪',
  Eletrônicos: '📱',
  Chaves: '🔑',
  Pets: '🐶',
  Roupas: '🧥',
  Outros: '📦',
};

export default function NovoScreen() {
  const { usuario } = useAuth();
  const { publicar } = useItens();
  const [erroEnvio, setErroEnvio] = useState('');
  const [foto, setFoto] = useState('');
  const [cameraAberta, setCameraAberta] = useState(false);
  const { posicao, buscando, erro: erroLocal, buscarPosicao } = useLocalizacao();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ItemForm>({
    resolver: zodResolver(itemSchema),
    defaultValues: { titulo: '', descricao: '', local: '' },
  });

  async function enviar(dados: ItemForm) {
    if (!usuario) return;
    setErroEnvio('');
    try {
      await publicar({
        ...dados, // tipo, titulo, descricao, categoria, local (já validados)
        foto,
        coordenada: posicao,
        status: 'aberto',
        criadoEm: new Date().toISOString(),
        usuarioId: usuario.id,
        nomeContato: usuario.nome,
        whatsapp: usuario.whatsapp,
      });
      router.back(); // volta para o mural, que já mostra o item novo
    } catch {
      setErroEnvio('Não foi possível publicar. A API está ligada?');
    }
  }

  if (cameraAberta) {
    return (
      <CameraCaptura
        onFoto={(uri) => {
          setFoto(uri);
          setCameraAberta(false);
        }}
        onCancelar={() => setCameraAberta(false)}
      />
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Text style={styles.rotulo}>O que aconteceu?</Text>
      <Controller
        control={control}
        name="tipo"
        render={({ field: { value, onChange } }) => (
          <View style={styles.linha}>
            <Chip texto="Perdi" ativo={value === 'perdido'} cor={tema.perdido} onPress={() => onChange('perdido')} />
            <Chip texto="Achei" ativo={value === 'achado'} cor={tema.achado} onPress={() => onChange('achado')} />
          </View>
        )}
      />
      {errors.tipo && <Text style={styles.erro}>{errors.tipo.message}</Text>}

      <CampoTexto control={control} name="titulo" rotulo="Título" placeholder="Ex.: Chave com chaveiro azul" erro={errors.titulo} />

      <CampoTexto
        control={control}
        name="descricao"
        rotulo="Descrição"
        placeholder="Cor, marca, detalhes que ajudam a reconhecer..."
        erro={errors.descricao}
        multiline
        numberOfLines={4}
        style={{ height: 100, textAlignVertical: 'top' }}
      />

      <Text style={styles.rotulo}>Categoria</Text>
      <Controller
        control={control}
        name="categoria"
        render={({ field: { value, onChange } }) => (
          <View style={styles.linha}>
            {CATEGORIAS.map((categoria) => (
              <Chip
                key={categoria}
                texto={`${EMOJIS[categoria]} ${categoria}`}
                ativo={value === categoria}
                onPress={() => onChange(categoria)}
              />
            ))}
          </View>
        )}
      />
      {errors.categoria && <Text style={styles.erro}>{errors.categoria.message}</Text>}

      <CampoTexto control={control} name="local" rotulo="Onde?" placeholder="Ex.: Praça XV, perto do parquinho" erro={errors.local} />

      <BotaoAcao titulo="📍 Usar minha localização" onPress={buscarPosicao} carregando={buscando} />
      {posicao && (
        <Text style={styles.rotulo}>
          Local marcado: {posicao.latitude.toFixed(5)}, {posicao.longitude.toFixed(5)}
        </Text>
      )}
      {erroLocal !== '' && <Text style={styles.erro}>{erroLocal}</Text>}

      <BotaoAcao titulo="📸 Tirar foto do objeto" onPress={() => setCameraAberta(true)} />
      {foto !== '' && <Image source={{ uri: foto }} style={styles.miniatura} />}

      {erroEnvio !== '' && <Text style={styles.erro}>{erroEnvio}</Text>}
      <BotaoAcao titulo="Publicar no mural" onPress={handleSubmit(enviar)} carregando={isSubmitting} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 12, paddingBottom: 40, backgroundColor: tema.fundo },
  rotulo: { fontWeight: 'bold', color: tema.texto },
  linha: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  erro: { color: tema.erro, fontSize: 13 },
  miniatura: { width: 120, height: 120, borderRadius: 8, alignSelf: 'center' },
});
