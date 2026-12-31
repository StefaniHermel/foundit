import { Item } from '../types';

// "(48) 99999-0001" vira "5548999990001" (o wa.me pede o 55 do Brasil)
export function formatarNumero(telefone: string): string {
  const numeros = telefone.replace(/\D/g, ''); // \D = tudo que NÃO é número
  return numeros.startsWith('55') ? numeros : `55${numeros}`;
}

// quem vê um ACHADO diz "é meu"; quem vê um PERDIDO diz "eu achei"
export function montarMensagem(item: Item): string {
  if (item.tipo === 'achado') {
    return `Oi, ${item.nomeContato}! Vi no FoundIt! que você encontrou "${item.titulo}". Acho que é meu!`;
  }
  return `Oi, ${item.nomeContato}! Vi no FoundIt! que você perdeu "${item.titulo}". Acho que eu encontrei!`;
}

export function montarLinkWhatsApp(item: Item): string {
  const texto = encodeURIComponent(montarMensagem(item)); // espaço vira %20, acento vira %C3%A9...
  return `https://wa.me/${formatarNumero(item.whatsapp)}?text=${texto}`;
}
