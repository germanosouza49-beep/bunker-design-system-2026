// Dica (tooltip) para gráficos e números. Sem dependências.
// Uso: <rect data-dica="Semana 3 · novembro: 112 leads" tabindex="0"> e, no fim da página,
//      <script src="js/dica.js" defer></script>  (script comum: funciona também aberto direto do disco, em file://)
// O texto entra como texto puro (nunca como HTML). O trecho depois do último ":" (o valor) vai em destaque.

(() => {
if (typeof document === 'undefined') return; // importado fora do navegador (SSR): não faz nada

// O elemento é criado no primeiro uso, então o script funciona mesmo carregado no <head>.
let dica = null;
function elemento() {
  if (!dica) {
    dica = document.createElement('div');
    dica.className = 'dica';
    dica.setAttribute('role', 'tooltip');
    dica.id = 'bunker-dica';
    document.body.appendChild(dica);
  }
  return dica;
}

function preencher(texto) {
  elemento().replaceChildren();
  const i = texto.lastIndexOf(':');
  if (i > 0) {
    dica.append(texto.slice(0, i + 1) + ' ');
    const forte = document.createElement('strong');
    forte.textContent = texto.slice(i + 1).trim();
    dica.append(forte);
  } else {
    dica.textContent = texto;
  }
}

function posicionar(x, y) {
  const margem = 12;
  const { width, height } = dica.getBoundingClientRect();
  let left = x + margem;
  let top = y - height - margem;
  if (left + width > window.innerWidth - 8) left = x - width - margem;
  if (top < 8) top = y + margem;
  dica.style.left = `${Math.max(8, left)}px`;
  dica.style.top = `${Math.max(8, top)}px`;
}

function mostrar(alvo, x, y) {
  elemento();
  preencher(alvo.getAttribute('data-dica'));
  alvo.setAttribute('aria-describedby', dica.id);
  dica.setAttribute('data-visivel', '');
  posicionar(x, y);
}

function esconder(alvo) {
  dica?.removeAttribute('data-visivel');
  alvo?.removeAttribute('aria-describedby');
}

document.addEventListener('pointerover', (e) => {
  const alvo = e.target.closest?.('[data-dica]');
  if (alvo) mostrar(alvo, e.clientX, e.clientY);
});
document.addEventListener('pointermove', (e) => {
  if (dica?.hasAttribute('data-visivel') && e.target.closest?.('[data-dica]')) posicionar(e.clientX, e.clientY);
});
document.addEventListener('pointerout', (e) => {
  const alvo = e.target.closest?.('[data-dica]');
  if (alvo && !alvo.contains(e.relatedTarget)) esconder(alvo);
});
document.addEventListener('focusin', (e) => {
  const alvo = e.target.closest?.('[data-dica]');
  if (!alvo) return;
  const r = alvo.getBoundingClientRect();
  mostrar(alvo, r.left + r.width / 2, r.top);
});
document.addEventListener('focusout', (e) => {
  const alvo = e.target.closest?.('[data-dica]');
  if (alvo) esconder(alvo);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') esconder(document.activeElement);
});
})();
