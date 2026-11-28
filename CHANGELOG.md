# Mudanças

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
