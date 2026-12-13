/* =========================================================================
   AI Studio — celular-firme.js (06/12-G)
   1) CABEÇALHO NO CELULAR: antes, os botões extras (👁 🎙 📚 ☁️ 💳) espremiam a
      faixa de rolar até ela ficar com largura ZERO — sumiam a IA, o modelo,
      o 💻 Projeto, o ⌨️ Terminal e o ⚙️. Agora, em tela estreita, o cabeçalho
      tem 2 linhas: em cima ☰ + nome + ⋯; embaixo TODOS os botões (rola para o lado),
      começando por 💻 Projeto e ⌨️ Terminal.
   2) SEM CHICLETE MESMO NO VISUALIZADOR DE ARQUIVOS DO CELULAR (127.0.0.1/archiveviewer):
      quando o dedo empurra uma lista que já está no começo/fim (e nada por fora dela
      ainda pode rolar), o toque é segurado — assim o "esticar" não começa.
      Se ainda tiver para onde rolar, deixa rolar normal (não trava a rolagem).
   ========================================================================= */
(function () {
  'use strict';
  const estreito = () => window.matchMedia('(max-width: 760px)').matches;

  // ---------- 1) cabeçalho em 2 linhas ----------
  const st = document.createElement('style');
  st.id = 'cabecalho-celular';
  st.textContent =
    '@media (max-width:760px){' +
    '.header{flex-wrap:wrap;height:auto!important;min-height:var(--header-h);padding:4px 8px!important;row-gap:4px}' +
    '.header>h1{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis}' +
    '.header .hscroll{order:99;flex:1 1 100%!important;width:100%;padding-bottom:2px;overscroll-behavior-x:contain}' +
    '.header .menu{top:100%!important}' +
    '#codeBtn .rot,#termBtnCel .rot{font-size:13px;margin-left:3px}' +
    '}' +
    '@media (min-width:761px){#codeBtn .rot,#termBtnCel .rot{display:none}}';
  document.head.appendChild(st);

  function arrumar() {
    const h = document.querySelector('.header'); if (!h) return;
    const hs = h.querySelector('.hscroll'); if (!hs) return;
    // botões que outros módulos puseram soltos no cabeçalho (antes do ☰) vão para a faixa de rolar
    [...h.children].forEach((c) => {
      if (c === hs || c.tagName === 'H1' || c.id === 'menuBtn' || c.id === 'menu' || c.classList.contains('menu')) return;
      if (/toggleSidebar/.test(c.getAttribute('onclick') || '')) return; // o ☰ fica em cima
      if (c.tagName === 'BUTTON' || c.tagName === 'SELECT' || c.tagName === 'A') { c.dataset.cel = '1'; hs.appendChild(c); }
    });
    // 💻 Projeto e ⌨️ Terminal na frente, com nome
    const code = document.getElementById('codeBtn');
    if (code && !code.querySelector('.rot')) { code.innerHTML = '💻<span class="rot">Projeto</span>'; code.title = 'Editor e projeto: 📦 trazer projeto, ▶ rodar, ⌨ terminal, ⬇ zip'; }
    const term = hs.querySelector('[onclick*="abrirTerminal"]');
    if (term && !term.id) { term.id = 'termBtnCel'; term.innerHTML = '⌨️<span class="rot">Terminal</span>'; }
    if (code && hs.firstElementChild !== code) hs.insertBefore(code, hs.firstElementChild);
    if (term && code && code.nextElementSibling !== term) code.after(term);
  }
  let agendado = 0;
  const obs = new MutationObserver(() => { clearTimeout(agendado); agendado = setTimeout(arrumar, 50); });
  function iniciar() {
    arrumar();
    const h = document.querySelector('.header'); if (h) obs.observe(h, { childList: true });
    setTimeout(arrumar, 800); setTimeout(arrumar, 2500);
  }

  // 06/12-H: a trava de toque (que segurava o dedo nas bordas) SAIU — em alguns celulares prendia o rolar.

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
  window.AIS_celularFirme = { arrumar };
})();
