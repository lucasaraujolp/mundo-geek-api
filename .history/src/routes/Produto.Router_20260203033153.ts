import { Router } from "express";
import ProdutoController from "../controllers/ProdutoController.js";
import ProdutoService from "../services/ProdutoService.js";
import { asyncHandler } from "../utils/asyncError.js";
import categoriaRoutes from "./categoria.Router.js";
import CategoriaService from "../services/CategoriaService.js";

const produtoService = new ProdutoService();
const produtoController = new ProdutoController(CategoriaServicee);  

const produtoRoutes = Router();

produtoRoutes.get(
  "/produtos",
  asyncHandler(produtoController.findAll.bind(produtoController))
);

categoriaRoutes.get(
  "/produtos/:id",
  asyncHandler(produtoController.findById.bind(produtoController))
);

produtoRoutes.post(
  "/produtos",
  asyncHandler(produtoController.create.bind(produtoController))
);  

produtoRoutes.put(
  "/produtos/:id",
  asyncHandler(produtoController.update.bind(produtoController))
);  

produtoRoutes.delete(
  "/produtos/:id",
  asyncHandler(produtoController.delete.bind(produtoController))
);  

export default produtoRoutes;