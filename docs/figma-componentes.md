# Componentes do Figma e do código

Os componentes de interface existem nos dois lados, a partir da mesma especificação ([`interface.md`](interface.md)):

- **Figma:** página **11 · UI · Painéis e sites** do arquivo [BUNKER] - DESIGN SYSTEM, com 12 seções e o quadro **Regras da v2** (`88:2797`). As seções 1 a 9 foram criadas em 28/11/2026; a revisão de 02/12/2026 (UI v2) mudou o visual das seções 2 a 9 e criou as seções 10 a 12.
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
| Busca (4) | `label.busca` com `.icone` e `input.entrada` (vidro clear em cápsula) |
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

## Seção 10 · Exemplo · Painel de resultados (`91:3558`, quadro `91:3579`)

Corresponde a [`modelos/painel/index.html`](../modelos/painel/index.html): abertura com o Objeto 3D/funil, Cartão com Camadas · Destaque no indicador principal, Cartões de KPI, Gráfico de área, barras por campanha, Mapa de calor, Anel de meta, cartão de próxima reunião com Ícone em vidro, Tabela de campanhas, próximos passos e Alerta.

## Seção 11 · Exemplo · Relatório A4 (`91:3978`, quadro `91:3999`)

Corresponde a [`modelos/relatorio/relatorio.html`](../modelos/relatorio/relatorio.html): 5 páginas de 794 × 1123 (capa com Objeto 3D/foguete, resumo com Anel de meta e Objeto 3D/alvo-calendario, números, decisões com Objeto 3D/aviao-relatorio e fechamento em fundo claro).

## Seção 12 · Elementos (`91:4309`)

| Figma | Código (`css/elementos.css`) |
|---|---|
| Ícone em vidro (6): Tipo [Roxo, Clear] × Tamanho [G, M, P] | `span.icone-vidro` + `--clear`, `--m`, `--p`, com um `svg.icone` dentro |
| Cartão com Camadas · Destaque | `article.cartao-camadas` > `.cartao-camadas__palco` (com `.camadas`) + `.cartao-camadas__painel` |
| Cartão com Camadas · Faixa | `article.cartao-camadas.cartao-camadas--faixa` > `.cartao-camadas__texto` + `__palco` + `__painel` |
| Gráfico de área | `figure.grafico.quadro` com SVG: `.area-brilho` (degradê), `.linha-brilho`, `.halo`, `.ponto-brilho`, `.etiqueta-valor` |
| Anel de meta | `.anel[style="--valor: 92"]` com SVG (`.anel__trilho`, `.anel__progresso`) e `.anel__centro` |
| Mapa de calor | `.mapa-calor` com `<i style="--v: 0–100">` por célula e `.mapa-calor__legenda` |
| Objeto 3D/funil, alvo-calendario, lupa-grafico, megafone, foguete, caixa-vazia, ima, aviao-relatorio | `img.objeto-3d` com `ilustracoes/objetos-3d/<nome>.webp` |

## Diferenças conhecidas entre o Figma e o código

- **Desfoque do topo do site:** existe só no código. No Figma, o topo usa preto a 82%.
- **Partes só do código:** o brilho animado do esqueleto, o hover de linha da tabela e a barra de ações em massa.
- **Calendário:** no Figma, aparece empilhado abaixo do campo. No código, é um popover.
- **Títulos de site:** o Figma usa tamanhos fixos de desktop (estilos `Site/*`). O código usa `clamp()` e reduz no celular.
- **Vidro:** no Figma, é o efeito nativo do kit da Apple (instância de Liquid Glass - Regular - Small). No código, é uma aproximação com `backdrop-filter` (ver [`interface.md`](interface.md#vidro-no-código)).
- **Tarja na Cabeça de seção e no Bloco de diagnóstico:** os dois componentes (e o exemplo de site) ainda têm tarja no Figma. A regra 6 da v2 tira a tarja dos títulos de seção, e o código segue a regra.
- **Pergunta:** o resumo da revisão cita canto 16, mas o componente do Figma continua sem canto. O código segue o Figma.
- **Descrições dos componentes no Figma:** algumas ainda descrevem a v1 (por exemplo, "cantos retos" no Cartão de KPI e no Hero). O visual dos componentes já é o da v2.
- **Objetos 3D no tema claro:** no Figma, só aparecem sobre preto. No código, `.objeto-3d` some sozinho nos temas claro e papel.
- **Faixa com Camadas no celular:** o Figma só tem a versão de 1280. No código, abaixo de 900 px, a faixa empilha e as Camadas ficam só atrás do painel de vidro.
- **Propriedades de texto renomeadas na publicação:** em Busca, Campo de texto, Seleção e Área de texto, a propriedade de texto "Valor" virou "Texto do valor", porque tinha o mesmo nome da variante Valor. No Cartão de KPI, a propriedade de texto "Variação" virou "Percentual".

## Chaves da biblioteca publicada

A biblioteca [BUNKER] - DESIGN SYSTEM foi publicada em 28/11/2026 com a página 11 e de novo em 02/12/2026 com a UI v2 (os 14 componentes marcados com v2 entraram nessa publicação; as chaves dos demais não mudaram). As chaves abaixo importam cada componente em outro arquivo da equipe. No `use_figma`, use `figma.importComponentSetByKeyAsync(chave)` para conjuntos (set) e `figma.importComponentByKeyAsync(chave)` para componentes avulsos. As chaves só funcionam para quem tem acesso à biblioteca da equipe Bunker.

- Coleção de variáveis **Bunker · Interface**: `b3424b403381d71ead97344bcb0ce3e1b1acbf54`

| Componente | Tipo | Chave |
|---|---|---|
| Ícone em vidro (v2) | conjunto | `7ecc6b16d05a2d8c027f61de5f8d989faa3af010` |
| Cartão com Camadas · Destaque (v2) | componente | `6299353fbde2843d0b6736cf67b3b1db76011f67` |
| Cartão com Camadas · Faixa (v2) | componente | `2c1b0eaac4f06ce6611e41cd6abed39606960021` |
| Gráfico de área (v2) | componente | `78c8d63df07a427c33ea66a4a228afd067ec455e` |
| Anel de meta (v2) | componente | `50f7d5b71d2da32b7e0e5ff1c2fb55910f0cffd4` |
| Mapa de calor (v2) | componente | `122afc7478ed487f479383510bdf205ecb16b02f` |
| Objeto 3D/funil (v2) | componente | `aec261362b048363acd6992851f8d474f325a21a` |
| Objeto 3D/alvo-calendario (v2) | componente | `f6be4feba0a418bb715c73cac3b230d386e9a162` |
| Objeto 3D/lupa-grafico (v2) | componente | `62327b7cdc4854c4f88eeec45687978336eedb75` |
| Objeto 3D/megafone (v2) | componente | `e746c72c0e9ebec93ba7e2a2dc7956f6d6c15096` |
| Objeto 3D/foguete (v2) | componente | `62e8a16afc283b6139232870a1a01375bc7516fa` |
| Objeto 3D/caixa-vazia (v2) | componente | `cd8265253fc519901059d6ae273545b2d524307d` |
| Objeto 3D/ima (v2) | componente | `32538cceaa5b7def44708831c33c26620ccf76b1` |
| Objeto 3D/aviao-relatorio (v2) | componente | `8f23110c1c3b9e2da89b5b5b8f5cf472b62810c6` |
| Botão | conjunto | `c2d6f62fe1082453772f739d02e7d0c14e16c787` |
| Botão de ícone | conjunto | `a00d74319f21a6dc9b2dcb37785535153afcc78c` |
| Campo de texto | conjunto | `5c59da655f60c6de7401f6caf83c10bc6933c9bc` |
| Área de texto | conjunto | `34ac80661c05c2d3c6ac232639ab7f73d9ba7a8e` |
| Seleção | conjunto | `e64a307663745f77a1afbe31cbeadee46ed5092a` |
| Busca | conjunto | `1d3df9f53ce3daf7a9f958498b65b17084a37fdc` |
| Caixa de marcação | conjunto | `540949f0baf18d69bb9fc9380dc6bb5c23547cd2` |
| Opção única | conjunto | `166d1ff63f08c374e5a07fdf00e111fe1de92924` |
| Chave | conjunto | `8d26d8da8e859c2f7c3c09b5f3a53cc24bef7d00` |
| Aba | conjunto | `25e7a56f26c40caf5e412cb59496876e7107e522` |
| Abas | componente | `f218ceaf5d3c1455c35a7dc3b30f430cadecee10` |
| Segmentado/Item | conjunto | `e0a70485d7dcbd317b7e203ed477895db0a93018` |
| Seletor segmentado | componente | `0f30424599b3833a56af4431a0efe0de516c360c` |
| Trilha | componente | `1ecd343d0d656139b533ef60873048d8505ecb68` |
| Paginação/Item | conjunto | `d9519baaded3117f7fe83d6d34815bdbbf214621` |
| Paginação | componente | `1c5c383d09d56b446ae452366d647e22f3631d99` |
| Menu/Item | conjunto | `004ed50a7953379b0c57b77bf4241afd91616f82` |
| Menu suspenso | componente | `77fe627911f15a837934ade13699800f640380fc` |
| Lateral/Item | conjunto | `1b492c2304d2afcac7b93719dbeaa599c617998d` |
| Barra lateral | componente | `1c01a9c5f475c9bbbe0bbb52a44db0f80ef87d33` |
| Barra do topo | conjunto | `ac2d5d3a2b5c03a789ac812d65fc8670c66255f3` |
| Cartão de KPI | conjunto | `1bfdc4ad8922a2a92b87215a5434f284d78b9ed1` |
| Status | conjunto | `a07b810263beace10e303133a2c3424d8a7160a2` |
| Progresso | conjunto | `dfeba51985ba4442d651c408be842addd6f1475c` |
| Avatar | conjunto | `0430451762a23af0235440a6601461668e06d8b6` |
| Estado vazio | componente | `5b2b1051e7e1d385173c261c4632b616dcbe8f9f` |
| Esqueleto | componente | `eb4e7bd7909ef57d9841392eb9b362b88abc7e91` |
| Tabela/Cabeçalho de coluna | conjunto | `fad1af2ba734a1ee4dd1ab3812c6844b001f3e20` |
| Tabela/Célula | conjunto | `b2c01f0f6b67013b741fc36fb0a5a48cfe3e5451` |
| Tabela/Linha | conjunto | `ea08947752452bf0516047af905690b20abb7958` |
| Tabela de campanhas | componente | `34fdf5b648808bda95b9da43992cb0592ef3915a` |
| Alerta | conjunto | `286ee1792ed18e169629f0d612359837481f2ce7` |
| Aviso rápido | conjunto | `4558f8f1a898b84fc2f2637b2c1371b57a9da3b5` |
| Modal | componente | `4e51ec2e1691b85c4eedd53f3cc405cd7d144d3c` |
| Painel lateral | componente | `e589acc51ff1bd60e3eef314e4c6b3bce0a74088` |
| Cabeça de seção | componente | `faf5a141924836817679f099440157e1da34a482` |
| Topo do site | conjunto | `892d8e5502d680a860ea2e45f3e5e53a98af3df8` |
| Logos/Item | componente | `5d8164c4678f4aebbab429898fe79f0e49a106ad` |
| Faixa de logos | componente | `06beb3b028390adcf9363a20c13ad280734806f3` |
| Hero | componente | `3e2688bb8a9022bf0c3a05f207722ad85b91c0e3` |
| Recurso | componente | `b3896b0c1d961cc3297b8189b53bfacfa2268b06` |
| Caso | componente | `fc18f875eacb1e37a4d20b25bca2c280c50dfd99` |
| Depoimento | componente | `2db51eab167e357f03f1d663e7e959c39c7c9fd1` |
| Plano | conjunto | `b931d606ed5310f39e398b11120ea6cf78db1c00` |
| Pergunta | conjunto | `ac10801460e2966a374c3008bfe0afeaef43d402` |
| Bloco de diagnóstico | componente | `a1dcc7afb2e56990227caa3a7a384bb905c14a8e` |
| Chamada final | componente | `c762420c9f87e38c6b55aea3fabe9c810b4498d4` |
| Rodapé do site | componente | `c48ddc8553e75c6590f58fae390f2296aed4fb09` |
| Etapas/Item | conjunto | `d05f3739f3b5d74197a06bbf6f6509d6658418a8` |
| Etapas | componente | `d641c7e88e5928011beaa563d0d9a91b3be6f6e1` |
| Envio de arquivo | conjunto | `54a45b537c9d6488fd80e5f2e516046aa903e63c` |
| Item de arquivo | conjunto | `bb46e7cde7d3ab71f868c853a5e885976971875f` |
| Calendário/Dia | conjunto | `963320e7fd2c45c90571f4e818c6533f1914396f` |
| Calendário | componente | `8d9bce378d4f6499fe540a5e599e23c3cd685d0c` |
| Seletor de data | conjunto | `dccd4dfbf67fdf7d1c7cdea6f044eacaceb3f973` |
| Legenda de gráfico/Item | conjunto | `5c5923c54a090681298f0a68134718925af16be0` |
| Gráfico de colunas · Exemplo | componente | `6ededaf2f257646526b969e532b78bd603c8fb64` |

<details><summary>Ícones (35 componentes <code>Ícone/&lt;nome&gt;</code>)</summary>

| Ícone | Chave |
|---|---|
| alerta | `cdde117b6f11a61b9b960b0d4b73de30dc1d4cc7` |
| busca | `632d61a108f82b8d005e99873c6b2aa2eeee4a02` |
| calendario | `8a113ba090909ab8c923b818c6e9767c7b4dd566` |
| check | `1f211cd47010e63ea5cf7e4e3cabc3ca56da19bc` |
| configuracao | `ae40cd2b9490f550156ade8f6a5680322c10ab3f` |
| copiar | `8771136ee34ef6d69ce225b7b9bcab0cd9c5a765` |
| dinheiro | `99033efc1717f61ab10ee21b17e15484fff9b32e` |
| download | `97a8b9c877eaa9ab75d54a43bf0ffb65c2f1fa94` |
| editar | `b6512d6f876626c29e1fbcbf432bf3c43752d838` |
| erro | `6991e700ec42f4b2e7b677d1f25207821017a616` |
| externo | `ffae42e847ae7b72b53135f468968b0b5063f812` |
| fechar | `9d326ae9a19dc072f1ea5f6f8826f0e43dd5e990` |
| filtro | `80bb48655f6d2588662cada2015fd3df566b8214` |
| grafico | `e7568ab4a9d1610f812d901c8781388d376f866d` |
| info | `c4b16c750ac76c529a5d8944d71d66ce63e26ab0` |
| lixeira | `b36453458c26a93c4c771cc3c1a893ccae924a33` |
| mais-opcoes | `1361423f5e96b58dbc6445e61334cc9e7cf2699b` |
| mais | `9867e905a340f986f3705a9b1c30182b6b020bd0` |
| menos | `344036528ae050ab6dbd315b0b8574cb8e043b85` |
| menu | `11c91f71a354e9a32ed958ed85227e5a904e58c4` |
| olho | `080ff9862fb3f8eda078dc8806441a296f9f8f18` |
| ordem-crescente | `3c35b5914d2d51365d2337bbdf237f3ca14df287` |
| ordem-decrescente | `d87c7f42d44f276fbe7cc6d8143b43d2c608ac88` |
| ordenar | `dca3047b0352e805e85051f20ece5104bfe777dc` |
| painel | `0ba81cdacac045e974206b7159c47b8b69b93a01` |
| relatorio | `2424406faed69c20b54ae0e88fecae9a5c67a16b` |
| sair | `7de66d006b91a2d5688b801a65732f7488d8e4f4` |
| seta-baixo | `6b1e24e35e16933bc254375398fa00e34b6a52ad` |
| seta-cima | `ed7c650e3b1128f53d8cf076e81173638b86f5e8` |
| seta-direita | `98cc28a28958449bcc9d117a15316707288eb496` |
| seta-esquerda | `9d04acc82770ded63f4f7bae5cde31a9bcb32ece` |
| sino | `4263af41e51db82f4623fc07b37b7458073f1200` |
| sucesso | `30a7e83c803f4e24b4dec8c9bf7b75ca223259ef` |
| upload | `48353ce4bf2802fee247ef3221f595297b9b561e` |
| usuario | `1e1ef9ec3ca3038a61545983ec7d78adef4c8a1d` |

</details>
