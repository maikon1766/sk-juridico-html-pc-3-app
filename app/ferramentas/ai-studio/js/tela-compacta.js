/* AI Studio — tela-compacta.js (06/12-J)
   Mais espaço para ver a conversa no celular:
   - a linha de opções (🌐 Web · 🔊 Ler · 🔀 Proxy · 🌡 criatividade · 📏 tamanho) fica escondida
     atrás do botão ⚙️ ao lado do ✂️ (toca e aparece; toca de novo e some). Lembra a escolha.
   - sem chiclete em NENHUMA lista (cada parte que rola não "puxa" a tela inteira). */
(function () {
  'use strict';
  const st = document.createElement('style');
  st.textContent = 'html,body,*{overscroll-behavior:none}' +
    '@media (max-width:760px){body:not(.ops-abertas) .input-options{display:none!important}}' +
    '@media (min-width:761px){#opsBtn{display:none}}#opsBtn.on{background:var(--accent,#2f81f7);color:#fff}';
  document.head.appendChild(st);
  const CH = 'ais:opsAbertas';
  const aberto = () => { try { return localStorage.getItem(CH) === '1'; } catch (e) { return false; } };
  function aplicar() { document.body.classList.toggle('ops-abertas', aberto()); const b = document.getElementById('opsBtn'); if (b) b.classList.toggle('on', aberto()); }
  function botao() {
    const ref = document.getElementById('pjBtn') || document.querySelector('.input-row [onclick*="fileAttach"]');
    if (!ref || document.getElementById('opsBtn')) return;
    const b = document.createElement('button'); b.className = 'btn icon'; b.id = 'opsBtn'; b.textContent = '⚙️';
    b.title = 'Opções: Web, ler respostas, proxy, criatividade, tamanho da resposta';
    b.onclick = () => { try { localStorage.setItem(CH, aberto() ? '0' : '1'); } catch (e) {} aplicar(); };
    ref.after(b); aplicar();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(botao, 0)); else setTimeout(botao, 0);
})();
