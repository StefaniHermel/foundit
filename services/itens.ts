// Tudo que o app conversa com a API sobre os itens
import { api } from './api';
import { Item } from '../types';

export async function listarItens(): Promise<Item[]> {
  const resposta = await api.get<Item[]>('/itens');
  return resposta.data;
}
