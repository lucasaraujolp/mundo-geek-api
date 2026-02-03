import { appDataSource } from "../database/appDataSource.js"; // conexão com o banco
import Produto from "../entities/Produto.js"; // entidade Produto
import { AppError } from "../errors/AppError.js"; // classe de erro personalizada

export default class ProdutoService {
  // Repositório do Produto para fazer operações no banco
  private produtoRepo = appDataSource.getRepository(Produto);

  /**
   * Busca todos os produtos
   * @returns lista de produtos com categoria
   */
  async findAll() {
    return this.produtoRepo.find({
      relations: ["categoria"], // inclui a categoria no retorno
    });
  }

  /**
   * Busca um produto pelo ID (UUID)
   * @param id - UUID do produto
   * @returns produto encontrado
   * @throws AppError se não existir
   */
  async findById(id: string) {
    // findOne aceita string aqui, porque id é UUID
    const produto = await this.produtoRepo.findOne({
      where: { id },
      relations: ["categoria"], // inclui categoria
    });

    if (!produto) {
      throw new AppError("Produto não encontrado", 404);
    }

    return produto;
  }

  /**
   * Cria um novo produto
   * @param data - dados do produto
   * @returns produto criado
   */
  async create(data: Partial<Produto>) {
    const produto = this.produtoRepo.create(data);
    return this.produtoRepo.save(produto);
  }

  /**
   * Atualiza um produto existente
   * @param id - UUID do produto
   * @param data - dados a atualizar
   * @returns produto atualizado
   */
  async update(id: string, data: Partial<Produto>) {
    // Busca pelo ID (UUID)
    const produto = await this.findById(id);

    // Merge atualiza apenas os campos que vieram no data
    this.produtoRepo.merge(produto, data);

    return this.produtoRepo.save(produto);
  }

  /**
   * Remove um produto pelo ID (UUID)
   * @param id - UUID do produto
   */
  async delete(id: string) {
    const produto = await this.findById(id); // lança erro se não existir
    await this.produtoRepo.remove(produto);
  }
}