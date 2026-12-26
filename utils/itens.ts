// Regras do mural que não dependem de tela (os testes da etapa 15 testam este arquivo)
import { Categoria } from '../types';

// sem foto? mostra o ícone da categoria
export const ICONES_CATEGORIA: Record<Categoria, string> = {
  Documentos: '🪪',
  Eletrônicos: '📱',
  Chaves: '🔑',
  Pets: '🐶',
  Roupas: '🧥',
  Outros: '📦',
};
