import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { abrir } from '../scripts/render.mjs';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const APP = join(raiz, 'modelos/app/index.html');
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

for (const [nome, arquivo] of [['modelo de painel (app)', APP], ['guia de interface', GUIA_UI]]) {
  test(`${nome}: sem rolagem lateral de 320 a 1920 px`, async () => {
    for (const largura of [320, 390, 768, 1024, 1440, 1920]) {
      const pagina = await abrirSemErros(arquivo, { largura });
      const { sw, cw } = await pagina.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }));
      assert.ok(sw <= cw, `largura ${largura}: ${sw}px para ${cw}px`);
      await pagina.close();
    }
  });

  test(`${nome}: nenhum texto visível abaixo de 12 px`, async () => {
    const pagina = await abrirSemErros(arquivo, { largura: 1440 });
    const pequenos = await pagina.evaluate(() =>
      [...document.querySelectorAll('body *:not(svg):not(svg *)')]
        .filter((e) => !e.closest('.visualmente-oculto, [hidden], dialog:not([open])'))
        .filter((e) => [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()))
        .filter((e) => parseFloat(getComputedStyle(e).fontSize) < 12)
        .map((e) => `${e.className} ${getComputedStyle(e).fontSize}`));
    assert.deepEqual(pequenos, []);
    await pagina.close();
  });

  test(`${nome}: todo campo e todo botão têm nome acessível`, async () => {
    const pagina = await abrirSemErros(arquivo, { largura: 1440 });
    const semNome = await pagina.evaluate(() => {
      const nome = (el) => {
        if (el.getAttribute('aria-label')) return el.getAttribute('aria-label');
        const ref = el.getAttribute('aria-labelledby');
        if (ref) return ref.split(' ').map((id) => document.getElementById(id)?.textContent).join(' ').trim();
        if (el.labels && el.labels.length) return [...el.labels].map((l) => l.textContent).join(' ').trim();
        return el.textContent.trim();
      };
      return [...document.querySelectorAll('input:not([type="hidden"]), select, textarea, button, a[href], summary')]
        .filter((el) => !nome(el))
        .map((el) => el.outerHTML.slice(0, 90));
    });
    assert.deepEqual(semNome, []);
    await pagina.close();
  });
}

test('app: abas mudam com clique e com as setas do teclado', async () => {
  const pagina = await abrirSemErros(APP, { largura: 1440 });
  await pagina.click('#aba-criativos');
  assert.equal(await pagina.isVisible('#painel-criativos'), true);
  assert.equal(await pagina.isVisible('#painel-campanhas'), false);
  await pagina.focus('#aba-criativos');
  await pagina.keyboard.press('ArrowRight');
  assert.equal(await pagina.getAttribute('#aba-publicos', 'aria-selected'), 'true');
  assert.equal(await pagina.evaluate(() => document.activeElement.id), 'aba-publicos');
  await pagina.close();
});

test('app: ordenar a tabela por leads e por custo por lead', async () => {
  const pagina = await abrirSemErros(APP, { largura: 1440 });
  const primeira = (col) => pagina.evaluate((c) => document.querySelector('.tabela--app tbody tr').cells[c].textContent.trim(), col);
  await pagina.click('th:nth-child(5) button'); // Leads: estava decrescente, vira crescente
  assert.equal(await pagina.getAttribute('th:nth-child(5)', 'aria-sort'), 'ascending');
  assert.equal(await primeira(4), '56');
  await pagina.click('th:nth-child(6) button'); // Custo por lead crescente
  assert.equal(await primeira(5), 'R$ 32,50');
  assert.equal(await pagina.getAttribute('th:nth-child(5)', 'aria-sort'), 'none');
  await pagina.click('th:nth-child(2) button'); // Campanha, ordem alfabética
  assert.match(await primeira(1), /^Interesses amplos/);
  await pagina.close();
});

test('app: selecionar linhas mostra a barra de ações e marca a linha', async () => {
  const pagina = await abrirSemErros(APP, { largura: 1440 });
  assert.equal(await pagina.isVisible('.tabela-app__acoes'), false);
  await pagina.check('tbody tr:nth-child(2) input');
  assert.equal(await pagina.isVisible('.tabela-app__acoes'), true);
  assert.equal(await pagina.textContent('[data-contador-selecao]'), '1 selecionada');
  assert.equal(await pagina.getAttribute('tbody tr:nth-child(2)', 'aria-selected'), 'true');
  assert.equal(await pagina.evaluate(() => document.querySelector('thead input').indeterminate), true);
  await pagina.check('thead input');
  assert.equal(await pagina.textContent('[data-contador-selecao]'), '4 selecionadas');
  await pagina.close();
});

test('app: painel lateral e modal abrem e fecham; aviso aparece', async () => {
  const pagina = await abrirSemErros(APP, { largura: 1440 });
  await pagina.click('[data-abrir="#nova-campanha"]');
  assert.equal(await pagina.evaluate(() => document.getElementById('nova-campanha').open), true);
  await pagina.click('#nova-campanha .gaveta__topo [data-fechar]');
  assert.equal(await pagina.evaluate(() => document.getElementById('nova-campanha').open), false);
  await pagina.check('tbody tr:nth-child(1) input');
  await pagina.click('.tabela-app__acoes [data-abrir]');
  assert.equal(await pagina.evaluate(() => document.getElementById('confirmar-pausa').open), true);
  await pagina.click('#confirmar-pausa .botao--perigo');
  assert.equal(await pagina.evaluate(() => document.getElementById('confirmar-pausa').open), false);
  await pagina.waitForSelector('.aviso');
  assert.match(await pagina.textContent('.aviso'), /Campanhas pausadas/);
  assert.equal(await pagina.evaluate(() => !!document.querySelector('.aviso use') && !!document.getElementById('i-sucesso')), true, 'ícone do aviso existe');
  await pagina.close();
});

test('app: no celular, o menu abre a barra lateral e Esc fecha', async () => {
  const pagina = await abrirSemErros(APP, { largura: 390 });
  assert.equal(await pagina.isVisible('.app__lateral'), false);
  await pagina.click('[data-alternar-menu]');
  await pagina.waitForTimeout(250);
  assert.equal(await pagina.isVisible('.app__lateral'), true);
  assert.equal(await pagina.getAttribute('[data-alternar-menu]', 'aria-expanded'), 'true');
  await pagina.keyboard.press('Escape');
  await pagina.waitForTimeout(250);
  assert.equal(await pagina.isVisible('.app__lateral'), false);
  await pagina.close();
});

test('interface: contraste de estados, placeholder e status nos três temas', async () => {
  const pagina = await abrirSemErros(GUIA_UI, { largura: 1024 });
  const r = await pagina.evaluate(() => {
    const lum = (hex) => {
      const c = hex.replace('#', '').match(/../g).map((h) => parseInt(h, 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
      return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
    };
    const k = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
    const saida = {};
    for (const tema of ['escuro', 'claro', 'papel']) {
      const d = document.createElement('div');
      d.setAttribute('data-tema', tema);
      document.body.appendChild(d);
      const v = (n) => getComputedStyle(d).getPropertyValue(n).trim().toUpperCase();
      saida[tema] = {
        'placeholder na superfície': k(v('--texto-secundario'), v('--superficie')),
        'texto na superfície': k(v('--texto'), v('--superficie')),
        'erro na superfície': k(v('--estado-negativo'), v('--superficie')),
        'status positivo (texto)': k(v('--estado-positivo'), v('--fundo')),
        'status atenção (texto)': k(v('--estado-atencao'), v('--fundo')),
        'status negativo (texto)': k(v('--estado-negativo'), v('--fundo')),
        'botão texto (roxo de texto)': k(v('--destaque-texto'), v('--fundo')),
      };
      d.remove();
    }
    return saida;
  });
  for (const [tema, pares] of Object.entries(r)) {
    for (const [par, valor] of Object.entries(pares)) assert.ok(valor >= 4.5, `${tema} · ${par}: ${valor.toFixed(2)}`);
  }
  await pagina.close();
});
