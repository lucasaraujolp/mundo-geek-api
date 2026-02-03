import { Router } from "express";
import categoriaRoutes from "./categoriaRoutes.js";

const indexRouter = Router();

indexRouter.use(categoriaRoutes);

export default indexRouter;