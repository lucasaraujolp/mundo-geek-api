import { Router } from "express";
import categoriaRoutes from "./categoria.Router.js";
import produtoRoutes from "./Produto.Router.js";

const indexRouter = Router();

indexRouter.use(categoriaRoutes);
indexRouter

export default indexRouter;