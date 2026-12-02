// Funções de apoio compartilhadas pelos testes que abrem páginas no navegador.

// Objetos 3D (UI v2): só sobre preto e nunca atrás de texto. Compara a caixa de cada .objeto-3d
// visível com a caixa de cada elemento que tem texto próprio (HTML e SVG).
// Devolve quantos objetos estão visíveis (controle positivo) e a lista de sobreposições.
export async function objetosSobreTexto(pagina) {
  return pagina.evaluate(() => {
    const visivel = (el) => {
      const r = el.getBoundingClientRect();
      const e = getComputedStyle(el);
      return r.width > 0 && r.height > 0 && e.display !== 'none' && e.visibility !== 'hidden';
    };
    const objetos = [...document.querySelectorAll('.objeto-3d')].filter(visivel);
    const textos = [...document.querySelectorAll('body *')]
      .filter((e) => !e.closest('[hidden], dialog:not([open]), .visualmente-oculto'))
      .filter((e) => [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()))
      .filter(visivel);
    const problemas = [];
    for (const o of objetos) {
      const a = o.getBoundingClientRect();
      for (const t of textos) {
        const b = t.getBoundingClientRect();
        const cruza = a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1;
        if (cruza) problemas.push(`${o.getAttribute('src').split('/').pop()} × "${t.textContent.trim().slice(0, 30)}"`);
      }
      // Só sobre preto: o fundo do tema mais próximo precisa ser escuro.
      const tema = o.closest('[data-tema]')?.getAttribute('data-tema') ?? 'escuro';
      if (tema !== 'escuro') problemas.push(`${o.getAttribute('src').split('/').pop()} sobre o tema ${tema}`);
    }
    return { visiveis: objetos.length, problemas };
  });
}
