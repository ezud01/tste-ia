# Walkthrough — Desenvolvimento da Página de Login

Este documento resume as implementações realizadas para criar a página de login do **Code Connect**, estruturada em **Atomic Design** e estilizada com **Tailwind CSS v4** integrado no Vite.

## O que foi desenvolvido

### 1. Configuração do Tailwind CSS v4 no Vite
- Instalamos o `@tailwindcss/vite` como plugin nativo do Vite 8, oferecendo builds ultrarrápidos e configuração de temas baseada diretamente em CSS (sem arquivos externos redundantes).
- Limpamos arquivos de configuração antigos do Tailwind v3 (`tailwind.config.js`, `postcss.config.js`).
- Configuramos o arquivo [index.css](file:///c:/Users/Canaljozo/Downloads/workspace%20%281%29/apps/web/src/index.css) importando a fonte **Outfit** do Google Fonts e definindo a paleta de cores personalizada do Code Connect (verde vibrante, tons escuros e inputs personalizados).

### 2. Componentes em Atomic Design
Dividimos a interface de login em componentes modulares e totalmente reutilizáveis:
- **Atoms**:
  - [Icon.jsx](file:///c:/Users/Canaljozo/Downloads/workspace%20%281%29/apps/web/src/components/atoms/Icon/Icon.jsx): Gerenciador central de ícones SVG inline (GitHub, Google, seta, checkmark, clipboard).
  - [Button.jsx](file:///c:/Users/Canaljozo/Downloads/workspace%20%281%29/apps/web/src/components/atoms/Button/Button.jsx): Botão primário verde vibrante.
  - [Input.jsx](file:///c:/Users/Canaljozo/Downloads/workspace%20%281%29/apps/web/src/components/atoms/Input/Input.jsx): Input estilizado cinza-médio com foco verde.
  - [Checkbox.jsx](file:///c:/Users/Canaljozo/Downloads/workspace%20%281%29/apps/web/src/components/atoms/Checkbox/Checkbox.jsx): Caixa de seleção acessível e customizada.
  - [Link.jsx](file:///c:/Users/Canaljozo/Downloads/workspace%20%281%29/apps/web/src/components/atoms/Link/Link.jsx): Links rápidos com styles primários e secundários.
- **Molecules**:
  - [FormField.jsx](file:///c:/Users/Canaljozo/Downloads/workspace%20%281%29/apps/web/src/components/molecules/FormField/FormField.jsx): Label + Input + tratamento de erros.
  - [SocialButton.jsx](file:///c:/Users/Canaljozo%20%281%29/apps/web/src/components/molecules/SocialButton/SocialButton.jsx): Botão com ícone empilhado sobre o nome da plataforma.
- **Organisms**:
  - [LoginForm.jsx](file:///c:/Users/Canaljozo/Downloads/workspace%20%281%29/apps/web/src/components/organisms/LoginForm/LoginForm.jsx): Lógica de estado dos campos, validação local, botão de login, botões sociais (GitHub/Gmail) e link para a tela de registro.
  - [AuthCard.jsx](file:///c:/Users/Canaljozo/Downloads/workspace%20%281%29/apps/web/src/components/organisms/AuthCard/AuthCard.jsx): Card dividido em duas colunas responsivas. Totalmente preparado para reuso na tela de cadastro (recebe banner e formulário via props/children).
- **Templates**:
  - [AuthLayout.jsx](file:///c:/Users/Canaljozo/Downloads/workspace%20%281%29/apps/web/src/components/templates/AuthLayout/AuthLayout.jsx): Layout da página com background escuro, padrão de grid e as correntes decorativas características da marca em posições absolutas.
- **Pages**:
  - [LoginPage.jsx](file:///c:/Users/Canaljozo/Downloads/workspace%20%281%29/apps/web/src/components/pages/LoginPage/LoginPage.jsx): Integra todos os componentes enviando a imagem de banner `log-banner.png` e injetando o `LoginForm` no `AuthCard`.

---

## Validação Visual

A interface foi verificada no navegador utilizando um subagente de navegação no servidor de desenvolvimento local. A interface foi renderizada com sucesso, sem qualquer erro de console.

### Resultado Final da Tela de Login

![Tela de Login do Code Connect](./login_page_final_1781789663974.png)

> [!NOTE]
> O layout é totalmente responsivo e foi testado para colapsar em uma única coluna vertical em dispositivos móveis, mantendo a facilidade de uso do formulário.
