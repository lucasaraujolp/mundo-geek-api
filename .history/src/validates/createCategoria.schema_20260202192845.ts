import { z } from "zod";

export const createCategoriaSchema = z.object({
    nome: z.preprocess(
        (val) => (val === undefined ? "" : val),
        z.string()
            .min(1, "O nome da categoria é obrigatório")
    ),

    descricao: z.preprocess(
        (val) => (val === undefined ? undefined : val),
        z.string()
            .optional()
    )
});

export const updateCategoriaSchema = z.object({
    nome: z.preprocess(
        (val) => (val === undefined ? undefined : val),
        z.string()
            .min(1, "O nome da categoria não pode ser vazio")
            .optional()
    ),

    descricao: z.preprocess(
        (val) => (val === undefined ? undefined : val),
        z.string()
            .optional()
    )
});