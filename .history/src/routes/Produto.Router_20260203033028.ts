import { Router } from "express";
import ProdutoController from "../controllers/ProdutoController.js";
import ProdutoService from "../services/ProdutoService.js";
import { asyncHandler } from "../utils/asyncError.js";

const produtoService = new ProdutoService();
const produtoController = new ProdutoController(produtoService);  

const produtoRoutes = Router();

produtoRoutes.get(
  "/produtos",
  asyncHandler(produtoController.findAll.bind(produtoController))
);

