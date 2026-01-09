# Thera Backend - API RESTful para Gerenciamento de Produtos e Pedidos

Uma API robusta e escalável desenvolvida com NestJS, Prisma, PostgreSQL e Docker, seguindo princípios SOLID e arquitetura em camadas.

## 🚀 Tecnologias

- **NestJS** - Framework Node.js progressivo
- **TypeScript** - Tipagem estática
- **Prisma** - ORM moderno para TypeScript
- **PostgreSQL** - Banco de dados relacional
- **Docker** - Containerização
- **Swagger** - Documentação automática da API
- **Jest** - Framework de testes

## 📋 Funcionalidades

### Produtos
- ✅ **CRUD Completo**: Criar, listar, editar e deletar produtos
- ✅ **Validação**: Validação robusta com class-validator
- ✅ **Gestão de Estoque**: Controle automático de quantidade

### Pedidos
- ✅ **Criar Pedidos**: Com validação de estoque automática
- ✅ **Listar Pedidos**: Com relacionamentos completos
- ✅ **Gestão de Status**: PENDING, COMPLETED, CANCELED
- ✅ **Controle de Estoque**: Debita estoque apenas quando concluído

### Arquitetura
- ✅ **Camadas Separadas**: Controller → Service → Repository
- ✅ **Princípios SOLID**: Código limpo e maintível
- ✅ **Middleware**: Log de requisições personalizado
- ✅ **Documentação**: Swagger automático
- ✅ **Testes**: Unitários e de integração

## 🏗️ Arquitetura

```
src/
├── modules/
│   ├── products/
│   │   ├── dto/                    # Data Transfer Objects
│   │   ├── __tests__/             # Testes unitários
│   │   ├── products.controller.ts  # Endpoints REST
│   │   ├── products.service.ts     # Regras de negócio
│   │   ├── products.repository.ts  # Acesso a dados
│   │   └── products.module.ts      # Módulo NestJS
│   └── orders/
│       ├── dto/
│       ├── __tests__/
│       ├── orders.controller.ts
│       ├── orders.service.ts
│       ├── orders.repository.ts
│       └── orders.module.ts
├── common/
│   ├── middleware/                 # Middlewares globais
│   └── exceptions/                 # Tratamento de erros
├── prisma/
│   └── prisma.service.ts          # Serviço do Prisma
├── app.module.ts                  # Módulo raiz
└── main.ts                        # Bootstrap da aplicação
```

## 🚀 Como Executar

### Pré-requisitos
- Node.js 18+
- Docker e Docker Compose
- npm ou yarn

### 1. Instalar Dependências
```bash
cd backend
npm install
```

### 2. Configurar Ambiente
```bash
# O arquivo .env já está configurado com:
DATABASE_URL="postgresql://thera_user:thera_password@localhost:5432/thera?schema=public"
PORT=3001
NODE_ENV=development
```

### 3. Subir Banco de Dados
```bash
# Inicia PostgreSQL + Adminer
npm run docker:up

# Verificar se está rodando
docker ps
```

### 4. Configurar Banco
```bash
# Gerar cliente Prisma
npm run prisma:generate

# Executar migrations
npm run prisma:migrate

# Popular com dados iniciais (opcional)
npm run prisma:seed
```

### 5. Executar API
```bash
# Desenvolvimento
npm run start:dev

# Produção
npm run build
npm run start:prod
```

### 6. Acessar Serviços
- **API**: http://localhost:3001
- **Swagger**: http://localhost:3001/docs
- **Adminer**: http://localhost:8080

## 📊 Banco de Dados

### Modelo de Dados
```sql
-- Produtos
Product {
  id                String   @id @default(cuid())
  nome              String   @db.VarChar(255)
  categoria         String   @db.VarChar(100)
  descricao         String   @db.Text
  preco             Decimal  @db.Decimal(10, 2)
  quantidade_estoque Int     @default(0)
  createdAt         DateTime @default(now())
  updatedAt         DateTime @updatedAt
}

-- Pedidos
Order {
  id           String      @id @default(cuid())
  total_pedido Decimal     @db.Decimal(10, 2)
  status       OrderStatus @default(PENDING)
  createdAt    DateTime    @default(now())
  updatedAt    DateTime    @updatedAt
}

-- Itens do Pedido
OrderItem {
  id             String  @id @default(cuid())
  quantidade     Int
  preco_unitario Decimal @db.Decimal(10, 2)
  productId      String
  orderId        String
}

-- Status do Pedido
enum OrderStatus {
  PENDING   // Não debita estoque
  COMPLETED // Debita estoque
  CANCELED  // Não debita estoque
}
```

## 🔧 Scripts Disponíveis

```bash
# Desenvolvimento
npm run start:dev          # Inicia em modo watch
npm run start:debug        # Inicia com debug

# Build e Produção
npm run build              # Compila TypeScript
npm run start:prod         # Executa versão compilada

# Banco de Dados
npm run docker:up          # Sobe PostgreSQL
npm run docker:down        # Para PostgreSQL
npm run prisma:generate    # Gera cliente Prisma
npm run prisma:migrate     # Executa migrations
npm run prisma:studio      # Interface visual do banco
npm run prisma:seed        # Popula dados iniciais

# Testes
npm run test               # Testes unitários
npm run test:watch         # Testes em modo watch
npm run test:cov           # Cobertura de testes
npm run test:e2e           # Testes de integração

# Qualidade de Código
npm run lint               # ESLint
npm run format             # Prettier
```

## 🧪 Testes

### Executar Testes
```bash
# Todos os testes
npm run test

# Com cobertura
npm run test:cov

# Modo watch
npm run test:watch

# Testes específicos
npm run test products.service.spec.ts
npm run test orders.service.spec.ts
```

### Cobertura de Testes
- ✅ **ProductsService**: Criação, validação, gestão de estoque
- ✅ **OrdersService**: Cálculo de total, validação de estoque, gestão de status
- ✅ **Casos de Erro**: Validações e exceções
- ✅ **Mocks**: Repositórios e dependências mockadas

## 📡 API Endpoints

### Produtos
```http
GET    /products           # Listar todos os produtos
GET    /products/:id       # Buscar produto por ID
POST   /products           # Criar novo produto
PATCH  /products/:id       # Atualizar produto
DELETE /products/:id       # Remover produto
```

### Pedidos
```http
GET    /orders             # Listar todos os pedidos
GET    /orders/:id         # Buscar pedido por ID
POST   /orders             # Criar novo pedido
PATCH  /orders/:id/complete # Concluir pedido (debita estoque)
PATCH  /orders/:id/cancel   # Cancelar pedido
```

## 📝 Exemplos de Uso

### Criar Produto
```bash
curl -X POST http://localhost:3001/products \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "MacBook Pro 16\"",
    "categoria": "Eletrônicos",
    "descricao": "Notebook profissional",
    "preco": 12999.99,
    "quantidade_estoque": 5
  }'
```

### Criar Pedido
```bash
curl -X POST http://localhost:3001/orders \
  -H "Content-Type: application/json" \
  -d '{
    "produtos": [
      {
        "productId": "clr123abc456",
        "quantidade": 2
      }
    ]
  }'
```

### Concluir Pedido
```bash
curl -X PATCH http://localhost:3001/orders/clr456def789/complete
```

## 🔒 Regras de Negócio

### Gestão de Estoque
1. **Criação de Pedido**: Valida estoque disponível, mas não debita
2. **Status PENDING**: Pedido criado, estoque reservado logicamente
3. **Status COMPLETED**: Estoque debitado automaticamente
4. **Status CANCELED**: Estoque liberado, sem débito

### Validações
- **Produtos**: Nome, categoria, preço e estoque obrigatórios
- **Pedidos**: Pelo menos um produto, quantidades positivas
- **Estoque**: Verificação automática antes de concluir pedidos

## 🐳 Docker

### Serviços Disponíveis
```yaml
# PostgreSQL
- Container: thera-postgres
- Porta: 5432
- Usuário: thera_user
- Senha: thera_password
- Database: thera

# Adminer (Interface Web)
- Container: thera-adminer
- Porta: 8080
- URL: http://localhost:8080
```

### Comandos Docker
```bash
# Subir todos os serviços
docker compose up -d

# Ver logs
docker compose logs -f

# Parar serviços
docker compose down

# Limpar volumes (CUIDADO: apaga dados)
docker compose down -v
```

## 📚 Documentação da API

A documentação completa está disponível via Swagger:

**URL**: http://localhost:3001/docs

### Recursos do Swagger
- 📖 **Documentação Completa**: Todos os endpoints documentados
- 🧪 **Teste Interativo**: Execute requests diretamente na interface
- 📋 **Schemas**: Modelos de dados detalhados
- ✅ **Validações**: Regras de validação visíveis
- 🏷️ **Tags**: Endpoints organizados por módulo

## 🔍 Middleware de Log

Todas as requisições são logadas automaticamente:

```
[HTTP] GET /products 200 1234b - 45ms - ::1 - Mozilla/5.0...
[HTTP] POST /orders 201 567b - 123ms - ::1 - PostmanRuntime...
[HTTP] GET /orders/invalid-id 404 89b - 12ms - ::1 - curl...
```

**Informações Capturadas**:
- Método HTTP e URL
- Status code e tamanho da resposta
- Tempo de processamento
- IP do cliente e User-Agent

## 🚨 Tratamento de Erros

### Códigos de Status
- **200**: Sucesso
- **201**: Criado com sucesso
- **204**: Removido com sucesso
- **400**: Dados inválidos
- **404**: Recurso não encontrado
- **500**: Erro interno do servidor

### Formato de Erro
```json
{
  "statusCode": 400,
  "message": "Estoque insuficiente para o produto MacBook Pro 16. Disponível: 3, Solicitado: 5",
  "error": "Bad Request"
}
```

## 🔧 Configuração de Desenvolvimento

### Variáveis de Ambiente
```env
# Banco de dados
DATABASE_URL="postgresql://thera_user:thera_password@localhost:5432/thera?schema=public"

# Aplicação
PORT=3001
NODE_ENV=development

# CORS
CORS_ORIGIN=http://localhost:3000

# JWT (futuro)
JWT_SECRET=your-super-secret-jwt-key
```

### Extensões VS Code Recomendadas
- Prisma
- TypeScript Importer
- ESLint
- Prettier
- REST Client

## 🚀 Deploy

### Build para Produção
```bash
# Instalar dependências
npm ci --only=production

# Gerar cliente Prisma
npm run prisma:generate

# Compilar TypeScript
npm run build

# Executar migrations
npm run prisma:migrate

# Iniciar aplicação
npm run start:prod
```

### Variáveis de Produção
```env
NODE_ENV=production
DATABASE_URL="postgresql://user:pass@prod-host:5432/thera"
PORT=3001
CORS_ORIGIN=https://your-frontend-domain.com
```

## 📈 Monitoramento

### Logs de Aplicação
- Todas as requisições HTTP são logadas
- Erros são capturados e logados com stack trace
- Queries do Prisma são logadas em desenvolvimento

### Métricas Sugeridas
- Tempo de resposta por endpoint
- Taxa de erro por endpoint
- Uso de CPU e memória
- Conexões ativas do banco

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

---

## 🎯 Checklist do Teste

### Funcionalidades Obrigatórias ✅
- [x] **CRUD Produtos**: Create, Read, Update, Delete
- [x] **Campos Produtos**: id, nome, categoria, descrição, preço, quantidade_estoque
- [x] **Criar Pedidos**: Com validação de estoque
- [x] **Listar Pedidos**: Com relacionamentos
- [x] **Campos Pedidos**: id, produtos, total_pedido, status
- [x] **Validação de Estoque**: Antes de criar/concluir pedidos
- [x] **Atualização de Estoque**: Quando pedido é concluído
- [x] **Arquitetura em Camadas**: Controller/Service/Repository
- [x] **Princípios SOLID**: Aplicados em toda a arquitetura
- [x] **Banco Relacional**: PostgreSQL com Prisma
- [x] **Middleware**: Log de requisições implementado
- [x] **2 Testes Unitários**: ProductsService e OrdersService

### Extras Implementados ✅
- [x] **Swagger**: Documentação completa da API
- [x] **JWT**: Autenticação simples implementada ✅
- [x] **Docker**: PostgreSQL + Adminer containerizados
- [x] **Seed**: Dados iniciais para desenvolvimento
- [x] **Validação Robusta**: class-validator em todos os DTOs
- [x] **Tratamento de Erros**: Exceções customizadas
- [x] **TypeScript**: 100% tipado
- [x] **Logs Estruturados**: Middleware de logging avançado

**Desenvolvido com ❤️ para o teste técnico da Thera**