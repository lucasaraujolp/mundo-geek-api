import "reflect-metadata";
import { DataSource } from "typeorm";
import Categoria from "../entities/Categoria.js";
import Produto from "../entities/Produto.js";

export const appDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT) || 5432,
  username: process.env.DB_USER || "postgres",
  password: process.env.DB_PASS || "123",
  database: "mundo_geek",
  synchronize: true,
  logging: false,
  entities: [Categoria, Produto],
  migrations: [],
  subscribers: [],
});