import { useState } from 'react';
import * as Location from 'expo-location';
import { Coordenada } from '../types';

export function useLocalizacao() {
  const [posicao, setPosicao] = useState<Coordenada | null>(null);
  const [buscando, setBuscando] = useState(false);
  const [erro, setErro] = useState('');

  async function buscarPosicao() {
    setBuscando(true);
    setErro('');
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setErro('Sem permissão de localização. O item vai ser publicado sem ponto no mapa.');
        return;
      }
      const local = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
      setPosicao({ latitude: local.coords.latitude, longitude: local.coords.longitude });
    } catch {
      setErro('Não foi possível achar a sua posição. O GPS está ligado?');
    } finally {
      setBuscando(false);
    }
  }

  return { posicao, buscando, erro, buscarPosicao };
}
