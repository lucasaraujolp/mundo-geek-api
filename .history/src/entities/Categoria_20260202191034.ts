
import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from "typeorm";

@Entity("categoria")
export default class Categoria {

  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "varchar", nullable: false, unique: true })
  nome!: string;

  @Column({ type: "varchar", nullable: true })
  descricao?: string;

  @CreateDateColumn({ type: "timestamp" })
  dataCriacao!: Date;

  @UpdateDateColumn({ type: "timestamp" })
  dataAtualizacao!: Date;
}