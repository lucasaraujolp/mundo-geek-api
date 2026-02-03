import { Router } from "express";
import CategoriaController from "../controllers/CategoriaController.js";
import CategoriaService from "../services/CategoriaService.js";
import { asyncHandler } from "../utils/asyncError.js";
import { authMiddleware } from "../middlewares/authMidd.js";

const categoriaService = new CategoriaService();
const categoriaController = new CategoriaController(categoriaService);

const categoriaRoutes = Router();

categoriaRoutes.get(
  "/categorias",
  authMiddleware,
  asyncHandler(categoriaController.findAll.bind(categoriaController))
);

categoriaRoutes.get(
  "/categorias/:id",
  authMiddleware,
  asyncHandler(categoriaController.findById.bind(categoriaController))
);

categoriaRoutes.post(
  "/categorias",
  authMiddleware,
  asyncHandler(categoriaController.create.bind(categoriaController))
);

categoriaRoutes.put(
  "/categorias/:id",
  authMiddleware,
  asyncHandler(categoriaController.update.bind(categoriaController))
);

categoriaRoutes.delete(
  "/categorias/:id",
  authMiddleware,
  asyncHandler(categoriaController.delete.bind(categoriaController))
);

export default categoriaRoutes;