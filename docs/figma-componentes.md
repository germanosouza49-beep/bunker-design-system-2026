# Componentes do Figma e do código

Os componentes de interface existem nos dois lados, a partir da mesma especificação ([`interface.md`](interface.md)):

- **Figma:** página **11 · UI · Painéis e sites** do arquivo [BUNKER] - DESIGN SYSTEM, com 9 seções, criadas em 28/11/2026.
- **Código:** este repositório.

Esta tabela liga cada componente do Figma à classe ou ao elemento HTML que faz o mesmo papel. Use-a para passar uma tela do Figma para o código e para conferir se os dois lados continuam iguais.

As capturas das seções estão em [`referencias-figma/`](referencias-figma/) (arquivos `11-*.png`). As variáveis e os estilos de texto da página estão espelhados em `tokens/tokens.json > interface`. Cada variável tem no Figma o mesmo nome de CSS (code syntax), e um teste confere que todas existem no CSS.

## Seção 1 · Fundações (`46:84`)

| Figma | Código |
|---|---|
| `Ícone/<nome>`: 35 componentes, 20 × 20, traço 1,5 | `<svg class="icone"><use href="#i-<nome>"/></svg>`, com `js/icones.js`. Os arquivos estão em `marca/icones/<nome>.svg`. |
| Quadros de estados e de tamanhos | `:hover`, `:focus-visible`, `:disabled` e `.botao--g`, `--m` e `--p` |

## Seção 2 · Formulários (`46:88`)

| Figma (variantes) | Código |
|---|---|
| Botão (36): Variante × Tamanho × Estado | `.botao` + `--contorno`, `--texto`, `--perigo`; `--g`, `--m`, `--p`; `disabled`; `aria-busy` |
| Botão de ícone (18) | `.botao-icone` + `--primario`, `--contorno`, `--p` (com `aria-label`) |
| Campo de texto (8) | `.campo` > `.campo__rotulo` + `input.entrada` + `.campo__ajuda`, `.campo__erro` (`aria-invalid`) |
| Área de texto (8) | `textarea.entrada` |
| Seleção (8) | `select.entrada` |
| Busca (4) | `label.busca` com `.icone` e `input.entrada` |
| Caixa de marcação (6) | `label.marcacao` > `input[type=checkbox]` (marcada e indeterminada) |
| Opção única (4) | `label.marcacao` > `input[type=radio]` |
| Chave (4) | `label.alternador` > `input[type=checkbox][role=switch]` |

## Seção 3 · Navegação (`46:92`)

| Figma | Código |
|---|---|
| Aba (4) / Abas | `.abas[role=tablist]` > `[role=tab]` e `[role=tabpanel]` |
| Segmentado/Item (2) / Seletor segmentado | `.segmentado` > `button[aria-pressed]` |
| Trilha | `nav.trilha` > `ol` com `[aria-current=page]` |
| Paginação/Item (2) / Paginação | `nav.paginacao` com `[aria-current=page]` e `.paginacao__resumo` |
| Menu/Item (3) / Menu suspenso | `details.menu` > `.menu__lista` > `.menu__item` (`--perigo`) e `.menu__separador` |
| Lateral/Item (2) / Barra lateral | `.app__lateral` > `.lateral__grupo` > `.lateral__item[aria-current=page]` |
| Barra do topo (2): Desktop e Celular | `.app__topo` (o celular usa `[data-alternar-menu]`) |

## Seção 4 · Dados (`46:96`)

| Figma | Código |
|---|---|
| Cartão de KPI (6): Variação × Destaque | `.kpi` (`--destaque`) > `.kpi__rotulo`, `.kpi__valor`, `.kpi__variacao[data-sinal]`, `.kpi__mini` |
| Status (5) | `.status` + `--marca`, `--positivo`, `--atencao`, `--negativo` |
| Progresso (2) | `.progresso` > `.progresso__trilho` > `.progresso__barra` e `.progresso__meta` |
| Avatar (3) | `.avatar` + `--p`, `--g` |
| Estado vazio | `.vazio` |
| Esqueleto | `.esqueleto` (`--titulo`, `--bloco`) |
| Tabela/Cabeçalho de coluna (6), Célula (2), Linha (2), Tabela de campanhas | `.tabela-app` > `table.tabela.tabela--app` com `th[aria-sort]`, `td.num` e `tr[aria-selected]` |

## Seção 5 · Retorno (`46:100`)

| Figma | Código |
|---|---|
| Alerta (8): Tipo × Fechável | `.alerta` + `--positivo`, `--atencao`, `--negativo` |
| Aviso rápido (3) | `window.bunkerAviso({ texto, tipo })` ou `[data-aviso]` |
| Modal | `dialog.modal` > `.modal__corpo` (abre com `[data-abrir]`) |
| Painel lateral | `dialog.gaveta` > `.gaveta__topo`, `.gaveta__corpo`, `.gaveta__rodape` |

## Seção 6 · Exemplo · Painel (`46:104`, quadro `58:684`)

Corresponde a [`modelos/app/index.html`](../modelos/app/index.html).

## Seção 7 · Site (`66:1043`)

| Figma | Código (`css/site.css`) |
|---|---|
| Cabeça de seção | `.site__cabeca` > `.secao` + `.titulo` com `mark.tarja` + `.apoio` |
| Topo do site (3): Desktop, Celular fechado e Celular aberto | `.site-topo` (`[data-aberto]` por `[data-alternar-alvo]`) |
| Logos/Item / Faixa de logos | `.logos` > `.logos__lista` |
| Hero | `.hero` > `.camadas` + `.hero__texto` + `.hero__dado.vidro` |
| Recurso | `.recursos` > `.recurso` |
| Caso | `.casos` > `.caso` |
| Depoimento | `.depoimentos` > `figure.depoimento` |
| Plano (2): Destaque | `.planos` > `.plano` (`--destaque`) |
| Pergunta (2): Aberta | `.perguntas` > `details.pergunta` |
| Bloco de diagnóstico | `.diagnostico` > `.diagnostico__formulario` |
| Chamada final | `.chamada-final` numa faixa com `data-tema="claro"` |
| Rodapé do site | `.site-rodape` |

## Seção 8 · Apoio (`66:1047`)

| Figma | Código |
|---|---|
| Etapas/Item (3): Feita, Atual, Futura / Etapas | `ol.etapas` > `li[data-estado=feita]` e `li[aria-current=step]` |
| Envio de arquivo (2): Padrão e Arrastando | `label.upload` (`[data-arrastando]`) |
| Item de arquivo (2) | `ul.arquivos[data-lista-de]` > `.arquivo` |
| Calendário/Dia (5) / Calendário / Seletor de data (2) | `.seletor-data` > `.calendario[data-calendario]` (`data-intervalo` para período) |
| Legenda de gráfico/Item (2) e Gráfico de colunas · Exemplo | `.grafico__legenda button[data-alterna-serie]`, `[data-serie]` e `.linha-referencia` |

## Seção 9 · Exemplo · Site (`66:1051`, quadro `77:1498`)

Corresponde a [`modelos/site/index.html`](../modelos/site/index.html).

## Diferenças conhecidas entre o Figma e o código

- **Desfoque do topo do site:** existe só no código. No Figma, o topo usa preto a 82%.
- **Partes só do código:** o brilho animado do esqueleto, o hover de linha da tabela e a barra de ações em massa.
- **Calendário:** no Figma, aparece empilhado abaixo do campo. No código, é um popover.
- **Títulos de site:** o Figma usa tamanhos fixos de desktop (estilos `Site/*`). O código usa `clamp()` e reduz no celular.
- **Biblioteca:** os componentes ainda não foram publicados. Depois da publicação, a chave de cada componente pode entrar nesta tabela.
