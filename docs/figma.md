# Como atualizar o repositório a partir do Figma

O Figma decide; o repositório acompanha. Faça este caminho sempre que uma cor, fonte, medida, componente ou regra mudar no [BUNKER] - DESIGN SYSTEM.

## Arquivo e seções

- Arquivo: [BUNKER] - DESIGN SYSTEM, na equipe Bunker do Figma (o link e a chave estão no guia interno de artes), página "DESIGN SYSTEM" (`1:2`).
- Coleções de variáveis: "Bunker · Cores" (20) e "Bunker · Medidas" (13).
- Estilos de texto: 23 (Social/*, Story/*, Apresentação/*, Marca/*).

| Seção do Figma | Nó | Vai para |
|---|---|---|
| 00 · Capa | `19:83` | Identificação da biblioteca v3 e origem histórica |
| 01 · Cores | `19:116` | `tokens.json > cor` |
| 02 · Tipografia | `19:203` | `tokens.json > texto` |
| 03 · Logo | `19:276` (componentes `4:2365` e `4:2396`) | `marca/*.svg` |
| 04 · Componentes | `19:340` | `css/componentes.css` |
| 05 · Grid e regras | `19:533` | `docs/design-system.md` |
| 06 · Ilustração | `19:591` | Direção de arte para a marca roxa em [Design system](design-system.md#ilustração-e-formatos-no-figma) |
| 07 · Componentes de apresentação | `19:611` | `css/componentes.css` |
| 08 · Formatos | `19:675` | Story, margens e uso dos modelos sociais |
| 09 · Liquid Glass | `19:762` | `tokens.json > vidro`, `css/vidro.css` |
| 10 · Apresentação | `19:858` (slide base `9:1678`) | `tokens.json > camadas`, `css/vidro.css` |

## Cobertura do acervo

O quadro acima cobre as 11 seções da página DESIGN SYSTEM. O arquivo também contém LIQUID GLASS · BASE APPLE (origem dos componentes de vidro) e COMO FAZER AS ARTES (regras de produção das duas marcas). O vidro no navegador é uma aproximação em CSS.

| Pasta da equipe | Referência para produção |
|---|---|
| DESIGN SYSTEM | Biblioteca da Bunker roxa. Cores, medidas, tipografia, logo e componentes alimentam este pacote. |
| SOCIAL | SOCIAL · MODELOS fornece carrosséis, posts e stories. A DATA-BASE da Bunker contém a capa de YouTube. |
| INSTITUCIONAL | A apresentação da Bunker usa o arquivo institucional DS v3. A Food tem apresentação própria. |
| ORÇAMENTOS | A equipe duplica o modelo correspondente ao serviço no Figma. O relatório A4 deste pacote é uma adaptação para dados. |
| ARQUIVO | Pasta vazia na conferência de 28/11/2026. |
| [ARQUIVOS - ANTIGOS] | 19 cópias históricas na mesma data. Os modelos atuais estão nas pastas de produção. |
| SUBMARCAS | A identidade de restaurantes usa o design system Bunker Food e o manual da Food para os vetores do logo. |

Os modelos de produção ficam nos arquivos editáveis do Figma. O repositório público distribui o que pode ser reutilizado em interfaces e documentos da Bunker roxa.

## Passo a passo (com o Claude e o conector do Figma)

1. Abra a sessão: `create_session` com a chave do arquivo.
2. Leia as variáveis com `use_figma` (carregue antes a skill `figma-use`):

   ```js
   const cols = await figma.variables.getLocalVariableCollectionsAsync();
   const hex = (c) => '#' + [c.r, c.g, c.b].map((x) => Math.round(x * 255).toString(16).padStart(2, '0')).join('').toUpperCase();
   const out = [];
   for (const c of cols) {
     for (const id of c.variableIds) {
       const v = await figma.variables.getVariableByIdAsync(id);
       const val = v.valuesByMode[c.modes[0].modeId];
       out.push({ colecao: c.name, nome: v.name, valor: typeof val === 'object' && 'r' in val ? hex(val) : val, uso: v.description });
     }
   }
   return out;
   ```

3. Leia os estilos de texto:

   ```js
   const ts = await figma.getLocalTextStylesAsync();
   return ts.map((t) => ({ nome: t.name, fonte: t.fontName.family + ' ' + t.fontName.style, tamanho: t.fontSize,
     entrelinha: t.lineHeight.unit === 'PERCENT' ? t.lineHeight.value / 100 : t.lineHeight,
     tracking: t.letterSpacing.unit === 'PERCENT' ? t.letterSpacing.value / 100 : t.letterSpacing }));
   ```

4. Se o logo mudou, exporte o SVG do componente:

   ```js
   const n = await figma.getNodeByIdAsync('4:2365');
   return await n.exportAsync({ format: 'SVG_STRING', svgOutlineText: true, svgIdAttribute: false });
   ```

   Se o download de arquivos do figma.com falhar por linha de comando, exportar como texto pelo `use_figma` resolve.

5. Compare com `tokens/tokens.json` e atualize só o que mudou. Mudou componente ou regra? Veja a captura (`get_screenshot`) e ajuste `css/` e `docs/design-system.md`.
6. Rode:

   ```bash
   npm run tokens
   npm test
   npm run render -- modelos/painel/index.html
   npm run render -- modelos/relatorio/relatorio.html --png
   ```

7. Olhe os PNG e o PDF em `saida/` ao lado das capturas do Figma.
8. Registre no `CHANGELOG.md`, suba a versão no `package.json` e crie a tag (`git tag v1.1.0`). Mudança que quebra uso (classe renomeada ou removida) sobe o primeiro número.

## Sem o conector

Peça a quem tem acesso ao Figma os valores novos (cor em hex, fonte, tamanho, entrelinha, tracking) e siga a partir do passo 5.
