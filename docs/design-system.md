# Bunker Design System: referência

Tudo aqui vem do Figma [BUNKER] - DESIGN SYSTEM, salvo o que está marcado como **adaptação**. Capturas das seções usadas estão em [`referencias-figma/`](referencias-figma/).

## 1. Princípios

- Fundo preto, texto branco, roxo só no que é chave: tarja, número, botão, fio.
- **UI v2 (02/12/2026), em painel, dashboard dos clientes, site e relatório:** texto roxo em Roxo/300 #B56BFF; o #9300FF só preenche. Controles em cápsula com Liquid Glass, contêineres com canto, tarja só no Hero e na Chamada final do site. As 9 regras estão em [`interface.md`](interface.md#ui-v2). O social segue a página DESIGN SYSTEM do Figma.
- Uma ideia principal por tela ou por bloco.
- Alinhado à esquerda; nada centralizado por padrão.
- Estrutura com fios de 2 px (#2E2E2E no escuro). Sem cartão preenchido, sem sombra, sem gradiente. A exceção é o vidro, na camada de controle.
- Números, ressalvas e período nunca encolhem para caber. Ajuste a composição.
- Dado ilustrativo sempre marcado na fonte, até virar dado real do cliente.
- Casos de cliente anonimizados: sem nome, cidade, logo, painel, criativo ou pessoa.

## 2. Cores

| Variável | Valor | Uso |
|---|---|---|
| `--marca-roxo` | #9300FF | Roxo da marca: o "n" e o traço do logo; tarja, número, botão, fio |
| `--marca-grafite` | #2E293B | Letras do logo e texto sobre claro |
| `--marca-cinza` | #A5A5A5 | Assinatura, apoio |
| `--marca-nevoa` | #ECECEC | Fundo claro do manual |
| `--marca-branco` | #FFFFFF | Fundo claro e texto sobre roxo |
| `--social-fundo` | #000000 | Fundo das telas |
| `--social-fechamento` | #DCDCDC | Fundo da última tela |
| `--social-texto` | #FFFFFF | Corpo sobre preto |
| `--social-tinta` | #0D0D0D | Texto sobre o fechamento claro |
| `--social-secundario` | #909090 | Subtítulos e rodapés |
| `--social-meta` | #DBDBDB | Tags do topo, site, número da página |
| `--social-linha` | #2E2E2E | Fios e divisórias |
| `--social-vazio` | #5C5C5C | Contornos neutros e itens inativos |
| `--roxo-100` a `--roxo-900` | #EEDDFF, #D6B3FF, #B56BFF, #9300FF, #6600B3, #2A0049 | Só gráfico e interface; na peça, o roxo é o 500 |
| `--roxo-claro` | #C69BFF | Numeração e texto pequeno roxo sobre escuro (usado no Painel lista e na Etapa) |
| `--apoio` | #D6D6D6 | Apoio, rótulos e descrições nos slides e sobre vidro |

### Variáveis de tema (use estas no dia a dia)

| Variável | Escuro (padrão) | Claro (fechamento) | Papel (impressão) |
|---|---|---|---|
| `--fundo` | #000000 | #DCDCDC | #FFFFFF |
| `--texto` | #FFFFFF | #0D0D0D | #2E293B |
| `--texto-apoio` | #D6D6D6 | #2E293B | #2E293B |
| `--texto-secundario` | #909090 | #5C5C5C | #5C5C5C |
| `--linha` | #2E2E2E | tinta a 16% | #DCDCDC |
| `--destaque` | #9300FF | #9300FF | #9300FF |
| `--roxo-texto` | #B56BFF | #6600B3 | #6600B3 |
| `--destaque-texto` | #C69BFF | #6600B3 | #6600B3 |

O roxo #9300FF tem contraste 3,7:1 sobre preto. Na v2, ele fica só em preenchimento (tarja, botão, barra, gráfico, fio). Todo texto roxo usa `--roxo-texto` (Roxo/300, 6,5:1), e o texto pequeno de controle (botão Texto, status de marca, ação do aviso) usa `--destaque-texto`. Branco sobre roxo passa (5,7:1).

**Adaptação · estados:** `--estado-positivo`, `--estado-atencao` e `--estado-negativo`, para variação e alerta em painel. Sempre com sinal (▲ ▼) e texto, nunca só a cor.

## 3. Tipografia

- **Títulos e números:** Space Grotesk Light (300), tracking −3%, entrelinha 100%. Número grande com −5% e entrelinha 90%.
- **Destaque e rótulo de área:** Space Grotesk Regular (400).
- **Corpo:** Poppins Regular (400); dado e corpo forte em Poppins Medium (500); título de marca em Poppins SemiBold (600).
- **Metadados, pílulas, seção:** Archivo Regular ou Light, seção em caixa alta com espaçamento de 6%.

Os 23 estilos do Figma estão em `css/tipografia.css`, nos px do formato de origem:

| Grupo | Classes |
|---|---|
| Carrossel 1080 × 1350 | `.txt-social-numero-gigante` (440), `-titulo-capa` (108), `-titulo` (100), `-titulo-m` (72), `-destaque` (54), `-rotulo-de-area` (34), `-subtitulo` (40), `-corpo` (40), `-corpo-forte` (34), `-rodape` (26), `-pilula` (26), `-meta` (19) |
| Story 1080 × 1920 | `.txt-story-titulo` (120), `.txt-story-corpo` (40) |
| Slide 1920 × 1080 | `.txt-apresentacao-numero` (220), `-titulo-capa` (140), `-titulo` (92), `-subtitulo` (34), `-corpo` (28), `-dado` (26), `-meta` (20) |
| Marca | `.txt-marca-titulo` (64), `.txt-marca-corpo` (32) |

**Adaptação · tela:** `.titulo` (30–48 px), `.titulo--capa` (40–72), `.indicador__numero` (56–96), `.destaque-texto` (24), `.apoio` (18), corpo 16, `.secao` (13), `.meta` e `.fonte-dado` (12). Mínimo de 12 px.
**Adaptação · A4:** título 36, capa 60, número 64, corpo 13, seção 10,5. Mínimo de 10 px.

Regra do slide (Figma): nada abaixo de 22 px num slide 1920 × 1080.

## 4. Logo

- `marca/bnkr-sobre-escuro.svg`: letras brancas, "n" e traço roxos.
- `marca/bnkr-sobre-claro.svg`: letras grafite, "n" e traço roxos.
- `marca/bnkr-currentcolor.svg`: letras na cor do texto, roxo fixo (para usar em linha).
- Sempre pelo arquivo, nunca digitado. Só como identificação, sem slogan.
- O site (adsbunker.com) nunca fica colado embaixo do logo: vai no canto oposto do rodapé.
- No carrossel, rodapé à direita com 30 px de altura. No slide, rodapé à esquerda, com site e número no canto oposto.

## 5. Componentes de fio

Base de painéis e relatórios. Medidas em `em`: o tamanho sai do contexto (tela por padrão; `.folha` ajusta para A4).

| Componente | Classe | Do Figma |
|---|---|---|
| Pílula contorno, cheia, tracejada, neutra | `.pilula`, `--cheia`, `--tracejada`, `--neutra` | Pílula/* |
| Seta | `.seta` | Seta |
| Botão primário e contorno (cápsula com vidro na v2) | `.botao`, `.botao--contorno` | Botão/* |
| Faixa (fio, rótulo roxo, texto, fio) | `.faixa`, `__rotulo`, `__texto` | Faixa |
| Conclusão (barra roxa + frase) | `.conclusao` | Conclusão |
| Indicador (número roxo, fio roxo, legenda, fonte) | `.indicador`, `__numero`, `__fio`, `__legenda`, `__variacao` | Indicador |
| Linha numerada 01–06 | `.lista-numerada`, `__titulo`, `__apoio` | Linha numerada |
| Título com tarja | `<mark class="tarja">` | Título com tarja |
| Tags do topo e rodapé | `.tags`, `.rodape`, `__site` | Tela/Base, Rodapé/Apresentação |
| Grade de pontos | `.grade-pontos` | Grade 39 |
| **Adaptação ·** tabela | `.tabela` (`.num`, `.chave`, `tfoot`) | |

Na tarja, use `<mark class="tarja">`: o CSS repete o fundo em cada linha quando o trecho quebra, como pede o Figma.

## 6. Liquid Glass

No Figma o vidro é o efeito Glass do kit Apple (iOS 26). Em CSS é uma aproximação: camada preta a 35%, `backdrop-filter` com desfoque e contorno de luz.

- `.vidro`: Clear, o padrão de cartões, dados, etapas, pílulas e preço. Raio 34 nos grandes, pílula 1000.
- `.vidro--regular`: só para texto corrido longo.
- `.vidro--proeminente`: roxo, no destaque único da tela (botão, etapa atual, margem, desconto).
- Componentes: `.cartao`, `.painel-lista`, `.etapa`, `.navegacao-metodo`, `.pilula-vidro`, `.botao-vidro`.

Regras: só na camada de controle, sobre conteúdo (Camadas, foto, ilustração 3D). No máximo um ou dois por tela, nunca vidro sobre vidro. Texto sobre vidro em branco; roxo só no Proeminente. Sobre preto chapado o vidro vira um cinza sem graça: nesse caso use os componentes de fio. Cantos concêntricos: o raio do vidro acompanha o do contêiner.

## 7. Camadas

O fundo "wallpaper Apple em roxo": retângulos arredondados empilhados, com degradê e borda luminosa.

```html
<div class="contêiner (position: relative; overflow: hidden)">
  <div class="camadas" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
  …
</div>
```

- Os valores padrão reproduzem o slide base 1920 × 1080: 7 camadas, origem (1300, −260), passo 120 × 100, giro de 22° no sentido horário.
- Para outros formatos, ajuste `--camadas-u` (escala), `--camadas-x`, `--camadas-y` (origem da 1ª camada) e `--camadas-passo-x`/`-y`. Os modelos de painel e de relatório mostram dois ajustes prontos.
- Só nos cantos e laterais. Nunca atrás de título ou texto corrido, nunca no canto do logo. O teste `npm test` confere isso nos modelos.
- Reprovados: brilho roxo desfocado, vinheta ou sombra no topo e no rodapé.

## 8. Gráficos (adaptação)

A marca tem um roxo só. Uma paleta categórica de roxos não separa as séries para quem tem daltonismo (o teste de paleta reprova roxo 500 contra 300 ou 700), então:

| Situação | Como fazer |
|---|---|
| Uma série | Roxo 500 (`--grafico-serie`). Sem legenda; o título diz o que é. |
| Atual contra anterior | Roxo (atual) e cinza `--grafico-contexto` (anterior), com legenda e rótulo direto. |
| Três categorias ou mais | Gráficos pequenos lado a lado, cada um com uma série roxa; ou ranking em barras de uma cor. |
| Intensidade (mapa de calor) | Escala roxa 900 → 100 no escuro, 100 → 700 no claro. |
| Estado | `--estado-*` com sinal e texto. Nunca usado como "série 4". |

Marcas: barra até 24 px, ponta arredondada de 4 px, reta na base; linha de 2 px; marcador de 8 px com anel da cor do fundo; área com o roxo a 10%; grade de 1 px contínua em `--linha`. Texto nunca na cor da série. Rótulo de valor só no ponto que conta a história. Todo gráfico tem `<details class="ver-tabela">` com os números e dica (`data-dica` + `js/dica.js`). Em SVG, o `<svg>` leva `role="group"` e `aria-label`, e cada marca leva `tabindex="0" role="img" aria-label` com o texto da dica; o foco aparece como contorno. Nunca dois eixos verticais.

Para bibliotecas (Chart.js, ECharts, Recharts), leia as cores das variáveis:

```js
const css = getComputedStyle(document.documentElement);
const cor = (n) => css.getPropertyValue(n).trim();
const tema = { serie: cor('--grafico-serie'), contexto: cor('--grafico-contexto'), grade: cor('--linha'), texto: cor('--texto-secundario'), fonte: 'Archivo' };
```

## 9. Painel (adaptação)

`css/painel.css`, modelo em `modelos/painel/index.html`:

1. Barra do topo: logo à esquerda, tags no lado oposto.
2. Abertura (v2): seção, título sem tarja, apoio, seletor segmentado de período e botão de exportar; objeto 3D à direita.
3. Seções com `.secao` numerada ("01 · Indicadores do mês") e a fonte do dado.
4. Indicadores (o principal no Cartão com Camadas), gráficos em quadros de canto 20 (área com brilho, barras, mapa de calor, anel de meta), tabela de campanhas, próximos passos (lista numerada) e alerta de leitura.
5. Rodapé: logo à esquerda, site e data de atualização à direita.

Abaixo de 860 px o objeto 3D sai (o texto ocupa a largura toda). Segue o "10 · Exemplo · Painel de resultados" do Figma.

## 10. Relatório A4 (adaptação)

`css/documento.css`, modelo em `modelos/relatorio/relatorio.html`. Cada `<section class="folha">` é uma página A4 com topo (tags e seção), corpo e rodapé fixo (logo, site e número da página automático).

- Capa (v2): objeto 3D no alto à direita, título sem tarja e o número principal em Roxo/300 de 220 px.
- Páginas internas: título sem tarja, cartões de KPI, alerta de leitura, anel de meta, barras, tabela com status, lista numerada e um objeto 3D longe do texto. Segue o "11 · Exemplo · Relatório A4" do Figma.
- Fechamento: `data-tema="claro"` (#DCDCDC), pergunta ou conclusão, um CTA discreto, fonte e período acima do rodapé.
- Para papel: `data-tema="papel"` no `<html>` e o logo sobre claro.
- O render falha se algum conteúdo vazar da folha.

## 11. Voz

Texto direto e maduro, sem promessa de número ("dobra seu faturamento") e sem fórmulas de texto gerado por IA. Antes de publicar, passe o texto pela revisão humanizerBR.

## Ilustração e formatos no Figma

A seção 06 orienta a juntar duas ideias em um objeto 3D de cromo iridescente, com bordas arredondadas, reflexos roxos, azuis e magenta e pequenos acentos laranja. O objeto flutua sobre preto puro. Na capa, a imagem pode sangrar pela borda, com mesclagem Clarear e a área do texto sobre preto.

A seção 08 especifica o story de 1080 × 1920 px, com margem lateral de 100 px e áreas seguras de 220 px no topo e 420 px na base. Para o carrossel de 1080 × 1350 px, a seção 05 reserva o conteúdo entre y = 170 e 1200 px. Os slides de 1920 × 1080 px usam o modelo da seção 10. Para editar uma peça, parta do arquivo indicado no [mapa do Figma](figma.md#cobertura-do-acervo).
