// src/controllers/ProdutoController.ts
import { Request, Response } from "express";
import ProdutoService from "../services/ProdutoService.js";

export default class ProdutoController {
  // O erro estava aqui: o tipo deve ser ProdutoService
  constructor(private service: ProdutoService) {}

  async findAll(req: Request, res: Response) {
    const produtos = await this.service.findAll();
    return res.json(produtos);
  }

  async findById(req: Request, res: Response) {
    const { id } = req.params;
    const produto = await this.service.findById(id);
    return res.json(produto);
  }

  async create(req: Request, res: Response) {
    const produto = await this.service.create(req.body);
    return res.status(201).json(produto);
  }

  async update(req: Request, res: Response) {
    const { id } = req.params;
    const produto = await this.service.update(id, req.body);
    return res.json(produto);
  }

  async delete(req: Request, res: Response) {
    const { id } = req.params;
    await this.service.delete(id);
    return res.status(204).send();
  }
}