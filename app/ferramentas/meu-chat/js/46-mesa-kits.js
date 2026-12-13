/* Meu Chat — 46-mesa-kits.js (10/12): 🧰 os KITS dentro da mesa (a "caixinha").
   No celular a mesa abre por cima, só ela (toque no 🧰 do topo); no PC fica do lado.
   Lá dentro: Servir, Juntar, Dividir, Voz, Ollama, Faxina/organizar, Forçar abrir, 💾 Backup e ♻️ Restaurar —
   e, quando o chat está dentro do SK Jurídico, os atalhos do jurídico (🔐 Token PEM, 🧹 Limpador, 🧩 Montador, 🔍 Extrator). */
(function (MC) {
  'use strict';
  function juridico() { try { const J = window.parent !== window && window.parent.J; return J && J.ferramentas ? J : null; } catch (e) { return null; } }
  function encaixar(m) {
    if (!m || m.querySelector('[data-aba="kits"]')) return;
    const abas = m.querySelector('.mesa-abas'), ferr = abas && abas.querySelector('[data-aba="ferr"]'); if (!abas) return;
    const b = document.createElement('button'); b.setAttribute('role', 'tab'); b.dataset.aba = 'kits'; b.textContent = '⚙️ Kits';
    if (ferr) ferr.after(b); else abas.appendChild(b);
    const s = document.createElement('section'); s.className = 'mesa-sec'; s.dataset.sec = 'kits'; s.hidden = true; s.style.overflow = 'auto';
    const J = juridico();
    s.innerHTML = '<p class="pequeno mudo" style="margin:0">Os kits rodam no ⌨️ terminal (Termux no celular, o programa no PC). Nada é apagado sem você confirmar.</p>' +
      '<b class="pequeno">🧰 Projeto e aparelho</b><div class="linha mesa-barra" id="mk-kits" style="flex-wrap:wrap"></div>' +
      '<b class="pequeno">💾 Backup do chat</b><div class="linha mesa-barra" style="flex-wrap:wrap"><button class="bt peq" data-mk="backup">💾 Fazer backup</button><button class="bt peq" data-mk="restaurar">♻️ Restaurar</button></div>' +
      (J ? '<b class="pequeno">⚖️ Do jurídico</b><div class="linha mesa-barra" style="flex-wrap:wrap"><button class="bt peq" data-mj="token-pdpj">🔐 Token PEM (CNJ/PDPJ)</button><button class="bt peq" data-mj="limpador">🧹 Limpador</button><button class="bt peq" data-mj="montador">🧩 Montador</button><button class="bt peq" data-mj="extrator-fundo">🔍 Extrator</button><button class="bt peq" data-mj="comunicacoes">📰 Publicações</button><button class="bt peq" data-mj="datajud">📡 DataJud</button></div>' : '');
    m.appendChild(s);
    try { if (MC.pref.get('mesaAba', '') === 'kits') { m.querySelectorAll('.mesa-sec').forEach((x) => { x.hidden = x !== s; }); b.setAttribute('aria-selected', 'true'); } } catch (e) {}
    try { if (MC.kits && MC.kits.pintar) MC.kits.pintar(s.querySelector('#mk-kits')); } catch (e) {}
    s.addEventListener('click', (e) => {
      const k = e.target.closest('[data-mk]'); if (k) { if (k.dataset.mk === 'backup') MC.backup && MC.backup.baixar(false); else { const i = document.getElementById('in-restaurar'); if (i) i.click(); } return; }
      const j = e.target.closest('[data-mj]'); if (j) { const JJ = juridico(); if (JJ) JJ.ferramentas.abrir(j.dataset.mj); }
    });
  }
  new MutationObserver(() => encaixar(document.getElementById('mesa'))).observe(document.body || document.documentElement, { childList: true, subtree: false });
  document.addEventListener('DOMContentLoaded', () => encaixar(document.getElementById('mesa')));
  encaixar(document.getElementById('mesa'));
})(window.MC);
