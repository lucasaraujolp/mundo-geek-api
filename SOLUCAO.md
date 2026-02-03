# SOLUCAO - Mundo Geek API

## 1️⃣ Arquitetura da Solução

A API segue uma arquitetura em camadas, garantindo **separação de responsabilidades**:

```
Cliente (Postman, Front-end)
        |
        v
  ┌─────────────┐
  │ Controller  │  <-- Recebe requisições HTTP, validações básicas
  └─────────────┘
        |
        v
  ┌─────────────┐
  │  Service    │  <-- Lógica de negócio, regras de validação complexa, manipulação de dados
  └─────────────┘
        |
        v
  ┌─────────────┐
  │ Repository  │  <-- Comunicação com o banco via TypeORM
  └─────────────┘
        |
        v
  ┌─────────────┐
  │  Banco de   │
  │  Dados      │  <-- PostgreSQL (tabelas: categorias, produtos)
  └─────────────┘
```

* **Controller**: Recebe requisições HTTP, chama os Services e retorna respostas padronizadas.
* **Service**: Contém regras de negócio e operações com entidades (create, update, delete, find).
* **Repository (TypeORM)**: Faz a persistência de dados no PostgreSQL.
* **Banco de Dados**: Armazena categorias e produtos com UUID como chave primária.

### Relacionamento 1:N

* Uma Categoria pode ter muitos Produtos.
* Um Produto pertence a apenas uma Categoria.
* Deleção em cascata: deletar uma categoria remove seus produtos automaticamente.

---

## 2️⃣ Decisões de Design

* **TypeScript**: Tipagem estática para reduzir erros e aumentar robustez.
* **Express.js**: Framework leve e popular para APIs RESTful.
* **TypeORM**: ORM para facilitar mapeamento objeto-relacional e manipulação do PostgreSQL.
* **Zod**: Validação de dados de forma simples e clara.
* **UUID para IDs**: Evita conflitos e facilita migração/integração.
* **Camadas separadas (Controller, Service, Repository)**: Segue o princípio Single Responsibility.
* **Tratamento de erros centralizado (`AppError`)**: Retorna mensagens consistentes com códigos HTTP apropriados.

---

## 3️⃣ Princípios de Divisão de Responsabilidades

* **Controller**: Recebe e valida requisições HTTP, chama Service e retorna resposta.
* **Service**: Lógica de negócio, manipulação de dados e regras de validação complexa.
* **Repository**: Abstrai acesso ao banco de dados, usando TypeORM.
* **Entities**: Representam tabelas do banco (`Categoria`, `Produto`) e relacionamentos.
* **Middleware**: Tratamento de erros e validações globais.

---

## 4️⃣ Instruções para Configurar e Rodar a API Localmente

### Pré-requisitos

* Node.js 18+
* PostgreSQL 12+
* npm ou yarn

### Passos

1. Clonar o repositório:

```bash
git clone <repositorio-url>
cd mundo-geek-api
```

2. Instalar dependências:

```bash
npm install
```

3. Configurar variáveis de ambiente:

```bash
cp .env.example .env
```

* Editar `.env` com credenciais do PostgreSQL:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=sua_senha
DB_NAME=mundo_geek
NODE_ENV=development
PORT=3000
```

4. Criar banco de dados:

```bash
createdb mundo_geek
```

5. Rodar API em modo desenvolvimento:

```bash
npm run dev
```

Servidor rodando em `http://localhost:3000`

### Testes

```bash
npm test
```

---

## 5️⃣ Conclusão

A API Mundo Geek está estruturada para:

* Ser modular, mantendo separação de responsabilidades.
* Facilitar manutenção e escalabilidade.
* Garantir integridade dos dados com validações e relações corretas.
* Permitir rápida configuração e execução local.

Este documento deve acompanhar o código-fonte entregue no repositório Git.
