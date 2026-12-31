import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { criarItem, listarItens } from '../services/itens';
import { Item, NovoItem } from '../types';

type ItensContextType = {
  itens: Item[];
  carregando: boolean;
  erro: string;
  recarregar: () => Promise<void>;
  publicar: (novo: NovoItem) => Promise<void>;
};

const ItensContext = createContext<ItensContextType | null>(null);

export function ItensProvider({ children }: { children: ReactNode }) {
  const [itens, setItens] = useState<Item[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  const recarregar = useCallback(async () => {
    setCarregando(true);
    setErro('');
    try {
      setItens(await listarItens());
    } catch {
      setErro('Não foi possível carregar o mural. A API está ligada? O IP do .env está certo?');
    } finally {
      setCarregando(false);
    }
  }, []);

  const publicar = useCallback(async (novo: NovoItem) => {
    const criado = await criarItem(novo); // se der erro, a tela de publicar trata
    setItens((atual) => [criado, ...atual]); // o item novo entra no topo
  }, []);

  // abriu o app: busca os itens uma vez
  useEffect(() => {
    recarregar();
  }, [recarregar]);

  const valor = useMemo(
    () => ({ itens, carregando, erro, recarregar, publicar }),
    [itens, carregando, erro, recarregar, publicar]
  );

  return <ItensContext.Provider value={valor}>{children}</ItensContext.Provider>;
}

export function useItens() {
  const contexto = useContext(ItensContext);
  if (!contexto) throw new Error('useItens precisa estar dentro do <ItensProvider>');
  return contexto;
}
