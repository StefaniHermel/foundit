// ATENÇÃO!!! Login "de mentirinha" (Aula 20): o app busca o usuário no json-server e confere a senha
// no celular. Num app de verdade, quem confere a senha é o SERVIDOR.
import { api } from './api';
import { Usuario } from '../types';

type UsuarioComSenha = Usuario & { senha: string };

export async function entrar(email: string, senha: string): Promise<Usuario> {
  const resposta = await api.get<UsuarioComSenha[]>('/usuarios', {
    params: { email: email.trim().toLowerCase() },
  });
  const encontrado = resposta.data[0];

  if (!encontrado || encontrado.senha !== senha) {
    throw new Error('E-mail ou senha incorretos'); // nunca diga qual dos dois está errado
  }

  const { senha: _, ...usuario } = encontrado; // tira a senha: ela nunca fica guardada no app
  return usuario;
}
