// Comportamento dos componentes de interface. Sem dependências; funciona aberto do disco (file://).
// Uso: <script src="js/interface.js" defer></script>
// Cobre abas, seletor segmentado, ordenação e seleção de tabela, modal e painel lateral, avisos,
// menu do celular e menus suspensos. Tudo é ativado por atributos no HTML (ver docs/interface.md).

(() => {
  if (typeof document === 'undefined') return;

  // Abas: role="tablist" > role="tab" com aria-controls; setas, Home e End trocam de aba.
  document.querySelectorAll('[role="tablist"]').forEach((lista) => {
    const abas = [...lista.querySelectorAll('[role="tab"]')];
    const ativar = (aba, focar) => {
      abas.forEach((a) => {
        const ativa = a === aba;
        a.setAttribute('aria-selected', String(ativa));
        a.tabIndex = ativa ? 0 : -1;
        const painel = document.getElementById(a.getAttribute('aria-controls'));
        if (painel) painel.hidden = !ativa;
      });
      if (focar) aba.focus();
    };
    abas.forEach((a, i) => {
      a.addEventListener('click', () => ativar(a));
      a.addEventListener('keydown', (e) => {
        const n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: abas.length - 1 }[e.key];
        if (n === undefined) return;
        e.preventDefault();
        ativar(abas[(n + abas.length) % abas.length], true);
      });
    });
    ativar(abas.find((a) => a.getAttribute('aria-selected') === 'true') || abas[0]);
  });

  // Seletor segmentado: só um botão pressionado por grupo.
  document.addEventListener('click', (e) => {
    const botao = e.target.closest?.('.segmentado button');
    if (!botao) return;
    botao.closest('.segmentado').querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === botao)));
  });

  // Ordenação: <th aria-sort="none"><button>Coluna</button></th>. Ordena pelo texto da célula,
  // ou por data-valor quando houver (use data-valor="1234.5" em células com R$ ou %).
  const valor = (td) => {
    if (td?.dataset.valor !== undefined) return Number(td.dataset.valor); // data-valor usa ponto decimal: 32.50
    const texto = td?.textContent.trim() ?? '';
    // Texto em formato brasileiro: "R$ 4.810", "7,5%" → 4810, 7.5
    if (/^[-\s\dR$.,%]+$/.test(texto)) return Number(texto.replace(/[^\d,-]/g, '').replace(',', '.'));
    return texto.toLocaleLowerCase('pt-BR');
  };
  document.querySelectorAll('.tabela--app th[aria-sort] > button').forEach((botao) => {
    botao.addEventListener('click', () => {
      const th = botao.parentElement;
      const tabela = th.closest('table');
      const coluna = [...th.parentElement.children].indexOf(th);
      const nova = th.getAttribute('aria-sort') === 'ascending' ? 'descending' : 'ascending';
      tabela.querySelectorAll('th[aria-sort]').forEach((o) => o.setAttribute('aria-sort', 'none'));
      th.setAttribute('aria-sort', nova);
      const corpo = tabela.tBodies[0];
      const linhas = [...corpo.rows].sort((a, b) => {
        const x = valor(a.cells[coluna]);
        const y = valor(b.cells[coluna]);
        const r = typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y), 'pt-BR');
        return nova === 'ascending' ? r : -r;
      });
      corpo.append(...linhas);
    });
  });

  // Seleção de linhas: caixa no tbody marca a linha; a do thead marca todas; .tabela-app recebe data-selecao.
  document.querySelectorAll('.tabela-app').forEach((bloco) => {
    const todas = bloco.querySelector('thead input[type="checkbox"]');
    const caixas = () => [...bloco.querySelectorAll('tbody input[type="checkbox"]')];
    const contador = bloco.querySelector('[data-contador-selecao]');
    const atualizar = () => {
      const marcadas = caixas().filter((c) => c.checked);
      caixas().forEach((c) => c.closest('tr')?.setAttribute('aria-selected', String(c.checked)));
      if (todas) {
        todas.checked = marcadas.length > 0 && marcadas.length === caixas().length;
        todas.indeterminate = marcadas.length > 0 && !todas.checked;
      }
      bloco.toggleAttribute('data-selecao', marcadas.length > 0);
      if (contador) contador.textContent = marcadas.length === 1 ? '1 selecionada' : `${marcadas.length} selecionadas`;
    };
    todas?.addEventListener('change', () => { caixas().forEach((c) => { c.checked = todas.checked; }); atualizar(); });
    bloco.addEventListener('change', (e) => { if (e.target.closest('tbody')) atualizar(); });
    atualizar();
  });

  // Modal e painel lateral: data-abrir="#id" abre um <dialog>; data-fechar fecha o diálogo em que está.
  document.addEventListener('click', (e) => {
    const abrir = e.target.closest?.('[data-abrir]');
    if (abrir) {
      const dialogo = document.querySelector(abrir.dataset.abrir);
      if (dialogo?.showModal) { dialogo.showModal(); }
      return;
    }
    const fechar = e.target.closest?.('[data-fechar]');
    if (fechar) { fechar.closest('dialog')?.close(); return; }
    // Clique no fundo (fora da caixa) fecha.
    if (e.target instanceof HTMLDialogElement && (e.target.classList.contains('modal') || e.target.classList.contains('gaveta'))) {
      const r = e.target.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) e.target.close();
    }
  });

  // Avisos rápidos: window.bunkerAviso({ texto, tipo: 'info'|'positivo'|'negativo', acao, aoAgir, duracao })
  // ou data-aviso="texto" (com data-aviso-tipo) num botão.
  const icone = (nome) => {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'icone');
    svg.setAttribute('aria-hidden', 'true');
    const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    use.setAttribute('href', `#i-${nome}`); // ícones injetados por js/icones.js
    svg.append(use);
    return svg;
  };
  let pilha = null;
  window.bunkerAviso = ({ texto, tipo = 'info', acao, aoAgir, duracao = 5000 } = {}) => {
    if (!pilha) {
      pilha = document.createElement('div');
      pilha.className = 'avisos';
      pilha.setAttribute('role', 'status');
      pilha.setAttribute('aria-live', 'polite');
      document.body.append(pilha);
    }
    const aviso = document.createElement('div');
    aviso.className = `aviso${tipo === 'info' ? '' : ` aviso--${tipo}`}`;
    const nomeIcone = { info: 'info', positivo: 'sucesso', negativo: 'erro' }[tipo] || 'info';
    const corpo = document.createElement('span');
    corpo.textContent = texto;
    const fechar = document.createElement('button');
    fechar.className = 'botao-icone botao-icone--p';
    fechar.type = 'button';
    fechar.setAttribute('aria-label', 'Fechar aviso');
    fechar.append(icone('fechar'));
    const remover = () => aviso.remove();
    fechar.addEventListener('click', remover);
    const fim = document.createElement('span');
    fim.style.display = 'flex';
    if (acao) {
      const b = document.createElement('button');
      b.className = 'aviso__acao';
      b.type = 'button';
      b.textContent = acao;
      b.addEventListener('click', () => { aoAgir?.(); remover(); });
      fim.append(b);
    }
    fim.append(fechar);
    aviso.append(icone(nomeIcone), corpo, fim);
    pilha.append(aviso);
    if (duracao) setTimeout(remover, duracao);
    return aviso;
  };
  document.addEventListener('click', (e) => {
    const b = e.target.closest?.('[data-aviso]');
    if (b) window.bunkerAviso({ texto: b.dataset.aviso, tipo: b.dataset.avisoTipo || 'info' });
  });

  // Menu do celular: botão com data-alternar-menu abre/fecha a barra lateral de .app.
  document.addEventListener('click', (e) => {
    const botao = e.target.closest?.('[data-alternar-menu]');
    const app = document.querySelector('.app');
    if (!app) return;
    if (botao) {
      const aberto = app.toggleAttribute('data-menu-aberto');
      botao.setAttribute('aria-expanded', String(aberto));
    } else if (app.hasAttribute('data-menu-aberto') && !e.target.closest('.app__lateral')) {
      app.removeAttribute('data-menu-aberto');
      document.querySelector('[data-alternar-menu]')?.setAttribute('aria-expanded', 'false');
    }
  });

  // Menus suspensos (<details class="menu">): fecham com clique fora e com Esc.
  document.addEventListener('click', (e) => {
    document.querySelectorAll('details.menu[open]').forEach((m) => { if (!m.contains(e.target)) m.open = false; });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    document.querySelectorAll('details.menu[open]').forEach((m) => { m.open = false; m.querySelector('summary')?.focus(); });
    const app = document.querySelector('.app[data-menu-aberto]');
    if (app) app.removeAttribute('data-menu-aberto');
  });
})();
