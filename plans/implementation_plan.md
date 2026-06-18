# Plano de Implementação — Página de Login (Code Connect)

Este plano descreve o design e o desenvolvimento da página de login utilizando a metodologia **Atomic Design** no frontend React (`apps/web`), com estilização via **Tailwind CSS**. A estrutura será desenvolvida visando o reuso do layout base para a futura página de cadastro (cadastro de usuário).

## User Review Required

> [!IMPORTANT]
> **Tailwind CSS v3 ou v4**: Vamos configurar o Tailwind CSS v3 no projeto para garantir compatibilidade total com as dependências e o Vite 8 instalados.
> **Componentes Reutilizáveis**: A estrutura foi pensada para que a página de cadastro possa reusar o `AuthLayout` e o `AuthCard`, apenas trocando a imagem do banner e o formulário interno.

## Proposed Changes

### Setup de Estilização (Tailwind CSS)

Instalaremos e configuraremos o Tailwind CSS no pacote `apps/web`.

#### [MODIFY] [package.json](file:///c:/Users/Canaljozo/Downloads/workspace%20%281%29/apps/web/package.json)
- Adicionar dependências de desenvolvimento do Tailwind CSS (`tailwindcss`, `postcss`, `autoprefixer`).

#### [NEW] [tailwind.config.js](file:///c:/Users/Canaljozo/Downloads/workspace%20%281%29/apps/web/tailwind.config.js)
- Arquivo de configuração do Tailwind mapeando as fontes de conteúdo em `src`. Definiremos uma paleta de cores personalizada baseada no design:
  - `brand-green` (`#76F784` ou similar verde vibrante).
  - `bg-dark` (`#0B0E14` / `#121620` tons de cinza muito escuros).
  - `card-dark` (`#181F2A` ou cinza escuro para o card central).
  - `input-bg` (`#3B4252` ou cinza fosco para os campos).

#### [NEW] [postcss.config.js](file:///c:/Users/Canaljozo/Downloads/workspace%20%281%29/apps/web/postcss.config.js)
- Arquivo de configuração do PostCSS para integrar o Tailwind.

#### [MODIFY] [index.css](file:///c:/Users/Canaljozo/Downloads/workspace%20%281%29/apps/web/src/index.css)
- Substituir o CSS atual pelas diretivas do Tailwind CSS e fontes do Google (ex: `Outfit` ou `Inter`).

---

### Componentes em Atomic Design (`apps/web/src/components`)

Organizaremos os componentes seguindo as camadas de Atomic Design:

```
src/components/
├── atoms/
│   ├── Button/           # Botão principal com a seta (Login) e botões sociais
│   ├── Input/            # Input de texto genérico (reutilizável)
│   ├── Checkbox/         # Checkbox personalizado para "Lembrar-me"
│   ├── Link/             # Link de navegação ("Esqueci a senha", "Crie seu cadastro")
│   └── Icon/             # Componente para carregar ícones SVG (Github, Google/Gmail, Checkmark, Clipboard)
├── molecules/
│   ├── FormField/        # Label + Input + possíveis mensagens de erro
│   └── SocialButton/     # Botão circular com ícone social e texto embaixo
├── organisms/
│   ├── LoginForm/        # Formulário de login estruturado
│   └── AuthCard/         # Card com layout dividido (Esquerda: Banner, Direita: Formulário)
├── templates/
│   └── AuthLayout/       # Layout de página inteira (Background escuro com SVG de correntes decorativas)
└── pages/
    └── LoginPage/        # Página final conectando o template ao LoginForm
```

#### [NEW] [Button.jsx](file:///c:/Users/Canaljozo/Downloads/workspace%20%281%29/apps/web/src/components/atoms/Button/Button.jsx)
- Botão verde vibrante com hover suave, texto em negrito e ícone de seta (`->`).
- Suporte para estados `disabled` e variantes se necessário.

#### [NEW] [Input.jsx](file:///c:/Users/Canaljozo/Downloads/workspace%20%281%29/apps/web/src/components/atoms/Input/Input.jsx)
- Campo de input customizado com fundo cinza, texto claro e foco destacado com borda verde.

#### [NEW] [Checkbox.jsx](file:///c:/Users/Canaljozo/Downloads/workspace%20%281%29/apps/web/src/components/atoms/Checkbox/Checkbox.jsx)
- Caixa de seleção estilizada em verde para manter a consistência com o design.

#### [NEW] [Link.jsx](file:///c:/Users/Canaljozo/Downloads/workspace%20%281%29/apps/web/src/components/atoms/Link/Link.jsx)
- Links verdes e cinzas com efeito hover sublinhado.

#### [NEW] [Icon.jsx](file:///c:/Users/Canaljozo/Downloads/workspace%20%281%29/apps/web/src/components/atoms/Icon/Icon.jsx)
- Gerenciador de SVG para renderizar o logotipo do GitHub (puxando do `icons.svg`) e o logo do Gmail (Google G) em formato SVG vetorial inline de alta resolução.

#### [NEW] [FormField.jsx](file:///c:/Users/Canaljozo/Downloads/workspace%20%281%29/apps/web/src/components/molecules/FormField/FormField.jsx)
- Agrupa o Label, o Atom `Input` e adiciona suporte a validações visuais básicas.

#### [NEW] [SocialButton.jsx](file:///c:/Users/Canaljozo/Downloads/workspace%20%281%29/apps/web/src/components/molecules/SocialButton/SocialButton.jsx)
- Botão social com o ícone no topo e texto embaixo (ex: Github e Gmail).

#### [NEW] [LoginForm.jsx](file:///c:/Users/Canaljozo/Downloads/workspace%20%281%29/apps/web/src/components/organisms/LoginForm/LoginForm.jsx)
- Conecta os inputs de email/usuário e senha com o botão de submissão, checkbox de lembrar-me, link de esqueci a senha, divisória com os botões sociais e o link inferior "Crie seu cadastro!".

#### [NEW] [AuthCard.jsx](file:///c:/Users/Canaljozo/Downloads/workspace%20%281%29/apps/web/src/components/organisms/AuthCard/AuthCard.jsx)
- Componente de container dividido em duas colunas no desktop (ou coluna única no mobile):
  - **Coluna 1 (Banner)**: Exibe a imagem de banner fornecida por prop (permitindo que o cadastro exiba outro banner).
  - **Coluna 2 (Form)**: Exibe o formulário interno recebido via `children`.

#### [NEW] [AuthLayout.jsx](file:///c:/Users/Canaljozo/Downloads/workspace%20%281%29/apps/web/src/components/templates/AuthLayout/AuthLayout.jsx)
- Define a estrutura de background. Exibirá as correntes estilizadas do logotipo do Code Connect flutuando levemente ou fixadas no fundo (conforme a imagem de referência) usando SVGs decorativos posicionados de forma absoluta.

#### [NEW] [LoginPage.jsx](file:///c:/Users/Canaljozo/Downloads/workspace%20%281%29/apps/web/src/components/pages/LoginPage/LoginPage.jsx)
- Página que junta tudo: `AuthLayout` -> `AuthCard` (com banner `log-banner.png`) -> `LoginForm`.

#### [MODIFY] [App.jsx](file:///c:/Users/Canaljozo/Downloads/workspace%20%281%29/apps/web/src/App.jsx)
- Substituir o conteúdo de demonstração do Vite para renderizar diretamente a `LoginPage`.

---

## Verification Plan

### Manual Verification
1. Rodar `pnpm install` na raiz para sincronizar dependências e instalar o Tailwind CSS.
2. Iniciar o servidor com `pnpm run dev:web`.
3. Validar a renderização da tela de login no navegador em termos de fidelidade ao design:
   - Cores (verde vibrante, fundo escuro).
   - Componentização (Inputs, Checkbox, Botões Sociais).
   - Responsividade (layout de duas colunas colapsando para uma única coluna em telas menores).
   - Efeitos visuais premium (micro-animações de hover, foco e transições).
