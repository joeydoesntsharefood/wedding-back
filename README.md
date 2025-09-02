# Fastify TypeScript Project

Um projeto Node.js moderno usando Fastify e TypeScript com configuração completa para desenvolvimento.

## 🚀 Características

- **Fastify** - Framework web rápido e eficiente
- **TypeScript** - Tipagem estática para JavaScript
- **ESLint** - Linting de código
- **CORS** - Configurado para requisições cross-origin
- **Helmet** - Segurança HTTP
- **Hot Reload** - Desenvolvimento com tsx watch

## 📦 Instalação

```bash
# Instalar dependências
npm install

# Copiar arquivo de ambiente
cp .env.example .env
```

## 🛠️ Scripts Disponíveis

```bash
# Desenvolvimento (com hot reload)
npm run dev

# Build do projeto
npm run build

# Executar em produção
npm start

# Linting
npm run lint
npm run lint:fix

# Testes
npm test
```

## 📁 Estrutura do Projeto

```
src/
├── app.ts          # Configuração principal do Fastify
├── index.ts        # Ponto de entrada da aplicação
├── types/          # Definições de tipos TypeScript
│   └── index.ts
└── routes/         # Rotas da API
    └── users.ts    # Rotas de usuários
```

## 🔗 Endpoints da API

### Health Check
- `GET /health` - Status da aplicação

### Usuários
- `GET /api/users` - Listar todos os usuários
- `GET /api/users/:id` - Buscar usuário por ID
- `POST /api/users` - Criar novo usuário

### Exemplo de Requisição

```bash
# Criar usuário
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name": "João Silva", "email": "joao@example.com"}'

# Listar usuários
curl http://localhost:3000/api/users
```

## 🌍 Variáveis de Ambiente

```env
PORT=3000
HOST=0.0.0.0
NODE_ENV=development
```

## 🚀 Como Executar

1. Clone o repositório
2. Instale as dependências: `npm install`
3. Configure as variáveis de ambiente
4. Execute em modo desenvolvimento: `npm run dev`
5. Acesse: http://localhost:3000

## 📝 Desenvolvimento

O projeto está configurado com:
- **Hot reload** usando tsx
- **Linting** com ESLint
- **TypeScript** com configuração rigorosa
- **Estrutura modular** para fácil manutenção

## 🔧 Próximos Passos

- [ ] Adicionar banco de dados (PostgreSQL/MongoDB)
- [ ] Implementar autenticação JWT
- [ ] Adicionar testes unitários
- [ ] Configurar CI/CD
- [ ] Adicionar documentação Swagger/OpenAPI
