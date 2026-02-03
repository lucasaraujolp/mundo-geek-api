import { Router } from "express";
import CategoriaController from "../controllers/CategoriaController.js";
import CategoriaService from "../services/CategoriaService.js";
import { asyncHandler } from "../utils/asyncError.js";

const categoriaService = new CategoriaService();
const categoriaController = new CategoriaController(categoriaService);

const categoriaRoutes = Router();

categoriaRoutes.get(
  "/categorias",
  asyncHandler(categoriaController.getAllCategorias.bind(categoriaController))
);

categoriaRoutes.post(
  "/categorias",
  asyncHandler(categoriaController.addCategoria.bind(categoriaController))
);

categoriaRoutes.put(
  "/categorias/:id",
  asyncHandler(categoriaController.updateCategoria.bind(categoriaController))
);

categoriaRoutes.delete(
  "/categorias/:id",
  asyncHandler(categoriaController.deleteCategoria.bind(categoriaController))
);

export default categoriaRoutes;