// O endereço da API em um lugar só (vem do .env)
import axios from 'axios';

export const api = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:3000',
  timeout: 5000, // desiste depois de 5 segundos (API desligada ou IP errado)
});
