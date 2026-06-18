# Workspace (pnpm) — React (Vite) + Spring Boot (Maven)

Monorepo gerenciado com **pnpm workspaces**, contendo dois apps independentes em `apps/`:

```
.
├── package.json          # atalhos (scripts) para rodar comandos nos dois apps
├── pnpm-workspace.yaml    # declara os pacotes do workspace
└── apps/
    ├── web/               # React + Vite (gerado com `npx create-vite`)
    └── api/                # Spring Boot + Maven
```

## Pré-requisitos

- Node.js 18+ e [pnpm](https://pnpm.io) instalado (`npm install -g pnpm`)
- Java 21+ (necessário para o Spring Boot 4.x)
- Acesso à internet na primeira execução do `mvnw` (ele baixa o Maven e os wrappers do Maven Central) e do `pnpm install` (baixa as deps do React do npm registry)

## Instalação

Na raiz do projeto:

```bash
pnpm install
```

Isso instala as dependências do app `web`. O app `api` não tem dependências de Node — ele só usa um `package.json` mínimo para se integrar ao workspace (veja a seção "Como funciona o atalho do Spring Boot" abaixo).

## Atalhos disponíveis (rodar tudo da raiz, sem `cd`)

| Comando                | O que faz                                              |
|-------------------------|---------------------------------------------------------|
| `pnpm run dev:web`      | Sobe o Vite dev server do app React                     |
| `pnpm run build:web`    | Build de produção do app React                          |
| `pnpm run lint:web`     | Lint do app React                                       |
| `pnpm run preview:web`  | Preview do build de produção do app React                |
| `pnpm run dev:api`      | Sobe o Spring Boot (`mvnw spring-boot:run`)              |
| `pnpm run build:api`    | Gera o `.jar` do Spring Boot (`mvnw clean package`)       |
| `pnpm run test:api`     | Roda os testes do Spring Boot (`mvnw test`)               |
| `pnpm run clean:api`    | Limpa o build do Spring Boot (`mvnw clean`)                |

Esses comandos usam `pnpm --filter <nome-do-pacote> <script>` por baixo dos panos — por isso funcionam de qualquer lugar dentro do repositório, sem precisar entrar em `apps/web` ou `apps/api`.

## Como funciona o atalho do Spring Boot

O pnpm workspaces só entende pacotes Node (com `package.json`). Para conseguir disparar comandos do Maven a partir da raiz, o app `api` tem um `package.json` "fininho" cujos scripts apenas chamam o `mvnw`:

```json
{
  "name": "api",
  "scripts": {
    "dev": "./mvnw spring-boot:run",
    "build": "./mvnw clean package",
    "test": "./mvnw test"
  }
}
```

Assim, `pnpm --filter api dev` (ou o atalho `pnpm run dev:api` na raiz) acaba executando `./mvnw spring-boot:run` dentro de `apps/api`.

## Versões usadas

- **Vite**: gerado via `npx create-vite@latest web --template react` (React 19, Vite 8)
- **Spring Boot**: `4.0.6` (última versão estável da série 4.0 no momento da geração), com `spring-boot-starter-webmvc` — na Spring Boot 4 o antigo `spring-boot-starter-web` foi renomeado para `spring-boot-starter-webmvc` por causa da modularização dos starters
- **Java**: 21 (mínimo exigido pelo Spring Boot 4.x)
- **Maven Wrapper**: aponta para o Apache Maven `3.9.16`

## Endpoint de exemplo

Depois de `pnpm run dev:api`, a API expõe:

```
GET http://localhost:8080/api/hello
```
