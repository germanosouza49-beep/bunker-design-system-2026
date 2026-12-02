# Instruções para agentes: Bunker Design System

Este repositório é a versão em código do [BUNKER] - DESIGN SYSTEM do Figma (biblioteca interna da equipe Bunker). Use-o para qualquer painel, relatório, proposta em HTML/PDF ou página da Bunker.

Para restaurantes, use o design system da Bunker Food. A vertical tem paleta, logos, ilustrações e modelos próprios.

## Este repositório é público

Qualquer pessoa pode ler tudo o que entra aqui, inclusive o histórico. Nunca inclua nome ou dado de cliente, valor de proposta, chave ou token, link ou chave de arquivo interno do Figma, caminho da máquina, nem captura de tela com informação comercial. Números dos modelos são sempre ilustrativos e marcados assim. Antes de cada push, rode `gitleaks git --log-opts=--all .`.

## Antes de começar

1. Leia `docs/design-system.md` (regras) e abra `index.html` (guia vivo).
2. Parta do modelo mais próximo e troque o conteúdo, mantendo a estrutura:
   - `modelos/painel/index.html`: painel de resultados para apresentar;
   - `modelos/app/index.html`: painel de uso diário, com menu, filtros, tabela e formulários;
   - `modelos/site/index.html`: site ou landing, com `css/site.css`;
   - `modelos/relatorio/relatorio.html`: relatório A4.

   Botão, campo, abas, tabela com ordenação, status, alerta, modal e os demais componentes de interface estão em `interface.html` e `docs/interface.md`. Use esses componentes; não crie outros parecidos. Para passar uma tela do Figma para o código, use o mapa em `docs/figma-componentes.md`.
3. Importe `css/bunker.css` (já inclui a interface) e, conforme o caso, `css/painel.css` ou `css/documento.css`. Para interação, inclua `js/icones.js` e `js/interface.js`. Não copie valores de cor ou fonte para dentro do projeto: use as variáveis (`var(--marca-roxo)`, `var(--texto)`, `var(--fonte-titulo)`).

## Regras que não podem quebrar

- UI v2 (02/12/2026) para painel, dashboard dos clientes, site e relatório: as 9 regras estão em `docs/interface.md#ui-v2` e no guia `interface.html` (seção 00). Os testes em `tests/v2.test.mjs` conferem as principais.
- Fundo preto, texto branco. O roxo #9300FF (`--destaque`) só preenche: tarja, botão, barra, gráfico, fio. Texto roxo usa `var(--roxo-texto)` (Roxo/300 #B56BFF no escuro); texto pequeno de controle (botão Texto, status de marca) usa `var(--destaque-texto)`.
- Destaque do título = `<mark class="tarja">`, e no produto só no Hero e na Chamada final do site. Títulos de painel, relatório e seções de site ficam sem tarja. Nunca pintar só a palavra de roxo.
- Títulos em Space Grotesk Light, corpo em Poppins, metadados em Archivo. Nada de outra fonte.
- Tudo que se clica é cápsula, com vidro: primário roxo, contorno, perigo, busca e segmentado em vidro clear. Vidro só nos controles; cartões, tabelas e textos ficam sem vidro. Período é sempre o seletor segmentado; status é sempre a pílula `.status`.
- Contêineres com canto: use as variáveis `--raio-*` (campo 12, alerta 14, aviso 16, cartão 20, plano 24, modal 28). Cartões de painel em `.quadro` ou `.kpi`, sem fundo e sem sombra.
- Camadas (`.camadas`) inteiras só no Hero do site; em pedaços, só dentro de `.cartao-camadas`, no máximo um por tela. Nunca atrás de título, texto ou logo. O teste confere isso.
- Elementos da seção 12 (`css/elementos.css`): um ou dois por tela, sempre com função. Objeto 3D (`img.objeto-3d`) só sobre preto e nunca atrás de texto.
- Logo sempre pelo arquivo de `marca/`. O site nunca fica embaixo do logo.
- Números, ressalvas e período nunca encolhem para caber. Ajuste a composição.
- Dado que não é real vai marcado na fonte: "Dado ilustrativo".
- Gráfico: uma série em roxo; comparação em roxo + cinza; três ou mais categorias viram gráficos pequenos. Sempre com tabela de apoio (`<details class="ver-tabela">`) e dica (`data-dica` + `js/dica.js`). No SVG: `role="group"` com `aria-label` no `<svg>`, e cada barra com `tabindex="0" role="img" aria-label="…"` (o mesmo texto da dica).

## Antes de entregar

- Gere o arquivo com `npm run render -- <arquivo.html>` e olhe o PNG ou PDF.
- Rode `npm test` se tiver mexido no repositório.
- No painel: confira em 390 px e em 1440 px sem rolagem lateral.

## Se o Figma mudou

Não edite `css/tokens.css` nem `css/tipografia.css`: eles são gerados. Siga `docs/figma.md`: atualizar `tokens/tokens.json`, rodar `npm run tokens` e `npm test`, registrar no `CHANGELOG.md` e subir a versão.

## O que não está aqui

Posts, stories, carrosséis e apresentações 1920 × 1080 continuam sendo feitos no Figma, com os componentes publicados da biblioteca. O guia de produção dessas peças é interno da Bunker.
