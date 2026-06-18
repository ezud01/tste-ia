# CLAUDE.md

Guia de referência rápida para trabalhar neste repositório.

## Visão geral

Monorepo gerenciado com **pnpm workspaces**, contendo dois apps independentes em `apps/`:

- `apps/web` — frontend **React 19 + Vite 8** (gerado via `create-vite`, ainda no estado padrão do template — sem lógica de negócio customizada)
- `apps/api` — backend **Spring Boot 4.0.6** (Java 21), com um único endpoint de exemplo

O app `api` não tem dependências Node reais; seu `package.json` é só um wrapper fino para que `pnpm --filter api <script>` consiga disparar o `./mvnw` por baixo dos panos (truque necessário porque pnpm workspaces só reconhece pacotes com `package.json`).

## Comandos (executar a partir da raiz do repo, sem `cd`)

| Comando | Efeito |
|---|---|
| `pnpm install` | instala deps do app `web` (único com deps Node) |
| `pnpm run dev:web` | inicia o Vite dev server (React) |
| `pnpm run build:web` | build de produção do React |
| `pnpm run lint:web` | ESLint no app `web` |
| `pnpm run preview:web` | preview do build de produção |
| `pnpm run dev:api` | `./mvnw spring-boot:run` dentro de `apps/api` |
| `pnpm run build:api` | `./mvnw clean package` (gera o `.jar`) |
| `pnpm run test:api` | `./mvnw test` |
| `pnpm run clean:api` | `./mvnw clean` |

Não há scripts/framework de teste configurado para o `web` ainda — ver seção [Padrões de frontend](#padrões-de-frontend-appsweb) sobre o que precisa ser adicionado.

## Arquitetura

```
.
├── package.json            # scripts raiz (atalhos pnpm --filter)
├── pnpm-workspace.yaml      # apps/* como pacotes do workspace
└── apps/
    ├── web/                 # React 19 + Vite 8
    │   └── src/
    │       ├── App.jsx       # ainda é o template default do Vite (contador + links)
    │       └── main.jsx
    └── api/                  # Spring Boot 4.0.6, Java 21
        └── src/main/java/com/example/api/
            ├── ApiApplication.java     # entrypoint @SpringBootApplication
            └── HelloController.java    # GET /api/hello -> {"message": "Hello from Spring Boot!"}
```

Pontos relevantes:
- **Porta da API**: `8080` (`server.port` em `apps/api/src/main/resources/application.properties`)
- **Stack web**: nenhum roteador, state manager ou client HTTP instalado ainda (sem react-router, sem axios)
- **CORS**: não configurado no Spring Boot — vai ser necessário se o `web` (Vite dev server, porta padrão 5173) chamar `/api/*` diretamente em dev
- **Sem Docker, sem pipeline de CI** neste repo
- **Starter usado**: `spring-boot-starter-webmvc` (não `spring-boot-starter-web` — renomeado na Spring Boot 4 por causa da modularização dos starters)

## Estado atual

Scaffold recém-gerado, essencialmente intocado:
- `web`: template padrão do `create-vite --template react` (contador de clique + links de documentação do Vite/React)
- `api`: um único controller de exemplo, sem persistência/banco de dados, sem testes além do smoke test padrão (`ApiApplicationTests.contextLoads`)
- Git: arquivos staged, **nenhum commit criado ainda**

As seções abaixo definem os padrões que todo código **novo** escrito a partir de agora deve seguir — ainda não refletidos no scaffold atual.

## Padrões de frontend (apps/web)

### Atomic Design

Os componentes React devem seguir a metodologia **Atomic Design** (Brad Frost), organizados em `src/components/`:

```
src/components/
├── atoms/        # menor unidade indivisível: Button, Input, Label, Icon, Badge
├── molecules/    # combinação de atoms com uma única responsabilidade: FormField, SearchBar, Card
├── organisms/    # composições mais complexas, com lógica própria: Header, NavBar, ProductForm
├── templates/     # esqueleto de layout, sem dados reais (placeholders)
└── pages/         # instância de um template com dados reais, ligada a rotas/estado
```

Cada componente vive na própria pasta, com arquivos colocalizados:

```
atoms/Button/
├── Button.jsx
├── Button.test.jsx
└── index.js          # re-export, ex.: import { Button } from '@/components/atoms/Button'
```

Regra de dependência (sentido único): `atoms` não importam de `molecules`/`organisms`; `molecules` só importam de `atoms`; `organisms` podem importar de `atoms` e `molecules`; `templates`/`pages` podem importar de qualquer camada abaixo. Nunca o sentido contrário.

### Tailwind CSS

Estilização via **Tailwind CSS** (utility-first), substituindo gradualmente o CSS manual hoje em `App.css`/`index.css`.

- `tailwind.config.js` na raiz de `apps/web`, com `content` apontando para `./index.html` e `./src/**/*.{js,jsx}`
- `index.css` deve conter as diretivas `@tailwind base; @tailwind components; @tailwind utilities;`
- Evitar CSS customizado fora do Tailwind; quando inevitável (animações complexas etc.), usar `@layer components` no próprio `index.css`
- Não usar bibliotecas de componentes prontos (Bootstrap, MUI etc.) — Tailwind puro + componentes próprios na camada `atoms`/`molecules`

> ⚠️ Ainda não instalado. Setup: `pnpm --filter web add -D tailwindcss postcss autoprefixer` + configuração padrão do Tailwind para Vite.

### Testes de componente (obrigatório)

Todo componente em `atoms/`, `molecules/` e `organisms/` precisa de um teste cobrindo seu **uso essencial**:

- Renderiza sem quebrar com as props mínimas obrigatórias
- Cobre a interação principal (ex.: `Button` → clique chama `onClick`; `FormField` → digitar atualiza o valor)
- Cobre estados visuais relevantes quando existirem (`disabled`, `error`, `loading`, etc.)

Stack recomendada (ainda não instalada): **Vitest** + **React Testing Library** + `@testing-library/jest-dom` (Vitest evita configurar Jest à parte, já que o projeto usa Vite).

```bash
pnpm --filter web add -D vitest jsdom @testing-library/react @testing-library/jest-dom
```

Um componente novo ou alterado sem o teste correspondente é considerado incompleto — não deve ser mergeado.

## Padrões de backend (apps/api)

A API deve seguir os princípios REST de forma estrita. Checklist a aplicar em todo endpoint novo:

- **Recursos como substantivos, no plural**: `/api/users`, `/api/orders/{id}/items` — nunca verbos na URL (`/api/getUsers` ❌)
- **Verbos HTTP com semântica correta**: `GET` (leitura, sem efeito colateral, cacheável) · `POST` (cria recurso, responde `201 Created` + header `Location`) · `PUT` (substituição completa, idempotente) · `PATCH` (atualização parcial) · `DELETE` (remove, responde `204 No Content`)
- **Stateless**: nenhuma sessão guardada no servidor entre requisições; toda informação necessária trafega na própria requisição
- **Status codes corretos e consistentes**: `200`, `201`, `204`, `400` (request inválida), `401`/`403` (autenticação/autorização), `404` (recurso não existe), `409` (conflito), `422` (erro de validação semântica), `500`
- **DTOs na borda**: nunca expor entidades JPA diretamente como resposta — sempre um DTO/record dedicado por endpoint
- **Validação de entrada** via Bean Validation (`@Valid` + `jakarta.validation.constraints.*`), com erros retornados em formato consistente
- **Tratamento de erro centralizado** via `@RestControllerAdvice`/`@ExceptionHandler`, com corpo de erro padronizado (considerar RFC 7807 — `application/problem+json`)
- **Paginação, filtro e ordenação** em coleções via query params (`?page=`, `?size=`, `?sort=`) — nunca devolver todos os registros de uma vez
- **Versionamento** explícito em caso de breaking change (`/api/v1/...` ou header de versão)
- **Content negotiation**: respostas sempre `Content-Type: application/json`; validar o `Content-Type` recebido
- **Idempotência** garantida em `PUT`/`DELETE` (repetir a chamada não muda o resultado final)
- Uso de `ResponseEntity<T>` nos controllers para controlar status code e headers explicitamente

> O `HelloController` atual (retorna `Map<String,String>` direto, sem `ResponseEntity`) é só o exemplo gerado pelo scaffold — referência de "como plugar um controller", não de padrão REST a seguir.

## Convenção de commits (Git)

Ambos os projetos (`web` e `api`) seguem **Conventional Commits**, já que vivem no mesmo repositório Git:

```
<tipo>(<escopo>): <descrição curta no imperativo>

[corpo opcional explicando o porquê]

[footer opcional: BREAKING CHANGE: ..., refs #123]
```

- **Tipos**: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`
- **Escopo**: `web` ou `api` para indicar o app afetado (`feat(web): adiciona componente Button`, `fix(api): corrige status code do endpoint de criação`); sem escopo para mudanças que afetam o monorepo como um todo (ex.: este `CLAUDE.md`, `pnpm-workspace.yaml`)
- Breaking change: `!` após tipo/escopo (`feat(api)!: ...`) e/ou footer `BREAKING CHANGE: ...`
- Descrição no imperativo, minúscula, sem ponto final no fim (`adiciona`, não `Adicionado.`)

> Ainda não há enforcement automatizado (`commitlint` + hook do `husky`/`simple-git-hooks`). Avisar se quiser que isso seja configurado.

## Convenções observadas

- Documentação (`README.md`) em português (pt-BR); código-fonte (Java/JSX) e comentários em inglês
- Indentação Java com tabs (padrão Spring Initializr)
- JS puro no `web`, sem TypeScript

## Pré-requisitos de ambiente

- Node.js 18+ e pnpm (`npm install -g pnpm`)
- Java 21+ (mínimo exigido pelo Spring Boot 4.x); Maven Wrapper baixa o Maven `3.9.16` automaticamente
- Internet na primeira execução de `mvnw` e `pnpm install`