import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { lerMural, salvarMural } from '../services/cache';
import { apagarItem, criarItem, listarItens, mudarStatus } from '../services/itens';
import { Item, NovoItem } from '../types';

type ItensContextType = {
  itens: Item[];
  carregando: boolean;
  erro: string;
  offline: boolean;
  recarregar: () => Promise<void>;
  publicar: (novo: NovoItem) => Promise<void>;
  marcarResolvido: (id: string) => Promise<void>;
  apagar: (id: string) => Promise<void>;
};

const ItensContext = createContext<ItensContextType | null>(null);

export function ItensProvider({ children }: { children: ReactNode }) {
  const [itens, setItens] = useState<Item[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const [offline, setOffline] = useState(false); // true = mostrando a cópia salva

  const recarregar = useCallback(async () => {
    setCarregando(true);
    setErro('');
    try {
      const daApi = await listarItens();
      setItens(daApi);
      setOffline(false);
      await salvarMural(daApi); // guarda uma cópia no SQLite
    } catch {
      const salvos = await lerMural(); // API fora: usa a cópia
      if (salvos.length > 0) {
        setItens(salvos);
        setOffline(true);
      } else {
        setErro('Não foi possível carregar o mural.'); // só se não tem nada salvo
      }
    } finally {
      setCarregando(false);
    }
  }, []);

  const publicar = useCallback(async (novo: NovoItem) => {
    const criado = await criarItem(novo); // se der erro, a tela de publicar trata
    setItens((atual) => [criado, ...atual]); // o item novo entra no topo
  }, []);

  const marcarResolvido = useCallback(async (id: string) => {
    const atualizado = await mudarStatus(id, 'resolvido');
    setItens((atual) => atual.map((item) => (item.id === id ? atualizado : item))); // troca só esse item
  }, []);

  const apagar = useCallback(async (id: string) => {
    await apagarItem(id);
    setItens((atual) => atual.filter((item) => item.id !== id)); // tira o item da lista
  }, []);

  // abriu o app: busca os itens uma vez
  useEffect(() => {
    recarregar();
  }, [recarregar]);

  const valor = useMemo(
    () => ({ itens, carregando, erro, offline, recarregar, publicar, marcarResolvido, apagar }),
    [itens, carregando, erro, offline, recarregar, publicar, marcarResolvido, apagar]
  );

  return <ItensContext.Provider value={valor}>{children}</ItensContext.Provider>;
}

export function useItens() {
  const contexto = useContext(ItensContext);
  if (!contexto) throw new Error('useItens precisa estar dentro do <ItensProvider>');
  return contexto;
}
