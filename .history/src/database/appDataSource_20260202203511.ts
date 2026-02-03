import 'reflect-metadata';
import { DataSource } from 'typeorm';
import type  Categoria  from '../entities/Categoria.js';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) ||6060,
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  synchronize: true, // em produção: false
  logging: false,
  entities: [Categoria,],
  migrations: [],
  subscribers: [],
});