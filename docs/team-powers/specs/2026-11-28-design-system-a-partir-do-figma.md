# Design system em código a partir do Figma

Decidido em 28/11/2026.

## Decisões

| Tema | Decisão |
|---|---|
| Fonte da verdade | O arquivo [BUNKER] - DESIGN SYSTEM do Figma (biblioteca interna da equipe), aprovado até 26/11/2026. |
| Papel do repositório | Traduzir o Figma em código (tokens, CSS, fontes, logo, componentes e modelos) para painéis, relatórios e páginas. Não cria regra de marca própria. |
| Alcance | O Figma novo vale para tudo, incluindo painéis e relatórios. A especificação de 08/10/2026 (estilo do site institucional) foi substituída. |
| Fluxo de mudança | Figma → `tokens/tokens.json` → `npm run tokens` → `npm test` → `CHANGELOG.md` → tag de versão. Projetos fixam uma versão. |
| O que fica só no Figma | Posts, stories, carrosséis e apresentações 1920 × 1080, feitos com os componentes publicados. |

## Tradução do Figma

- **Cores:** as 20 variáveis da coleção "Bunker · Cores", mais duas cores usadas nos componentes (`#C69BFF` roxo claro e `#D6D6D6` apoio).
- **Medidas:** as 13 variáveis da coleção "Bunker · Medidas".
- **Tipografia:** os 23 estilos de texto, nos px do formato de origem, viram classes `.txt-*`.
- **Logo:** exportado em SVG dos componentes "Logo/bnkr · sobre escuro" e "sobre claro".
- **Componentes de fio** (seções 04 e 07): pílulas, seta, botões, faixa, conclusão, indicador, linha numerada, rodapé e grade de pontos.
- **Vidro e Camadas** (seções 09 e 10): o vidro é aproximado com `backdrop-filter`. As Camadas reproduzem as 7 do slide base (origem, passo, gradiente, contorno e brilho) e podem ser reposicionadas por variáveis.

## Adaptações (criadas no código; aprovadas em 28/11/2026)

1. **Escala de tela** para painéis (`adaptacoes.tela` no JSON): número 56–96 px, título 30–48 px, corpo 16 px, mínimo 12 px.
2. **Escala A4** para relatórios (`adaptacoes.a4`): título 36 px, corpo 13 px, mínimo 10 px.
3. **Cores de estado** (positivo, atenção, negativo), reaproveitadas da especificação de 08/10/2026. Sempre com sinal ▲ ▼, nunca só a cor.
4. **Tabela** no estilo de fios, para painéis e relatórios.
5. **Gráficos:** uma série em roxo 500, comparação roxo + cinza, três ou mais categorias em gráficos pequenos lado a lado. A marca é monocromática e uma paleta categórica de roxos não passa no teste de daltonismo, por isso não existe.
6. **Painel e relatório** usam a linguagem de fios (seção 07: "usados em story, slide, proposta e relatório"). O vidro aparece só sobre as Camadas da capa.
7. **Tema "papel"** (fundo branco, letras grafite) para impressão, usando as cores "Marca" do manual.

Se aprovadas, as adaptações devem ser levadas para o Figma, para o Figma continuar sendo a fonte.

## Verificação

`npm test` confere: CSS gerado em dia com o JSON, cores válidas, os 23 estilos presentes, pesos de fonte entregues, logo com as cores certas, contraste mínimo em todos os temas, painel sem rolagem lateral de 320 a 1920 px, tamanho mínimo de texto, no máximo dois vidros, relatório com cinco folhas sem vazamento, e Camadas nunca atrás de texto ou logo.
