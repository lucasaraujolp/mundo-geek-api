import type { Request, Response } from "express";
import type ProdutoService from "../services/ProdutoService.js"; 

export default class ProdutoController {
  private produtoService: ProdutoService;
  
  constructor(produtoService: ProdutoService) {
    this.produtoService = produtoService;
  }

  public async findAll(req: Request, res: Response) { 
} 