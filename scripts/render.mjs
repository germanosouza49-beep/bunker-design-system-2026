#!/usr/bin/env node
// Gera PDF ou PNG de uma página feita com o design system.
// Uso: node scripts/render.mjs <arquivo.html> [--saida pasta] [--png] [--pdf] [--largura 1440]
// O formato vem de <meta name="bunker-formato">:
//   a4     → PDF A4 (uma .folha por página), confere se algum conteúdo vazou da folha
//   painel → PNG da página inteira na largura indicada (padrão 1440); --pdf gera também um PDF
// Sempre espera as fontes carregarem e falha se alguma fonte da marca não carregar.

import { chromium } from 'playwright';
import { resolve, basename, extname, join, dirname } from 'node:path';
import { mkdirSync } from 'node:fs';
import { pathToFileURL, fileURLToPath } from 'node:url';

export const FONTES_DA_MARCA = [
  '300 16px "Space Grotesk"',
  '400 16px "Space Grotesk"',
  '400 16px "Poppins"',
  '500 16px "Poppins"',
  '300 16px "Archivo"',
  '400 16px "Archivo"',
];

export async function abrir(navegador, arquivo, { largura = 1440, altura = 900 } = {}) {
  const pagina = await navegador.newPage({ viewport: { width: largura, height: altura }, deviceScaleFactor: 2 });
  const erros = [];
  pagina.on('pageerror', (e) => erros.push(String(e)));
  pagina.on('console', (m) => { if (m.type() === 'error') erros.push(m.text()); });
  pagina.on('requestfailed', (r) => erros.push(`falhou ${r.url()}`));
  await pagina.goto(pathToFileURL(resolve(arquivo)).href, { waitUntil: 'load' });
  // Força o carregamento de cada fonte e confere.
  const faltando = await pagina.evaluate(async (fontes) => {
    await Promise.all(fontes.map((f) => document.fonts.load(f, 'Bunker ÁÇãõ 0123')));
    await document.fonts.ready;
    return fontes.filter((f) => !document.fonts.check(f, 'Bunker ÁÇãõ 0123'));
  }, FONTES_DA_MARCA);
  return { pagina, erros, faltando };
}

// Uma folha vaza quando o conteúdo passa da página ou desce até a faixa do rodapé
// (logo, site e número da página). Os filhos do .folha__corpo são medidos um a um.
export async function folhasQueVazam(pagina) {
  return pagina.evaluate(() =>
    [...document.querySelectorAll('.folha')]
      .map((f, i) => {
        const fora = f.scrollHeight > f.clientHeight + 1 || f.scrollWidth > f.clientWidth + 1;
        const rodape = f.querySelector(':scope > .folha__rodape');
        let invade = false;
        if (rodape) {
          const limite = rodape.getBoundingClientRect().top - 4;
          const conteudo = [...f.querySelectorAll(':scope > :not(.folha__rodape):not(.camadas)')]
            .flatMap((el) => (el.classList.contains('folha__corpo') ? [...el.children] : [el]));
          invade = conteudo.some((el) => el.getBoundingClientRect().bottom > limite);
        }
        return { folha: i + 1, vazou: fora || invade };
      })
      .filter((x) => x.vazou)
      .map((x) => x.folha)
  );
}

async function principal() {
  const args = process.argv.slice(2);
  const comValor = new Set(['--saida', '--largura']);
  const posicionais = args.filter((a, i) => !a.startsWith('--') && !comValor.has(args[i - 1]));
  const arquivo = posicionais[0];
  if (!arquivo) {
    console.error('Uso: node scripts/render.mjs <arquivo.html> [--saida pasta] [--png] [--pdf] [--largura 1440]');
    process.exit(2);
  }
  const valor = (flag, padrao) => { const i = args.indexOf(flag); return i >= 0 ? args[i + 1] : padrao; };
  const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
  const saida = resolve(valor('--saida', join(raiz, 'saida')));
  const largura = Number(valor('--largura', 1440));
  mkdirSync(saida, { recursive: true });
  const nome = basename(arquivo, extname(arquivo)) === 'index' ? basename(dirname(resolve(arquivo))) : basename(arquivo, extname(arquivo));

  const navegador = await chromium.launch();
  try {
    const { pagina, erros, faltando } = await abrir(navegador, arquivo, { largura });
    if (faltando.length) throw new Error(`Fontes que não carregaram: ${faltando.join(', ')}`);
    if (erros.length) throw new Error(`Erros na página:\n${erros.join('\n')}`);
    const formato = await pagina.evaluate(() => document.querySelector('meta[name="bunker-formato"]')?.content ?? 'painel');

    if (formato === 'a4') {
      const vazam = await folhasQueVazam(pagina);
      if (vazam.length) throw new Error(`Conteúdo vazando da folha: ${vazam.join(', ')}. Ajuste a composição; não reduza números, ressalvas ou período.`);
      const destino = join(saida, `${nome}.pdf`);
      await pagina.pdf({ path: destino, preferCSSPageSize: true, printBackground: true });
      console.log(destino);
      if (args.includes('--png')) {
        const folhas = await pagina.$$('.folha');
        for (const [i, f] of folhas.entries()) {
          const png = join(saida, `${nome}-${String(i + 1).padStart(2, '0')}.png`);
          await f.screenshot({ path: png });
          console.log(png);
        }
      }
    } else {
      const destino = join(saida, `${nome}-${largura}.png`);
      await pagina.screenshot({ path: destino, fullPage: true });
      console.log(destino);
      if (args.includes('--pdf')) {
        const altura = await pagina.evaluate(() => document.documentElement.scrollHeight);
        const pdf = join(saida, `${nome}.pdf`);
        await pagina.pdf({ path: pdf, width: `${largura}px`, height: `${altura}px`, printBackground: true });
        console.log(pdf);
      }
    }
  } finally {
    await navegador.close();
  }
}

const executadoDireto = process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1]);
if (executadoDireto) {
  principal().catch((e) => { console.error(e.message); process.exit(1); });
}
