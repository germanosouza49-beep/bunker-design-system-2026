// Regras da UI v2 (página 11 do Figma, revisão de 02/12/2026). Ver docs/interface.md#ui-v2.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { abrir } from '../scripts/render.mjs';
import { objetosSobreTexto } from './apoio.mjs';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const t = JSON.parse(readFileSync(join(raiz, 'tokens/tokens.json'), 'utf8'));
const ler = (arq) => readFileSync(join(raiz, arq), 'utf8');

const PAGINAS = {
  'painel de resultados': 'modelos/painel/index.html',
  'painel de campanhas': 'modelos/app/index.html',
  site: 'modelos/site/index.html',
  relatório: 'modelos/relatorio/relatorio.html',
  'guia de interface': 'interface.html',
};

let navegador;
before(async () => { navegador = await chromium.launch(); });
after(async () => { await navegador?.close(); });

async function abrirSemErros(arquivo, opcoes) {
  const r = await abrir(navegador, join(raiz, arquivo), opcoes);
  assert.deepEqual(r.faltando, [], 'fontes da marca carregadas');
  assert.deepEqual(r.erros, [], 'sem erros no console nem arquivos faltando');
  return r.pagina;
}

// ---------- Tokens ----------

const luminancia = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contraste = (a, b) => { const [x, y] = [luminancia(a), luminancia(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };

test('v2: Roxo/300 do texto passa no contraste sobre o preto e sobre a superfície', () => {
  const roxo = t.interface.v2.cores.find((c) => c.css === '--roxo-texto').valor;
  assert.equal(roxo, t.cor.roxo['300'].valor, 'o roxo do texto é o Roxo/300 da coleção de cores');
  assert.ok(contraste(roxo, '#000000') >= 6.4, `sobre preto: ${contraste(roxo, '#000000').toFixed(2)}`);
  assert.ok(contraste(roxo, '#0D0D0D') >= 4.5, `sobre a superfície: ${contraste(roxo, '#0D0D0D').toFixed(2)}`);
});

test('v2: cada canto e cor da v2 existe no CSS com o mesmo valor', () => {
  const css = ler('css/interface.css') + ler('css/tokens.css') + ler('css/base.css');
  for (const [nome, r] of Object.entries(t.interface.v2.raios)) {
    assert.match(css, new RegExp(`${r.css}:\\s*${r.valor}px`), `raio ${nome} (${r.css})`);
  }
  assert.match(css, /--primario-hover:\s*#A433FF/);
  assert.match(css, /--roxo-texto:\s*var\(--roxo-300\)/);
});

test('v2: os 8 objetos 3D da seção 12 estão em ilustracoes/objetos-3d', () => {
  for (const nome of t.interface.v2.objetos_3d) {
    const bytes = readFileSync(join(raiz, `ilustracoes/objetos-3d/${nome}.webp`));
    assert.ok(bytes.length > 10_000, `${nome}.webp`);
  }
});

// ---------- Páginas ----------

for (const [nome, arquivo] of Object.entries(PAGINAS)) {
  test(`v2 · ${nome}: nenhum texto em #9300FF (texto roxo é o Roxo/300)`, async () => {
    const pagina = await abrirSemErros(arquivo, { largura: 1440 });
    const roxo500 = await pagina.evaluate(() =>
      [...document.querySelectorAll('body *')]
        .filter((e) => [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()))
        .filter((e) => getComputedStyle(e).color === 'rgb(147, 0, 255)')
        .map((e) => `${e.tagName.toLowerCase()}.${e.className} "${e.textContent.trim().slice(0, 30)}"`));
    assert.deepEqual(roxo500, []);
    await pagina.close();
  });

  test(`v2 · ${nome}: tudo que se clica é cápsula`, async () => {
    const pagina = await abrirSemErros(arquivo, { largura: 1440 });
    const quadrados = await pagina.evaluate(() =>
      [...document.querySelectorAll('.botao, .botao-icone, .busca .entrada, .segmentado, .segmentado button, .status, .paginacao a, .paginacao button, .grafico__legenda button')]
        .filter((e) => { const r = e.getBoundingClientRect(); return r.width && r.height; })
        .filter((e) => {
          const raio = parseFloat(getComputedStyle(e).borderTopLeftRadius);
          return raio + 0.5 < e.getBoundingClientRect().height / 2;
        })
        .map((e) => `${e.className} "${e.textContent.trim().slice(0, 20)}"`));
    assert.deepEqual(quadrados, []);
    await pagina.close();
  });

  test(`v2 · ${nome}: tarja só no Hero e na Chamada final do site`, async () => {
    const pagina = await abrirSemErros(arquivo, { largura: 1440 });
    const foraDoLugar = await pagina.evaluate(() =>
      [...document.querySelectorAll('.tarja')]
        .filter((e) => !e.closest('.hero, .chamada-final'))
        .map((e) => e.textContent.trim()));
    assert.deepEqual(foraDoLugar, []);
    await pagina.close();
  });
}

test('v2: cantos dos contêineres no painel de campanhas', async () => {
  const pagina = await abrirSemErros(PAGINAS['painel de campanhas'], { largura: 1440 });
  const raios = await pagina.evaluate(() => {
    const raio = (sel) => { const e = document.querySelector(sel); return e ? parseFloat(getComputedStyle(e).borderTopLeftRadius) : null; };
    return {
      campo: raio('.campo .entrada'), alerta: raio('.alerta'), kpi: raio('.kpi'), tabela: raio('.tabela-app'),
      modal: raio('dialog.modal'), gaveta: raio('dialog.gaveta'), marcacao: raio('.marcacao input[type="checkbox"]'),
      lateral: raio('.lateral__item'),
    };
  });
  assert.deepEqual(raios, { campo: 12, alerta: 14, kpi: 20, tabela: 20, modal: 28, gaveta: 24, marcacao: 5, lateral: 10 });
  await pagina.close();
});

test('v2: vidro clear no contorno, na busca e no segmentado; roxo no primário', async () => {
  const pagina = await abrirSemErros(PAGINAS['painel de campanhas'], { largura: 1440 });
  const r = await pagina.evaluate(() => {
    const e = (sel) => getComputedStyle(document.querySelector(sel));
    const filtro = (sel) => { const s = e(sel); return (s.backdropFilter || s.webkitBackdropFilter || '').includes('blur'); };
    return {
      contorno: filtro('.botao--contorno'), busca: filtro('.busca .entrada'), segmentado: filtro('.segmentado'),
      primario: e('.botao:not(.botao--contorno):not(.botao--texto):not(.botao--perigo)').backgroundColor,
    };
  });
  assert.equal(r.contorno, true);
  assert.equal(r.busca, true);
  assert.equal(r.segmentado, true);
  assert.match(r.primario, /^rgba\(147, 0, 255, 0\.9/);
  await pagina.close();
});

test('v2: status é pílula com ponto e fundo tingido, sem contorno', async () => {
  const pagina = await abrirSemErros(PAGINAS['painel de resultados'], { largura: 1440 });
  const ruins = await pagina.evaluate(() =>
    [...document.querySelectorAll('.status')].filter((e) => {
      const s = getComputedStyle(e);
      const ponto = getComputedStyle(e, '::before');
      return parseFloat(s.borderTopWidth) > 0 || s.backgroundColor === 'rgba(0, 0, 0, 0)' || ponto.width !== '6px';
    }).map((e) => e.textContent.trim()));
  assert.deepEqual(ruins, []);
  await pagina.close();
});

test('v2: no guia, objetos 3D nunca atrás de texto e somem no tema claro', async () => {
  const pagina = await abrirSemErros(PAGINAS['guia de interface'], { largura: 1440, altura: 900 });
  const { problemas, visiveis } = await objetosSobreTexto(pagina);
  assert.ok(visiveis >= 8, `${visiveis} objetos visíveis`);
  assert.deepEqual(problemas, []);
  const claro = await pagina.evaluate(() => {
    const img = document.createElement('img');
    img.className = 'objeto-3d'; img.src = 'ilustracoes/objetos-3d/ima.webp';
    document.querySelector('[data-tema="claro"]').appendChild(img);
    return getComputedStyle(img).display;
  });
  assert.equal(claro, 'none');
  await pagina.close();
});

test('v2: na Faixa com Camadas, as camadas nunca passam por trás do título', async () => {
  for (const largura of [390, 768, 1024, 1440]) {
    const pagina = await abrirSemErros(PAGINAS['guia de interface'], { largura, altura: 900 });
    const r = await pagina.evaluate(() => {
      const faixa = document.querySelector('.cartao-camadas--faixa');
      faixa.scrollIntoView({ block: 'center' });
      const estilo = document.createElement('style');
      estilo.textContent = '.camadas, .camadas > i { pointer-events: auto !important; }';
      document.head.appendChild(estilo);
      const problemas = [];
      for (const el of faixa.querySelectorAll('.cartao-camadas__texto > *')) {
        const b = el.getBoundingClientRect();
        for (let i = 0; i <= 8; i++) for (let j = 0; j <= 2; j++) {
          const x = b.left + (b.width * i) / 8; const y = b.top + (b.height * j) / 2;
          if (document.elementsFromPoint(x, y).some((e) => e.matches('.camadas > i'))) { problemas.push(el.textContent.trim()); i = 9; break; }
        }
      }
      const p = faixa.querySelector('.cartao-camadas__painel').getBoundingClientRect();
      const visiveis = document.elementsFromPoint(p.right - 4, p.top + 4).some((e) => e.matches('.camadas > i'))
        || document.elementsFromPoint(p.left + p.width / 2, p.top + 2).some((e) => e.matches('.camadas > i'));
      return { problemas, visiveis, sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth };
    });
    assert.deepEqual(r.problemas, [], `largura ${largura}`);
    assert.ok(r.visiveis, `largura ${largura}: as camadas deveriam aparecer atrás do painel de vidro`);
    assert.ok(r.sw <= r.cw, `largura ${largura}: sem rolagem lateral`);
    await pagina.close();
  }
});
