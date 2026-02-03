import { appDataSource } from "../database/appDataSource.js";
import Categoria from "../entities/Categoria.js";
import { AppError } from "../errors/AppError.js";

export default class CategoriaService {

  private categoriaRepository = appDataSource.getRepository(Categoria);

  async getAllCategorias() {
    return this.categoriaRepository.find();
  }

  async addCategoria(data: any) {
    const existe = await this.categoriaRepository.findOne({
      where: { nome: data.nome }
    });

    if (existe) {
      throw new AppError("Categoria já cadastrada", 400);
    }

    const categoria = this.categoriaRepository.create(data);
    return this.categoriaRepository.save(categoria);
  }

  async updateCategoria(id: string, data: any) {
    const categoria = await this.categoriaRepository.findOne({
      where: { id }
    });

    if (!categoria) {
      throw new AppError("Categoria não encontrada", 404);
    }

    Object.assign(categoria, data);
    return this.categoriaRepository.save(categoria);
  }

  async deleteCategoria(id: string) {
    const categoria = await this.categoriaRepository.findOne({
      where: { id }
    });

    if (!categoria) {
      throw new AppError("Categoria não encontrada", 404);
    }

    await this.categoriaRepository.remove(categoria);
  }
}