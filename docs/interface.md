# Interface: componentes de painel (Fase 1)

**Adaptação, versão 1.2.0 (28/11/2026).** O Figma da Bunker foi feito para peças de arte e não tinha componentes de painel. Esta especificação foi montada a partir de uma pesquisa de mercado. As fontes foram:

- Carbon (IBM), Polaris (Shopify), Material 3 e Tremor;
- o component.gallery, que cataloga 60 componentes em 95 design systems;
- os kits da comunidade do Figma já ligados ao arquivo do design system: Simple Design System e Material 3 Design Kit.

A estrutura de variantes segue o Simple Design System, em português e no visual Bunker.

A especificação vale igual para o código (`css/interface.css`) e para a página **11 · UI · Painéis e sites** do Figma, aprovada e publicada na biblioteca da equipe em 28/11/2026 (chaves em [`figma-componentes.md`](figma-componentes.md#chaves-da-biblioteca-publicada)). Os valores estão em px de tela. Os componentes usam as variáveis de tema, então funcionam no escuro (padrão), no claro e no papel.

## Fundações de interface

| Item | Valor |
|---|---|
| Altura de controle | G 48 · **M 40 (padrão)** · P 32 |
| Respiro lateral | G 20 · M 16 · P 12; espaço entre ícone e texto: 8 |
| Texto de controle | Poppins Medium 16 · 14 · 13 |
| Ícone | 20 px (16 no P), traço 1,5, cantos redondos, `currentColor`. São os 35 ícones de `marca/icones/`, derivados do Lucide (licença ISC). |
| Cantos | Retos (0) em botão, campo, alerta, modal e cartão, como o Botão/Primário do Figma. Pílula (999) em busca, status, seletor segmentado, chave e avatar. |
| Fio | 1 px `--linha` (#2E2E2E) |
| Contorno de campo | `--contorno-neutro` (#5C5C5C); hover #909090 |
| Superfície elevada | `--superficie`: #0D0D0D no escuro, #ECECEC no claro, #FFFFFF no papel. Serve para campo, menu, modal, painel lateral e aviso. |
| Foco | Borda roxa #9300FF e anel de 3 px em roxo a 35% |
| Hover | Primário vai para o roxo 700 (#6600B3); os demais ganham fundo branco a 6% |
| Desabilitado | Opacidade de 40%, sem hover |
| Estados | Positivo #4FD18B · atenção #F2B544 · negativo #FF7A88 no escuro; #0E6A3C · #7D4E00 · #A8213A no claro (escurecidos para passar 4,5:1 sobre #DCDCDC). Sempre com ícone e texto. |

## Formulários

| Componente | Classe | Variantes no Figma | Especificação |
|---|---|---|---|
| Botão | `.botao` + `--contorno`, `--texto`, `--perigo`; `--p`, `--g` | Variante [Primário, Contorno, Texto, Perigo] × Tamanho [G, M, P] × Estado [Padrão, Hover, Desabilitado]; ícone no início e no fim | Primário: fundo roxo e texto branco. Contorno: borda roxa de 1 px. Texto: sem borda e texto roxo claro. Perigo: borda e texto negativos. |
| Botão de ícone | `.botao-icone` | Variante [Primário, Contorno, Texto] × Tamanho [M, P] × Estado | Quadrado com o lado igual à altura. Exige `aria-label`. |
| Campo de texto | `.campo` > `.campo__rotulo`, `.entrada`, `.campo__ajuda`, `.campo__erro` | Estado [Padrão, Foco, Erro, Desabilitado] × Valor [Preenchido, Placeholder] | Rótulo em Poppins Medium 13, #D6D6D6, 8 px acima. Caixa de 40 px com superfície e borda #5C5C5C. Texto Poppins 14. Placeholder #909090. Ajuda em Archivo Light 12, #909090. Erro em Archivo 12 com ícone, na cor negativa, e borda negativa. |
| Área de texto | `.entrada` em `<textarea>` | igual ao campo | Altura mínima de 96 px. |
| Seleção | `.entrada` em `<select>` | igual ao campo | Seta para baixo de 16 px à direita. |
| Busca | `.busca` | Estado [Padrão, Foco] × Valor | Pílula de 40 px com lupa de 16 px à esquerda. |
| Caixa de marcação | `.marcacao` | Valor [Desmarcada, Marcada, Indeterminada] × Estado [Padrão, Desabilitado] | Quadrado de 18 px, borda de 1,5 px #5C5C5C. Marcada: fundo roxo e check branco. Rótulo em Poppins 14; descrição em Archivo Light 12. |
| Opção única | `.marcacao` com `type="radio"` | Valor [Desmarcada, Marcada] × Estado | Círculo de 18 px. Marcada: borda roxa e ponto roxo de 8 px. |
| Chave | `.alternador` | Valor [Desligada, Ligada] × Estado | Trilho de 40 × 22 px. Desligada: borda #5C5C5C e bolinha #909090. Ligada: fundo roxo e bolinha branca. |

## Navegação

| Componente | Classe | Variantes | Especificação |
|---|---|---|---|
| Abas | `.abas` | Aba: Ativa [Sim, Não] × Estado [Padrão, Hover] | 44 px de altura, Poppins Medium 14, 24 px entre abas. Inativa #909090; ativa branca com sublinhado roxo de 2 px. Fio de 1 px embaixo. |
| Seletor segmentado | `.segmentado` | Item: Ativo [Sim, Não] | Contêiner em pílula com borda #2E2E2E e respiro de 4. Item de 32 px, Poppins Medium 13. O ativo tem fundo roxo. |
| Trilha | `.trilha` | — | Archivo 12 #909090, separador "/" #5C5C5C, página atual em branco. |
| Paginação | `.paginacao` | Item: Atual [Sim, Não] | Itens de 32 × 32 px em Archivo 13. Atual com fundo roxo. Tem Anterior, Próxima e reticências. |
| Menu suspenso | `.menu` | Item: Estado [Padrão, Hover, Perigo] | Superfície com borda #2E2E2E e sombra. Largura de 220 e respiro de 6. Itens de 36 px em Poppins 14. |
| Barra lateral | `.app__lateral`, `.lateral__item` | Item: Ativo [Sim, Não] | 248 px, fundo da tela e fio à direita. Grupos com rótulo em Archivo 12 caixa alta. Itens de 40 px com ícone 20. O ativo é branco, com fundo roxo a 12% e barra roxa de 2 px à esquerda. |
| Barra do topo | `.app__topo` | Tela [Desktop, Celular] | 64 px com fio embaixo. Trilha e título à esquerda; busca, período e avatar à direita. No celular, o botão de menu abre a barra lateral. |

## Dados

| Componente | Classe | Variantes | Especificação |
|---|---|---|---|
| Cartão de KPI | `.kpi` | Variação [Positiva, Negativa, Neutra] × Destaque [Sim, Não] | Borda de 1 px #2E2E2E e respiro de 20. Rótulo em Archivo 12 caixa alta. Valor em Space Grotesk Light 40, branco, ou roxo no KPI de destaque. Variação com ▲ ▼. Mini gráfico com linha roxa de 2 px e área a 10%. Fonte do dado no rodapé. |
| Tabela completa | `.tabela` + `.tabela--app`, `--compacta` | Cabeçalho: Ordenação [Nenhuma, Crescente, Decrescente]; Linha: Selecionada [Sim, Não] | Cabeçalho fixo de 40 px. Linhas de 48 px (36 na compacta). Hover com fundo branco a 3%; selecionada com roxo a 10%. Ordenação pelo botão no cabeçalho, com `aria-sort`. Barra de ações em massa quando há seleção. |
| Status | `.status` + `--marca`, `--positivo`, `--atencao`, `--negativo` | Tipo [Neutro, Marca, Positivo, Atenção, Negativo] | Pílula de 24 px em Archivo 12, com ponto de 6 px. Fundo na cor do estado a 12% e texto na mesma cor. |
| Progresso | `.progresso` | Com meta [Sim, Não] | Trilho de 6 px em roxo 900 e preenchimento roxo 500. Rótulo em Poppins 13 e % em Archivo. A meta é um traço branco de 2 px. |
| Avatar | `.avatar` + `--p`, `--g` | Tamanho [P 24, M 32, G 40] | Círculo com fundo roxo 900 e iniciais em Archivo, em roxo claro. |
| Estado vazio | `.vazio` | — | Alinhado à esquerda. Ícone de 32 px #5C5C5C, título em Space Grotesk Regular 20, texto de 14 px #909090 (até 44 caracteres por linha) e uma ação. |
| Esqueleto | `.esqueleto` | — | Blocos com fundo branco a 6% e brilho em 1,4 s. O brilho para com movimento reduzido. |

## Retorno ao usuário

| Componente | Classe | Variantes | Especificação |
|---|---|---|---|
| Alerta | `.alerta` + `--positivo`, `--atencao`, `--negativo` | Tipo [Info, Positivo, Atenção, Negativo] × Fechável | Respiro de 16 e borda esquerda de 2 px na cor do tipo, com fundo a 8%. Ícone de 20 px. Título em Poppins Medium 14 e texto em Poppins 14 #D6D6D6. Info usa o roxo claro. |
| Aviso rápido (toast) | `.aviso` | Tipo [Info, Positivo, Negativo] | 360 px, superfície com borda e sombra. Fica no canto inferior direito, a 24 px da borda. Tem ícone, texto, ação opcional e fechar. Some em 5 s. |
| Modal | `<dialog class="modal">` | — | Largura de 560 px e respiro de 32. Título em Space Grotesk Light 28, texto Poppins 15. Ações à direita: Contorno e Primário (ou Perigo). Fundo da página a 72% de preto. |
| Painel lateral | `<dialog class="gaveta">` | — | 440 px à direita. Cabeçalho com título e fechar, corpo com rolagem, rodapé com as ações. |

## Fase 2: blocos de site (`css/site.css`, modelo `modelos/site/index.html`)

| Bloco | Classe | Especificação |
|---|---|---|
| Topo do site | `.site-topo` | 72 px, fixo no alto, fundo preto a 82% com desfoque e fio embaixo. Logo à esquerda; links em Poppins 15 #D6D6D6 e botão Primário M à direita. No celular, o botão de menu (`data-alternar-alvo`) abre a lista. |
| Hero | `.hero` | Seção, título de 44–96 px com tarja, apoio de 17–20 px, botões G (Primário e Contorno) e prova curta (número em Space Grotesk 28). As Camadas ficam presas à metade direita e nunca passam atrás do texto. Admite no máximo um cartão de vidro sobre as Camadas. No celular, as Camadas saem e o cartão vira bloco de fio. |
| Faixa de logos | `.logos` | Rótulo de seção e logos em cinza, com 32 px de altura. |
| Recursos | `.recursos`, `.recurso` | Colunas com fio em cima, ícone de 28 px em roxo claro, título em Space Grotesk Regular 22 e texto de 15 px. |
| Números | `.numeros` + `.indicador` | Indicadores da marca com fonte do dado. |
| Casos | `.casos`, `.caso` | Cartão com borda de 1 px, número em Space Grotesk Light 56 roxo, título e texto. Sempre anonimizado. |
| Depoimentos | `.depoimentos`, `.depoimento` | Fio roxo de 2 px em cima, citação em Space Grotesk Light 22–28, avatar, nome e cargo. |
| Planos | `.planos`, `.plano`, `.plano--destaque` | Borda de 1 px; o destaque tem borda roxa de 2 px e status "Mais escolhido". Preço em Space Grotesk Light 48, lista com check e botão no pé. |
| Perguntas frequentes | `.perguntas`, `details.pergunta` | Fios entre as perguntas, pergunta em Poppins Medium 16–19 e "+" que gira para "×". |
| Diagnóstico | `.diagnostico` | Texto e passos à esquerda; formulário com borda à direita, com etapas, campos, calendário e envio de arquivo. |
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
