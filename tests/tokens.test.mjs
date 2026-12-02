import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { carregarTokens, gerarTokensCss, gerarTipografiaCss } from '../scripts/tokens.mjs';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const ler = (p) => readFileSync(join(raiz, p), 'utf8');
const t = carregarTokens();

test('css/tokens.css e css/tipografia.css estão em dia com tokens.json', () => {
  assert.equal(ler('css/tokens.css'), gerarTokensCss(t), 'rode npm run tokens');
  assert.equal(ler('css/tipografia.css'), gerarTipografiaCss(t), 'rode npm run tokens');
});

test('todas as cores são hexadecimais de 6 dígitos', () => {
  const cores = [];
  for (const grupo of Object.values(t.cor)) {
    for (const [k, c] of Object.entries(grupo)) if (!k.startsWith('$')) cores.push([k, c.valor]);
  }
  for (const c of t.camadas.itens) cores.push(['camada', c.de], ['camada', c.para], ['camada', c.borda]);
  for (const [nome, v] of cores) assert.match(v, /^#[0-9A-F]{6}$/, `${nome}: ${v}`);
});

test('o roxo da marca é o mesmo nas três coleções', () => {
  assert.equal(t.cor.marca.roxo.valor, '#9300FF');
  assert.equal(t.cor.social.roxo.valor, t.cor.marca.roxo.valor);
  assert.equal(t.cor.roxo['500'].valor, t.cor.marca.roxo.valor);
});

test('cada estilo de texto usa uma família e um peso que o repositório entrega', () => {
  const fontes = ler('css/fontes.css');
  const familias = { titulo: 'Space Grotesk', corpo: 'Poppins', meta: 'Archivo' };
  const estilos = { ...t.texto };
  for (const escala of ['tela', 'a4']) {
    for (const [k, v] of Object.entries(t.adaptacoes[escala])) if (typeof v === 'object') estilos[`${escala}-${k}`] = v;
  }
  for (const [nome, s] of Object.entries(estilos)) {
    if (nome.startsWith('$')) continue;
    const familia = familias[s.fonte];
    assert.ok(familia, `${nome}: fonte "${s.fonte}" desconhecida`);
    const re = new RegExp(`font-family: '${familia}';\\s*font-style: normal;\\s*font-weight: ${s.peso};`);
    assert.match(fontes, re, `${nome}: ${familia} ${s.peso} não está em css/fontes.css`);
  }
});

test('o Figma tem 23 estilos de texto e todos estão aqui', () => {
  const n = Object.keys(t.texto).filter((k) => !k.startsWith('$')).length;
  assert.equal(n, t.$origem.estilos_de_texto);
  assert.equal(t.texto['apresentacao-meta'].caixa, undefined, 'o estilo nativo preserva a caixa digitada');
});

test('todo arquivo de fonte citado em css/fontes.css existe', () => {
  const fontes = ler('css/fontes.css');
  const arquivos = [...fontes.matchAll(/url\('\.\.\/(fontes\/[^']+)'\)/g)].map((m) => m[1]);
  assert.ok(arquivos.length >= 14);
  for (const a of arquivos) assert.ok(existsSync(join(raiz, a)), `falta ${a}`);
});

test('logo: as três versões têm o mesmo desenho e as cores certas', () => {
  const escuro = ler('marca/bnkr-sobre-escuro.svg');
  const claro = ler('marca/bnkr-sobre-claro.svg');
  const atual = ler('marca/bnkr-currentcolor.svg');
  const tracos = (s) => [...s.matchAll(/ d="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(tracos(escuro).length, 6);
  assert.deepEqual(tracos(claro), tracos(escuro));
  assert.deepEqual(tracos(atual), tracos(escuro));
  assert.equal((escuro.match(/fill="#9300FF"/g) || []).length, 2, 'o "n" e o traço são roxos');
  assert.equal((claro.match(/fill="#2E293B"/g) || []).length, 4, 'letras em grafite sobre claro');
  assert.equal((escuro.match(/fill="#FFFFFF"/g) || []).length, 4, 'letras brancas sobre escuro');
});

test('ícones: 35 SVGs válidos, sem <svg> aninhado e com traço 1,5', async () => {
  const { readdirSync } = await import('node:fs');
  const pasta = join(raiz, 'marca/icones');
  const arquivos = readdirSync(pasta).filter((f) => f.endsWith('.svg') && f !== 'sprite.svg');
  assert.equal(arquivos.length, 35);
  for (const f of arquivos) {
    const s = readFileSync(join(pasta, f), 'utf8');
    assert.equal((s.match(/<svg\b/g) || []).length, 1, `${f}: um único <svg>`);
    assert.equal((s.match(/<\/svg>/g) || []).length, 1, `${f}: <svg> fechado`);
    assert.doesNotMatch(s, /stroke-width="(?!1\.5")/, `${f}: traço 1,5`);
  }
  const sprite = readFileSync(join(pasta, 'sprite.svg'), 'utf8');
  assert.equal((sprite.match(/<symbol\b/g) || []).length, 35);
  assert.equal((sprite.match(/<svg\b/g) || []).length, 1, 'sprite sem <svg> dentro dos símbolos');
});

test('interface: toda variável da coleção "Bunker · Interface" do Figma existe no CSS com o mesmo nome', () => {
  const css = ['base', 'tokens', 'interface', 'site'].map((n) => ler(`css/${n}.css`)).join('\n');
  const vars = t.interface.variaveis;
  assert.equal(vars.length, 38);
  for (const v of vars) assert.match(css, new RegExp(`${v.css}:\\s`), `${v.figma} → ${v.css} não está definida no CSS`);
});

test('interface: valores espelhados batem com os tokens e o CSS', () => {
  const por = Object.fromEntries(t.interface.variaveis.map((v) => [v.css, v]));
  const est = t.adaptacoes.estado;
  assert.equal(por['--estado-positivo'].valor, est.positivo.escuro);
  assert.equal(por['--estado-atencao'].valor, est.atencao.escuro);
  assert.equal(por['--estado-negativo'].valor, est.negativo.escuro);
  assert.equal(por['--roxo-claro'].valor, t.cor.componentes['roxo-claro'].valor);
  assert.equal(por['--texto-apoio'].valor, t.cor.componentes.apoio.valor);
  assert.equal(por['--superficie'].valor, t.cor.social.tinta.valor);
  const ui = ler('css/interface.css');
  for (const [nome, px] of [['--ui-g', 48], ['--ui-m', 40], ['--ui-p', 32]]) {
    assert.equal(por[nome].valor, px);
    assert.match(ui, new RegExp(`${nome}: ${px}px;`));
  }
  // UI v2: os cantos e as cores da coleção batem com tokens.json > interface.v2
  for (const r of Object.values(t.interface.v2.raios)) assert.equal(por[r.css].valor, r.valor, r.css);
  for (const c of t.interface.v2.cores.filter((x) => por[x.css] && x.css !== '--ui-hover-vidro')) assert.equal(por[c.css].valor, c.valor, c.css);
  assert.equal(por['--ui-hover-vidro'].alfa, 0.08);
  assert.equal(por['--roxo-texto'].valor, t.cor.roxo['300'].valor);
  for (const [nome, alfa] of [['--veu', 0.72], ['--topo-site', 0.82], ['--ui-hover', 0.06], ['--ui-hover-linha', 0.03]]) {
    assert.equal(por[nome].alfa, alfa);
    assert.match(ui, new RegExp(`${nome}: rgb\\(\\d+ \\d+ \\d+ / ${alfa.toFixed(2)}\\)`));
  }
});

test('interface: estilos de texto do Figma só usam fontes e pesos que o repositório entrega', () => {
  const fontes = ler('css/fontes.css');
  const familias = { titulo: 'Space Grotesk', corpo: 'Poppins', meta: 'Archivo' };
  for (const [nome, [fonte, peso]] of Object.entries(t.interface.estilos_de_texto)) {
    const re = new RegExp(`font-family: '${familias[fonte]}';\\s*font-style: normal;\\s*font-weight: ${peso};`);
    assert.match(fontes, re, `${nome}: ${familias[fonte]} ${peso} não está em css/fontes.css`);
  }
});

test('docs: o mapa Figma ↔ código cita todas as seções da página 11', () => {
  const mapa = ler('docs/figma-componentes.md');
  for (const id of ['46:84', '46:88', '46:92', '46:96', '46:100', '46:104', '66:1043', '66:1047', '66:1051', '91:3558', '91:3978', '91:4309']) assert.ok(mapa.includes(id), id);
  const capturas = readdirSync(join(raiz, 'docs/referencias-figma'));
  for (const i of [2, 3, 4, 5, 7, 8, 10, 11, 12]) assert.ok(capturas.some((f) => f.startsWith(`11-${i}-`)), `captura da seção ${i}`);
});
