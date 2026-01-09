# 🔐 Autenticação JWT - Thera API

## Visão Geral

A API implementa autenticação JWT (JSON Web Token) simples para demonstração de boas práticas de segurança.

## Como Usar

### 1. Login

**Endpoint:** `POST /auth/login`

**Credenciais de Teste:**
```json
{
  "username": "admin",
  "password": "admin123"
}
```

**Resposta:**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "1",
    "username": "admin"
  }
}
```

### 2. Usar o Token

Adicione o token no header das requisições:

```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 3. Exemplo com cURL

```bash
# 1. Fazer login
curl -X POST http://localhost:3001/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'

# 2. Usar o token (substitua YOUR_TOKEN)
curl -X GET http://localhost:3001/products \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### 4. Exemplo com Swagger

1. Acesse: http://localhost:3001/docs
2. Clique em "Authorize" (cadeado no topo)
3. Faça login em `/auth/login` para obter o token
4. Cole o token no campo "Value"
5. Clique em "Authorize"
6. Agora todas as requisições incluirão o token automaticamente

## Endpoints Públicos (sem autenticação)

Por padrão, todos os endpoints estão públicos para facilitar testes. Para proteger endpoints específicos, adicione o decorator `@UseGuards(JwtAuthGuard)` no controller.

## Configuração

O JWT está configurado em `.env`:

```env
JWT_SECRET=your-super-secret-jwt-key-change-in-production
```

**Token expira em:** 24 horas

## Notas de Implementação

- ✅ JWT com Passport
- ✅ Token expira em 24h
- ✅ Documentado no Swagger
- ✅ Usuário hardcoded para demonstração
- ⚠️ Em produção, use banco de dados para usuários
- ⚠️ Em produção, use bcrypt para hash de senhas
- ⚠️ Em produção, use variáveis de ambiente seguras