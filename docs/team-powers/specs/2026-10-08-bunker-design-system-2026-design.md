# Bunker Design System 2026 — especificação

Aprovado por Germano em 2026-10-08.

> **Substituída em 28/11/2026.** Esta especificação tomava o site institucional como fonte do estilo (Archivo largo, Geist, tema claro) e nunca chegou a ser implementada. A fonte passou a ser o [BUNKER] - DESIGN SYSTEM do Figma. Ver [`2026-11-28-design-system-a-partir-do-figma.md`](2026-11-28-design-system-a-partir-do-figma.md). O texto abaixo fica como histórico.

## 1. Objetivo

Levar o estilo do site institucional novo da Bunker para outros sites, apresentações, posts e documentos, sem precisar redesenhar cada peça. O repositório reúne tokens, componentes, marca, fontes, movimento e modelos prontos que viram PDF ou PNG por um comando.

**Fonte do estilo:** o site institucional (repositório `Landing-Page---Bunker`, ramo `redesign/site-institucional`, commit `3c29be1`). Todos os valores de token são os mesmos do site. Se o site mudar, o design system acompanha numa versão nova.

## 2. Decisões

| Tema | Decisão |
|---|---|
| Repositório | Novo e privado: `germanosouza49-beep/bunker-design-system-2026`, na pasta `Desenvolvimento/Design System Bunker`. O `bunker-design-system` de abril (Work Sans, brutalist) continua como está. |
| Formato | CSS e HTML puros, sem build para quem usa. Node e Playwright entram só para os testes e para gerar PDF e PNG. |
| Consumo | Copiar a pasta `css/` (e `fontes/`) ou instalar do GitHub (`npm i github:germanosouza49-beep/bunker-design-system-2026`) e importar `css/bunker.css`. |
| Nomes de classe | Os mesmos do site (`.label`, `.h-section`, `.btn`...), sem prefixo. As peças que usam o design system são da própria Bunker, feitas do zero, e o site pode passar a importar o design system depois sem renomear nada. |
| Tema | Claro é o padrão. Escuro com `data-theme="dark"` no `<html>`. Seções `.paper` invertem o tema, como no site. |
| Claude | Depois de pronto, o design system é publicado no claude.ai como artefato do tipo Design System, privado. Os decks do tipo Slides passam a usar o estilo. |

## 3. Estrutura

```
bunker-design-system-2026/
├── README.md                 uso rápido em cada superfície
├── CLAUDE.md                 instruções para agentes criarem peças Bunker
├── index.html                guia vivo (tokens, tipografia, componentes, marca, movimento, modelos), nos dois temas
├── package.json              scripts: test, render; dependência de desenvolvimento: playwright
├── tokens/
│   ├── tokens.css            variáveis CSS (claro em :root, escuro em [data-theme="dark"])
│   └── tokens.json           os mesmos valores, para ferramentas que não leem CSS
├── css/
│   ├── fontes.css            @font-face das três famílias, apontando para ../fontes/
│   ├── base.css              reset, tipografia, estrutura (wrap, section), paper
│   ├── componentes.css       componentes da seção 5
│   └── bunker.css            importa os quatro acima, na ordem
├── fontes/                   woff2 latin e latin-ext + OFL.txt
├── marca/
│   ├── svg/                  logo nas versões da seção 6
│   ├── png/                  exportados do SVG em 1x, 2x e 4x
│   └── favicon.svg
├── movimento/
│   ├── underscore-css.css    o "_" como caixa 3D em CSS (sem dependências)
│   ├── underscore-webgl.js   o "_" em WebGL (Three.js), com mouse
│   ├── motion.js             entrada das seções, contadores e "acender" no toque, sem dependências
│   └── scroll-scene.js       cena conduzida pela rolagem (trava no desktop, quadro grudado no celular), com GSAP
├── modelos/
│   ├── site/index.html       página pronta
│   ├── apresentacao/         deck 16:9 (deck.css, exemplo.html)
│   ├── social/               feed, story e carrossel (social.css, posts.json, post.html)
│   └── documento/            A4 (documento.css, proposta.html, relatorio.html)
├── scripts/render.mjs        HTML → PDF ou PNG
├── tests/                    node --test e Playwright
└── docs/
    ├── design-system.md      referência completa
    └── team-powers/          especificação e plano
```

## 4. Tokens

Copiados de `src/styles/tokens.css` do site, sem mudar valor.

- **Cores, tema claro:** `--void #F6F4F9`, `--panel #EDE9F3`, `--panel-2 #E5E0EC`, `--graphite #CFC8DA`, `--line #DDD7E6`, `--line-strong #C3BBD0`, `--ink #16121D`, `--ink-soft #2F2A38`, `--mute #5C566A`, `--signal #9300FF`, `--signal-hi #7400CC`, paper `#0D0A12` / `#F1EEF6` / `#A39FAD` / `#2A2434`, estados `--ok #157A47`, `--warn #8A5600`, `--danger #C72E48`.
- **Cores, tema escuro:** `--void #0D0A12`, `--panel #16121D`, `--panel-2 #1C1726`, `--graphite #2E293B`, `--line #2A2434`, `--line-strong #3B3448`, `--ink #F1EEF6`, `--ink-soft #D4CFDD`, `--mute #A39FAD`, `--signal-hi #B77BFF`, paper `#F3F1F6` / `#2E293B` / `#5E586B` / `#DCD7E4`, estados `#4FD18B`, `#F2B544`, `#FF7A88`.
- **Tipografia:** `--display` Archivo (largura 125%, peso 800, espaçamento −0,03 em), `--body` Geist, `--mono` Geist Mono. Escala `--step--1` a `--step-5`, fluida como no site.
- **Espaço e forma:** `--gutter`, `--maxw 1320px`, `--section`, `--radius 2px`.
- **Movimento:** `--ease-out`, `--ease-inout`.
- **Formatos fixos (novos):** apresentação, post e A4 não têm largura de tela variável. Cada modelo define a própria escala em px a partir dos mesmos passos (por exemplo, `--slide-step-5: 168px` para o título de capa num slide de 1920 px). Esses tokens ficam no CSS de cada modelo, não em `tokens.css`.

Regras de cor (no `docs/design-system.md`):
- O roxo `#9300FF` aparece em cerca de 2% da peça: botões, o "_", destaques pontuais. Nunca como texto pequeno. Texto roxo usa `--signal-hi`.
- Botão roxo leva texto branco.
- Uma ou duas seções `.paper` por página, para pausa.

## 5. Componentes

Mesma marcação e aparência do site. Cada um aparece no guia vivo com o HTML para copiar.

| Componente | Classes | Vem de |
|---|---|---|
| Rótulo | `.label` | base.css |
| Títulos | `.display`, `.h-section`, `.h-block`, `.lede` | base.css |
| Estrutura | `.wrap`, `.section`, `.section-head`, `.paper` | base.css |
| Botão e link | `.btn`, `.link-arrow`, `.arrow` | base.css |
| Cursor | `.blink` | base.css |
| Palavra gigante | `[data-giant]`, `.accent` | base.css + motion.js (ajuste à largura) |
| Painel com etiqueta | `.panel`, `.tag` | Distance.astro |
| Navegação com botão de tema | `.nav-inner`, `.nav-links`, `.theme-toggle`, `.menu-toggle` | Nav.astro |
| Rodapé | `.site-footer`, `.cols`, `.giant-mark` | Footer.astro |
| Lista de dores | `.voices` | Distance.astro |
| Contadores e faixa de logos | `.counters`, `.counter`, `.logos` | Proof.astro |
| Cartões com forma abstrata | `.cards`, `.card`, `.shape` | Principles.astro |
| Etapas com contador | `.steps`, `.meter` | MethodPinned.astro |
| Perguntas frequentes | `.faq .list` (com `<details>`) | Faq.astro |
| Cartão de pessoa e espaço de foto | `.person`, `.slots` | PersonCard.astro, Team.astro |
| Funil | `.funnel` | Distance.astro + funnel.mjs (como padrão de movimento) |
| Formulário | `.form`, `.field`, `.choices`, `.choice`, `.hint`, `.field-error` | DiagnosticoForm.astro |

Os componentes do site que dependem de dados do site (Hero, NextSteps, FitList) entram como exemplos no modelo de site, não como componentes.

## 6. Marca

- O logo "bunker" sai dos caminhos SVG de `Wordmark.astro` (vetorizados do "Bunker Logos.pdf"): letras em tinta, o "un" e o "_" em roxo.
- Versões: `bunker-claro.svg` (tinta `#16121D`), `bunker-escuro.svg` (tinta `#F1EEF6`), `bunker-mono-preto.svg`, `bunker-mono-branco.svg` e `bunker-currentcolor.svg` (herda a cor do texto; o roxo vem de `--signal`).
- PNG em 1x, 2x e 4x gerados pelo `render.mjs` a partir dos SVG.
- Regras: largura mínima de 96 px na tela e 20 mm no impresso. Área de proteção igual à altura do "b" dividida por dois. Não esticar, não trocar as cores, não separar o "_" fora dos usos previstos (objeto 3D e barra de progresso).

## 7. Movimento

- **"_" em CSS:** a caixa 3D do celular, com o balanço senoidal. Funciona em qualquer página, sem JavaScript. Parada com movimento reduzido.
- **"_" em WebGL:** o objeto de metal do desktop, seguindo o mouse. Carrega Three.js só onde há mouse (`(hover: hover) and (pointer: fine)`). Nos demais casos fica a versão em CSS.
- **motion.js:** entrada das seções (`data-reveal`), contadores (`data-count`), "acender" no toque (`data-lit`) e ajuste das palavras gigantes. Usa IntersectionObserver e transições CSS, sem GSAP, para servir a páginas simples.
- **scroll-scene.js:** a função `scrollScene` do site (trava no desktop, quadro grudado abaixo de 900 px, quadro final quando não cabe). Requer GSAP com ScrollTrigger. Vem com dois exemplos: o funil e as etapas.
- Regra geral, herdada do site: tudo começa visível. Só anima o que está abaixo da dobra no carregamento, e com movimento reduzido nada anima.

## 8. Modelos

Cada modelo tem um `<meta name="bunker-formato">` que diz ao `render.mjs` o que gerar.

### 8.1 Site (`modelos/site/index.html`)
Uma página com navegação e botão de tema, topo com o logo gigante e o "_" 3D, uma seção com painel, as etapas, a faixa de logos, uma pausa `.paper`, um CTA e o rodapé. Só usa `css/bunker.css` e `movimento/`. Abre direto no navegador.

### 8.2 Apresentação (`modelos/apresentacao/`)
- Slides de 1920×1080 em HTML, um `<section class="slide">` por slide. No navegador, as setas passam os slides e `F` entra em tela cheia.
- Oito tipos: capa, divisória, texto, número grande, lista, comparação (duas colunas), citação e fechamento.
- Claro ou escuro por slide (`data-theme` no slide).
- `npm run render -- modelos/apresentacao/exemplo.html` gera o PDF, um slide por página.

### 8.3 Social (`modelos/social/`)
- Feed 1080×1350, story 1080×1920 e carrossel (sequência de feed com contador "01/05").
- Layouts: capa (título gigante e "_"), texto, número, lista, citação e chamada final.
- O texto fica em `posts.json`. O comando gera um PNG por peça em `saida/`.

### 8.4 Documento (`modelos/documento/`)
- A4 com `@page`: capa, sumário, seções numeradas, destaque numérico, tabela e rodapé com página.
- `proposta.html` (contexto, diagnóstico, escopo, cronograma, investimento, próximos passos) e `relatorio.html` (resumo, números do período, leitura, decisões), com o mesmo `documento.css`.
- Sai em PDF.

### 8.5 `scripts/render.mjs`
- `node scripts/render.mjs <arquivo.html> [--saida pasta]`.
- Lê `bunker-formato`. Com `deck` ou `a4`, gera PDF via `page.pdf`. Com `social`, gera um PNG por peça via captura do elemento. Com `marca`, exporta os PNG do logo.
- Espera as fontes carregarem (`document.fonts.ready`) antes de gerar. Falha com mensagem clara se alguma fonte não carregar.

## 9. Documentação

- **README.md:** o que é, como usar em site (HTML e Astro), em apresentação, em post e em documento, com os comandos; como rodar os testes; link do artefato no claude.ai.
- **docs/design-system.md:** princípios (maturidade e precisão em vez de "agência descolada"), cores e regras de uso, tipografia, o "_", formas abstratas no lugar de foto de banco, movimento, voz e o que não fazer.
- **Voz:** madura, direta, sem promessa de milagre. Sem promessa de número ("dobra seu faturamento"). Sem as palavras e fórmulas proibidas da v1 ("jornada", "ecossistema", "não é X, é Y"...). Textos passam pela revisão anti-texto-de-IA (humanizerBR).
- **CLAUDE.md:** como um agente monta uma peça Bunker a partir do repositório: quais arquivos ler, quais classes usar, regras de cor e de voz, e como gerar o arquivo final.

## 10. Testes

- **Contraste AA (node --test):** cada par de texto e fundo usado nos componentes, nos dois temas e no `.paper`. Pares mínimos: `ink`, `ink-soft`, `mute` e `signal-hi` sobre `void`, `panel` e `panel-2`; `paper-ink` e `paper-mute` sobre `paper`; branco sobre `signal` (botão).
- **Sem cor solta:** nenhum hex ou rgb nos CSS e HTML fora de `tokens/tokens.css`, `marca/` e da caixa metálica do "_" (que tem gradiente próprio, documentado).
- **Tokens em sincronia:** `tokens.json` e `tokens.css` têm os mesmos valores.
- **Modelos (Playwright):** cada modelo abre sem erro no console, carrega as três fontes e gera o arquivo no tamanho certo (PDF com o número de páginas esperado e 1920×1080 por página; PNG em 1080×1350 e 1080×1920; A4).
- **Guia vivo:** axe sem violações nos dois temas.

## 11. Publicação

1. `gh repo create germanosouza49-beep/bunker-design-system-2026 --private` e envio do ramo `main`.
2. Artefato no claude.ai a partir do tipo Design System, privado, preenchido com o README, os tokens, os componentes e a marca, seguindo as instruções do próprio tipo. O link entra no README.

## 12. Fora do escopo

- O site passar a importar o design system. O PR #20 continua independente e pode adotar o pacote quando for para produção.
- Figma e modelos de Google Slides ou Keynote. O .pptx exportado pelo Claude cobre apresentações editáveis.
- Componentes Astro empacotados.

## 13. Pronto quando

- `npm test` passa.
- Os quatro modelos geram arquivo com um comando cada, nos dois temas.
- O guia vivo mostra todos os componentes nos dois temas.
- O repositório está no GitHub, privado, e o artefato está publicado no claude.ai.
