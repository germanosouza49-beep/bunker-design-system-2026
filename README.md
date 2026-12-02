# Bunker Design System

Versão em código do design system da Bunker. Painéis, relatórios e qualquer página da Bunker importam daqui as cores, as fontes, o logo e os componentes.

Para restaurantes, use o design system da Bunker Food. A vertical tem paleta, logos, ilustrações e modelos próprios.

**Fonte da verdade: o Figma.** O arquivo [BUNKER] - DESIGN SYSTEM, biblioteca interna da equipe Bunker, é onde a marca é decidida. Este repositório traduz o Figma em código e não cria regra própria. O que foi adaptado para tela e A4 está marcado como adaptação.

- Versão: **2.0.1** (02/12/2026), com a UI v2 da página 11 do Figma: roxo 300 no texto, controles em cápsula com Liquid Glass, cantos arredondados, elementos (ícone em vidro, cartão com Camadas, gráficos com brilho, objetos 3D) e os modelos de painel de resultados e relatório A4 refeitos.
- Guia vivo: abra [`index.html`](index.html) no navegador. Os componentes de interface estão em [`interface.html`](interface.html), e a especificação em [`docs/interface.md`](docs/interface.md). O mapa entre os componentes do Figma e as classes do código está em [`docs/figma-componentes.md`](docs/figma-componentes.md).
- Referência completa: [`docs/design-system.md`](docs/design-system.md).
- Como atualizar a partir do Figma: [`docs/figma.md`](docs/figma.md).
- Instruções para agentes: [`AGENTS.md`](AGENTS.md).

## O que tem aqui

| Pasta | Conteúdo |
|---|---|
| `tokens/tokens.json` | Cores, medidas, os 23 estilos de texto, receita do vidro e das Camadas, espelhando o Figma. Também guarda as adaptações para tela e A4. |
| `css/` | `bunker.css` (ponto de entrada), `tokens.css` e `tipografia.css` (gerados), `fontes.css`, `base.css`, `componentes.css`, `vidro.css`, `interface.css`, `elementos.css`, e os opcionais `painel.css`, `documento.css` e `site.css`. |
| `fontes/` | Space Grotesk (300, 400), Poppins (400, 500, 600) e Archivo (300, 400) em woff2, com as licenças OFL. |
| `marca/` | Logo bnkr sobre escuro, sobre claro e com `currentColor`, em vetor. Em `marca/icones/`, 35 ícones de interface (Lucide, ISC) com traço 1,5. |
| `ilustracoes/` | Dois exemplos aprovados em cromo iridescente da seção 06 do Figma e, em `objetos-3d/`, os 8 objetos 3D da seção 12 da página 11 (WebP com fundo preto, usados com `mix-blend-mode: lighten`). |
| `js/` | `dica.js` (tooltip de gráficos), `interface.js` (abas, ordenação e seleção de tabela, modal, painel lateral, avisos, menu do celular) e `icones.js` (injeta os ícones na página). Sem dependências. |
| `modelos/` | Painel de resultados (`modelos/painel/index.html`), painel em formato de aplicativo (`modelos/app/index.html`), site (`modelos/site/index.html`) e relatório A4 (`modelos/relatorio/relatorio.html`). |
| `scripts/` | `tokens.mjs` gera o CSS a partir do JSON; `render.mjs` gera PNG e PDF. |
| `docs/referencias-figma/` | Capturas das seções do Figma usadas como referência. |

## Como usar em um projeto

**Opção 1. Copiar as pastas.** Copie `css/`, `fontes/`, `marca/` e `js/` para o projeto, mantendo a mesma estrutura, e importe:

```html
<html lang="pt-BR" data-tema="escuro">
<link rel="stylesheet" href="css/bunker.css">
<link rel="stylesheet" href="css/painel.css">     <!-- painel em tela -->
<link rel="stylesheet" href="css/documento.css">  <!-- relatório ou proposta A4 -->
<link rel="stylesheet" href="css/site.css">       <!-- site e landing -->
```

**Opção 2. Instalar do GitHub, numa versão fixa:**

```bash
npm i github:germanosouza49-beep/bunker-design-system-2026#v2.0.0
```

Com bundler (Vite, Astro, Next): `@import "bunker-design-system/css/bunker.css";`. Sem bundler, aponte o `<link>` para `node_modules/bunker-design-system/css/bunker.css` ou copie as pastas (opção 1).

Fixe sempre uma versão (`#v2.0.0`). Atualizar o design system é uma decisão do projeto, não algo que acontece sozinho.

**Temas:** `data-tema="escuro"` (padrão, fundo preto), `data-tema="claro"` (fechamento #DCDCDC) e `data-tema="papel"` (fundo branco, para imprimir).

## Comandos

```bash
npm install            # instala o Playwright (só para testes e render)
npm run tokens         # regenera css/tokens.css e css/tipografia.css a partir de tokens/tokens.json
npm test               # confere tokens, contraste, fontes, logo e os modelos no navegador
npm run render -- modelos/relatorio/relatorio.html        # PDF A4 em saida/
npm run render -- modelos/painel/index.html --largura 390 # PNG do painel no celular
```

O render espera as fontes carregarem e falha se alguma não carregar, se houver erro na página ou se algum conteúdo vazar da folha A4.

## Regras de manutenção

1. Toda mudança de marca começa no Figma.
2. Depois ela vem para `tokens/tokens.json` (ver [`docs/figma.md`](docs/figma.md)), roda `npm run tokens` e `npm test`.
3. Cada mudança vira uma versão nova no [`CHANGELOG.md`](CHANGELOG.md) e uma tag (`v1.1.0`).
4. Os projetos (Bunker OS, Painéis S-A, propostas) apontam para uma versão fixa e atualizam quando quiserem.

O design system anterior, de abril (Work Sans, brutalist), segue em [`bunker-design-system`](https://github.com/germanosouza49-beep/bunker-design-system). A especificação de 08/10/2026, baseada no site institucional, foi substituída por esta versão (ver [`docs/team-powers/specs`](docs/team-powers/specs)).

O código está aberto para consulta. O nome, o logo e a identidade visual da Bunker® não são licenciados para uso por terceiros. As fontes seguem a SIL Open Font License 1.1 (ver `fontes/`). © SG Digital Ltda / Bunker®
