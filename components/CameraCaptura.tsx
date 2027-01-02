import { useRef } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import BotaoAcao from './BotaoAcao';
import { tema } from '../theme';

type CameraCapturaProps = {
  onFoto: (uri: string) => void;
  onCancelar: () => void;
};

export default function CameraCaptura({ onFoto, onCancelar }: CameraCapturaProps) {
  const [permissao, pedirPermissao] = useCameraPermissions();
  const camera = useRef<CameraView>(null);

  if (!permissao) return <View style={styles.container} />;

  if (!permissao.granted) {
    return (
      <View style={[styles.container, { justifyContent: 'center', padding: 24, gap: 16 }]}>
        <Text style={styles.texto}>Para fotografar o objeto, o app precisa usar a câmera.</Text>
        <BotaoAcao titulo="Liberar câmera" onPress={pedirPermissao} />
        <BotaoAcao titulo="Agora não" onPress={onCancelar} cor="#fff" vazado />
      </View>
    );
  }

  async function tirarFoto() {
    const resultado = await camera.current?.takePictureAsync({ quality: 0.5 });
    if (resultado) onFoto(resultado.uri);
  }

  return (
    <View style={styles.container}>
      <CameraView ref={camera} style={{ flex: 1 }} facing="back" />
      <View style={styles.controles}>
        <BotaoAcao titulo="Cancelar" onPress={onCancelar} cor="#fff" vazado />
        <Pressable style={styles.disparo} onPress={tirarFoto} accessibilityLabel="Tirar foto" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: tema.cameraFundo },
  texto: { color: tema.branco, fontSize: 16, textAlign: 'center' },
  controles: { position: 'absolute', bottom: 40, left: 0, right: 0, flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center' },
  disparo: { width: 76, height: 76, borderRadius: 38, backgroundColor: tema.cartao, borderWidth: 6, borderColor: tema.primaria },
});
