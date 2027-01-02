import { formatarNumero, montarLinkWhatsApp, montarMensagem } from '../utils/whatsapp';
import { Item } from '../types';

const itemAchado: Item = {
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

test('caminho feliz: o link começa com wa.me e o número com 55', () => {
  const link = montarLinkWhatsApp(itemAchado);
  expect(link.startsWith('https://wa.me/5548999990001?text=')).toBe(true);
});

test('caminho triste: telefone com símbolos vira só números', () => {
  expect(formatarNumero('(48) 99999-0001')).toBe('5548999990001');
});

test('item perdido: a mensagem diz que eu encontrei', () => {
  expect(montarMensagem({ ...itemAchado, tipo: 'perdido' })).toContain('Acho que eu encontrei!');
});
