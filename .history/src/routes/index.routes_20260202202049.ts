import { Router } from "express";
import categoriaRoutes from "./cat";

const indexRouter = Router();

indexRouter.use(categoriaRoutes);

export default indexRouter;