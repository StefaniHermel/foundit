// Tudo que o app conversa com a API sobre os itens
import { api } from './api';
import { Item, NovoItem, StatusItem } from '../types';

export async function listarItens(): Promise<Item[]> {
  const resposta = await api.get<Item[]>('/itens');
  return resposta.data;
}

export async function criarItem(novo: NovoItem): Promise<Item> {
  const resposta = await api.post<Item>('/itens', novo); // o json-server cria o id
  return resposta.data;
}

export async function mudarStatus(id: string, status: StatusItem): Promise<Item> {
  const resposta = await api.patch<Item>(`/itens/${id}`, { status }); // PATCH: muda só um campo
  return resposta.data;
}

export async function apagarItem(id: string): Promise<void> {
  await api.delete(`/itens/${id}`);
}
