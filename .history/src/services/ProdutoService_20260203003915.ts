import { appDataSource } from "../database/appDataSource.js"; // conexão com o banco
import Produto from "../entities/Produto.js"; // entidade Produto
import { AppError } from "../errors/AppError.js"; // classe de erro personalizada

export default class ProdutoService {
  // Cria o repositório do Produto para fazer operações no banco
  private produtoRepo = appDataSource.getRepository(Produto);

  /**
   * Busca todos os produtos
   * @returns lista de produtos com suas categorias
   */
  async findAll() {
    // find() retorna todos os registros da tabela Produto
    // relations: ["categoria"] carrega a categoria de cada produto
    return this.produtoRepo.find({
      relations: ["categoria"],
    });
  }

  /**
   * Busca um produto pelo ID
   * @param id - UUID do produto
   * @returns produto encontrado
   * @throws AppError se não encontrar
   */
  async findById(id: string) {
    // findOne busca o primeiro registro que bate com a condição
    const produto = await this.produtoRepo.findOne({
      where: { id },
      relations: ["categoria"],
    });

    if (!produto) {
      throw new AppError("Produto não encontrado", 404); // lança erro se não existir
    }

    return produto;
  }

  /**
   * Cria um novo produto
   * @param data - dados do produto
   * @returns produto criado
   */
  async create(data: Partial<Produto>) {
    // cria uma instância de Produto (não salva ainda)
    const produto = this.produtoRepo.create(data);

    // salva no banco e retorna o produto criado
    return this.produtoRepo.save(produto);
  }

  /**
   * Atualiza um produto existente
   * @param id - UUID do produto
   * @param data - dados a atualizar
   * @returns produto atualizado
   * @throws AppError se não encontrar
   */
  async update(id: string, data: Partial<Produto>) {
    // busca o produto pelo ID (lança erro se não existir)
    const produto = await this.findById(id);

    // merge atualiza apenas os campos passados em 'data'
    this.produtoRepo.merge(produto, data);

    // salva as alterações no banco
    return this.produtoRepo.save(produto);
  }

  /**
   * Remove um produto do banco
   * @param id - UUID do produto
   * @throws AppError se não encontrar
   */
  async delete(id: string) {
    // busca o produto pelo ID (lança erro se não existir)
    const produto = await this.findById(id);

    // remove do banco
    await this.produtoRepo.remove(produto);
  }
}