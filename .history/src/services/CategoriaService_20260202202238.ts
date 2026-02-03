import { appDataSource } from "../database/appDataSource.js";
import { Categoria } from "../entities/Categoria.js";
import { AppError } from "../errors/AppError.js";

export default class CategoriaService {
  private categoriaRepo = appDataSource.getRepository(Categoria);

  async findAll() {
    return this.categoriaRepo.find();
  }

  async findById(id: string) {
    const categoria = await this.categoriaRepo.findOne({
      where: { id },
    });

    if (!categoria) {
      throw new AppError(404, "Categoria não encontrada");
    }

    return categoria;
  }

  async create(data: Partial<Categoria>) {
    const categoria = this.categoriaRepo.create(data);
    return this.categoriaRepo.save(categoria);
  }

  async update(id: string, data: Partial<Categoria>) {
    const categoria = await this.findById(id);
    this.categoriaRepo.merge(categoria, data);
    return this.categoriaRepo.save(categoria);
  }

  async delete(id: string) {
    const categoria = await this.findById(id);
    await this.categoriaRepo.remove(categoria);
  }
}