import { Column, Entity, PrimaryColumn, CreateDateColumn, UpdateDateColumn, ManyToMany, JoinColumn } from "typeorm";

import Categoria from "./Categoria";

@Entity("produto")
export default class Produto { 