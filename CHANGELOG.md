# Mudanças

## 2.0.1 · 02/12/2026

A UI v2 também foi levada às variáveis e às descrições do Figma, e o repositório espelha isso.

- **Figma, coleção Bunker · Interface:** 12 variáveis novas, com o mesmo nome de CSS do código: `Roxo texto` (`--roxo-texto`, apelido de Roxo/300), `Primário hover` (`--primario-hover`), `Translúcido/Branco 8%` (`--ui-hover-vidro`) e `Raio/Cápsula`, `Marcação`, `Item`, `Campo`, `Alerta`, `Aviso`, `Cartão`, `Plano` e `Modal` (`--raio-*`). A coleção passou de 26 para 38 variáveis.
- **Figma, componentes da página 11:**
  - os 31 textos roxos e os cantos de 34 componentes e dos quadros dos exemplos 10 e 11 foram ligados a essas variáveis, sem mudança visual;
  - o fundo branco a 8% dos 13 estados de hover foi ligado a `Translúcido/Branco 8%`;
  - as descrições dos 71 componentes agora descrevem a v2.
- **Figma, Cabeça de seção:** as camadas e propriedades chamadas "Tarja" e "Antes da tarja" viraram "Linha 2 · fim" e "Linha 2 · começo", e "Mostrar antes da tarja" virou "Mostrar começo da linha 2". O componente já estava sem tarja; só o nome sobrou da v1.
- **Correção da 2.0.0:** a nota de que a Cabeça de seção e o Bloco de diagnóstico "ainda têm tarja no Figma" estava errada. As camadas tinham o nome Tarja, mas sem o fundo roxo. Saíram das diferenças conhecidas essa nota e a das descrições antigas.
- `tokens.json > interface.variaveis` espelha as 38 variáveis, e o teste confere os cantos e as cores da v2.

## 2.0.0 · 02/12/2026

UI v2: o código segue a revisão de 02/12/2026 da página "11 · UI · Painéis e sites" do Figma, já publicada na biblioteca. Vale para painel, dashboard dos clientes, site e relatório; o social segue a página DESIGN SYSTEM.

**Muda o visual de quem já usa o design system** (por isso a versão 2):

- **Texto roxo** passa a ser o Roxo/300 #B56BFF (`--roxo-texto`). O #9300FF (`--destaque`) fica só em preenchimento. Isso muda a cor do número do KPI de destaque, do `.titulo--roxo`, do número do indicador e do caso, da faixa, da conclusão, da numeração da lista e do valor-chave da tabela. Linhas e marcadores de gráfico também usam o Roxo/300.
- **Todo `.botao` é cápsula com Liquid Glass:** primário em vidro roxo (hover #A433FF), contorno e perigo em vidro clear (o perigo perdeu a borda vermelha), texto sem vidro. Botão de ícone vira círculo. Busca e seletor segmentado também ficam em vidro clear; paginação e dia do calendário viram cápsula.
- **Cantos:** campo 12, alerta 14, menu, aviso e envio 16, cartão 20 (KPI, tabela, calendário, caso), plano, formulário e painel lateral 24, modal 28, item de menu e lateral 10, caixa de marcação 5.
- **Sem detalhes da v1:** a barra roxa do item lateral ativo, a barra lateral do alerta, o fio roxo em cima do KPI de destaque e o contorno do status saíram.
- **Barras horizontais** viram cápsula de 10 px sobre trilho Roxo/900; as colunas do guia ganharam topo de 6 px.

**Novo:**

- `css/elementos.css` (já importado por `bunker.css`): Ícone em vidro, Cartão com Camadas (Destaque e Faixa), `.quadro` (cartão de painel), gráfico de área com brilho, Anel de meta, Mapa de calor e Objeto 3D.
- `ilustracoes/objetos-3d/`: os 8 objetos 3D em cromo da seção 12, baixados do Figma na resolução original e convertidos para WebP (320 KB no total).
- `tokens.json > interface.v2`: cores, cantos, receita do vidro de controle e tamanhos do ícone em vidro.
- `modelos/painel/index.html` refeito a partir do "10 · Exemplo · Painel de resultados" e `modelos/relatorio/relatorio.html` a partir do "11 · Exemplo · Relatório A4". O estado vazio do painel de campanhas usa o objeto 3D da caixa vazia; o site trocou os ícones de recurso pelo Ícone em vidro e tirou a tarja das cabeças de seção.
- `interface.html`: seção 00 com as regras da v2 e seção 08 com os elementos.
- `docs/interface.md` (seção UI v2) e `docs/figma-componentes.md` (seções 10 a 12 e chaves dos 14 componentes novos). Capturas da página 11 atualizadas e 3 novas.
- **Testes:** `tests/v2.test.mjs` confere contraste do Roxo/300, ausência de texto em #9300FF, cápsula em tudo que se clica, tarja só no Hero e na Chamada final, cantos, vidro, status e objetos 3D longe do texto. Os testes de Camadas do painel e da capa do relatório viraram testes de objeto 3D e de Cartão com Camadas. Total: 64.

**Diferenças com o Figma, registradas em `docs/figma-componentes.md`:** a Pergunta continua sem canto no Figma (o código segue o Figma). Esta versão também apontava tarja na Cabeça de seção e no Bloco de diagnóstico e descrições antigas no Figma; a primeira nota estava errada e a segunda foi resolvida (ver 2.0.1).

## 1.4.1 · 28/11/2026

A biblioteca do Figma com a página "11 · UI · Painéis e sites" foi aprovada e publicada.

- `docs/figma-componentes.md` traz as chaves dos 57 componentes, dos 35 ícones e da coleção Bunker · Interface, para importar em outros arquivos da equipe.
- **Antes de publicar, foram corrigidos no Figma:**
  - nomes de propriedades que impediam a publicação: em Busca, Campo de texto, Seleção e Área de texto, "Valor" (texto) virou "Texto do valor"; no Cartão de KPI, "Variação" (texto) virou "Percentual";
  - a classe da Chave nas descrições, que passou a ser `.alternador`;
  - a classe da Cabeça de seção, que passou a ser `.secao`;
  - caracteres codificados em duas vezes.
- Os avisos de "pendente de aprovação" e "não publicado" saíram da documentação, do guia e do CSS.

## 1.4.0 · 28/11/2026

Ponte entre os componentes criados no Figma (página "11 · UI · Painéis e sites") e o código.

- **Espelho da coleção do Figma:** `tokens.json > interface` espelha as 26 variáveis da coleção "Bunker · Interface", os 28 estilos de texto `Interface/*` e `Site/*` e os 2 estilos de efeito.
- **Variáveis novas no CSS**, com os mesmos nomes de CSS que o Figma usa: `--ui-hover-linha`, `--roxo-6`, `--roxo-10`, `--roxo-12`, `--roxo-16`, `--neutro-12`, `--positivo-12`, `--atencao-12`, `--negativo-12`, `--info-8`, `--positivo-8`, `--atencao-8`, `--negativo-8`, `--veu`, `--topo-site` e `--vidro-escurecer-cor`. Os componentes passaram a usar essas variáveis no lugar de valores escritos à mão.
- **Mapa Figma ↔ código:** `docs/figma-componentes.md` liga cada componente do Figma à classe ou ao elemento HTML, com as diferenças conhecidas.
- **Capturas:** 8 capturas da página 11 em `docs/referencias-figma/11-*.png`.
- **Ajustes no Figma, para casar com o código:**
  - `Interface/Sobretítulo` usava Archivo Medium, peso que o repositório não entrega, e passou para Archivo Regular;
  - `Interface/KPI`, `Título modal` e `Título` ganharam tracking −3% e a mesma entrelinha do CSS;
  - o nome de CSS de `Translúcido/Preto 35%` virou `--vidro-escurecer-cor`.
- **Testes:** 4 novos, num total de 40. Conferem que cada variável do Figma existe no CSS, que os valores batem, que os estilos usam só fontes entregues e que o mapa cita todas as seções.

## 1.3.1 · 28/11/2026

- **Ícones corrigidos:** os 35 SVGs carregavam o `<svg>` interno do Lucide, não eram XML válido e saíam com traço 2. Agora cada um tem um único `<svg>`, com traço de 1,5 px, e um teste confere isso.
- **Calendário:** o mês aparece como "Dezembro de 2026", e não mais "Dezembro De 2026".
- Os dois problemas foram apontados na adaptação para a Bunker Food.

## 1.3.0 · 28/11/2026

Fases 2 e 3 da interface. O estilo da Fase 1 foi aprovado em 28/11/2026.

- **Blocos de site** (`css/site.css`): topo com menu de celular, hero com Camadas e cartão de vidro, faixa de logos, recursos, números, casos, depoimentos, planos, perguntas frequentes, formulário de diagnóstico, chamada final em fundo claro e rodapé de site. Modelo completo em `modelos/site/index.html`.
- **Componentes de apoio** (`css/interface.css` e `js/interface.js`): etapas, envio de arquivo com lista, seletor de data e de período em calendário, e legenda de gráfico que liga e desliga cada série, com linha de referência (meta).
- `data-alternar-alvo`: atributo genérico para abrir e fechar elementos, como o menu do topo do site.
- **Correções encontradas pelos testes:**
  - trocar de mês fechava o calendário;
  - em 880 px, as Camadas do hero passavam atrás do texto.
- **Testes:** 7 novos, num total de 35. Cobrem largura, texto mínimo, nome acessível, Camadas fora do texto, menu, perguntas, calendário (data e intervalo), envio de arquivo e legenda do gráfico.

## 1.2.0 · 28/11/2026

Componentes de interface para painéis (Fase 1). São uma adaptação pendente de aprovação: o Figma tinha só peças de arte. A pesquisa de mercado cobriu Carbon, Polaris, Material 3, Tremor, o component.gallery e os kits Simple Design System e Material 3 da comunidade do Figma. A especificação está em `docs/interface.md`. No Figma, os mesmos componentes estão na página "11 · UI · Painéis e sites", que não foi publicada.

- **Formulários:** botões com variantes Primário, Contorno, Texto e Perigo, tamanhos G, M e P, ícone, desabilitado e carregando. Botão de ícone. Campo, área de texto, seleção, busca, caixa de marcação, opção única e chave (`.alternador`), com ajuda e erro.
- **Navegação:** abas acessíveis por teclado, seletor segmentado, trilha, paginação, menu suspenso, barra lateral e barra do topo, com menu de celular.
- **Dados:** cartão de KPI com mini gráfico, tabela de aplicativo com cabeçalho fixo, ordenação, seleção e ações em massa. Status, progresso com meta, avatar, estado vazio e esqueleto.
- **Retorno ao usuário:** alerta, aviso rápido (`window.bunkerAviso`), modal e painel lateral com `<dialog>`.
- **Ícones:** 35 ícones de interface derivados do Lucide (ISC) com traço 1,5, em `marca/icones/`, mais `js/icones.js`.
- **Novos arquivos:** `css/interface.css` (já importado por `bunker.css`), `js/interface.js`, a variável `--superficie` por tema, o modelo `modelos/app/index.html` e o guia `interface.html`.
- **Cores de estado no tema claro** escurecidas para passar 4,5:1 sobre #DCDCDC: #0E6A3C, #7D4E00 e #A8213A.
- **Testes:** 12 novos, num total de 28. Cobrem largura sem rolagem, texto mínimo, nome acessível de campos e botões, abas pelo teclado, ordenação, seleção, modal, painel lateral, aviso, menu do celular e contraste.

## 1.1.0 · 28/11/2026

- Inclui dois exemplos de ilustração da seção 06 no guia e no pacote.
- Completa o mapa das 11 seções e das sete pastas do acervo. Identifica a biblioteca própria da Food.
- Ajusta o exemplo de vidro do guia ao limite de dois elementos por composição.
- Corrige Apresentação/Meta, que preserva a caixa digitada no Figma. O rótulo de seção de tela e A4 continua em caixa alta como adaptação. Conferidos 20 tokens de cor, 13 de medida e 23 estilos.

## 1.0.0 · 28/11/2026

Primeira versão em código, extraída do Figma [BUNKER] - DESIGN SYSTEM em 28/11/2026. Substitui a especificação de 08/10/2026, que tomava o site institucional como fonte e não chegou a ser implementada.

- Tokens: 20 cores, 13 medidas, 23 estilos de texto, receita do vidro e das Camadas (`tokens/tokens.json`), com CSS gerado por `npm run tokens`.
- Fontes locais: Space Grotesk 300/400, Poppins 400/500/600, Archivo 300/400.
- Logo bnkr em SVG, sobre escuro, sobre claro e com `currentColor`.
- Componentes de fio: pílulas, seta, botões, faixa, conclusão, indicador, lista numerada, tags, rodapé, grade de pontos.
- Vidro (aproximação CSS do Liquid Glass) e fundo Camadas.
- Temas escuro (padrão), claro (fechamento) e papel (impressão).
- Adaptações para aprovar: escala de tela e A4, cores de estado, tabela, regras de gráfico, painel e relatório.
- Modelos: painel (`modelos/painel/index.html`) e relatório A4 (`modelos/relatorio/relatorio.html`).
- `scripts/render.mjs` (PNG e PDF com conferência de fontes e de vazamento) e 16 testes.
- Revisão: estados também no tema papel, tema aninhado troca fundo e cor, cores de gráfico resolvidas por tema, rótulo da faixa no A4 em roxo de texto pequeno, dica criada sob demanda, foco e rótulos acessíveis nas barras, conferência de conteúdo invadindo o rodapé e controle positivo no teste das Camadas.
