import { filtrarItens } from '../utils/itens';
import { Item } from '../types';

const base: Item = {
  id: '1',
  tipo: 'achado',
  titulo: 'Chave azul',
  descricao: 'Molho com 3 chaves',
  categoria: 'Chaves',
  local: 'Praça central',
  coordenada: null,
  foto: '',
  status: 'aberto',
  criadoEm: '2026-12-01T14:30:00.000Z',
  usuarioId: '1',
  nomeContato: 'Ana',
  whatsapp: '48999990001',
};

const itens: Item[] = [
  { ...base, id: '1', status: 'resolvido' },
  { ...base, id: '2', tipo: 'perdido', titulo: 'Carteira preta' },
  { ...base, id: '3' },
];

test('filtro perdido: só sobram os perdidos', () => {
  const resultado = filtrarItens(itens, 'perdido', '');
  expect(resultado.map((item) => item.id)).toEqual(['2']);
});

test('caminho triste: busca que não existe devolve lista vazia', () => {
  expect(filtrarItens(itens, 'todos', 'bicicleta')).toEqual([]);
});

test('os resolvidos vêm no fim', () => {
  const resultado = filtrarItens(itens, 'todos', '');
  expect(resultado).toHaveLength(3);
  expect(resultado[resultado.length - 1].status).toBe('resolvido');
});
