# Loja de Jogos - Frontend

Frontend em React para a API de loja de jogos.

## Funcionalidades

- **Home**: Lista todos os jogos disponíveis
- **Detalhes do Jogo**: Visualiza informações detalhadas de um jogo
- **Autenticação**: Login e registro de usuários
- **Área Admin**: Gerenciamento completo de jogos (apenas para administradores)
  - Listar todos os jogos
  - Adicionar novo jogo
  - Editar jogo existente
  - Excluir jogo

## Tecnologias

- React 18
- React Router DOM 6
- Vite
- CSS puro

## Instalação

```bash
npm install
```

## Executar

```bash
npm run dev
```

O aplicativo estará disponível em `http://localhost:3000`

## Configuração

Certifique-se de que a API está rodando em `http://localhost:8000`

Se precisar alterar a URL da API, edite o arquivo `src/services/api.js`:

```javascript
const API_BASE_URL = 'http://localhost:8000'
```

## Autenticação

O sistema usa JWT Bearer Token para autenticação. O token é armazenado no localStorage e enviado automaticamente em todas as requisições que requerem autenticação.

### Usuário Admin

Para testar as funcionalidades de admin, você precisará criar um usuário com role `admin` diretamente no banco de dados da API, pois novos registros são criados como `comprador` por padrão.

## Estrutura do Projeto

```
src/
├── pages/
│   ├── Home.jsx          # Lista de jogos
│   ├── GameDetail.jsx    # Detalhes do jogo
│   ├── Auth.jsx          # Login/Registro
│   ├── AdminList.jsx     # Lista admin com ações
│   └── GameForm.jsx      # Formulário criar/editar
├── services/
│   └── api.js            # Serviço de comunicação com API
├── App.jsx               # Componente principal com rotas
├── main.jsx              # Entry point
└── index.css             # Estilos globais
```
