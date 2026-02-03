import type { Request, Response } from "express";
import CategoriaService from "../services/CategoriaService.jsd  ";
import createCategoriaSchema from "../validates/categoria.schema.js";

export default class CategoriaController {

  constructor(private categoriaService: CategoriaService) {}

  async getAllCategorias(req: Request, res: Response) {
    const categorias = await this.categoriaService.getAllCategorias();
    return res.status(200).json(categorias);
  }

  async addCategoria(req: Request, res: Response) {
    const data = createCategoriaSchema.parse(req.body);
    const categoria = await this.categoriaService.addCategoria(data);
    return res.status(201).json(categoria);
  }

  async updateCategoria(req: Request, res: Response) {
    const { id } = req.params;
    const categoria = await this.categoriaService.updateCategoria(id, req.body);
    return res.status(200).json(categoria);
  }

  async deleteCategoria(req: Request, res: Response) {
    const { id } = req.params;
    await this.categoriaService.deleteCategoria(id);
    return res.status(204).send();
  }
}