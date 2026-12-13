/* 💰 Modo econômico — AI Studio (04/12)
   O que mais gastava crédito: mandar até 32 mil tokens de conversa antiga em CADA mensagem,
   6 lembranças do cérebro e um resumo automático (que é mais uma chamada paga).
   Agora (uma vez só, sem mexer nas suas chaves): até 12 mil tokens por mensagem, 3 lembranças,
   sem resumo automático e resposta de até 4096 tokens. Dá para mudar de volta no ⚙️. */
(function () {
  'use strict';
  const CURTO = 'Responda em português do Brasil, direto e simples. Quando for código, mande o arquivo completo num bloco só.';
  function limpo() {
    if (typeof STATE === 'undefined' || !STATE.settings) return setTimeout(limpo, 300);
    let feito = false; try { feito = localStorage.getItem('ais_limpo_v1') === '1'; } catch (e) {}
    if (feito) return;
    const s = STATE.settings;
    s.modoLimpo = true; s.autoSummarize = false;
    // se o System prompt ainda é o que veio de fábrica (com informações sobre você), troca por um curto; se você escreveu o seu, fica o seu
    if (!s.systemPrompt || (typeof DEFAULT_SYS !== 'undefined' && s.systemPrompt === DEFAULT_SYS) || /o Maikon/.test(s.systemPrompt)) s.systemPrompt = CURTO;
    try { MODULE_Storage.save(); } catch (e) {}
    try { localStorage.setItem('ais_limpo_v1', '1'); } catch (e) {}
    try { MODULE_UI.toast('🧹 Modo limpo: agora vai para a IA só o que você escreve no ⚙️ → System prompt, e a conversa. Nada escondido.', 'success'); } catch (e) {}
  }
  if (document.readyState === 'complete') setTimeout(limpo, 1200); else window.addEventListener('load', () => setTimeout(limpo, 1200));
  function aplicar() {
    if (typeof STATE === 'undefined' || !STATE.settings) return setTimeout(aplicar, 300);
    let feito = false; try { feito = localStorage.getItem('ais_economico_v1') === '1'; } catch (e) {}
    if (feito) return;
    const s = STATE.settings;
    if (!s.contextLimit || s.contextLimit > 12000) s.contextLimit = 12000;
    if (!s.memoryInjectCount || s.memoryInjectCount > 3) s.memoryInjectCount = 3;
    if (!s.keepRecent || s.keepRecent > 8) s.keepRecent = 8;
    s.autoSummarize = false;
    if (!s.maxTokens || s.maxTokens > 4096) s.maxTokens = 4096;
    try { MODULE_Storage.save(); } catch (e) {}
    try { localStorage.setItem('ais_economico_v1', '1'); } catch (e) {}
    try { MODULE_UI.toast('💰 Modo econômico ligado: cada mensagem manda no máximo 12 mil tokens de conversa, sem resumo automático. Dá para mudar no ⚙️.', 'success'); } catch (e) {}
  }
  if (document.readyState === 'complete') setTimeout(aplicar, 800); else window.addEventListener('load', () => setTimeout(aplicar, 800));
})();

/* 04/12-G: o painel ⚖️ (regras + mini resumo) saiu — ele mandava texto a mais em toda mensagem. Apaga o que ficou guardado dele. */
try { localStorage.removeItem('aistudio_regras_resumo'); } catch (e) {}

/* 👁 04/12-H: VER O QUE VAI PARA A IA — mostra, antes de mandar, TUDO que sai daqui:
   o System prompt e as mensagens da conversa (com o tamanho em tokens). Se aparecer algo que você
   não escreveu, é lixo — e dá para ver na hora. */
(function () {
  'use strict';
  const esc = (t) => String(t).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  const tok = (t) => Math.ceil(String(t || '').length / 4);
  function mostrar() {
    let r; try { const c = activeConv(); const rascunho = (document.getElementById('userInput') || {}).value || '';
      const conv = { messages: (c ? c.messages : []).concat(rascunho.trim() ? [{ role: 'user', content: rascunho }] : []), summary: c && c.summary };
      r = MODULE_Context.build(conv, rascunho); } catch (e) { return alert('Não consegui montar: ' + e.message); }
    const total = tok(r.system) + r.history.reduce((a, m) => a + tok(m.content), 0);
    const w = document.createElement('div');
    w.style.cssText = 'position:fixed;inset:0;z-index:9900;background:rgba(0,0,0,.6);display:flex;align-items:flex-end;justify-content:center;overscroll-behavior:none';
    w.innerHTML = '<div style="background:var(--bg2,#1d2024);color:var(--text,#eee);width:100%;max-width:760px;max-height:88vh;overflow:auto;border-radius:14px 14px 0 0;padding:14px 14px calc(14px + env(safe-area-inset-bottom));overscroll-behavior:contain">' +
      '<div style="display:flex;gap:8px;align-items:center"><b style="flex:1">👁 O que vai para a IA (~' + total + ' tokens)</b><button class="btn sm" data-f="1">Fechar</button></div>' +
      '<p style="font-size:13px;opacity:.8;margin:6px 0">Isto é TUDO que sai daqui na próxima mensagem. Nada mais vai junto.</p>' +
      '<h4 style="margin:10px 0 4px">⚙️ System prompt (~' + tok(r.system) + ' tokens)</h4><pre style="white-space:pre-wrap;font-size:13px;background:rgba(127,127,127,.12);padding:8px;border-radius:8px;margin:0">' + (esc(r.system) || '(vazio)') + '</pre>' +
      '<h4 style="margin:12px 0 4px">💬 Conversa (' + r.history.length + ' mensagem(ns))</h4>' +
      r.history.map((m) => '<div style="margin:0 0 6px"><b style="font-size:12px">' + (m.role === 'user' ? '🙋 Você' : '🤖 IA') + ' · ~' + tok(m.content) + ' tokens' + (m.images ? ' · 🖼️ ' + m.images.length + ' imagem(ns)' : '') + '</b><pre style="white-space:pre-wrap;font-size:12px;background:rgba(127,127,127,.08);padding:6px;border-radius:8px;margin:2px 0 0;max-height:180px;overflow:auto">' + esc(String(m.content).slice(0, 4000)) + (String(m.content).length > 4000 ? '\n…' : '') + '</pre></div>').join('') +
      '</div>';
    document.body.appendChild(w);
    w.addEventListener('click', (e) => { if (e.target === w || e.target.closest('[data-f]')) w.remove(); });
  }
  function botao() {
    if (document.getElementById('aisVerIA')) return;
    const ref = document.querySelector('header .btn.icon') || document.querySelector('.btn.icon');
    if (!ref || !ref.parentElement) return setTimeout(botao, 500);
    const b = document.createElement('button'); b.id = 'aisVerIA'; b.className = 'btn icon'; b.textContent = '👁'; b.title = 'Ver o que vai para a IA (tudo, antes de mandar)';
    b.onclick = mostrar; ref.parentElement.insertBefore(b, ref);
  }
  window.AIS_verIA = mostrar;
  if (document.readyState === 'complete') botao(); else window.addEventListener('load', botao);
})();
