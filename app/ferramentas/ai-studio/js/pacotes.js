/* AI Studio — pacotes.js (05/12)
   📚 PACOTES DE INSTRUÇÃO que você LIGA quando quer (desligados = não vai nada, não gasta):
     🖥 Terminal — a IA já sabe escrever os comandos do jeito que o app roda (Windows no PC, Termux no celular).
     📦 Montar projeto — a IA separa o projeto em arquivos, cada um com o nome, pronto para 🧩 Juntar e ▶ Rodar.
     ✍️ Meu pacote — o texto que você quiser.
   Ligado, ele vai junto no System prompt (aparece no 👁, com o tamanho). Desliga com um toque.
   ⌨ Nos blocos de comando da resposta: botão "⌨ Rodar no terminal" (pergunta antes). Nos arquivos: "💾 Mandar ao terminal".
   💳 Crédito: cada resposta mostra quanto custou e quanto resta (SK_SALDO). */
(function () {
  'use strict';
  const PREF = 'ais_pacotes';
  const ler = () => { try { return JSON.parse(localStorage.getItem(PREF) || '{}') || {}; } catch (e) { return {}; } };
  const gravar = (d) => { try { localStorage.setItem(PREF, JSON.stringify(d)); } catch (e) {} };
  const noPC = () => !!(window.miniskPC && window.miniskPC.portas && window.miniskPC.portas.terminal) || /Windows/i.test(navigator.userAgent);
  const tok = (t) => Math.ceil(String(t || '').length / 4);
  const toast = (t, k) => { try { MODULE_UI.toast(t, k || 'info'); } catch (e) {} };
  const PAC = {
    terminal: { nome: '🖥 Terminal', texto: () => (noPC()
      ? 'MODO TERMINAL (computador Windows). O usuário não entende de comandos: o app roda os comandos por ele.\n- Comandos: num bloco ```cmd (Prompt de Comando do Windows), um bloco por etapa, prontos para rodar, sem nada para ele trocar à mão. Antes do bloco, uma linha simples dizendo o que faz.\n- Use caminhos completos entre aspas. Não use PowerShell, a não ser que diga "```powershell".\n- Arquivos: o arquivo INTEIRO num bloco, com o nome na 1ª linha como comentário (ex.: // arquivo: index.html  ou  # arquivo: app.py).\n- Nunca apague nada (del, rmdir, format) sem perguntar antes.\n- Depois de rodar, peça para ele tocar em "↩ Mandar para a IA" no terminal, para você ver o resultado.'
      : 'MODO TERMINAL (celular, Termux). O usuário não entende de comandos: o app roda os comandos por ele.\n- Comandos: num bloco ```bash, um bloco por etapa, prontos para rodar, sem nada para ele trocar à mão. Antes do bloco, uma linha simples dizendo o que faz.\n- Instalar programa: pkg install -y NOME. Pasta do celular: ~/storage/shared (precisa de termux-setup-storage uma vez).\n- Arquivos: o arquivo INTEIRO num bloco, com o nome na 1ª linha como comentário (ex.: // arquivo: index.html  ou  # arquivo: app.py).\n- Nunca apague nada (rm) sem perguntar antes.\n- Depois de rodar, peça para ele tocar em "↩ Mandar para a IA" no terminal, para você ver o resultado.') },
    montar: { nome: '📦 Montar projeto', texto: () => 'MODO MONTAR PROJETO. O app junta projetos de vários arquivos num HTML só (🧩 Juntar) e roda (▶ Rodar).\n- Separe em arquivos pequenos: index.html, css/estilo.css, js/01-algo.js… Cada arquivo INTEIRO num bloco, com o caminho na 1ª linha como comentário (// arquivo: js/01-algo.js).\n- Caminhos relativos (sem barra no começo). Nada de servidor: só HTML, CSS e JS que abrem no navegador.\n- Não use o efeito de "esticar" (overscroll-behavior: none em html, body).\n- Quando mudar um arquivo, mande ele INTEIRO de novo.' },
    meu: { nome: '✍️ Meu pacote', texto: () => (ler().meuTexto || '') },
  };
  function textoLigado() { const d = ler(); return Object.keys(PAC).filter((k) => d[k] && PAC[k].texto().trim()).map((k) => PAC[k].texto()).join('\n\n'); }
  // junta no System prompt só o que estiver ligado
  if (typeof MODULE_Context !== 'undefined' && !MODULE_Context.__pacotes) {
    const orig = MODULE_Context.build;
    MODULE_Context.build = function () { const r = orig.apply(this, arguments); const t = textoLigado(); if (t) r.system = (r.system ? r.system + '\n\n' : '') + t; return r; };
    MODULE_Context.__pacotes = true;
  }
  function painel() {
    const w = document.createElement('div');
    w.style.cssText = 'position:fixed;inset:0;z-index:9900;background:rgba(0,0,0,.6);display:flex;align-items:flex-end;justify-content:center;overscroll-behavior:none';
    const pintar = () => { const d = ler();
      w.innerHTML = '<div style="background:var(--bg2,#1d2024);color:var(--text,#eee);width:100%;max-width:640px;max-height:88vh;overflow:auto;border-radius:14px 14px 0 0;padding:14px 14px calc(14px + env(safe-area-inset-bottom));overscroll-behavior:contain">' +
        '<div style="display:flex;gap:8px;align-items:center"><b style="flex:1;font-size:18px">📚 Pacotes de instrução</b><button class="btn sm" data-f="1">Fechar</button></div>' +
        '<p style="opacity:.8;margin:6px 0;font-size:14px">Desligado = não vai nada. Ligado = vai junto em toda mensagem até você desligar (gasta o tamanho mostrado).</p>' +
        Object.keys(PAC).map((k) => '<label style="display:flex;gap:10px;align-items:center;border:1px solid rgba(127,127,127,.35);border-radius:10px;padding:10px;margin:8px 0;font-size:16px"><input type="checkbox" data-p="' + k + '"' + (d[k] ? ' checked' : '') + ' style="width:22px;height:22px"><span style="flex:1"><b>' + PAC[k].nome + '</b><br><span style="opacity:.75;font-size:13px">~' + tok(PAC[k].texto()) + ' tokens por mensagem</span></span></label>').join('') +
        '<p style="margin:10px 0 4px;font-size:14px">✍️ Texto do meu pacote:</p><textarea id="pac-meu" rows="5" style="width:100%;font-size:15px">' + String(d.meuTexto || '').replace(/</g, '&lt;') + '</textarea>' +
        '<details style="margin-top:8px"><summary style="font-size:14px">Ver o texto dos pacotes</summary>' + ['terminal', 'montar'].map((k) => '<pre style="white-space:pre-wrap;font-size:12px;background:rgba(127,127,127,.12);padding:8px;border-radius:8px">' + PAC[k].texto().replace(/</g, '&lt;') + '</pre>').join('') + '</details></div>';
    };
    pintar(); document.body.appendChild(w);
    w.addEventListener('click', (e) => { if (e.target === w || e.target.closest('[data-f]')) { w.remove(); chip(); } });
    w.addEventListener('change', (e) => { const d = ler(); if (e.target.dataset.p) d[e.target.dataset.p] = e.target.checked; gravar(d); pintar(); chip(); });
    w.addEventListener('input', (e) => { if (e.target.id === 'pac-meu') { const d = ler(); d.meuTexto = e.target.value; gravar(d); } });
  }
  // aviso no botão: quantos ligados
  function chip() { const b = document.getElementById('aisPacotes'); if (!b) return; const n = Object.keys(PAC).filter((k) => ler()[k]).length; b.textContent = n ? '📚' + n : '📚'; b.title = n ? n + ' pacote(s) ligado(s) — vão junto na mensagem' : 'Pacotes de instrução (desligados)'; b.style.outline = n ? '2px solid #f2c14e' : ''; }
  function chipSaldo() { const b = document.getElementById('aisSaldo'); if (!b || !window.SK_SALDO) return; let p = ''; try { p = MODULE_Provider.current().provider; if (p === 'openai' && S().provider === 'monica') p = 'monica'; } catch (e) {} const r = SK_SALDO.restante(p); b.textContent = r != null ? '💳 ' + SK_SALDO.fmt(r) : '💳'; }
  // ⌨ e 💾 nos blocos da resposta
  if (typeof codeBox === 'function' && !window.__codeBoxPac) {
    const orig = codeBox; window.__codeBoxPac = true;
    codeBox = function (b) {
      let h = orig(b); const id = 'cb' + codeSeq;
      const cmd = /^(bash|sh|shell|zsh|console|cmd|bat|batch|powershell|ps1|ps)$/.test(b.lang || '');
      const arq = /^\s*(?:\/\/|#|<!--|\/\*|--)\s*arquivo:\s*([^\s*>]+)/i.exec(b.code || '');
      const extra = (cmd ? '<button class="cb-btn" onclick="AIS_pacotes.rodar(\'' + id + '\')">⌨ Rodar no terminal</button>' : '') + (arq ? '<button class="cb-btn" onclick="AIS_pacotes.salvar(\'' + id + '\')">💾 Mandar ao terminal</button>' : '');
      return extra ? h.replace('</div><pre>', extra + '</div><pre>') : h;
    };
  }
  const pausa = (ms) => new Promise((r) => setTimeout(r, ms));
  async function garantirTerminal() {
    if (!window.PC_EXTRAS) throw new Error('Este AI Studio não tem terminal.');
    if (!(PC_EXTRAS._ligado && PC_EXTRAS._ligado())) { PC_EXTRAS.abrirTerminal(); for (let i = 0; i < 20 && !(PC_EXTRAS._ligado && PC_EXTRAS._ligado()); i++) await pausa(300); }
    if (!(PC_EXTRAS._ligado && PC_EXTRAS._ligado())) throw new Error('O terminal não ligou. No PC, abra pelo programa; no celular, ligue o Termux pela ⌨️.');
  }
  async function rodar(id) {
    const b = CODE_REG[id]; if (!b) return;
    if (/\b(rm\s+-rf|del\s+\/s|rmdir\s+\/s|format\s+[a-z]:|mkfs|dd\s+if=)/i.test(b.code) && !confirm('⚠ Este comando APAGA coisas. Tem certeza?')) return;
    if (!confirm('Rodar no terminal?\n\n' + b.code.slice(0, 600))) return;
    try { await garantirTerminal(); for (const l of b.code.split('\n')) { if (!l.trim() || /^\s*(#|::|rem\s)/i.test(l)) continue; PC_EXTRAS._mandar(l + '\r'); await pausa(250); } toast('⌨ Mandei para o terminal. Quando acabar, toque em ↩ Mandar para a IA no terminal.'); }
    catch (e) { toast('⌨ ' + e.message, 'error'); }
  }
  async function salvar(id) {
    const b = CODE_REG[id]; if (!b) return;
    const m = /^\s*(?:\/\/|#|<!--|\/\*|--)\s*arquivo:\s*([^\s*>]+)/i.exec(b.code); const nome = (m ? m[1] : 'arquivo.txt').split(/[\\/]/).pop();
    try { await garantirTerminal(); const onde = await PC_EXTRAS.escreverArquivo(nome, b.code); toast('💾 ' + nome + ' está em ' + onde); }
    catch (e) { toast('💾 ' + e.message, 'error'); }
  }
  // 💳 mede cada chamada (inclusive o resumo 📋, que também gasta)
  if (typeof MODULE_AI !== 'undefined' && !MODULE_AI.__saldo) {
    const orig = MODULE_AI.call;
    MODULE_AI.call = async function (provider, model, system, messages, o) {
      window.__usoUltimo = null; window.__gastoUltimo = null;
      const r = await orig.apply(this, arguments);
      try {
        if (window.SK_SALDO) {
          let pv = provider; try { if (provider === 'openai' && S().provider === 'monica') pv = 'monica'; } catch (e) {}
          const u = window.__usoUltimo; const est = !(u && (u.prompt_tokens || u.completion_tokens));
          const ent = est ? tok(system) + (messages || []).reduce((a, m) => a + tok(m.content), 0) : u.prompt_tokens || 0, sai = est ? tok(r) : u.completion_tokens || 0;
          window.__gastoUltimo = SK_SALDO.registrar(pv, model, ent, sai, est); chipSaldo();
        }
      } catch (e) {}
      return r;
    };
    MODULE_AI.__saldo = true;
  }
  function botoes() {
    if (document.getElementById('aisPacotes')) return;
    const ref = document.getElementById('aisVerIA') || document.querySelector('header .btn.icon');
    if (!ref || !ref.parentElement) return setTimeout(botoes, 500);
    const mk = (id, t, f) => { const b = document.createElement('button'); b.id = id; b.className = 'btn icon'; b.textContent = t; b.onclick = f; ref.parentElement.insertBefore(b, ref.nextSibling); return b; };
    mk('aisSaldo', '💳', () => { let p = '', m = ''; try { const c = MODULE_Provider.current(); p = c.provider; m = c.model; if (p === 'openai' && S().provider === 'monica') p = 'monica'; } catch (e) {} SK_SALDO.painel(p, m).addEventListener('click', () => setTimeout(chipSaldo, 50)); });
    mk('aisPacotes', '📚', painel);
    chip(); chipSaldo();
  }
  window.AIS_pacotes = { rodar, salvar, painel, textoLigado };
  if (document.readyState === 'complete') botoes(); else window.addEventListener('load', botoes);
})();
