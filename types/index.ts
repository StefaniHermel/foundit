export type TipoItem = 'perdido' | 'achado';
export type Categoria = 'Documentos' | 'Eletrônicos' | 'Chaves' | 'Pets' | 'Roupas' | 'Outros';
export type StatusItem = 'aberto' | 'resolvido';

export type Coordenada = {
  latitude: number;
  longitude: number;
};

// um anúncio do mural, do jeito que está no db.json
export type Item = {
  id: string;
  tipo: TipoItem;
  titulo: string;
  descricao: string;
  categoria: Categoria;
  local: string;
  coordenada: Coordenada | null; // null = sem ponto no mapa
  foto: string; // '' = sem foto
  status: StatusItem;
  criadoEm: string;
  usuarioId: string;
  nomeContato: string;
  whatsapp: string;
};

// na hora de publicar, quem cria o id é o json-server
export type NovoItem = Omit<Item, 'id'>;

export type Usuario = {
  id: string;
  nome: string;
  email: string;
  whatsapp: string;
};

export type FiltroTipo = 'todos' | TipoItem;