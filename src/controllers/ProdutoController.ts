import type { Request, Response } from "express";
import type ProdutoService from "../services/ProdutoService.js"; 

export default class ProdutoController {
  private produtoService: ProdutoService;
  
  constructor(produtoService: ProdutoService) {
    this.produtoService = produtoService;
  }

  public async findAll(req: Request, res: Response) {
    const produtos = await this.produtoService.findAll();
    res.status(200).json(produtos);
  } 

  public async create(req: Request, res: Response) {
    const body = req.body;
    const produto = await this.produtoService.create(body);
    res.status(201).json(produto);
  }

  public async update(req: Request, res: Response) {
    const { id } = req.params;
    const body = req.body;
    const produto = await this.produtoService.update(id as string, body);
    res.status(200).json(produto);
  }

  public async delete(req: Request, res: Response) {
    const { id } = req.params;
    await this.produtoService.delete(id as string);
    res.status(204).json({ status: "Produto deletado" });
  }
} 