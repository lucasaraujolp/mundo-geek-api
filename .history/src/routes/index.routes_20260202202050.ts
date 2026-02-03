import { Router } from "express";
import categoriaRoutes from "./categoria.Router.js";

const indexRouter = Router();

indexRouter.use(categoriaRoutes);

export default indexRouter;