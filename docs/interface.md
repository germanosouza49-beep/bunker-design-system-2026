# Interface: painéis, sites e relatórios

**Adaptação, versão 1.2.0 (28/11/2026).** O Figma da Bunker foi feito para peças de arte e não tinha componentes de painel. Esta especificação foi montada a partir de uma pesquisa de mercado. As fontes foram:

- Carbon (IBM), Polaris (Shopify), Material 3 e Tremor;
- o component.gallery, que cataloga 60 componentes em 95 design systems;
- os kits da comunidade do Figma já ligados ao arquivo do design system: Simple Design System e Material 3 Design Kit.

A estrutura de variantes segue o Simple Design System, em português e no visual Bunker.

A especificação vale igual para o código (`css/interface.css`, `css/elementos.css`) e para a página **11 · UI · Painéis e sites** do Figma, publicada na biblioteca da equipe (chaves em [`figma-componentes.md`](figma-componentes.md#chaves-da-biblioteca-publicada)). Os valores estão em px de tela. Os componentes usam as variáveis de tema, então funcionam no escuro (padrão), no claro e no papel.

**Versão atual: UI v2, revisão de 02/12/2026.** A página 11 foi revista no Figma: texto roxo mais claro, controles em cápsula com Liquid Glass, contêineres com canto arredondado e três seções novas (10 · Painel de resultados, 11 · Relatório A4 e 12 · Elementos). As regras abaixo valem para painel, dashboard dos clientes, site e relatório. O social continua como está na página DESIGN SYSTEM do Figma. As tabelas das fases 1 a 3 mais abaixo já estão atualizadas para a v2.

## UI v2

### Regras

1. Texto roxo sobre preto usa o **Roxo/300 #B56BFF** (`--roxo-texto`, contraste de 6,5:1). O #9300FF (`--destaque`) fica só em preenchimento: botão, tarja, barra, gráfico.
2. Tudo que se clica é **cápsula**: botões, botão de ícone (círculo), busca, seletor segmentado, status, filtros, paginação, dia do calendário.
3. Contêiner tem **canto arredondado**: campo 12, alerta 14, aviso e envio 16, cartão 20, plano e formulário 24, modal 28.
4. **Liquid Glass**: proeminente com tinta roxa no botão primário; clear no contorno, no perigo, na busca e no seletor segmentado.
5. **Vidro só na camada de controle** (botões e barras). Cartões, tabelas e textos ficam sem vidro.
6. **Tarja** no produto só no Hero e na Chamada final do site. Títulos de seção, painel e relatório ficam sem tarja.
7. **Camadas** inteiras só no Hero do site. Em pedaços, só dentro do Cartão com Camadas (Destaque ou Faixa), no máximo um por tela.
8. **Status** é sempre a pílula com ponto e fundo tingido. **Período** é sempre o seletor segmentado.
9. **Elementos** da seção 12: um ou dois por tela, sempre com função (destacar o número principal, abrir a página ou ocupar um estado vazio). Objeto 3D só sobre preto e nunca atrás de texto.

### Tokens e medidas

Estão em `tokens.json > interface.v2` e, no CSS, em `css/interface.css` e `css/base.css`.

| Token | Valor | Variável CSS | Onde usar |
|---|---|---|---|
| Roxo/300 | #B56BFF | `--roxo-texto` | Texto roxo sobre fundo escuro. No claro e no papel vira Roxo/700. |
| Roxo/500 | #9300FF | `--destaque` | Só preenchimento: botão, tarja, barra, gráfico. |
| Roxo claro | #C69BFF | `--destaque-texto` | Botão do tipo Texto, status de marca, ícone do alerta de informação, ação do aviso. |
| Primário hover | #A433FF | `--primario-hover` | Tinta do vidro no hover do primário. |
| Hover geral | +8% de branco | `--ui-hover-vidro` | Contorno, perigo, botão de ícone. |
| Desativado | opacidade 0,4 | — | Todos os botões. |
| Cápsula | 999 px | `--raio-pilula` | Botões, busca, paginação, dia do calendário. |
| Caixa de marcação | 5 px | `--raio-marcacao` | |
| Item de menu e item lateral | 10 px | `--raio-item` | |
| Campo | 12 px | `--raio-campo` | Campos de texto e item de arquivo. |
| Alerta | 14 px | `--raio-alerta` | |
| Menu, aviso, envio | 16 px | `--raio-aviso` | |
| Cartão | 20 px | `--raio-cartao` | KPI, gráfico, caso, calendário, tabela. |
| Plano e formulário | 24 px | `--raio-plano` | Também o painel lateral e a Faixa com Camadas. |
| Modal | 28 px | `--raio-modal` | |

### Vidro no código

No Figma, o vidro é o efeito nativo do kit da Apple (Liquid Glass - Regular - Small). Na web não existe igual, então o código faz uma aproximação, que já foi aprovada. A receita está nas variáveis `--vidro-clear-*` e `--vidro-roxo-*` de `css/interface.css`. Para um controle novo, use as classes `.vidro-clear` ou `.vidro-roxo`.

| Tipo | Figma | Código |
|---|---|---|
| Clear | Fill #999999 a 17%, Glass Effect, contorno de luz | Fundo `rgb(153 153 153 / 0.17)`, `backdrop-filter: blur(12px) saturate(160%)`, luz de 1 px no topo e contorno branco a 12% por dentro, sombra `0 4px 16px` a 35%. |
| Proeminente (roxo) | White Backing 94% + Tint #9300FF em Linear Burn | Fundo #9300FF a 94% com luz branca no topo e brilho interno; no hover, #A433FF. |

No tema claro, o clear vira branco a 45% com contorno escuro suave.

### O que mudou nos componentes

- **Botão:** cápsula; Primário em vidro roxo; Contorno e Perigo em vidro clear (o Perigo perdeu a borda vermelha e ficou só com o texto em #FF7A88); Texto sem vidro, em roxo claro.
- **Botão de ícone:** círculo; Primário em vidro roxo, Contorno em vidro clear, Texto sem fundo.
- **Busca:** cápsula de vidro clear, sem contorno. O foco é um anel roxo por cima do vidro.
- **Seletor segmentado:** trilho de vidro clear com 4 px de respiro; item ativo em #9300FF e inativos em #909090.
- **Paginação e dia do calendário:** cápsula; o atual em #9300FF.
- **Campo, área de texto e seleção:** canto 12. Caixa de marcação: canto 5.
- **Menu suspenso:** canto 16, itens com canto 10.
- **Item da barra lateral:** canto 10, sem a barra roxa à esquerda; ativo com fundo roxo a 12%; inativo em #909090.
- **Cartão de KPI:** canto 20, sem o fio roxo em cima; o valor do destaque usa o Roxo/300.
- **Status:** sem contorno; o neutro tem fundo cinza a 12% e o de marca, fundo roxo a 12% com ponto e texto em roxo claro.
- **Alerta:** canto 14, sem a barra lateral.
- **Aviso, envio de arquivo:** canto 16. **Item de arquivo:** canto 12. **Calendário:** canto 20.
- **Modal:** canto 28. **Painel lateral:** canto 24.
- **Estado vazio:** o objeto 3D da caixa vazia (74 × 96) no lugar do ícone.
- **Gráficos:** linha e marcador em Roxo/300; barra horizontal de 10 px em cápsula sobre trilho Roxo/900; coluna com topo arredondado de 6 px.
- **Site:** o Recurso usa o Ícone em vidro Roxo M; Caso com canto 20 e número em Roxo/300; Plano, Formulário do diagnóstico e Faixa com Camadas com canto 24; a Cabeça de seção ficou sem tarja.

### Elementos (seção 12, `css/elementos.css`)

| Elemento | Classe | Especificação |
|---|---|---|
| Ícone em vidro | `.icone-vidro` + `--m`, `--p`, `--clear` | Quadrado de vidro com o ícone no centro. G 64 (canto 18, ícone 30) · M 48 (14, 22) · P 36 (10, 18). Roxo = vidro proeminente; Clear = vidro transparente. Uso: cartões de recurso, KPIs, itens de lista e de menu. |
| Cartão com Camadas · Destaque | `.cartao-camadas` | 302 × 219, canto 20. Camadas presas à direita (unidade 0,45), entrada suave em preto e painel de vidro clear (canto 14) com rótulo, número em Space Grotesk Light 56 e variação. Destaca o número principal. |
| Cartão com Camadas · Faixa | `.cartao-camadas.cartao-camadas--faixa` | 1280 × 200, canto 24. Sobretítulo e título de 48 px à esquerda; Camadas (unidade 0,75) e painel de vidro (canto 18) com o número à direita. Abre um painel, relatório ou seção. Abaixo de 900 px, empilha e as Camadas ficam só atrás do painel. |
| Gráfico de área com brilho | `.grafico svg` com `.area-brilho`, `.linha-brilho`, `.halo`, `.ponto-brilho`, `.etiqueta-valor` | Área em degradê de #9300FF a 45% até 0, linha de 2,5 px em Roxo/300, halo de 28 px e ponto branco com brilho roxo no último valor, etiqueta roxa com o valor atual. |
| Anel de meta | `.anel` com `--valor` | Anel de 156 px e 14 px de espessura: trilho Roxo/900 e progresso em degradê de #9300FF a #B56BFF, com ponta arredondada. Número em Space Grotesk Light 44 e legenda. |
| Mapa de calor | `.mapa-calor` com `--v` em cada célula | Dia da semana × horário, células de 24 px de altura e canto 6, em #9300FF com opacidade igual ao valor. Legenda "menos → mais" com 5 quadrados de 14 px. |
| Objeto 3D | `img.objeto-3d` | 8 objetos em cromo iridescente, em `ilustracoes/objetos-3d/` (funil, alvo-calendario, lupa-grafico, megafone, foguete, caixa-vazia, ima, aviao-relatorio). WebP com fundo preto, mesclado com `mix-blend-mode: lighten`. Só sobre preto: nos temas claro e papel, o objeto não aparece. |

### Modelos da v2

- `modelos/painel/index.html` segue o **10 · Exemplo · Painel de resultados**.
- `modelos/relatorio/relatorio.html` segue o **11 · Exemplo · Relatório A4**.
- `modelos/app/index.html` e `modelos/site/index.html` foram atualizados com as regras da v2.

### Diferenças entre o resumo da revisão e o Figma

O Figma é a fonte da verdade. Quando o resumo e o Figma divergem, o código segue o Figma, exceto nas regras escritas:

- **Cabeça de seção e Bloco de diagnóstico:** no Figma, os componentes (e o exemplo de site) ainda têm tarja. A regra 6 diz que títulos de seção ficam sem tarja. O código segue a regra; falta ajustar os dois componentes no Figma.
- **Pergunta:** o resumo cita canto 16, mas o componente no Figma continua sem canto, com fio embaixo. O código segue o Figma.

## Fundações de interface

| Item | Valor |
|---|---|
| Altura de controle | G 48 · **M 40 (padrão)** · P 32 |
| Respiro lateral | G 20 · M 16 · P 12; espaço entre ícone e texto: 8 |
| Texto de controle | Poppins Medium 16 · 14 · 13 |
| Ícone | 20 px (16 no P), traço 1,5, cantos redondos, `currentColor`. São os 35 ícones de `marca/icones/`, derivados do Lucide (licença ISC). |
| Cantos | v2: cápsula (999) em tudo que se clica; campo 12, alerta 14, aviso e envio 16, cartão 20, plano e formulário 24, modal 28 (ver [UI v2](#ui-v2)). |
| Fio | 1 px `--linha` (#2E2E2E) |
| Contorno de campo | `--contorno-neutro` (#5C5C5C); hover #909090 |
| Superfície elevada | `--superficie`: #0D0D0D no escuro, #ECECEC no claro, #FFFFFF no papel. Serve para campo, menu, modal, painel lateral e aviso. |
| Foco | Borda roxa #9300FF e anel de 3 px em roxo a 35%; na busca, o anel fica por cima do vidro |
| Hover | Primário: tinta #A433FF. Contorno, perigo e botão de ícone: +8% de branco |
| Desabilitado | Opacidade de 40%, sem hover |
| Estados | Positivo #4FD18B · atenção #F2B544 · negativo #FF7A88 no escuro; #0E6A3C · #7D4E00 · #A8213A no claro (escurecidos para passar 4,5:1 sobre #DCDCDC). Sempre com ícone e texto. |

## Formulários

| Componente | Classe | Variantes no Figma | Especificação |
|---|---|---|---|
| Botão | `.botao` + `--contorno`, `--texto`, `--perigo`; `--p`, `--g` | Variante [Primário, Contorno, Texto, Perigo] × Tamanho [G, M, P] × Estado [Padrão, Hover, Desabilitado]; ícone no início e no fim | Cápsula. Primário: vidro roxo (proeminente) e texto branco; hover #A433FF. Contorno: vidro clear e texto branco. Texto: sem vidro, texto roxo claro #C69BFF. Perigo: vidro clear e texto #FF7A88. Hover +8% de branco; desabilitado a 40%. |
| Botão de ícone | `.botao-icone` | Variante [Primário, Contorno, Texto] × Tamanho [M, P] × Estado | Círculo com o diâmetro igual à altura. Primário em vidro roxo, Contorno em vidro clear, Texto sem fundo. Exige `aria-label`. |
| Campo de texto | `.campo` > `.campo__rotulo`, `.entrada`, `.campo__ajuda`, `.campo__erro` | Estado [Padrão, Foco, Erro, Desabilitado] × Valor [Preenchido, Placeholder] | Rótulo em Poppins Medium 13, #D6D6D6, 8 px acima. Caixa de 40 px, canto 12, com superfície e borda #5C5C5C. Texto Poppins 14. Placeholder #909090. Ajuda em Archivo Light 12, #909090. Erro em Archivo 12 com ícone, na cor negativa, e borda negativa. |
| Área de texto | `.entrada` em `<textarea>` | igual ao campo | Altura mínima de 96 px. |
| Seleção | `.entrada` em `<select>` | igual ao campo | Seta para baixo de 16 px à direita. |
| Busca | `.busca` | Estado [Padrão, Foco] × Valor | Cápsula de 40 px em vidro clear, sem contorno, com lupa de 16 px a 16 px da borda. O foco é um anel roxo por cima do vidro. |
| Caixa de marcação | `.marcacao` | Valor [Desmarcada, Marcada, Indeterminada] × Estado [Padrão, Desabilitado] | Quadrado de 18 px com canto 5, borda de 1,5 px #5C5C5C. Marcada: fundo roxo e check branco. Rótulo em Poppins 14; descrição em Archivo Light 12. |
| Opção única | `.marcacao` com `type="radio"` | Valor [Desmarcada, Marcada] × Estado | Círculo de 18 px. Marcada: borda roxa e ponto roxo de 8 px. |
| Chave | `.alternador` | Valor [Desligada, Ligada] × Estado | Trilho de 40 × 22 px. Desligada: borda #5C5C5C e bolinha #909090. Ligada: fundo roxo e bolinha branca. |

## Navegação

| Componente | Classe | Variantes | Especificação |
|---|---|---|---|
| Abas | `.abas` | Aba: Ativa [Sim, Não] × Estado [Padrão, Hover] | 44 px de altura, Poppins Medium 14, 24 px entre abas. Inativa #909090; ativa branca com sublinhado roxo de 2 px. Fio de 1 px embaixo. |
| Seletor segmentado | `.segmentado` | Item: Ativo [Sim, Não] | Trilho em cápsula de vidro clear, respiro e espaço de 4. Item de 32 px em cápsula, Poppins Medium 13, respiro de 16. O ativo tem fundo #9300FF; os inativos, texto #909090. É sempre o controle de período. |
| Trilha | `.trilha` | — | Archivo 12 #909090, separador "/" #5C5C5C, página atual em branco. |
| Paginação | `.paginacao` | Item: Atual [Sim, Não] | Itens de 32 × 32 px em cápsula, Archivo 13. Atual com fundo #9300FF. Tem Anterior, Próxima e reticências. |
| Menu suspenso | `.menu` | Item: Estado [Padrão, Hover, Perigo] | Superfície com borda #2E2E2E, canto 16 e sombra. Largura de 220 e respiro de 6. Itens de 36 px com canto 10, em Poppins 14. |
| Barra lateral | `.app__lateral`, `.lateral__item` | Item: Ativo [Sim, Não] | 248 px, fundo da tela e fio à direita. Grupos com rótulo em Archivo 12 caixa alta. Itens de 40 px com canto 10 e ícone 20, inativos em #909090. O ativo é branco, com fundo roxo a 12% (sem a barra lateral da v1). |
| Barra do topo | `.app__topo` | Tela [Desktop, Celular] | 64 px com fio embaixo. Trilha e título à esquerda; busca, período e avatar à direita. No celular, o botão de menu abre a barra lateral. |

## Dados

| Componente | Classe | Variantes | Especificação |
|---|---|---|---|
| Cartão de KPI | `.kpi` | Variação [Positiva, Negativa, Neutra] × Destaque [Sim, Não] | Borda de 1 px #2E2E2E, canto 20 e respiro de 20. Rótulo em Archivo 12 caixa alta. Valor em Space Grotesk Light 40, branco, ou Roxo/300 no KPI de destaque. Variação com ▲ ▼ ou – (`data-sinal="neutro"`). Mini gráfico com linha em Roxo/300 de 2 px e área a 10%. Fonte do dado no rodapé. |
| Tabela completa | `.tabela` + `.tabela--app`, `--compacta` | Cabeçalho: Ordenação [Nenhuma, Crescente, Decrescente]; Linha: Selecionada [Sim, Não] | Cabeçalho fixo de 40 px. Linhas de 48 px (36 na compacta). Hover com fundo branco a 3%; selecionada com roxo a 10%. Ordenação pelo botão no cabeçalho, com `aria-sort`. Barra de ações em massa quando há seleção. |
| Status | `.status` + `--marca`, `--positivo`, `--atencao`, `--negativo` | Tipo [Neutro, Marca, Positivo, Atenção, Negativo] | Pílula de 24 px em Archivo 12, com ponto de 6 px e sem contorno. Fundo na cor do estado a 12% e texto na mesma cor; o neutro tem texto #D6D6D6 e ponto #909090; o de marca, roxo claro. |
| Progresso | `.progresso` | Com meta [Sim, Não] | Trilho de 6 px em roxo 900 e preenchimento roxo 500. Rótulo em Poppins 13 e % em Archivo. A meta é um traço branco de 2 px. |
| Avatar | `.avatar` + `--p`, `--g` | Tamanho [P 24, M 32, G 40] | Círculo com fundo roxo 900 e iniciais em Archivo, em roxo claro. |
| Estado vazio | `.vazio` | — | Alinhado à esquerda. Objeto 3D da caixa vazia (74 × 96, `img.objeto-3d`), título em Space Grotesk Regular 20, texto de 14 px #909090 (até 44 caracteres por linha) e uma ação em Contorno. |
| Esqueleto | `.esqueleto` | — | Blocos com fundo branco a 6% e brilho em 1,4 s. O brilho para com movimento reduzido. |

## Retorno ao usuário

| Componente | Classe | Variantes | Especificação |
|---|---|---|---|
| Alerta | `.alerta` + `--positivo`, `--atencao`, `--negativo` | Tipo [Info, Positivo, Atenção, Negativo] × Fechável | Respiro de 16, canto 14 e fundo na cor do tipo a 8%, sem borda lateral. Ícone de 20 px. Título em Poppins Medium 14 e texto em Poppins 14 #D6D6D6. Info usa o roxo claro. |
| Aviso rápido (toast) | `.aviso` | Tipo [Info, Positivo, Negativo] | 360 px, canto 16, superfície com borda e sombra. Fica no canto inferior direito, a 24 px da borda. Tem ícone, texto, ação opcional e fechar. Some em 5 s. |
| Modal | `<dialog class="modal">` | — | Largura de 560 px, canto 28 e respiro de 32. Título em Space Grotesk Light 28, texto Poppins 15. Ações à direita: Contorno e Primário (ou Perigo). Fundo da página a 72% de preto. |
| Painel lateral | `<dialog class="gaveta">` | — | 440 px à direita, canto 24 do lado de dentro. Cabeçalho com título e fechar, corpo com rolagem, rodapé com as ações. |

## Fase 2: blocos de site (`css/site.css`, modelo `modelos/site/index.html`)

| Bloco | Classe | Especificação |
|---|---|---|
| Topo do site | `.site-topo` | 72 px, fixo no alto, fundo preto a 82% com desfoque e fio embaixo. Logo à esquerda; links em Poppins 15 #D6D6D6 e botão Primário M à direita. No celular, o botão de menu (`data-alternar-alvo`) abre a lista. |
| Hero | `.hero` | Seção, título de 44–96 px com tarja (um dos dois lugares do produto em que a tarja aparece), apoio de 17–20 px, botões G (Primário e Contorno) e prova curta (número em Space Grotesk 28). As Camadas ficam presas à metade direita e nunca passam atrás do texto. Admite no máximo um cartão de vidro sobre as Camadas. No celular, as Camadas saem e o cartão vira bloco de fio. |
| Faixa de logos | `.logos` | Rótulo de seção e logos em cinza, com 32 px de altura. |
| Recursos | `.recursos`, `.recurso` | Colunas com fio em cima, Ícone em vidro Roxo M (`.icone-vidro.icone-vidro--m`), título em Space Grotesk Regular 22 e texto de 15 px. |
| Números | `.numeros` + `.indicador` | Indicadores da marca com fonte do dado. |
| Casos | `.casos`, `.caso` | Cartão com borda de 1 px e canto 20, número em Space Grotesk Light 56 em Roxo/300, título e texto. Sempre anonimizado. |
| Depoimentos | `.depoimentos`, `.depoimento` | Fio roxo de 2 px em cima, citação em Space Grotesk Light 22–28, avatar, nome e cargo. |
| Planos | `.planos`, `.plano`, `.plano--destaque` | Borda de 1 px e canto 24; o destaque tem borda roxa de 2 px e status "Mais escolhido". Preço em Space Grotesk Light 48, lista com check e botão no pé. |
| Perguntas frequentes | `.perguntas`, `details.pergunta` | Fios entre as perguntas, pergunta em Poppins Medium 16–19 e "+" que gira para "×". |
| Diagnóstico | `.diagnostico` | Texto e passos à esquerda; formulário com borda e canto 24 à direita, com etapas, campos, calendário e envio de arquivo. |
| Chamada final | `.chamada-final` em `data-tema="claro"` | Fechamento claro (#DCDCDC): pergunta com tarja e botão G. |
| Rodapé do site | `.site-rodape` | Colunas de links (rótulo em Archivo 12 caixa alta), logo e assinatura. |

## Fase 3: componentes de apoio (`css/interface.css`, `js/interface.js`)

| Componente | Classe | Especificação |
|---|---|---|
| Etapas | `ol.etapas` com `data-estado="feita"` e `aria-current="step"` | Círculo de 28 px com número em Archivo 12 e fio entre as etapas. Feita: fundo roxo com check, e o fio fica roxo. Atual: borda roxa com anel e rótulo branco. No celular, fica na vertical. |
| Envio de arquivo | `label.upload` e `ul.arquivos` | Área com borda tracejada de 1,5 px e superfície. Ao arrastar ou no hover, borda roxa e fundo roxo a 6%. A lista de arquivos mostra nome, tamanho e progresso. |
| Seletor de data | `.seletor-data` e `.calendario[data-calendario]` | Popover de 296 px com mês, setas e grade de 7 × 36 px. Hoje tem contorno; o escolhido é roxo; o intervalo fica em roxo a 16%. `data-intervalo` escolhe início e fim, no formato dd/mm/aaaa. Funciona pelo teclado e fecha com Esc. |
| Gráfico interativo | `.grafico__legenda button[data-alterna-serie]` e `.linha-referencia` | Legenda em pílula que liga e desliga cada série; a série desligada fica com borda tracejada. A linha de referência (meta) é contínua de 1 px, com rótulo em Archivo 12. |

## O que vem depois

**Depois da Bunker roxa:** a Bunker Food herda a mesma estrutura e troca cor, fundo e logo.
