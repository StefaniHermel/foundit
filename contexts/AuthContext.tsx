import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { entrar as entrarNaApi } from '../services/auth';
import { apagarSessao, guardarSessao, lerSessao } from '../services/sessao';
import { Usuario } from '../types';

type AuthContextType = {
  usuario: Usuario | null; // null = ninguém logado
  carregando: boolean; // true enquanto lê o cofre na abertura do app
  entrar: (email: string, senha: string) => Promise<void>;
  sair: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    lerSessao()
      .then(setUsuario)
      .finally(() => setCarregando(false));
  }, []);

  const entrar = useCallback(async (email: string, senha: string) => {
    const logado = await entrarNaApi(email, senha); // senha errada: o erro sobe para a tela
    await guardarSessao(logado);
    setUsuario(logado);
  }, []);

  const sair = useCallback(async () => {
    await apagarSessao();
    setUsuario(null);
  }, []);

  const valor = useMemo(() => ({ usuario, carregando, entrar, sair }), [usuario, carregando, entrar, sair]);

  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const contexto = useContext(AuthContext);
  if (!contexto) throw new Error('useAuth precisa estar dentro do <AuthProvider>');
  return contexto;
}
