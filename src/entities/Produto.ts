import { Column, Entity, PrimaryColumn, CreateDateColumn, UpdateDateColumn, ManyToMany, JoinColumn, PrimaryGeneratedColumn, ManyToOne } from "typeorm";

import Categoria from "./Categoria.js";

@Entity("produto")
export default class Produto {

    @PrimaryGeneratedColumn("uuid")
    id!: string;

    @Column({ type: "varchar", nullable: false })
    nome!: string;

    @Column({ type: "varchar", nullable: true })
    descricao?: string;

    @Column({ type: "decimal", nullable: false })
    preco!: number;

    @Column({ type: "int", nullable: false })
    estoque!: number;

    @CreateDateColumn({ type: "timestamp" })
    dataCriacao!: Date;

    @ManyToOne(() => Categoria)
    @JoinColumn({ name: "categoriaId" })
    categoria!: Categoria;
}