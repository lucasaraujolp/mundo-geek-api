import "reflect-metadata";
import { DataSource } from "typeorm";
import Categoria from "../entities/Categoria.js";

export const appDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT) || 6060,
  username: process.env.DB_USER || "postgres",
  password: process.env.DB_PASS || "postgres",
  database: "mundo_geek",
  synchronize: true,
  logging: false,
  entities: [Categoria],
  migrations: [],
  subscribers: [],
});