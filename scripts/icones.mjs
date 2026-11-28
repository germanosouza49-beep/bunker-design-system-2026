#!/usr/bin/env node
// Gera js/icones.js a partir de marca/icones/sprite.svg. O script injeta os ícones na página,
// para <svg class="icone"><use href="#i-busca"/></svg> funcionar também aberto do disco (file://).
// Uso: node scripts/icones.mjs [--checar]
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
export function gerarIconesJs() {
  const sprite = readFileSync(join(raiz, 'marca/icones/sprite.svg'), 'utf8').trim().replace('style="display:none"', 'aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden"');
  return `// Gerado por scripts/icones.mjs a partir de marca/icones/sprite.svg. Não edite à mão.
// Ícones de interface derivados do Lucide (ISC), traço 1,5. Uso: <svg class="icone"><use href="#i-busca"/></svg>
(() => {
  if (typeof document === 'undefined' || document.getElementById('bunker-icones')) return;
  const inserir = () => {
    const d = document.createElement('div');
    d.id = 'bunker-icones';
    d.innerHTML = ${JSON.stringify(sprite)};
    document.body.prepend(d.firstElementChild);
    document.body.firstElementChild.id = 'bunker-icones';
  };
  if (document.body) inserir(); else document.addEventListener('DOMContentLoaded', inserir);
})();
`;
}
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const alvo = join(raiz, 'js/icones.js');
  const novo = gerarIconesJs();
  if (process.argv.includes('--checar')) {
    let atual = ''; try { atual = readFileSync(alvo, 'utf8'); } catch {}
    if (atual !== novo) { console.error('js/icones.js está desatualizado. Rode: npm run icones'); process.exit(1); }
  } else { writeFileSync(alvo, novo); console.log('gravado js/icones.js'); }
}
