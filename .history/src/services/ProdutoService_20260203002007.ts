import { appDataSource } from "../database/appDataSource.js";  
import Produto from "../entities/Produto.js";
import { AppError } from "../errors/AppError.js";   

export default class ProdutoService {
    private produtoRepo = appDataSource.getRepository(Produto);

    async findAll() {
        return this.produtoRepo.find({ relations: ["categoria"] });
    }

    async findById(id: number) {
        const produto = await this.produtoRepo.findOne({
            where: { number: id },
            relations: ["categoria"],
        });
        if (!produto) {
            throw new AppError("Produto não encontrado", 404);
        }
        return produto;
    }

    async create(data: Partial<Produto>) {
        const produto = this.produtoRepo.create(data);
        return this.produtoRepo.save(produto);
    }

    async update(id: string, data: Partial<Produto>) {
        const produto = await this.findById(Number(id));
        this.produtoRepo.merge(produto, data);
        return this.produtoRepo.save(produto);
    }

    async delete(id: string) {
        const produto = await this.findById(Number(id));            
    
        await this.produtoRepo.remove(produto);}

}