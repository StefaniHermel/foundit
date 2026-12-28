// Regras do mural que não dependem de tela (os testes da etapa 15 testam este arquivo)
import { Categoria, FiltroTipo, Item } from '../types';

// sem foto? mostra o ícone da categoria
export const ICONES_CATEGORIA: Record<Categoria, string> = {
  Documentos: '🪪',
  Eletrônicos: '📱',
  Chaves: '🔑',
  Pets: '🐶',
  Roupas: '🧥',
  Outros: '📦',
};

// "Eletrônicos" vira "eletronicos": a busca acha com ou sem acento
export function normalizar(texto: string): string {
  return texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
}

export function filtrarItens(itens: Item[], tipo: FiltroTipo, busca: string): Item[] {
  const termo = normalizar(busca);

  return itens
    .filter((item) => tipo === 'todos' || item.tipo === tipo)
    .filter((item) => normalizar(`${item.titulo} ${item.descricao} ${item.local}`).includes(termo))
    .sort((a, b) => {
      if (a.status === b.status) return 0;
      return a.status === 'aberto' ? -1 : 1; // abertos primeiro, resolvidos no fim
    });
}
