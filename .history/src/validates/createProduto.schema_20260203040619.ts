import { z } from "zod";

export const createProdutoSchema = z.object({
  nome: z.string().min(1, "Nome é obrigatório"),
  descricao: z.string().optional(),
  preco: z.number({ required_error: "Preço é obrigatório", invalid_type_error: "Preço deve ser um número" })
    .positive("Preço deve ser maior que zero"),
  estoque: z.number({ required_error: "Estoque é obrigatório", invalid_type_error: "Estoque deve ser um número" })
    .int("Estoque deve ser um número inteiro")
    .nonnegative("Estoque não pode ser negativo"),
  categoriaId: z.string().uuid("Categoria inválida"),
});

export const updateProdutoSchema = z.object({
  nome: z.string().min(1, "Nome é obrigatório").optional(),
  descricao: z.string().optional(),
  preco: z.number({ invalid_type_error: "Preço deve ser um número" })
    .positive("Preço deve ser maior que zero")
    .optional(),
  estoque: z.number({ invalid_type_error: "Estoque deve ser um número" })
    .int("Estoque deve ser um número inteiro")
    .nonnegative("Estoque não pode ser negativo")
    .optional(),
  categoriaId: z.string().uuid("Categoria inválida").optional(),
});