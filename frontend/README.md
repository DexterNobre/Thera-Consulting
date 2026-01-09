# Product Manager - Sistema de Gerenciamento de Produtos

Uma aplicação web moderna para gerenciamento de produtos, desenvolvida com Next.js, TypeScript, Tailwind CSS e Zustand.

## 🚀 Funcionalidades

### Funcionalidades Principais
- ✅ **Listagem de Produtos**: Visualização completa com nome, categoria, preço, descrição e imagem
- ✅ **Cadastro de Produtos**: Formulário completo com validação em tempo real
- ✅ **Edição de Produtos**: Atualização de informações existentes
- ✅ **Exclusão de Produtos**: Remoção com confirmação de segurança
- ✅ **Filtros Avançados**: Busca por nome, faixa de preço e categoria
- ✅ **Ordenação**: Por nome, preço ou categoria (crescente/decrescente)
- ✅ **Paginação**: Navegação eficiente com controle de itens por página

### Funcionalidades Extras
- ✅ **Layout Responsivo**: Adaptado para desktop, tablet e mobile
- ✅ **Gerenciamento de Estado Global**: Zustand com persistência local
- ✅ **Validação Robusta**: Validação de formulários com feedback visual
- ✅ **Preview de Imagens**: Visualização prévia das imagens dos produtos
- ✅ **Debounce em Filtros**: Otimização de performance na busca
- ✅ **Testes Automatizados**: Testes unitários e de snapshot
- ✅ **Documentação Completa**: README detalhado com instruções

## 🛠️ Tecnologias Utilizadas

- **Next.js 16.1.1** - Framework React com App Router
- **TypeScript** - Tipagem estática para maior segurança
- **Tailwind CSS 4** - Framework CSS utilitário
- **Zustand** - Gerenciamento de estado global
- **Jest + Testing Library** - Testes automatizados
- **MSW** - Mock Service Worker para APIs fictícias

## 📁 Estrutura do Projeto

```
src/
├── app/                    # App Router do Next.js
│   ├── page.tsx           # Página principal
│   ├── layout.tsx         # Layout global
│   └── globals.css        # Estilos globais
├── components/            # Componentes React
│   ├── ui/               # Componentes de UI reutilizáveis
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Select.tsx
│   │   ├── Textarea.tsx
│   │   ├── Card.tsx
│   │   └── Modal.tsx
│   ├── ProductCard.tsx   # Card individual do produto
│   ├── ProductForm.tsx   # Formulário de produto
│   ├── ProductFilters.tsx # Componente de filtros
│   └── ProductList.tsx   # Lista de produtos
├── store/                # Gerenciamento de estado
│   └── productStore.ts   # Store Zustand
├── types/                # Definições TypeScript
│   └── product.ts        # Interfaces do produto
├── hooks/                # Custom hooks
│   └── index.ts          # Hooks utilitários
├── utils/                # Funções utilitárias
│   └── helpers.ts        # Helpers gerais
├── lib/                  # Bibliotecas e configurações
│   ├── utils.ts          # Utilitários do Tailwind
│   └── validation.ts     # Validações
└── mocks/                # Dados fictícios
    └── products.ts       # Produtos de exemplo
```

## 🚀 Como Executar

### Pré-requisitos
- Node.js 18+ 
- npm ou yarn

### Instalação

1. **Clone o repositório**
```bash
git clone <url-do-repositorio>
cd product-manager
```

2. **Instale as dependências**
```bash
npm install
# ou
yarn install
```

3. **Execute o projeto em desenvolvimento**
```bash
npm run dev
# ou
yarn dev
```

4. **Acesse a aplicação**
```
http://localhost:3000
```

### Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev

# Build de produção
npm run build

# Executar em produção
npm run start

# Linting
npm run lint

# Testes
npm run test

# Testes em modo watch
npm run test:watch
```

## 🧪 Testes

O projeto inclui testes automatizados usando Jest e Testing Library:

```bash
# Executar todos os testes
npm run test

# Executar testes em modo watch
npm run test:watch

# Executar testes com coverage
npm run test -- --coverage
```

### Tipos de Testes Implementados
- **Testes de Snapshot**: Garantem que a UI não mude inesperadamente
- **Testes Unitários**: Validam funções e componentes isoladamente
- **Testes de Integração**: Verificam a interação entre componentes

## 🎨 Design e UX

### Princípios de Design
- **Mobile First**: Design responsivo priorizando dispositivos móveis
- **Acessibilidade**: Componentes acessíveis com ARIA labels
- **Consistência Visual**: Sistema de design coeso com Tailwind CSS
- **Feedback Visual**: Estados de loading, erro e sucesso claros

### Paleta de Cores
- **Primária**: Azul (#2563eb)
- **Secundária**: Cinza (#6b7280)
- **Sucesso**: Verde (#10b981)
- **Erro**: Vermelho (#ef4444)
- **Aviso**: Amarelo (#f59e0b)

## 🏗️ Arquitetura e Padrões

### Padrões Implementados
- **Component Composition**: Componentes reutilizáveis e composáveis
- **Custom Hooks**: Lógica reutilizável encapsulada
- **State Management**: Estado global com Zustand
- **Type Safety**: TypeScript em todo o projeto
- **Error Boundaries**: Tratamento de erros robusto

### Otimizações de Performance
- **Debounce**: Filtros com delay para reduzir requisições
- **Lazy Loading**: Carregamento otimizado de imagens
- **Memoization**: Componentes otimizados com React.memo
- **Virtual Scrolling**: Paginação para grandes listas

## 📱 Responsividade

A aplicação é totalmente responsiva com breakpoints:
- **Mobile**: < 640px
- **Tablet**: 640px - 1024px  
- **Desktop**: > 1024px

### Adaptações por Dispositivo
- **Mobile**: Layout em coluna única, filtros colapsáveis
- **Tablet**: Grid de 2 colunas, sidebar lateral
- **Desktop**: Grid de 4 colunas, sidebar fixa

## 🔧 Configurações

### Tailwind CSS
Configurado com:
- Cores customizadas
- Breakpoints responsivos
- Plugins de formulários
- Utilitários personalizados

### TypeScript
Configuração rigorosa com:
- Strict mode habilitado
- Path mapping configurado
- Tipos explícitos obrigatórios

### ESLint
Regras do Next.js + customizações para:
- Imports organizados
- Convenções de nomenclatura
- Boas práticas React

## 🚀 Deploy

### Vercel (Recomendado)
```bash
# Conecte seu repositório ao Vercel
# Deploy automático a cada push
```

### Build Manual
```bash
npm run build
npm run start
```

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 👨‍💻 Autor

Desenvolvido com ❤️ para o teste técnico da Thera.

---

## 📋 Checklist de Funcionalidades

### Obrigatórias ✅
- [x] Listar produtos (nome, categoria, preço, descrição, imagem)
- [x] Formulário de cadastro de produtos
- [x] Filtro por nome e faixa de preço
- [x] Ordenação dos resultados
- [x] Next.js + TypeScript
- [x] Gerenciamento de estado global
- [x] API fictícia (mock)
- [x] Estilização com Tailwind CSS

### Extras ✅
- [x] Paginação
- [x] Layout responsivo
- [x] Documentação completa
- [x] Teste de snapshot
- [x] Validação de formulários
- [x] Preview de imagens
- [x] Persistência de dados
- [x] Otimizações de performance