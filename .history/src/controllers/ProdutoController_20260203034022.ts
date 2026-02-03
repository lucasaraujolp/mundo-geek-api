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

  
} 