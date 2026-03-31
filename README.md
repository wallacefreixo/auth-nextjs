# 🔐 Auth Frontend - Next.js

Frontend moderno de autenticação construído com Next.js App Router, integrado a um backend NestJS com JWT, cookies HTTP-only, Redis e proteção CSRF.

---

## 🛠 Tecnologias utilizadas

- **Next.js** – framework React com App Router
- **React** – biblioteca para construção da interface
- **TypeScript** – tipagem estática
- **Material UI** – biblioteca de componentes visuais
- **Emotion** – engine de estilização utilizada pelo MUI
- **next-intl** – internacionalização das rotas e mensagens
- **TanStack Query** – cache e gerenciamento de estado assíncrono
- **Axios** – cliente HTTP para comunicação com o backend
- **React Hook Form** – gerenciamento de formulários
- **Zod** – validação de schemas e formulários

---

## 🔐 Principais implementações de segurança

### JWT + Cookies HTTP-only

- O frontend utiliza autenticação baseada em cookies HTTP-only enviados pelo backend.
- Tokens utilizados:
  - **access_token** → curto prazo
  - **refresh_token** → longo prazo
- Não acessíveis via JavaScript (proteção contra XSS).

---

### CSRF Protection

- Implementação baseada em **double-submit cookie**.

#### Fluxo

1. Frontend requisita:

```bash
GET /auth/csrf
```

2. Backend retorna:

```json
{ "csrfToken": "abc123" }
```

3. Frontend envia:

```bash
X-XSRF-TOKEN: <csrfToken>
```

#### Necessário para:

- POST
- PUT
- PATCH
- DELETE

---

### Refresh automático de sessão

- Quando o `access_token` expira:
  - Axios intercepta erro 401
  - Dispara `POST /auth/refresh`
  - Reprocessa requisições pendentes

#### Controle interno

- evita múltiplos refresh simultâneos
- utiliza fila de requisições (`failedQueue`)

---

### Proteção de rotas no servidor

- O projeto utiliza proteção de rotas no **server side** por meio de um layout protegido.
- A verificação de autenticação é feita dentro de `app/[locale]/(protected)/layout.tsx`.
- O layout busca a sessão com `getServerSession()`.
- Quando não existe sessão válida, o usuário é redirecionado para a rota de login no locale atual.

---

## 🌍 Internacionalização (i18n)

### Idiomas

```bash
pt
en
```

### Rotas

```bash
/pt/login
/en/login
/pt/register
/en/register
/pt/dashboard
/en/dashboard
```

---

## 🧱 Arquitetura

### Estrutura baseada em domínio

```bash
src/
  app/
    [locale]/
      (protected)
        dashboard/
      (public)
        login/
        register/
  features/
    auth/
      api/
      components/
      hooks/
      schemas/
      server/
      types/
    dashboard/
  shared/
    api/
    components/
    config/
    i18n/
    lib/
    providers/
```

---

### Separação de responsabilidades

- `app/` → rotas
- `features/` → domínio de negócio
- `shared/` → código reutilizável

---

## 🎨 Interface e UX

### Material UI

- Componentes reutilizáveis
- Tema centralizado
- Integração com App Router

### Dark Mode

- Alternância de tema
- Controlado via provider global

---

## 📦 Gerenciamento de estado e dados

### TanStack Query

- Cache automático
- Controle de loading e erro
- Invalidação de queries
- Refetch inteligente

### Axios

```ts
const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: true,
});
```

#### Responsabilidades:

- comunicação com backend
- envio de cookies
- interceptors de refresh
- integração com CSRF

---

## 🧾 Formulários e validação

### React Hook Form + Zod

- Alta performance
- Validação tipada
- Baixo re-render

#### Usado em:

- login
- cadastro
- validação de inputs

---

## ⚙️ Requisitos

- Node.js >= 20
- NPM >= 9

---

## 🔧 Instalação

```bash
git clone <repo-url>
cd auth-nextjs
npm install
```

---

## 🌐 Variáveis de ambiente

Crie um `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

---

## 🚀 Executando o projeto

### Desenvolvimento

```bash
npm run dev
```

Aplicação disponível em:

```bash
http://localhost:3000
```

---

### Produção

```bash
npm run build
npm run start
```
