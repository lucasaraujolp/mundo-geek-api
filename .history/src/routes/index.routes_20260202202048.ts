import { Router } from "express";
import categoriaRoutes from "./ca";

const indexRouter = Router();

indexRouter.use(categoriaRoutes);

export default indexRouter;