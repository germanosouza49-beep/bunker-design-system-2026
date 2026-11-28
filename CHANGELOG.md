# Mudanças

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
