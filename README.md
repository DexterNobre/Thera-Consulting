# Teste Thera - Monorepo Full Stack

Sistema completo de gerenciamento de produtos e pedidos, desenvolvido com as melhores práticas de arquitetura e tecnologias modernas.

## 🏗️ Arquitetura do Monorepo

```
C:\Projetos\Teste Thera\
├── frontend/          # Next.js + TypeScript + Tailwind + Zustand + MSW
└── backend/           # NestJS + TypeScript + Prisma + PostgreSQL + Docker
```

## 🚀 Tecnologias

### Frontend
- **Next.js 16** - Framework React com App Router
- **TypeScript** - Tipagem estática
- **Tailwind CSS 4** - Framework CSS utilitário
- **Zustand** - Gerenciamento de estado global
- **MSW** - Mock Service Worker para APIs fictícias
- **Jest + Testing Library** - Testes automatizados

### Backend
- **NestJS** - Framework Node.js progressivo
- **TypeScript** - Tipagem estática
- **Prisma** - ORM moderno
- **PostgreSQL** - Banco de dados relacional
- **Docker** - Containerização
- **Swagger** - Documentação automática da API
- **Jest** - Framework de testes

## 🎯 Funcionalidades Implementadas

### Frontend ✅
- ✅ **Listagem de Produtos**: Nome, categoria, preço, descrição, imagem
- ✅ **Formulário de Cadastro**: Validação em tempo real
- ✅ **Filtros Avançados**: Nome, faixa de preço, categoria
- ✅ **Ordenação**: Por nome, preço, categoria (asc/desc)
- ✅ **Paginação**: Navegação eficiente
- ✅ **Layout Responsivo**: Mobile, tablet e desktop
- ✅ **Estado Global**: Zustand com persistência
- ✅ **API Fictícia**: MSW para desenvolvimento isolado
- ✅ **Testes**: Snapshot e unitários

### Backend ✅
- ✅ **CRUD Produtos**: Create, Read, Update, Delete
- ✅ **Gestão de Pedidos**: Criar, listar, concluir, cancelar
- ✅ **Validação de Estoque**: Automática em pedidos
- ✅ **Controle de Status**: PENDING, COMPLETED, CANCELED
- ✅ **Arquitetura em Camadas**: Controller/Service/Repository
- ✅ **Princípios SOLID**: Código limpo e maintível
- ✅ **Middleware**: Log de requisições
- ✅ **Documentação**: Swagger automático
- ✅ **Testes**: Unitários e de integração
- ✅ **Docker**: PostgreSQL containerizado

## 🚀 Como Executar

### Opção 1: Frontend Isolado (com MSW)
```bash
cd frontend
npm install
npm run dev
# Acesse: http://localhost:3000
```

### Opção 2: Full Stack Completo

#### 1. Backend
```bash
cd backend
npm install
npm run docker:up          # PostgreSQL
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed        # Dados iniciais
npm run start:dev
# API: http://localhost:3001
# Swagger: http://localhost:3001/docs
```

#### 2. Frontend (apontando para backend real)
```bash
cd frontend
npm install
echo "NEXT_PUBLIC_API_BASE_URL=http://localhost:3001" > .env.local
npm run dev
# App: http://localhost:3000
```

## 📊 Integração Frontend ↔ Backend

### Estratégia Híbrida (Diferencial Sênior)

**Por padrão**: Frontend usa MSW (API fictícia) ✅ Requisito do teste

**Opcionalmente**: Frontend pode consumir backend real via env var

```bash
# Frontend isolado (MSW)
npm run dev

# Frontend + Backend real
NEXT_PUBLIC_API_BASE_URL=http://localhost:3001 npm run dev
```

**Vantagens desta abordagem**:
- ✅ Atende requisito de "API fictícia"
- ✅ Permite desenvolvimento frontend independente
- ✅ Facilita testes e CI/CD
- ✅ Demonstra flexibilidade arquitetural

## 🧪 Testes

### Frontend
```bash
cd frontend
npm run test              # Todos os testes
npm run test:watch        # Modo watch
```

**Cobertura**:
- ✅ Snapshot da página principal
- ✅ Validação de formulários
- ✅ Funções utilitárias

### Backend
```bash
cd backend
npm run test              # Testes unitários
npm run test:cov          # Com cobertura
npm run test:e2e          # Integração
```

**Cobertura**:
- ✅ ProductsService (criação, validação, estoque)
- ✅ OrdersService (cálculo total, gestão status)
- ✅ Casos de erro e exceções

## 📚 Documentação

### APIs e Serviços
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001
- **Swagger**: http://localhost:3001/docs
- **Adminer**: http://localhost:8080

### Documentação Detalhada
- 📖 [Frontend README](./frontend/README.md)
- 📖 [Backend README](./backend/README.md)

## 🏆 Diferenciais Sênior

### Arquitetura
- ✅ **Monorepo Organizado**: Separação clara de responsabilidades
- ✅ **Microserviços Ready**: Backend e frontend independentes
- ✅ **Docker**: Containerização profissional
- ✅ **CI/CD Ready**: Estrutura preparada para pipelines

### Código
- ✅ **TypeScript 100%**: Tipagem completa em ambos os projetos
- ✅ **Princípios SOLID**: Arquitetura limpa e maintível
- ✅ **Design Patterns**: Repository, Service Layer, DTO
- ✅ **Error Handling**: Tratamento robusto de erros

### DevOps
- ✅ **Docker Compose**: Ambiente completo containerizado
- ✅ **Environment Variables**: Configuração flexível
- ✅ **Logging**: Middleware de log estruturado
- ✅ **Health Checks**: Monitoramento de serviços

### Testes
- ✅ **Cobertura Completa**: Frontend e backend testados
- ✅ **Mocks Profissionais**: MSW e Jest mocks
- ✅ **Testes de Integração**: E2E no backend
- ✅ **Snapshot Testing**: Garantia de UI estável

### Documentação
- ✅ **Swagger Automático**: API autodocumentada
- ✅ **README Detalhados**: Instruções completas
- ✅ **Comentários de Código**: Código autodocumentado
- ✅ **Arquitetura Explicada**: Decisões técnicas justificadas

## 🎯 Checklist Completo do Teste

### Frontend Obrigatório ✅
- [x] Listar produtos (nome, categoria, preço, descrição, imagem)
- [x] Formulário para cadastro de produtos
- [x] Filtro por nome e faixa de preço
- [x] Ordenação dos resultados
- [x] Next.js + TypeScript
- [x] Gerenciamento de estado global (Zustand)
- [x] API fictícia (MSW)
- [x] Tailwind CSS

### Frontend Extras ✅
- [x] Paginação
- [x] Layout responsivo
- [x] Documentação simples
- [x] 1 teste de snapshot

### Backend Obrigatório ✅
- [x] CRUD produtos completo
- [x] Campos: id, nome, categoria, descrição, preço, quantidade_estoque
- [x] Criar e listar pedidos
- [x] Campos pedidos: id, produtos, total_pedido, status
- [x] Validar estoque ao criar pedido
- [x] Atualizar estoque quando concluído
- [x] Camadas: controller/service/repository
- [x] Princípios SOLID
- [x] Banco relacional (PostgreSQL)
- [x] Middleware de log
- [x] 2 testes unitários

### Backend Extras ✅
- [x] Swagger/documentação
- [x] Docker
- [x] Seed de dados
- [x] Validação robusta
- [x] Tratamento de erros

## 🚀 Deploy e Produção

### Frontend (Vercel)
```bash
cd frontend
npm run build
# Deploy automático via Git
```

### Backend (Railway/Heroku)
```bash
cd backend
npm run build
# Configurar DATABASE_URL de produção
npm run start:prod
```

### Docker (Produção)
```bash
# Build das imagens
docker build -t thera-frontend ./frontend
docker build -t thera-backend ./backend

# Deploy com docker-compose
docker-compose -f docker-compose.prod.yml up -d
```

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch (`git checkout -b feature/AmazingFeature`)
3. Commit (`git commit -m 'Add AmazingFeature'`)
4. Push (`git push origin feature/AmazingFeature`)
5. Pull Request

## 📄 Licença

MIT License - veja [LICENSE](LICENSE) para detalhes.

---

## 💡 Decisões Técnicas

### Por que Monorepo?
- **Compartilhamento**: Types e utilitários compartilhados
- **Versionamento**: Sincronização entre frontend e backend
- **CI/CD**: Pipelines coordenados
- **Desenvolvimento**: Experiência unificada

### Por que MSW + Backend Real?
- **Flexibilidade**: Desenvolvimento independente
- **Testes**: Mocks confiáveis
- **Produção**: Backend real quando necessário
- **Demonstração**: Mostra domínio de ambas abordagens

### Por que PostgreSQL?
- **Robustez**: Banco enterprise-grade
- **Relacionamentos**: Suporte completo a foreign keys
- **Performance**: Otimizado para consultas complexas
- **Ecossistema**: Ferramentas maduras (Prisma, Adminer)

### Por que Zustand?
- **Simplicidade**: Menos boilerplate que Redux
- **Performance**: Re-renders otimizados
- **TypeScript**: Suporte nativo
- **Persistência**: Built-in com localStorage

---

**Desenvolvido com ❤️ para o teste técnico da Thera**

*Este projeto demonstra conhecimento avançado em arquitetura full-stack, boas práticas de desenvolvimento, e capacidade de entregar soluções robustas e escaláveis.*