# Como atualizar o repositório a partir do Figma

O Figma decide; o repositório acompanha. Faça este caminho sempre que uma cor, fonte, medida, componente ou regra mudar no [BUNKER] - DESIGN SYSTEM.

## Arquivo e seções

- Arquivo: [BUNKER] - DESIGN SYSTEM, na equipe Bunker do Figma (o link e a chave estão no guia interno de artes), página "DESIGN SYSTEM" (`1:2`).
- Coleções de variáveis: "Bunker · Cores" (20) e "Bunker · Medidas" (13).
- Estilos de texto: 23 (Social/*, Story/*, Apresentação/*, Marca/*).

| Seção do Figma | Nó | Vai para |
|---|---|---|
| 01 · Cores | `19:116` | `tokens.json > cor` |
| 02 · Tipografia | `19:203` | `tokens.json > texto` |
| 03 · Logo | `19:276` (componentes `4:2365` e `4:2396`) | `marca/*.svg` |
| 04 · Componentes | `19:340` | `css/componentes.css` |
| 05 · Grid e regras | `19:533` | `docs/design-system.md` |
| 07 · Componentes de apresentação | `19:611` | `css/componentes.css` |
| 09 · Liquid Glass | `19:762` | `tokens.json > vidro`, `css/vidro.css` |
| 10 · Apresentação | `19:858` (slide base `9:1678`) | `tokens.json > camadas`, `css/vidro.css` |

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
