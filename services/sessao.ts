// Guarda quem está logado no COFRE do celular (expo-secure-store)
import * as SecureStore from 'expo-secure-store';
import { Usuario } from '../types';

const CHAVE = 'foundit_sessao';

export async function guardarSessao(usuario: Usuario): Promise<void> {
  await SecureStore.setItemAsync(CHAVE, JSON.stringify(usuario));
}

export async function lerSessao(): Promise<Usuario | null> {
  const texto = await SecureStore.getItemAsync(CHAVE);
  return texto ? (JSON.parse(texto) as Usuario) : null;
}

export async function apagarSessao(): Promise<void> {
  await SecureStore.deleteItemAsync(CHAVE);
}
