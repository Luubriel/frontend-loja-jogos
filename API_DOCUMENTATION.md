# Documentação da API - Loja de Jogos

## Visão Geral

API REST para gerenciamento de uma loja de jogos, construída com Rocket (Rust), SeaORM e SQLite.

**Base URL:** `http://localhost:8000`

**Autenticação:** JWT (JSON Web Token) via header `Authorization: Bearer <token>`

---

## Índice

1. [Autenticação](#autenticação)
2. [Produtos](#produtos)
3. [Modelos de Dados](#modelos-de-dados)
4. [Códigos de Status](#códigos-de-status)

---

## Autenticação

### Registrar Usuário

Cria uma nova conta de usuário.

**Endpoint:** `POST /auth/register`

**Autenticação:** Não requerida

**Body:**
```json
{
  "nome": "João Silva",
  "email": "joao@example.com",
  "senha": "senha123"
}
```

**Resposta de Sucesso (200):**
```json
{
  "id": 1,
  "nome": "João Silva",
  "email": "joao@example.com",
  "tipo_role": "comprador"
}
```

**Erros:**
- `409 Conflict` - Email já cadastrado
- `500 Internal Server Error` - Erro no servidor

**Notas:**
- Novos usuários são criados automaticamente com role `comprador`
- A senha é armazenada com hash bcrypt
- O campo `hash_senha` nunca é retornado nas respostas

---

### Login

Autentica um usuário e retorna um token JWT.

**Endpoint:** `POST /auth/login`

**Autenticação:** Não requerida

**Body:**
```json
{
  "email": "joao@example.com",
  "senha": "senha123"
}
```

**Resposta de Sucesso (200):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "tipo_role": "comprador"
}
```

**Erros:**
- `401 Unauthorized` - Email ou senha inválidos
- `500 Internal Server Error` - Erro no servidor

**Notas:**
- O token JWT expira em 24 horas
- Use o token no header `Authorization: Bearer <token>` para rotas protegidas

---

## Produtos

### Listar Produtos

Retorna todos os produtos disponíveis.

**Endpoint:** `GET /produtos`

**Autenticação:** Não requerida

**Resposta de Sucesso (200):**
```json
[
  {
    "id": 1,
    "nome": "The Witcher 3",
    "descricao": "RPG de mundo aberto",
    "preco": "59.99",
    "url_imagem_capa": "https://example.com/witcher3.jpg"
  },
  {
    "id": 2,
    "nome": "Cyberpunk 2077",
    "descricao": "RPG futurista",
    "preco": "199.90",
    "url_imagem_capa": "https://example.com/cyberpunk.jpg"
  }
]
```

**Erros:**
- `500 Internal Server Error` - Erro no servidor

---

### Detalhe do Produto

Retorna informações detalhadas de um produto específico.

**Endpoint:** `GET /produtos/<id>`

**Autenticação:** Não requerida

**Parâmetros de URL:**
- `id` (integer) - ID do produto

**Exemplo:** `GET /produtos/1`

**Resposta de Sucesso (200):**
```json
{
  "id": 1,
  "nome": "The Witcher 3",
  "descricao": "RPG de mundo aberto",
  "preco": "59.99",
  "url_imagem_capa": "https://example.com/witcher3.jpg"
}
```

**Erros:**
- `404 Not Found` - Produto não encontrado
- `500 Internal Server Error` - Erro no servidor

---

### Criar Produto

Cria um novo produto. **Requer permissão de administrador.**

**Endpoint:** `POST /admin/produtos`

**Autenticação:** Requerida (role: `admin`)

**Headers:**
```
Authorization: Bearer <token>
```

**Body:**
```json
{
  "nome": "Elden Ring",
  "descricao": "Action RPG souls-like",
  "preco": "249.90",
  "url_imagem_capa": "https://example.com/eldenring.jpg"
}
```

**Resposta de Sucesso (200):**
```json
{
  "id": 3,
  "nome": "Elden Ring",
  "descricao": "Action RPG souls-like",
  "preco": "249.90",
  "url_imagem_capa": "https://example.com/eldenring.jpg"
}
```

**Erros:**
- `401 Unauthorized` - Token inválido ou ausente
- `403 Forbidden` - Usuário não é administrador
- `500 Internal Server Error` - Erro no servidor

---

### Atualizar Produto

Atualiza um produto existente. **Requer permissão de administrador.**

**Endpoint:** `PUT /admin/produtos/<id>`

**Autenticação:** Requerida (role: `admin`)

**Headers:**
```
Authorization: Bearer <token>
```

**Parâmetros de URL:**
- `id` (integer) - ID do produto

**Body:**
```json
{
  "nome": "Elden Ring - Edição Completa",
  "descricao": "Action RPG souls-like com DLC",
  "preco": "299.90",
  "url_imagem_capa": "https://example.com/eldenring-complete.jpg"
}
```

**Resposta de Sucesso (200):**
```json
{
  "id": 3,
  "nome": "Elden Ring - Edição Completa",
  "descricao": "Action RPG souls-like com DLC",
  "preco": "299.90",
  "url_imagem_capa": "https://example.com/eldenring-complete.jpg"
}
```

**Erros:**
- `401 Unauthorized` - Token inválido ou ausente
- `403 Forbidden` - Usuário não é administrador
- `404 Not Found` - Produto não encontrado
- `500 Internal Server Error` - Erro no servidor

---

### Deletar Produto

Remove um produto. **Requer permissão de administrador.**

**Endpoint:** `DELETE /admin/produtos/<id>`

**Autenticação:** Requerida (role: `admin`)

**Headers:**
```
Authorization: Bearer <token>
```

**Parâmetros de URL:**
- `id` (integer) - ID do produto

**Exemplo:** `DELETE /admin/produtos/3`

**Resposta de Sucesso:** `204 No Content`

**Erros:**
- `401 Unauthorized` - Token inválido ou ausente
- `403 Forbidden` - Usuário não é administrador
- `404 Not Found` - Produto não encontrado
- `500 Internal Server Error` - Erro no servidor

---

## Modelos de Dados

### Usuário

```json
{
  "id": 1,
  "nome": "string",
  "email": "string (único)",
  "tipo_role": "admin | comprador"
}
```

**Notas:**
- O campo `hash_senha` existe no banco mas nunca é retornado
- Novos usuários recebem automaticamente role `comprador`

### Produto

```json
{
  "id": 1,
  "nome": "string",
  "descricao": "string",
  "preco": "string",
  "url_imagem_capa": "string"
}
```

**Notas:**
- O campo `preco` é armazenado como string para evitar problemas de precisão decimal
- O `id` é gerado automaticamente pelo banco de dados

---

## Códigos de Status

| Código | Descrição |
|--------|-----------|
| 200 | OK - Requisição bem-sucedida |
| 204 | No Content - Requisição bem-sucedida sem conteúdo de retorno |
| 401 | Unauthorized - Token ausente ou inválido |
| 403 | Forbidden - Usuário não tem permissão |
| 404 | Not Found - Recurso não encontrado |
| 409 | Conflict - Conflito (ex: email duplicado) |
| 500 | Internal Server Error - Erro no servidor |

---

## Configuração

### Variáveis de Ambiente

Crie um arquivo `.env` baseado no `.env.example`:

```env
DATABASE_URL=sqlite://loja.db?mode=rwc
JWT_SECRET=seu-segredo-super-secreto-aqui
```

**Importante:** Altere o `JWT_SECRET` para um valor seguro em produção!

### CORS

A API está configurada para aceitar requisições de qualquer origem (útil para desenvolvimento). Para produção, restrinja as origens permitidas no arquivo `src/main.rs`.

---

## Exemplos de Uso

### Exemplo com cURL

**Registrar usuário:**
```bash
curl -X POST http://localhost:8000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"nome":"João","email":"joao@example.com","senha":"senha123"}'
```

**Login:**
```bash
curl -X POST http://localhost:8000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"joao@example.com","senha":"senha123"}'
```

**Listar produtos:**
```bash
curl http://localhost:8000/produtos
```

**Criar produto (admin):**
```bash
curl -X POST http://localhost:8000/admin/produtos \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer SEU_TOKEN_AQUI" \
  -d '{"nome":"Novo Jogo","descricao":"Descrição","preco":"99.90","url_imagem_capa":"https://example.com/img.jpg"}'
```

---

## Executando o Projeto

1. Instale o Rust: https://rustup.rs/
2. Clone o repositório
3. Crie o arquivo `.env` com as variáveis necessárias
4. Execute: `cargo run`
5. A API estará disponível em `http://localhost:8000`

---

## Tecnologias

- **Rocket 0.5** - Framework web
- **SeaORM 0.12** - ORM para banco de dados
- **SQLite** - Banco de dados
- **JWT** - Autenticação
- **bcrypt** - Hash de senhas
- **CORS** - Suporte para requisições cross-origin
