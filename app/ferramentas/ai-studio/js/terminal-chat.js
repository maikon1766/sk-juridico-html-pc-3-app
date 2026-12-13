/* =========================================================================
   AI Studio — terminal-chat.js (06/12-I) · ⌨️ TERMINAL NO CHAT (liga e desliga)
   Ligado: o terminal (Termux no celular / cmd no PC) abre embaixo do chat e
   cada código de comando que a IA mandar ganha o botão ▶ Rodar no terminal.
   Depois, ↩ Saída manda o que apareceu no terminal de volta para a caixa do chat.
   Desligado: nada disso aparece (o chat fica como antes).
   Segurança: comando que APAGA coisas (rm -rf, del /s, format…) pede confirmação antes.
   Nada é escondido no prompt da IA: vai só o que você manda.
   ========================================================================= */
(function () {
  'use strict';
  if (!window.PC_EXTRAS) return;
  const $id = (i) => document.getElementById(i);
  const toast = (t, tipo) => { try { MODULE_UI.toast(t, tipo || 'info'); } catch (e) { console.log(t); } };
  const CH = 'ais:termChat';
  const ligadoModo = () => { try { return localStorage.getItem(CH) === '1'; } catch (e) { return false; } };
  const LINGUAS = /^(bash|sh|shell|zsh|console|terminal|termux|cmd|bat|batch|powershell|ps1|ps)$/i;
  const PARECE = /^\s*(\$ |pkg |apt |npm |npx |node |python3? |pip3? |git |cd |ls|mkdir |cp |mv |cat |echo |curl |wget |termux-|ollama |dir\b|type |set |winget )/m;
  const PERIGO = /\brm\s+-[a-z]*r|\brm\s+-[a-z]*f|\brmdir\b|\bdel\s+\/[sq]|\bformat\b|\bmkfs|\bdd\s+if=|>\s*\/dev\/sd|\bshred\b|\bgit\s+(reset\s+--hard|clean\s+-[a-z]*f|push\s+(-f|--force))|\bdrop\s+(table|database)\b/i;

  const st = document.createElement('style');
  st.textContent = '.cb-rodar{font-weight:600}body:not(.term-chat) .cb-rodar{display:none!important}#termChatBtn.on{background:var(--accent,#2f81f7);color:#fff;border-color:var(--accent,#2f81f7)}' +
    // o terminal fica EMBAIXO e o chat (com a caixa de escrever) sobe — nada fica escondido atrás dele
    '.chat-toolbar{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none}.chat-toolbar>*{flex-shrink:0}body.term-chat:has(#pcTerm){height:66dvh!important;max-height:66dvh!important;overflow:hidden}body.term-chat #pcTerm{height:34dvh!important}';
  document.head.appendChild(st);

  function comandos(texto) {
    return String(texto).split('\n').map((l) => l.replace(/^\s*\$ /, '').replace(/\s+$/, '')).filter((l) => l.trim() && !/^\s*#/.test(l)).join('\n');
  }
  async function rodar(texto) {
    const cmd = comandos(texto); if (!cmd) return toast('Não tem comando nesse bloco.', 'warn');
    if (PERIGO.test(cmd) && !confirm('⚠️ Este comando APAGA ou desfaz coisas:\n\n' + cmd.slice(0, 600) + '\n\nRodar mesmo assim?')) return;
    if (!$id('pcTerm')) { PC_EXTRAS.abrirTerminal(); }
    for (let i = 0; i < 20 && !(PC_EXTRAS._ligado && PC_EXTRAS._ligado()); i++) await new Promise((r) => setTimeout(r, 250));
    if (!(PC_EXTRAS._ligado && PC_EXTRAS._ligado())) return toast('O terminal não ligou. No celular: abra o Termux com o ttyd (o terminal mostra como).', 'warn');
    for (const l of cmd.split('\n')) { PC_EXTRAS._mandar(l + '\r'); await new Promise((r) => setTimeout(r, 120)); }
    toast('▶ Mandei para o terminal. Quando terminar, toque em ↩ Saída (no terminal) para levar o resultado para o chat.', 'success');
  }
  function enfeitar(raiz) {
    (raiz || document).querySelectorAll('.codebox').forEach((cb) => {
      if (cb.querySelector('.cb-rodar,.cb-script,[onclick*="AIS_pacotes.rodar"]')) return;
      const lang = (cb.querySelector('.cb-lang') || {}).textContent || '';
      const code = (cb.querySelector('pre code') || cb.querySelector('pre') || {}).textContent || '';
      if (!LINGUAS.test(lang.trim()) && !PARECE.test(code)) return;
      const b = document.createElement('button'); b.className = 'btn sm cb-rodar'; b.textContent = '▶ Rodar no terminal';
      b.onclick = (e) => { e.stopPropagation(); rodar(code); };
      const cab = cb.querySelector('.codebox-head'); if (cab) cab.appendChild(b);
    });
  }
  function aplicar() {
    const on = ligadoModo();
    document.body.classList.toggle('term-chat', on);
    const b = $id('termChatBtn'); if (b) { b.classList.toggle('on', on); b.textContent = on ? '⌨️ ligado' : '⌨️ no chat'; }
    if (on) enfeitar();
  }
  function trocar() {
    const on = !ligadoModo(); try { localStorage.setItem(CH, on ? '1' : '0'); } catch (e) {}
    aplicar();
    if (on) { if (!$id('pcTerm')) PC_EXTRAS.abrirTerminal(); toast('⌨️ Terminal no chat LIGADO: os comandos da IA ganham ▶ Rodar.', 'success'); }
    else { if ($id('pcTerm')) PC_EXTRAS.abrirTerminal(); toast('⌨️ Terminal no chat desligado.', 'info'); }
  }
  function botao() {
    const bar = document.querySelector('.chat-toolbar'); if (!bar || $id('termChatBtn')) return;
    const b = document.createElement('button'); b.id = 'termChatBtn'; b.className = 'btn sm'; b.title = 'Liga/desliga o terminal no chat: os comandos que a IA mandar ganham ▶ Rodar';
    b.onclick = trocar; bar.appendChild(b); aplicar();
  }
  let __tc = 0; new MutationObserver(() => { if (!ligadoModo() || __tc) return; __tc = setTimeout(() => { __tc = 0; enfeitar(document.getElementById('messages') || document); }, 400); })
    .observe(document.body, { childList: true, subtree: true });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', botao); else botao();
  window.AIS_termChat = { rodar, trocar, comandos };
})();
