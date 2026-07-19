# 👗 Isabela Voss

Site de portfólio fictício de uma consultora de imagem e personal stylist. Desenvolvido do zero em **HTML, CSS e JavaScript puro**, sem frameworks ou bibliotecas de front-end.

> Projeto pessoal de estudo, construído como prática de fundamentos de front-end: estruturação semântica, estilização com variáveis CSS, manipulação do DOM e uso de `IntersectionObserver`.

<img width="1902" height="905" alt="image" src="https://github.com/user-attachments/assets/eb85e3e7-f26d-4a4b-bd37-27bb860e9fe9" />
<img width="1902" height="905" alt="image" src="https://github.com/user-attachments/assets/8fb33664-0945-410b-bb89-9de134ca5e9d" />
<img width="1904" height="907" alt="image" src="https://github.com/user-attachments/assets/432badbd-2d56-4f21-9f4d-c2232b3e9100" />
<img width="1898" height="909" alt="image" src="https://github.com/user-attachments/assets/1adaa41c-6cd6-4ed1-88a1-a2c4d27f1c4b" />



---

## 🔗 Demo

https://nathaliadebona.github.io/projetos-pessoais/isabela-voss/index

---

## 📋 Sobre o projeto

Isabela Voss é uma consultora de imagem e personal stylist com mais de oito anos de experiência. O site apresenta sua história, serviços e cases de transformação reais de clientes — simulando um portfólio profissional real.

O site é uma single page com 5 seções (Hero, Sobre, Serviços, Portfólio e Contato), navegação por âncoras e layout inspirado no minimalismo escandinavo.

---

## ✨ Funcionalidades

- 🍔 **Hamburger menu** — menu mobile com abertura e fechamento via toggle de classe
- 🔒 **Fechar menu ao clicar fora** — detecta cliques fora do nav com `.contains()`
- 🌑 **Sombra no header ao rolar** — `scroll` event com adição dinâmica de classe
- 🔆 **Active link** — destaque automático do link do menu conforme a seção visível, usando `IntersectionObserver`
- 📱 **Design responsivo** — adaptado para desktop, tablet e celular

---

## 🛠️ Tecnologias

- **HTML5** — marcação semântica
- **CSS3** — variáveis CSS, Flexbox, media queries, transições
- **JavaScript (Vanilla)** — manipulação do DOM, eventos, `IntersectionObserver`
- **Font Awesome** — ícones
- **Google Fonts** — tipografia (Playfair Display, DM Sans)

---

## 📁 Estrutura do projeto

```
isabela-voss/
├── index.html        # Página única com todas as seções
├── style.css         # Estilos de todo o site
├── script.js         # Toda a lógica JavaScript
└── imagens/          # Logo, fotos antes e depois dos cases
```

---

## 🎨 Paleta de cores e tipografia

| Uso | Cor |
|---|---|
| Fundo principal | `#F4F6F5` |
| Fundo de superfícies | `#DDE3E0` |
| Destaque (sage green) | `#8FAF9F` |
| Texto principal | `#3A3D3B` |
| Fundo escuro (botões, footer) | `#2C3B35` |

**Tipografia:** [Playfair Display](https://fonts.google.com/specimen/Playfair+Display) (títulos), [DM Sans](https://fonts.google.com/specimen/DM+Sans) (corpo e UI)

---

## 🧠 Aprendizados

Este projeto foi construído em etapas, como prática progressiva de front-end:

- **Estrutura semântica** — uso correto de `header`, `nav`, `main`, `section`, `footer`
- **Variáveis CSS** — sistema de design consistente com cores e fontes centralizadas no `:root`
- **Flexbox** — layouts de header, cards de serviços, fotos lado a lado e footer
- **Media queries** — responsividade desktop-first com breakpoints em 768px e 428px
- **DOM** — seleção de elementos, toggle de classes, manipulação de estilos via JS
- **Eventos** — `scroll`, `click`, detecção de clique fora de elemento com `.contains()`
- **IntersectionObserver** — detecção de seção visível na tela para active link
- **Boas práticas** — guard `if (elemento)` para evitar erros em elementos sem correspondência no menu

---

## 🚀 Como rodar o projeto

Não há dependências ou build — é só HTML, CSS e JS puro.

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/isabela-voss.git

# Entre na pasta
cd projetos-pessoais/isabela-voss

# Abra o index.html no navegador
```

Ou, se preferir, use a extensão **Live Server** do VS Code para rodar com recarregamento automático.

---

## 👩‍💻 Autoria

Desenvolvido por **Nathália** como projeto de estudo em front-end.

Github https://github.com/nathaliadebona

Portfolio https://nathaliadebona.github.io/portfolio/

---

## 📄 Licença

Este é um projeto de estudo, livre para consulta e aprendizado.
