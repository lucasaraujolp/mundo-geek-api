# 🌐 Mundo Geek API

API RESTful para gerenciamento de **categorias** e **produtos** da loja **Mundo Geek**, desenvolvida com **TypeScript**, **Express**, **TypeORM** e **PostgreSQL**.

Permite criar, atualizar, listar e deletar categorias e produtos, com validação de dados, tratamento de erros consistente e relacionamento 1:N entre produtos e categorias.

---

## 🚀 Tecnologias

* **Runtime**: Node.js
* **Linguagem**: TypeScript
* **Framework Web**: Express.js
* **ORM**: TypeORM
* **Banco de Dados**: PostgreSQL
* **Validação**: Zod
* **Desenvolvimento**: Nodemon + tsx

---

## 📋 Requisitos

* Node.js 18+
* PostgreSQL 12+
* npm ou yarn

---

## 🔧 Instalação

1. Clone o repositório:

```bash
git clone <repositorio-url>
cd mundo-geek-api
```

2. Instale as dependências:

```bash
npm install
```

3. Configure as variáveis de ambiente:

```bash
cp .env.example .env
```

4. Edite `.env` com suas credenciais do PostgreSQL:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=sua_senha
DB_NAME=mundo_geek
NODE_ENV=development
PORT=3000
```

5. Crie o banco de dados:

```bash
createdb mundo_geek
```

---

## 🏃 Executar o Projeto

### Modo Desenvolvimento

```bash
npm run dev
```

Servidor rodando em: `http://localhost:3000`

---

## 📂 Estrutura do Projeto

```
src/
├── config/          # Configurações gerais
├── controllers/     # Controladores HTTP
├── database/        # Configuração do banco de dados
├── entities/        # Entidades TypeORM (Categoria, Produto)
├── errors/          # Classes de erro customizadas
├── middleware/      # Middlewares Express
├── routes/          # Rotas da API
├── services/        # Lógica de negócio
├── validates/       # Schemas de validação Zod
└── server.ts        # Arquivo principal
```

---

## 🏗 Arquitetura da Solução

Fluxo de dados da API:

```
Cliente (Postman, Front-end)
        |
        v
  ┌─────────────┐
  │ Controller  │ <-- Recebe requisições HTTP, validações básicas
  └─────────────┘
        |
        v
  ┌─────────────┐
  │  Service    │ <-- Lógica de negócio, regras, manipulação de dados
  └─────────────┘
        |
        v
  ┌─────────────┐
  │ Repository  │ <-- Comunicação com o banco via TypeORM
  └─────────────┘
        |
        v
  ┌─────────────┐
  │  Banco de   │
  │  Dados      │
  └─────────────┘
```

* Cada camada tem **responsabilidade única**, seguindo o princípio **Single Responsibility**.
* Tratamento de erros centralizado via `AppError`.

---

## 🔌 Endpoints da API

### Categorias

| Método | Endpoint            | Descrição                                               |
| ------ | ------------------- | ------------------------------------------------------- |
| GET    | /api/categorias     | Listar todas as categorias                              |
| GET    | /api/categorias/:id | Obter categoria por ID                                  |
| POST   | /api/categorias     | Criar nova categoria                                    |
| PUT    | /api/categorias/:id | Atualizar categoria                                     |
| DELETE | /api/categorias/:id | Deletar categoria (não permite categorias com produtos) |

#### Exemplo POST Categoria

```json
{
  "nome": "Jogos de Tabuleiro",
  "descricao": "Jogos para diversão em família"
}
```

---

### Produtos

| Método | Endpoint                              | Descrição                     |
| ------ | ------------------------------------- | ----------------------------- |
| GET    | /api/produtos                         | Listar todos os produtos      |
| GET    | /api/produtos/:id                     | Obter produto por ID          |
| GET    | /api/categorias/:categoriaId/produtos | Listar produtos por categoria |
| POST   | /api/produtos                         | Criar novo produto            |
| PUT    | /api/produtos/:id                     | Atualizar produto             |
| PATCH  | /api/produtos/:id/estoque             | Atualizar estoque             |
| DELETE | /api/produtos/:id                     | Deletar produto               |

#### Exemplo POST Produto

```json
{
  "nome": "Catan",
  "descricao": "Jogo estratégico de construção",
  "preco": 89.90,
  "estoque": 15,
  "categoriaId": "uuid-da-categoria"
}
```

#### Atualizar produto

```json
{
  "nome": "Catan - Edição Premium",
  "preco": 99.90,
  "estoque": 20
}
```

---

## ⚙️ Validações e Regras

* `nome` (Produto/Categoria): obrigatório
* `descricao`: opcional
* `preco` (Produto): obrigatório, > 0
* `estoque` (Produto): obrigatório, >= 0
* `categoriaId` (Produto): obrigatório, UUID válido
* Não é possível deletar categorias que possuem produtos

---

## 🧩 Relacionamento 1:N

* **Uma Categoria** pode ter **muitos Produtos**
* **Um Produto** pertence a **uma Categoria**
* Deleção em cascata: deletar uma categoria remove seus produtos
* Eager loading aplicado para melhor performance

---

## 🛡️ Tratamento de Erros

Todos os erros seguem o padrão:

```json
{
  "statusCode": 400,
  "message": "Descrição do erro",
  "timestamp": "2026-02-02T10:00:00.000Z"
}
```

Códigos HTTP utilizados:

* `200`: Sucesso
* `201`: Criado com sucesso
* `400`: Erro de validação
* `404`: Recurso não encontrado
* `500`: Erro interno do servidor

---

## 📄 Exemplos de Fluxo

1. **Criar Categoria**:

```bash
curl -X POST http://localhost:3000/api/categorias \
-H "Content-Type: application/json" \
-d '{"nome":"Action Figures","descricao":"Figuras colecionáveis"}'
```

2. **Criar Produto**:

```bash
curl -X POST http://localhost:3000/api/produtos \
-H "Content-Type: application/json" \
-d '{
  "nome":"Homem de Ferro",
  "descricao":"Figure articulada",
  "preco":150.00,
  "estoque":10,
  "categoriaId":"<category-id>"
}'
```

3. **Listar produtos de uma categoria**:

```bash
curl http://localhost:3000/api/categorias/<category-id>/produtos
```

---

## ✅ Health Check

```bash
GET /api/health
```

---

## 🧪 Testes

```bash
npm test
```

---

## 📦 Deploy

* Crie `.env` com variáveis corretas
* Tenha PostgreSQL funcionando
* Execute migrations (se houver)
* Rode a API:

```bash
npm run dev
```

---

## 📄 Licença

ISC

---

## 👤 Autor

Desenvolvido para **Sr. Osvaldo - Mundo Geek**
