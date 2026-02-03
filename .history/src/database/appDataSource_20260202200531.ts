import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { Categoria } from '../entities/Categoria.js';
import { Produto } from '../entities/Produto';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  synchronize: true, // em produção: false
  logging: false,
  entities: [Categoria, Produto],
  migrations: [],
  subscribers: [],
});