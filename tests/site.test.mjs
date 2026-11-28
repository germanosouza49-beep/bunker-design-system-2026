import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { abrir } from '../scripts/render.mjs';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = join(raiz, 'modelos/site/index.html');
const GUIA_UI = join(raiz, 'interface.html');

let navegador;
before(async () => { navegador = await chromium.launch(); });
after(async () => { await navegador?.close(); });

async function abrirSemErros(arquivo, opcoes) {
  const r = await abrir(navegador, arquivo, opcoes);
  assert.deepEqual(r.faltando, [], 'fontes da marca carregadas');
  assert.deepEqual(r.erros, [], 'sem erros no console nem arquivos faltando');
  return r.pagina;
}

test('site: sem rolagem lateral de 320 a 1920 px', async () => {
  for (const largura of [320, 390, 768, 1024, 1440, 1920]) {
    const pagina = await abrirSemErros(SITE, { largura });
    const { sw, cw } = await pagina.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }));
    assert.ok(sw <= cw, `largura ${largura}: ${sw}px para ${cw}px`);
    await pagina.close();
  }
});

test('site: nenhum texto visível abaixo de 12 px e todo controle com nome', async () => {
  const pagina = await abrirSemErros(SITE, { largura: 1440 });
  const r = await pagina.evaluate(() => {
    const pequenos = [...document.querySelectorAll('body *:not(svg):not(svg *)')]
      .filter((e) => !e.closest('.visualmente-oculto, [hidden], dialog:not([open])'))
      .filter((e) => [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()))
      .filter((e) => parseFloat(getComputedStyle(e).fontSize) < 12)
      .map((e) => `${e.className} ${getComputedStyle(e).fontSize}`);
    const nome = (el) => el.getAttribute('aria-label') || (el.labels && [...el.labels].map((l) => l.textContent).join(' ').trim()) || el.textContent.trim() || el.querySelector('img[alt]')?.alt;
    const semNome = [...document.querySelectorAll('input:not([type="hidden"]), select, textarea, button, a[href], summary')].filter((el) => !nome(el)).map((el) => el.outerHTML.slice(0, 80));
    return { pequenos, semNome };
  });
  assert.deepEqual(r.pequenos, []);
  assert.deepEqual(r.semNome, []);
  await pagina.close();
});

test('site: camadas do hero aparecem e nunca ficam atrás do texto', async () => {
  for (const largura of [880, 1024, 1280, 1440, 1920]) {
    const pagina = await abrirSemErros(SITE, { largura, altura: 1000 });
    const r = await pagina.evaluate(() => {
      const estilo = document.createElement('style');
      estilo.textContent = '.camadas, .camadas > i { pointer-events: auto !important; } .site-topo { pointer-events: none !important; }';
      document.head.appendChild(estilo);
      const problemas = [];
      for (const el of document.querySelectorAll('.hero__texto > *, .hero__texto .botao')) {
        const b = el.getBoundingClientRect();
        for (let i = 0; i <= 8; i++) for (let j = 0; j <= 2; j++) {
          const x = b.left + (b.width * i) / 8; const y = b.top + (b.height * j) / 2;
          if (x < innerWidth && y < innerHeight && document.elementsFromPoint(x, y).some((e) => e.matches('.camadas > i'))) { problemas.push(el.className || el.tagName); i = 9; break; }
        }
      }
      const h = document.querySelector('.hero').getBoundingClientRect();
      let visiveis = false;
      for (let i = 1; i < 20 && !visiveis; i++) for (let j = 1; j < 10 && !visiveis; j++) {
        if (document.elementsFromPoint(h.left + (h.width * i) / 20, h.top + (h.height * j) / 10).some((e) => e.matches('.camadas > i'))) visiveis = true;
      }
      return { problemas, visiveis };
    });
    assert.ok(r.visiveis, `largura ${largura}: camadas deveriam aparecer`);
    assert.deepEqual(r.problemas, [], `largura ${largura}`);
    await pagina.close();
  }
});

test('site: menu do celular abre e as perguntas abrem e fecham', async () => {
  const pagina = await abrirSemErros(SITE, { largura: 390 });
  assert.equal(await pagina.isVisible('#nav-site'), false);
  await pagina.click('.site-topo__abrir');
  assert.equal(await pagina.isVisible('#nav-site'), true);
  assert.equal(await pagina.getAttribute('.site-topo__abrir', 'aria-expanded'), 'true');
  const segunda = '.pergunta:nth-child(2)';
  assert.equal(await pagina.evaluate((s) => document.querySelector(s).open, segunda), false);
  await pagina.click(`${segunda} summary`);
  assert.equal(await pagina.evaluate((s) => document.querySelector(s).open, segunda), true);
  await pagina.close();
});

test('calendário: escolhe uma data no site e um intervalo no guia', async () => {
  const site = await abrirSemErros(SITE, { largura: 1440 });
  await site.click('#d-data');
  assert.equal(await site.isVisible('.calendario'), true);
  await site.click('.calendario [aria-label="Próximo mês"]');
  assert.equal(await site.isVisible('.calendario'), true, 'trocar de mês não fecha o calendário');
  assert.match(await site.textContent('.calendario__mes'), /dezembro de 2026/);
  await site.click('.calendario__dia[aria-label="15 de dezembro de 2026"]');
  assert.equal(await site.inputValue('#d-data'), '15/12/2026');
  assert.equal(await site.isVisible('.calendario'), false);
  await site.close();

  const guia = await abrirSemErros(GUIA_UI, { largura: 1440 });
  await guia.click('#g-periodo');
  await guia.click('.calendario__dia[aria-label="3 de novembro de 2026"]');
  await guia.click('.calendario__dia[aria-label="10 de novembro de 2026"]');
  assert.equal(await guia.inputValue('#g-periodo'), '03/11/2026 – 10/11/2026');
  await guia.click('#g-periodo');
  assert.equal(await guia.locator('.calendario__dia[data-no-intervalo]').count(), 6);
  await guia.keyboard.press('Escape');
  await guia.close();
});

test('envio de arquivo lista os arquivos escolhidos', async () => {
  const pagina = await abrirSemErros(SITE, { largura: 1440 });
  await pagina.setInputFiles('#d-arquivo', [{ name: 'cardapio.pdf', mimeType: 'application/pdf', buffer: Buffer.alloc(2048) }]);
  assert.match(await pagina.textContent('.arquivos'), /cardapio\.pdf.*2 KB/);
  await pagina.close();
});

test('gráfico: a legenda esconde e mostra a série', async () => {
  const pagina = await abrirSemErros(GUIA_UI, { largura: 1440 });
  const visivel = () => pagina.isVisible('[data-serie="out"] path >> nth=0');
  assert.equal(await visivel(), true);
  await pagina.click('[data-alterna-serie="out"]');
  assert.equal(await pagina.getAttribute('[data-alterna-serie="out"]', 'aria-pressed'), 'false');
  assert.equal(await visivel(), false);
  await pagina.click('[data-alterna-serie="out"]');
  assert.equal(await visivel(), true);
  await pagina.close();
});
