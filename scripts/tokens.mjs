#!/usr/bin/env node
// Gera css/tokens.css e css/tipografia.css a partir de tokens/tokens.json.
// Uso: node scripts/tokens.mjs           (grava os arquivos)
//      node scripts/tokens.mjs --checar  (só confere se os arquivos estão em dia; sai com erro se não)

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const AVISO = '/* Gerado por scripts/tokens.mjs a partir de tokens/tokens.json. Não edite à mão. */';

const familias = {
  titulo: "'Space Grotesk', 'Helvetica Neue', Arial, sans-serif",
  corpo: "'Poppins', 'Helvetica Neue', Arial, sans-serif",
  meta: "'Archivo', 'Helvetica Neue', Arial, sans-serif",
};

const ehNota = (k) => k.startsWith('$');
const px = (v) => (typeof v === 'number' ? `${v}px` : v);
const em = (v) => (v === 0 ? 'normal' : `${v}em`);

function hexParaRgb(hex) {
  const h = hex.replace('#', '');
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)).join(' ');
}

export function gerarTokensCss(t) {
  const l = [AVISO, ':root {'];
  l.push('  /* Cores · coleção "Bunker · Cores" */');
  for (const grupo of ['marca', 'social']) {
    for (const [nome, c] of Object.entries(t.cor[grupo])) {
      if (ehNota(nome)) continue;
      l.push(`  --${grupo}-${nome}: ${c.valor}; /* ${c.uso} */`);
    }
  }
  for (const [nome, c] of Object.entries(t.cor.roxo)) l.push(`  --roxo-${nome}: ${c.valor}; /* ${c.uso} */`);
  l.push('  /* Cores dos componentes (fora da coleção) */');
  for (const [nome, c] of Object.entries(t.cor.componentes)) {
    if (ehNota(nome)) continue;
    l.push(`  --${nome}: ${c.valor}; /* ${c.uso} */`);
  }
  l.push('  /* Canais RGB, para transparência: rgb(var(--roxo-500-rgb) / 0.2) */');
  l.push(`  --roxo-500-rgb: ${hexParaRgb(t.cor.roxo['500'].valor)};`);

  l.push('', '  /* Medidas · coleção "Bunker · Medidas" (px do formato de origem) */');
  for (const [k, v] of Object.entries(t.medida.margem)) l.push(`  --margem-${k}: ${px(v)};`);
  for (const [k, v] of Object.entries(t.medida['area-segura'])) l.push(`  --area-segura-${k}: ${px(v)};`);
  for (const [k, v] of Object.entries(t.medida.espaco)) l.push(`  --espaco-${k}: ${px(v)};`);
  l.push(`  --fio: ${px(t.medida.fio)};`);
  l.push(`  --raio-pilula: ${px(t.medida['raio-pilula'])};`);

  l.push('', '  /* Vidro (receita do kit Apple) */');
  for (const [k, v] of Object.entries(t.vidro.raio)) l.push(`  --vidro-raio-${k}: ${px(v)};`);
  l.push(`  --vidro-escurecer: ${t.vidro.escurecer};`);
  l.push(`  --vidro-escurecer-pilula: ${t.vidro['escurecer-pilula']};`);
  l.push(`  --vidro-frost-pequeno: ${px(t.vidro.frost.pequeno)};`);
  l.push(`  --vidro-frost-grande: ${px(t.vidro.frost.grande)};`);
  l.push(`  --vidro-divisoria: ${t.vidro.divisoria};`);

  l.push('', '  /* Fontes */');
  for (const [k, fam] of Object.entries(t.fonte)) l.push(`  --fonte-${k}: ${familias[k] ?? `'${fam}', sans-serif`};`);

  l.push('}', '');
  l.push('/* Estados (adaptação, fora do Figma). Repetidos por tema para funcionar também em tema aninhado. */');
  l.push(':root, [data-tema="escuro"] {');
  for (const [k, v] of Object.entries(t.adaptacoes.estado)) {
    if (ehNota(k)) continue;
    l.push(`  --estado-${k}: ${v.escuro};`);
  }
  l.push('}', '');
  l.push('[data-tema="claro"], [data-tema="papel"] {');
  for (const [k, v] of Object.entries(t.adaptacoes.estado)) {
    if (ehNota(k)) continue;
    l.push(`  --estado-${k}: ${v.claro};`);
  }
  l.push('}', '');

  l.push('/* Fundo Camadas: uma variável por camada */');
  l.push(':root {');
  t.camadas.itens.forEach((c, i) => {
    l.push(`  --camada-${i + 1}-de: ${c.de}; --camada-${i + 1}-para: ${c.para}; --camada-${i + 1}-borda: ${c.borda};`);
  });
  l.push('}', '');
  return l.join('\n');
}

function regraTexto(seletor, s) {
  const caixa = s.caixa === 'alta' ? '\n  text-transform: uppercase;' : '';
  return `${seletor} {
  font-family: var(--fonte-${s.fonte});
  font-weight: ${s.peso};
  font-size: ${px(s.tamanho)};
  line-height: ${s.entrelinha};
  letter-spacing: ${em(s.tracking)};${caixa}
}`;
}

export function gerarTipografiaCss(t) {
  const l = [AVISO, '', '/* Estilos de texto do Figma, nos px do formato de origem (carrossel e story 1080, slide 1920). */'];
  for (const [nome, s] of Object.entries(t.texto)) {
    if (ehNota(nome)) continue;
    l.push(regraTexto(`.txt-${nome}`, s));
  }
  l.push('', '/* Adaptações (fora do Figma): escala de tela para painéis. */');
  for (const [nome, s] of Object.entries(t.adaptacoes.tela)) {
    if (ehNota(nome) || typeof s !== 'object') continue;
    l.push(regraTexto(`.txt-tela-${nome}`, s));
  }
  l.push('', '/* Adaptações (fora do Figma): escala A4 para relatórios. */');
  for (const [nome, s] of Object.entries(t.adaptacoes.a4)) {
    if (ehNota(nome) || typeof s !== 'object') continue;
    l.push(regraTexto(`.txt-a4-${nome}`, s));
  }
  l.push('');
  return l.join('\n');
}

export function carregarTokens() {
  return JSON.parse(readFileSync(join(raiz, 'tokens/tokens.json'), 'utf8'));
}

const executadoDireto = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1];
if (executadoDireto) {
  const t = carregarTokens();
  const saidas = {
    'css/tokens.css': gerarTokensCss(t),
    'css/tipografia.css': gerarTipografiaCss(t),
  };
  const checar = process.argv.includes('--checar');
  let desatualizado = false;
  for (const [arq, conteudo] of Object.entries(saidas)) {
    const caminho = join(raiz, arq);
    if (checar) {
      let atual = '';
      try { atual = readFileSync(caminho, 'utf8'); } catch {}
      if (atual !== conteudo) { console.error(`${arq} está desatualizado. Rode: npm run tokens`); desatualizado = true; }
    } else {
      writeFileSync(caminho, conteudo);
      console.log(`gravado ${arq}`);
    }
  }
  if (desatualizado) process.exit(1);
}
