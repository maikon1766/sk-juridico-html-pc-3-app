/* =========================================================================
   AI Studio — conversa-celular.js · 🗨 CONVERSA MAIS FÁCIL NO CELULAR (05/12)
   1) Código/arquivo GRANDE na resposta chega FECHADO (um "módulo"):
      📄 nome · N linhas · ▸ Abrir · 📋 Copiar · 💾 Baixar · ↗ Editor.
   2) Mensagem sua muito comprida (arquivo colado) aparece encurtada: ▾ Ver tudo.
   3) 🗨 Só conversa: esconde as barras de opções; fica a conversa e o digitar.
   4) Digitar: cresce até 40% da tela, letra 16 (não dá zoom); deitado: tudo mais baixo.
   Não muda o que vai para a IA (não gasta nada a mais).
   ========================================================================= */
(function () {
  'use strict';
  var FECHAR_ACIMA = 18; // linhas
  var css = document.createElement('style');
  css.textContent =
    '.codebox.cb-fechado pre{display:none}' +
    '.codebox .cb-nome{font-weight:600;overflow-wrap:anywhere}' +
    '.codebox .cb-abrir{font-weight:600}' +
    '.message .bubble.longa{max-height:220px;overflow:hidden;position:relative}' +
    '.message .bubble.longa::after{content:"";position:absolute;left:0;right:0;bottom:0;height:48px;background:linear-gradient(transparent,var(--bg2,var(--panel,#1e1e1e)))}' +
    '.ver-tudo{margin-top:4px;font-size:13px;padding:4px 10px;border-radius:14px;border:1px solid var(--border,rgba(127,127,127,.4));background:transparent;color:inherit;cursor:pointer}' +
    '#userInput{font-size:16px!important;max-height:40vh!important;overflow-y:auto!important}' +
    'body.so-conversa .chat-toolbar,body.so-conversa .input-options,body.so-conversa .header .hscroll{display:none!important}' +
    'body.so-conversa .header{min-height:0!important;padding-top:2px!important;padding-bottom:2px!important}' +
    '#sair-conversa{display:none;position:fixed;right:8px;top:calc(62px + env(safe-area-inset-top));z-index:9999;padding:6px 12px;border-radius:18px;border:0;background:#1d4ed8;color:#fff;font:600 13px system-ui;box-shadow:0 3px 10px rgba(0,0,0,.3)}' +
    'body.so-conversa #sair-conversa{display:block}' +
    '@media (orientation:landscape) and (max-height:520px){.header h1 .full,.header h1 small{display:none}.header{padding-top:2px!important;padding-bottom:2px!important}.input-options{display:none!important}.chat-toolbar{padding-top:2px!important;padding-bottom:2px!important}#userInput{max-height:30vh!important}}';
  document.head.appendChild(css);

  // 1) código grande fechado
  var ext = { javascript: 'js', js: 'js', typescript: 'ts', ts: 'ts', tsx: 'tsx', jsx: 'jsx', html: 'html', htm: 'html', css: 'css', json: 'json', python: 'py', py: 'py', bash: 'sh', sh: 'sh', shell: 'sh', sql: 'sql', md: 'md', markdown: 'md', xml: 'xml', yaml: 'yml', yml: 'yml', java: 'java', kotlin: 'kt', php: 'php', bat: 'bat', ps1: 'ps1' };
  function nomeDo(b) {
    var m = /^\s*(?:\/\/|#|<!--|\/\*|--)\s*arquivo:\s*([^\s*>]+)/i.exec(b.code || '');
    if (m) return m[1];
    return 'codigo.' + (ext[(b.lang || '').toLowerCase()] || 'txt');
  }
  window.AIS_conversa = {
    abrir: function (bt) { var cb = bt.closest('.codebox'); cb.classList.toggle('cb-fechado'); bt.textContent = cb.classList.contains('cb-fechado') ? '▸ Abrir' : '▾ Fechar'; },
    baixar: function (id) {
      var b = (typeof CODE_REG !== 'undefined') && CODE_REG[id]; if (!b) return;
      var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([b.code], { type: 'text/plain;charset=utf-8' })); a.download = nomeDo(b).split('/').pop();
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000);
    },
    verTudo: function (bt) { var bu = bt.previousElementSibling; if (!bu) return; var aberto = bu.classList.toggle('longa') === false; bt.textContent = aberto ? '▴ Encolher' : '▾ Ver tudo'; },
    alternar: function () { document.body.classList.toggle('so-conversa'); try { localStorage.setItem('ais:soConversa', document.body.classList.contains('so-conversa') ? '1' : ''); } catch (e) {} }
  };
  function embrulhar() {
    if (typeof codeBox !== 'function' || window.__codeBoxConversa) return false;
    var orig = codeBox; window.__codeBoxConversa = true;
    codeBox = function (b) {
      var h = orig(b), id = 'cb' + codeSeq, n = (b.code || '').split('\n').length;
      var botoes = '<button class="cb-btn" onclick="AIS_conversa.baixar(\'' + id + '\')" title="Baixar como arquivo">💾 Baixar</button>';
      if (n > FECHAR_ACIMA) {
        h = h.replace('<div class="codebox">', '<div class="codebox cb-fechado">')
             .replace('<span class="cb-lang">', '<button class="cb-btn cb-abrir" onclick="AIS_conversa.abrir(this)">▸ Abrir</button><span class="cb-nome">📄 ' + nomeDo(b).replace(/[&<>"]/g, '') + '</span> <span class="cb-lang">');
      }
      return h.replace('</div><pre>', botoes + '</div><pre>');
    };
    return true;
  }
  // 2) mensagem sua comprida: encurtada
  function encurtar() {
    var c = document.getElementById('messages'); if (!c) return;
    c.querySelectorAll('.message.user .bubble:not([data-medido])').forEach(function (bu) {
      bu.setAttribute('data-medido', '1');
      if (bu.scrollHeight > 300) { bu.classList.add('longa'); var bt = document.createElement('button'); bt.className = 'ver-tudo'; bt.textContent = '▾ Ver tudo'; bt.onclick = function () { AIS_conversa.verTudo(bt); }; bu.after(bt); }
    });
  }
  // 3) botão 🗨 Só conversa
  function botao() {
    var hs = document.querySelector('.chat-toolbar'); if (!hs || document.getElementById('bt-so-conversa')) return;
    var b = document.createElement('button'); b.className = 'btn sm'; b.id = 'bt-so-conversa'; b.title = 'Só conversa: esconde as barras e deixa a conversa grande'; b.textContent = '🗨';
    b.textContent = '🗨 Só conversa'; b.onclick = AIS_conversa.alternar; hs.appendChild(b);
    var s = document.createElement('button'); s.id = 'sair-conversa'; s.textContent = '☰ Mostrar as barras'; s.onclick = AIS_conversa.alternar; document.body.appendChild(s);
    try { if (localStorage.getItem('ais:soConversa') === '1') document.body.classList.add('so-conversa'); } catch (e) {}
  }
  function comecar() {
    if (!embrulhar()) { /* pacotes.js pode embrulhar depois: tenta de novo */ setTimeout(embrulhar, 800); }
    botao();
    var c = document.getElementById('messages');
    if (c) new MutationObserver(encurtar).observe(c, { childList: true });
    encurtar();
    try { if (typeof MODULE_Chat !== 'undefined' && MODULE_Chat.renderMessages) MODULE_Chat.renderMessages(); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', comecar); else comecar();
})();
