# GACT — Conta digital (Web App)

Interface Next.js da conta digital: abertura de conta, acesso, depósitos, transferências, estornos, extrato e recuperação de senha. Consome a API Nest em `gact-backend`.

## Stack

- Next.js 16 (App Router) + TypeScript + Tailwind CSS v4
- shadcn/ui
- Auth via cookies httpOnly (`gact_access_token` / `gact_refresh_token`; flag `gact_signed_in` no client; refresh automático)

## Pré-requisitos

- Node.js 20+
- API Nest em `http://localhost:3000` (Postgres + migrations)

## Setup

```bash
cp .env.example .env.local
npm install
npm run dev
```

App em `http://localhost:4000`.

| Variável | Padrão | Uso |
| --- | --- | --- |
| `NEXT_PUBLIC_API_URL` | `http://localhost:3000` | Base URL da API Nest. Em produção: `https://gact.portfolio.ottodev.me/api` (mesmo host, path). |

## Scripts

| Comando | Uso |
| --- | --- |
| `npm run dev` | Dev server na porta **4000** |
| `npm run build` | Build de produção |
| `npm start` | Serve o build na porta **4000** |
| `npm run lint` | ESLint |

## Fluxo

1. **Abrir conta** (`/signup`) → `POST /users` → login
2. **Acessar** (`/login`) → `POST /users/sign-in` → home
3. **Conta** → `GET /wallets/me` + `GET /transactions` (saldo, chave de recebimento, extrato)
4. **Depositar / Transferir / Estornar** → `POST /transactions`
5. **Recuperar acesso** → `/password-recovery` + `/password-reset`

Rotas públicas: `/login`, `/signup`, `/password-recovery`, `/password-reset`.

## Estrutura

```text
src/
  app/(auth)/     # acesso, abertura de conta, recuperação
  app/(app)/      # extrato e operações
  components/     # UI shadcn + formulários
  lib/api/        # client HTTP
  lib/auth/       # cookies de token
  lib/copy.ts     # marca e nomenclatura
  middleware.ts
```

## Notas

- Valores monetários como **string decimal** (`src/lib/money.ts`).
- Extrato usa eventos do ledger; mutações usam ações (`deposit`, `transfer`, …).
- Cookie httpOnly no Nest e Server Actions ficaram fora desta versão.
