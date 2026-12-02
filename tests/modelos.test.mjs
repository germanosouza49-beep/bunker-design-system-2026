import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { abrir, folhasQueVazam } from '../scripts/render.mjs';
import { objetosSobreTexto } from './apoio.mjs';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const PAINEL = join(raiz, 'modelos/painel/index.html');
const RELATORIO = join(raiz, 'modelos/relatorio/relatorio.html');
const GUIA = join(raiz, 'index.html');

let navegador;
before(async () => { navegador = await chromium.launch(); });
after(async () => { await navegador?.close(); });

async function abrirSemErros(arquivo, opcoes) {
  const r = await abrir(navegador, arquivo, opcoes);
  assert.deepEqual(r.faltando, [], 'fontes da marca carregadas');
  assert.deepEqual(r.erros, [], 'sem erros no console nem arquivos faltando');
  return r.pagina;
}

// Liga o hit-test nas camadas e confere, ponto a ponto, que nenhum texto ou logo fica sobre elas.
// Devolve também se as camadas aparecem (controle positivo: sem isso o teste passaria com camadas sumidas).
async function textosSobreCamadas(pagina, seletorTextos, seletorArea) {
  return pagina.evaluate(([sel, area]) => {
    const estilo = document.createElement('style');
    estilo.textContent = '.camadas, .camadas > i { pointer-events: auto !important; }';
    document.head.appendChild(estilo);
    const problemas = [];
    for (const el of document.querySelectorAll(sel)) {
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) continue;
      for (let i = 0; i <= 6; i++) {
        for (let j = 0; j <= 2; j++) {
          const x = r.left + (r.width * i) / 6;
          const y = r.top + (r.height * j) / 2;
          if (x < 0 || y < 0 || x >= innerWidth || y >= innerHeight) continue;
          if (document.elementsFromPoint(x, y).some((e) => e.matches('.camadas > i'))) {
            problemas.push(`${el.tagName.toLowerCase()} "${(el.textContent || el.getAttribute('alt') || '').trim().slice(0, 30)}"`);
            i = 7; break;
          }
        }
      }
    }
    let visiveis = false;
    const a = document.querySelector(area)?.getBoundingClientRect();
    if (a) {
      for (let i = 1; i < 20 && !visiveis; i++) {
        for (let j = 1; j < 10 && !visiveis; j++) {
          const x = a.left + (a.width * i) / 20, y = a.top + (a.height * j) / 10;
          if (x < innerWidth && y < innerHeight && document.elementsFromPoint(x, y).some((e) => e.matches('.camadas > i'))) visiveis = true;
        }
      }
    }
    estilo.remove();
    return { problemas, visiveis };
  }, [seletorTextos, seletorArea]);
}

test('painel: sem rolagem lateral de 320 a 1920 px', async () => {
  for (const largura of [320, 390, 768, 1024, 1440, 1920]) {
    const pagina = await abrirSemErros(PAINEL, { largura });
    const { sw, cw } = await pagina.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }));
    assert.ok(sw <= cw, `largura ${largura}: página com ${sw}px para ${cw}px de tela`);
    await pagina.close();
  }
});

test('painel: nenhum texto abaixo de 12 px', async () => {
  const pagina = await abrirSemErros(PAINEL, { largura: 1440 });
  const pequenos = await pagina.evaluate(() =>
    [...document.querySelectorAll('body *:not(svg):not(svg *)')]
      .filter((e) => [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()))
      .filter((e) => parseFloat(getComputedStyle(e).fontSize) < 12)
      .map((e) => `${e.className} ${getComputedStyle(e).fontSize}`));
  assert.deepEqual(pequenos, []);
  await pagina.close();
});

test('painel (v2): objeto 3D aparece ao lado do título e nunca fica atrás de texto', async () => {
  for (const largura of [880, 1024, 1280, 1440, 1920]) {
    const pagina = await abrirSemErros(PAINEL, { largura });
    const { problemas, visiveis } = await objetosSobreTexto(pagina);
    assert.ok(visiveis >= 1, `largura ${largura}: o objeto 3D deveria aparecer`);
    assert.deepEqual(problemas, [], `largura ${largura}`);
    await pagina.close();
  }
});

test('painel (v2): Camadas só dentro de um Cartão com Camadas, sem passar pelo texto de fora do vidro', async () => {
  for (const largura of [390, 1024, 1440]) {
    const pagina = await abrirSemErros(PAINEL, { largura });
    const r = await pagina.evaluate(() => ({
      cartoes: document.querySelectorAll('.cartao-camadas').length,
      soltas: [...document.querySelectorAll('.camadas')].filter((c) => !c.closest('.cartao-camadas')).length,
    }));
    assert.equal(r.cartoes, 1, `largura ${largura}`);
    assert.equal(r.soltas, 0, `largura ${largura}: Camadas inteiras só no Hero do site`);
    const { problemas, visiveis } = await textosSobreCamadas(pagina, '.painel__abertura *, .kpi *, .secao, .fonte-dado', '.cartao-camadas');
    assert.ok(visiveis, `largura ${largura}: as camadas do cartão deveriam aparecer`);
    assert.deepEqual(problemas, [], `largura ${largura}`);
    await pagina.close();
  }
});

test('painel: no máximo dois elementos de vidro na tela', async () => {
  const pagina = await abrirSemErros(PAINEL, { largura: 1440 });
  const n = await pagina.evaluate(() => document.querySelectorAll('.vidro').length);
  assert.ok(n <= 2, `${n} elementos de vidro`);
  await pagina.close();
});

test('relatório: cinco folhas A4, nada vazando, PDF com cinco páginas', async () => {
  const pagina = await abrirSemErros(RELATORIO, { largura: 900 });
  assert.equal(await pagina.evaluate(() => document.querySelectorAll('.folha').length), 5);
  assert.deepEqual(await folhasQueVazam(pagina), []);
  const pdf = await pagina.pdf({ preferCSSPageSize: true, printBackground: true });
  const paginas = (pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
  assert.equal(paginas, 5);
  await pagina.close();
});

test('relatório: nenhum texto abaixo de 10 px', async () => {
  const pagina = await abrirSemErros(RELATORIO, { largura: 900 });
  const pequenos = await pagina.evaluate(() =>
    [...document.querySelectorAll('.folha *')]
      .filter((e) => [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()))
      .filter((e) => parseFloat(getComputedStyle(e).fontSize) < 10)
      .map((e) => `${e.className} ${getComputedStyle(e).fontSize}`));
  assert.deepEqual(pequenos, []);
  await pagina.close();
});

test('relatório (v2): objetos 3D aparecem, nunca atrás de texto, e só nas folhas pretas', async () => {
  const pagina = await abrirSemErros(RELATORIO, { largura: 900, altura: 6000 });
  const { problemas, visiveis } = await objetosSobreTexto(pagina);
  assert.equal(visiveis, 3, 'foguete na capa, alvo no resumo e avião nas decisões');
  assert.deepEqual(problemas, []);
  const claros = await pagina.evaluate(() => document.querySelectorAll('[data-tema="claro"] .objeto-3d, [data-tema="papel"] .objeto-3d').length);
  assert.equal(claros, 0);
  await pagina.close();
});

test('guia vivo abre sem erros', async () => {
  const pagina = await abrirSemErros(GUIA, { largura: 1440 });
  const { sw, cw } = await pagina.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }));
  assert.ok(sw <= cw);
  const vidros = await pagina.locator('.guia-palco .vidro').count();
  assert.ok(vidros > 0 && vidros <= 2, 'o palco deve demonstrar até dois controles de vidro');
  await pagina.close();
});

test('contraste: textos e destaques passam em todos os temas', async () => {
  const pagina = await navegador.newPage();
  await pagina.goto(new URL('file://' + GUIA).href);
  const r = await pagina.evaluate(() => {
    const lum = (hex) => {
      const c = hex.replace('#', '').match(/../g).map((h) => parseInt(h, 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
      return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
    };
    const contraste = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
    const saida = {};
    for (const tema of ['escuro', 'claro', 'papel']) {
      const d = document.createElement('div');
      d.setAttribute('data-tema', tema);
      document.body.appendChild(d);
      const v = (n) => getComputedStyle(d).getPropertyValue(n).trim().toUpperCase();
      const fundo = v('--fundo');
      saida[tema] = {
        texto: contraste(v('--texto'), fundo),
        'texto-apoio': contraste(v('--texto-apoio'), fundo),
        'texto-secundario': contraste(v('--texto-secundario'), fundo),
        'destaque-texto': contraste(v('--destaque-texto'), fundo),
        'destaque (texto grande e fios)': contraste(v('--destaque'), fundo),
        'branco sobre roxo': contraste(v('--sobre-destaque'), v('--destaque')),
        'estado positivo (sinal)': contraste(v('--estado-positivo'), fundo),
        'estado atenção (sinal)': contraste(v('--estado-atencao'), fundo),
        'estado negativo (sinal)': contraste(v('--estado-negativo'), fundo),
      };
      d.remove();
    }
    return saida;
  });
  for (const [tema, pares] of Object.entries(r)) {
    for (const [par, valor] of Object.entries(pares)) {
      const minimo = par.startsWith('destaque (') || par.endsWith('(sinal)') ? 3 : 4.5;
      assert.ok(valor >= minimo, `${tema} · ${par}: ${valor.toFixed(2)} (mínimo ${minimo})`);
    }
  }
  await pagina.close();
});
