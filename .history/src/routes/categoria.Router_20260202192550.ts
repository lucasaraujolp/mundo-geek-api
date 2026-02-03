import { Router, type Request, type Response } from "express";
import CategoriaController from "../controllers/CategoriaController.js";
import CategoriaService from "../services/CategoriaService.js";
import { asyncHandler } from "../utils/asyncError.js";

const categoriaService = new CategoriaService();
const categoriaController = new CategoriaController(categoriaService);

const categoriaRouter = Router();

categoriaRouter.get(
  "/categorias",
  asyncHandler(categoriaController.getAllCategorias.bind(categoriaController))
);

categoriaRouter.post(
  "/categorias",
  asyncHandler(categoriaController.addCategoria.bind(categoriaController))
);

categoriaRouter.put(
  "/categorias/:id",
  asyncHandler(categoriaController.updateCategoria.bind(categoriaController))
);

categoriaRouter.delete(
  "/categorias/:id",
  asyncHandler(categoriaController.deleteCategoria.bind(categoriaController))
);

export default categoriaRouter;