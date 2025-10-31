# 🐾 ConectaPet

**ConectaPet** é uma plataforma web voltada ao apoio de **ONGs e protetores de animais**, com foco em conectar **pessoas, recursos e voluntários** para transformar a vida de animais em situação de vulnerabilidade.  
O projeto foi desenvolvido como parte da **Experiência Prática – Desenvolvimento Front-End**, aplicando HTML, CSS e JavaScript com boas práticas de acessibilidade e versionamento.

---

## 🧱 Estrutura do Projeto

O repositório segue a metodologia **GitFlow**, com **branches separadas para cada entrega**:

| Entrega | Branch | Conteúdo |
|----------|---------|-----------|
| 🟢 **Entrega 1** | `feature/parte-1-html` | Estrutura base em HTML semântico |
| 🟦 **Entrega 2** | `feature/parte-2-css` | Estilos com CSS e layout responsivo |
| 🟠 **Entrega 3** | `feature/parte-3-js` | Funcionalidades com JavaScript (validação, modais, interações) |
| 🔵 **Entrega 4** | `feature/parte-4-deploy` | Acessibilidade, SEO, deploy e otimização final |

---

## 🌐 Deploy Online

O site está hospedado via **GitHub Pages** e disponível no link abaixo:

👉 **[Acesse o site aqui](https://gustavo-sena-14.github.io/ConectaPet/)**

---

## 💻 Tecnologias Utilizadas

- **HTML5** – Estrutura semântica das páginas  
- **CSS3** – Estilos, layout responsivo e design limpo  
- **JavaScript (ES6)** – Interatividade, formulários e modais  
- **Git & GitHub** – Versionamento e controle de branches  
- **GitHub Pages** – Hospedagem estática do projeto  
- **Ferramentas de otimização** – Minificação e compressão de arquivos  

---

## 🦮 Funcionalidades Principais

- Página inicial com introdução e missão da ONG  
- Página de **projetos**, apresentando ações e campanhas ativas  
- Página de **cadastro** com formulário validado para doadores e voluntários  
- Sistema de **feedback visual** (toast, modal e validação de campos)  
- **Menu responsivo** e adaptável a diferentes tamanhos de tela  
- **Modo Alto Contraste**, persistente com `localStorage`  
- **Estrutura acessível** (WCAG 2.1 Nível AA)  

---

## ♿ Acessibilidade

O site foi desenvolvido seguindo diretrizes da **WCAG 2.1**, com foco em navegação inclusiva:

- Navegação completa via teclado (`tab`, `enter`, `esc`)  
- Modo **Alto Contraste** para pessoas com baixa visão  
- Atributos **ARIA** para leitores de tela  
- Contraste mínimo de **4.5:1** entre texto e fundo  
- Elementos interativos com **foco visível e descritivo**

---

## ⚙️ Otimizações para Produção

- Arquivos minificados:
  - `assets/css/style.min.css`
- Imagens otimizadas (.jpg e .png ajustadas para melhor performance)
- Estrutura de scripts modularizada (`menu.js`, `form.js`, `router.js`, etc)
- Cache de contraste armazenado no `localStorage`

---

## 🧩 Estrutura de Pastas

```bash
ConectaPet/
├── assets/
│   ├── css/
│   │   ├── base.css
│   │   ├── layout.css
│   │   ├── components.css
│   │   ├── contrast.css
│   │   ├── style.css
│   │   └── style.min.css
│   ├── js/
│   │   ├── form.js
│   │   ├── main.js
│   │   ├── menu.js
│   │   ├── router.js
│   │   ├── storage.js
│   │   └── templates.js
│   └── img/
│       ├── animais/
│       │   ├── banner.jpg
│       │   ├── castracao.jpg
│       │   ├── resgate.jpg
│       │   └── doacao.jpg
├── pages/
│   ├── cadastro.html
│   ├── projetos.html
│   └── index.html
├── docs/
│   ├── acessibilidade.md
│   ├── changelog.md
│   └── requisitos.md
└── README.md
