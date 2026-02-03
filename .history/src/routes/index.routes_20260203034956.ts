import { Router } from "express";
import categoriaRoutes from "./categoria.Router.js";
import

const indexRouter = Router();

indexRouter.use(categoriaRoutes);

export default indexRouter;