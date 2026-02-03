import { appDataSource } from "../database/appDataSource.js";  
import Produto from "../entities/Produto.js";
import { AppError } from "../errors/AppError.js";   

export default class ProdutoService {
    private produtoRepo = appDataSource.getRepository(Produto);

    async findAll() {
        return this.produtoRepo.find({ relations: ["categoria"] });
    }

    async findById(id: string) {
        const produto = await this.produtoRepo.findOne({
            where: { id },
            relations: ["categoria"],
        });
}