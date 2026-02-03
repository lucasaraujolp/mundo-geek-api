import { z } from "zod";

const createCategoriaSchema = z.object({
  nome: z.string().min(1, "O nome da categoria é obrigatório"),
  descricao: z.string().optional(),
});

export default createCategoriaSchema;