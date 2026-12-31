import MapView, { Marker } from 'react-native-maps';
import { StyleSheet } from 'react-native';
import { Item } from '../types';
import { tema } from '../theme';

export const CENTRO_DA_CIDADE = { latitude: -28.0273, longitude: -48.6192, }; 

type MapaProps = {
  itens: Item[];
  zoomPerto?: boolean; // true no detalhe (um item só)
  altura?: number;
  onSelecionar?: (item: Item) => void;
};

export default function Mapa({ itens, zoomPerto = false, altura, onSelecionar }: MapaProps) {
  const comPonto = itens.filter((item) => item.coordenada !== null);
  const centro = zoomPerto && comPonto[0]?.coordenada ? comPonto[0].coordenada : CENTRO_DA_CIDADE;
  const zoom = zoomPerto ? 0.01 : 0.05;

  return (
    <MapView
      style={[styles.mapa, altura ? { height: altura, flex: undefined } : null]}
      initialRegion={{ ...centro, latitudeDelta: zoom, longitudeDelta: zoom }}
    >
      {comPonto.map((item) => (
        <Marker
          key={item.id}
          coordinate={item.coordenada!} // o "!" diz ao TypeScript: aqui não é null (já filtramos)
          title={item.titulo}
          description={item.local}
          pinColor={item.tipo === 'perdido' ? tema.perdido : tema.achado}
          onCalloutPress={() => onSelecionar?.(item)}
        />
      ))}
    </MapView>
  );
}

const styles = StyleSheet.create({
  mapa: { flex: 1, borderRadius: 12 },
});

