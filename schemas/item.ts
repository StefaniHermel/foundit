import { z } from 'zod';

export const CATEGORIAS = ['Documentos', 'Eletrônicos', 'Chaves', 'Pets', 'Roupas', 'Outros'] as const;
// Regras de validação do formulário (RF07). O z.infer cria o tipo ItemForm a partir delas.
export const itemSchema = z.object({
  tipo: z.enum(['perdido', 'achado'], { error: 'Você perdeu ou achou?' }),
  titulo: z.string().trim().min(3, 'Pelo menos 3 letras').max(50, 'Máximo de 50 caracteres'),
  descricao: z
    .string()
    .trim()
    .min(10, 'Descreva com pelo menos 10 caracteres (cor, marca, detalhes)')
    .max(300, 'Máximo de 300 caracteres'),
  categoria: z.enum(CATEGORIAS, { error: 'Escolha uma categoria' }),
  local: z.string().trim().min(3, 'Onde foi? Ex.: Praça central'),
});

export type ItemForm = z.infer<typeof itemSchema>;
