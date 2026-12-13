/* =========================================================================
   Meu Chat — 88-repo-terminal.js (08/12) · ☁️ REPOSITÓRIO + ⌨️ TERMINAL NO CHAT
   ☁️ Repositório (GitHub): token uma vez (fica só neste aparelho), lista seus repositórios,
      📥 traz um arquivo para a caixa do chat (só o que você escolher = economia),
      📤 manda código/arquivos para o repositório (cria ou atualiza), ＋ cria repositório PRIVADO.
      Cada código que a IA mandar ganha ☁️ (manda direto para o repositório aberto).
   ⌨️ Terminal (liga/desliga): Termux no celular ou o computador (pelo ttyd, porta 7681).
      Ligado: abre embaixo, e cada comando que a IA mandar ganha ▶ Rodar.
      ↩ Saída leva o que apareceu no terminal para a caixa do chat.
      Comando que APAGA coisas pergunta antes. Nada vai escondido para a IA.
   ========================================================================= */
(function (MC) {
  'use strict';
  const $ = (s) => document.querySelector(s);
  const E = MC.esc;
  const pausa = (ms) => new Promise((r) => setTimeout(r, ms));
  const pCaixa = (t) => { const c = $('#entrada'); if (!c) return; c.value += (c.value.trim() ? '\n\n' : '') + t; c.dispatchEvent(new Event('input', { bubbles: true })); c.focus(); MC.aviso('➡ Foi para a caixa (~' + Math.round(t.length / 4) + ' tokens). Confira e envie.', 'ok'); };

  /* ───────────── ☁️ REPOSITÓRIO ───────────── */
  const TK = 'gh-token', RP = 'gh-repo';
  let token = MC.pref.get(TK, ''), repo = MC.pref.get(RP, ''), arvore = [], ramo = 'main';
  async function gh(metodo, caminho, corpo) {
    let r; try { r = await fetch('https://api.github.com' + caminho, { method: metodo, headers: { Authorization: 'Bearer ' + token, Accept: 'application/vnd.github+json', 'Content-Type': 'application/json' }, body: corpo ? JSON.stringify(corpo) : undefined }); }
    catch (e) { throw new Error('Sem internet (ou o navegador bloqueou).'); }
    if (r.status === 404) return null;
    const j = await r.json().catch(() => ({}));
    if (r.status === 401) throw new Error('O token não vale mais (venceu ou foi apagado). Crie outro.');
    if (!r.ok) throw new Error('GitHub: ' + (j.message || r.status));
    return j;
  }
  const b64 = (u8) => { let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return btoa(s); };
  const deB64 = (t) => new TextDecoder().decode(Uint8Array.from(atob(t.replace(/\n/g, '')), (c) => c.charCodeAt(0)));
  const enc = (p) => p.split('/').map(encodeURIComponent).join('/');
  async function mandarArq(caminho, dados, msg) {
    const atual = await gh('GET', '/repos/' + repo + '/contents/' + enc(caminho) + '?ref=' + ramo);
    const u8 = typeof dados === 'string' ? new TextEncoder().encode(dados) : dados;
    await gh('PUT', '/repos/' + repo + '/contents/' + enc(caminho), { message: msg || ('Meu Chat: ' + caminho), content: b64(u8), sha: atual && atual.sha ? atual.sha : undefined, branch: ramo });
  }
  async function carregarArvore() {
    const r = await gh('GET', '/repos/' + repo); if (!r) throw new Error('Não achei o repositório ' + repo);
    ramo = r.default_branch || 'main';
    const t = await gh('GET', '/repos/' + repo + '/git/trees/' + encodeURIComponent(ramo) + '?recursive=1');
    arvore = (t && t.tree ? t.tree : []).filter((x) => x.type === 'blob' && !/(^|\/)(node_modules|\.git)\//.test(x.path));
  }
  function painelRepo() {
    let p = $('#painel-repo');
    if (!p) { p = document.createElement('aside'); p.id = 'painel-repo'; p.className = 'painel'; p.hidden = true; document.body.appendChild(p); }
    p.innerHTML = '<div class="cab"><b>☁️ Repositório</b><button class="ic" data-fechar>✕</button></div>' +
      (!token ? '<p class="mudo">Cole o token do GitHub (só a caixa <b>repo</b>). Fica só neste aparelho. Nunca cole token em conversa.</p>' +
        '<input class="campo" id="rp-token" type="password" autocomplete="off" placeholder="ghp_…"><div class="linha"><button class="bt primario" id="rp-salvar-tk">💾 Guardar</button>' +
        '<a class="bt" target="_blank" rel="noopener" href="https://github.com/settings/tokens/new?scopes=repo&description=Meu%20Chat">Criar token</a></div>'
      : '<div class="linha"><select class="campo" id="rp-lista"><option>⏳ carregando…</option></select><button class="bt" id="rp-novo" title="Criar repositório privado">＋</button></div>' +
        '<input class="campo" id="rp-busca" placeholder="🔎 procurar arquivo…">' +
        '<div id="rp-arqs" class="mudo pequeno" style="max-height:38vh;overflow:auto;margin:6px 0"></div>' +
        '<div style="border-top:1px solid var(--li);margin-top:8px;padding-top:8px"><b>📤 Mandar para o repositório</b>' +
        '<input class="campo" id="rp-cam" placeholder="caminho, ex.: js/app.js"><textarea class="campo" id="rp-txt" rows="6" placeholder="cole o código (ou toque ☁️ num código da IA)"></textarea>' +
        '<div class="linha"><button class="bt primario" id="rp-mandar">📤 Mandar</button><button class="bt" id="rp-arquivos">📎 Mandar arquivos do aparelho</button></div>' +
        '<input type="file" id="rp-f" multiple hidden></div>' +
        '<div class="linha" style="margin-top:10px"><button class="bt" id="rp-sair">Trocar token</button></div>');
    MC.abrirPainel('painel-repo');
    if (!token) { $('#rp-salvar-tk').onclick = () => { const v = $('#rp-token').value.trim(); if (!/^(ghp_|github_pat_|gho_)/.test(v)) return MC.aviso('Cole o token (começa com ghp_ ou github_pat_).', 'erro'); token = v; MC.pref.set(TK, v); painelRepo(); }; return; }
    $('#rp-sair').onclick = () => { if (!confirm('Tirar o token deste aparelho?')) return; token = ''; MC.pref.set(TK, ''); painelRepo(); };
    $('#rp-novo').onclick = async () => { const n = (prompt('Nome do repositório novo (privado):') || '').trim().replace(/[^\w.-]+/g, '-'); if (!n) return; try { const r = await gh('POST', '/user/repos', { name: n, private: true, auto_init: true }); repo = r.full_name; MC.pref.set(RP, repo); MC.aviso('✅ Criado (privado): ' + repo, 'ok'); painelRepo(); } catch (e) { MC.aviso('⚠ ' + e.message, 'erro'); } };
    (async () => {
      try {
        const l = await gh('GET', '/user/repos?per_page=100&sort=updated');
        $('#rp-lista').innerHTML = '<option value="">— escolha o repositório —</option>' + (l || []).map((r) => '<option value="' + E(r.full_name) + '"' + (r.full_name === repo ? ' selected' : '') + '>' + (r.private ? '🔒 ' : '') + E(r.full_name) + '</option>').join('');
        if (repo) await mostrar();
      } catch (e) { $('#rp-lista').innerHTML = '<option>⚠ ' + E(e.message) + '</option>'; }
    })();
    $('#rp-lista').onchange = async () => { repo = $('#rp-lista').value; MC.pref.set(RP, repo); if (repo) await mostrar(); };
    $('#rp-busca').oninput = () => listar();
    $('#rp-mandar').onclick = async () => {
      const c = $('#rp-cam').value.trim().replace(/^\/+/, ''), t = $('#rp-txt').value;
      if (!repo) return MC.aviso('Escolha o repositório.', 'erro'); if (!c || !t) return MC.aviso('Escreva o caminho e o código.', 'erro');
      if (/(^|\/)\.env/.test(c)) return MC.aviso('⚠ .env tem senha: não mando para o repositório.', 'erro');
      try { MC.aviso('⏳ Mandando…'); await mandarArq(c, t); MC.aviso('✅ ' + c + ' está no ' + repo, 'ok'); await mostrar(); } catch (e) { MC.aviso('⚠ ' + e.message, 'erro'); }
    };
    $('#rp-arquivos').onclick = () => $('#rp-f').click();
    $('#rp-f').onchange = async () => {
      const fs = [...$('#rp-f').files].filter((f) => !/^\.env/.test(f.name)); $('#rp-f').value = ''; if (!fs.length || !repo) return;
      const pasta = (prompt('Mandar para qual pasta? (vazio = raiz)', '') || '').trim().replace(/^\/+|\/+$/g, '');
      let n = 0; for (const f of fs) { try { MC.aviso('⏳ ' + (n + 1) + '/' + fs.length + ' ' + f.name); await mandarArq((pasta ? pasta + '/' : '') + f.name, new Uint8Array(await f.arrayBuffer())); n++; await pausa(400); } catch (e) { MC.aviso('⚠ ' + f.name + ': ' + e.message, 'erro'); break; } }
      MC.aviso('✅ ' + n + ' arquivo(s) no ' + repo, 'ok'); await mostrar();
    };
  }
  async function mostrar() { const a = $('#rp-arqs'); if (!a) return; a.textContent = '⏳ lendo os arquivos…'; try { await carregarArvore(); listar(); } catch (e) { a.textContent = '⚠ ' + e.message; } }
  function listar() {
    const a = $('#rp-arqs'); if (!a) return; const q = ($('#rp-busca') || {}).value || '';
    const l = arvore.filter((x) => !q || x.path.toLowerCase().includes(q.toLowerCase())).slice(0, 300);
    a.innerHTML = l.length ? l.map((x) => '<div style="display:flex;gap:6px;align-items:center;padding:6px 0;border-bottom:1px solid var(--li)"><span style="flex:1;min-width:0;overflow-wrap:anywhere">📄 ' + E(x.path) + ' <small>' + Math.round((x.size || 0) / 1024) + ' KB</small></span><button class="bt peq" data-trazer="' + E(x.path) + '">📥</button><button class="bt peq" data-editar="' + E(x.path) + '">✏️</button></div>').join('') : '<p>Vazio.</p>';
    a.onclick = async (e) => {
      const t = e.target.closest('[data-trazer]'), ed = e.target.closest('[data-editar]'); const c = (t || ed) && (t || ed).dataset[t ? 'trazer' : 'editar']; if (!c) return;
      try { const f = await gh('GET', '/repos/' + repo + '/contents/' + enc(c) + '?ref=' + ramo); const txt = deB64(f.content || '');
        if (t) { pCaixa('// arquivo: ' + c + '\n```\n' + txt + '\n```'); MC.fecharPaineis(); }
        else { $('#rp-cam').value = c; $('#rp-txt').value = txt; $('#rp-txt').scrollIntoView({ behavior: 'smooth' }); } }
      catch (er) { MC.aviso('⚠ ' + er.message, 'erro'); }
    };
  }
  function mandarCodigo(texto, lang) {
    painelRepo();
    setTimeout(() => { const t = $('#rp-txt'); if (t) { t.value = texto; const ext = { javascript: 'js', js: 'js', html: 'html', css: 'css', python: 'py', py: 'py', json: 'json', bash: 'sh', sh: 'sh' }[lang] || 'txt'; if (!$('#rp-cam').value) $('#rp-cam').value = 'novo.' + ext; $('#rp-cam').focus(); } }, 300);
  }

  /* ───────────── ⌨️ TERMINAL NO CHAT ───────────── */
  const LIGAR_CEL = 'pkg install -y ttyd && ttyd -W -i 127.0.0.1 -p 7681 bash';
  const LIGAR_PC = 'ttyd -W -i 127.0.0.1 -p 7681 cmd';
  const LINGUAS = /^(bash|sh|shell|zsh|console|terminal|termux|cmd|bat|batch|powershell|ps1)$/i;
  const PARECE = /^\s*(\$ |pkg |apt |npm |npx |node |python3? |pip3? |git |cd |ls|mkdir |cp |mv |cat |echo |curl |wget |termux-|dir\b|winget )/m;
  const PERIGO = /\brm\s+-[a-z]*[rf]|\brmdir\b|\bdel\s+\/[sq]|\bformat\b|\bmkfs|\bdd\s+if=|\bshred\b|\bgit\s+(reset\s+--hard|clean\s+-[a-z]*f|push\s+(-f|--force))|\bdrop\s+(table|database)\b/i;
  // no programa do PC (Meu Chat .exe) o terminal já vem ligado, numa porta própria
  try { if (!window.miniskPC && window.parent !== window && window.parent.miniskPC) window.miniskPC = window.parent.miniskPC; } catch (e) {}
  const PC = !!(window.miniskPC && window.miniskPC.portas && window.miniskPC.portas.terminal);
  const PORTA_T = PC ? window.miniskPC.portas.terminal : 7681;
  let ws = null, saida = '';
  const ligado = () => !!(ws && ws.readyState === 1);
  const termOn = () => MC.pref.get('term-chat', false);
  function escrever(t) {
    t = String(t).replace(/\x1b\[[0-9;?]*[A-Za-z]/g, '').replace(/\x1b\][^\x07]*\x07/g, '').replace(/\r\n/g, '\n').replace(/\r/g, '');
    for (const ch of t) { if (ch === '\b') saida = saida.slice(0, -1); else saida += ch; }
    if (saida.length > 120000) saida = saida.slice(-80000);
    const o = $('#mt-saida'); if (o) { o.textContent = saida; o.scrollTop = o.scrollHeight; }
  }
  function conectar() {
    return new Promise((ok) => {
      try { ws && ws.close(); } catch (e) {}
      try { ws = new WebSocket('ws://127.0.0.1:' + PORTA_T + '/ws', ['tty']); } catch (e) { escrever('Não conectei: ' + e.message + '\n'); return ok(false); }
      ws.binaryType = 'arraybuffer'; let abriu = false;
      ws.onopen = () => { abriu = true; ws.send(JSON.stringify({ AuthToken: '', columns: 90, rows: 24 })); escrever('✅ Conectado.\n'); estado(); ok(true); };
      ws.onmessage = (e) => { const u8 = new Uint8Array(e.data instanceof ArrayBuffer ? e.data : new TextEncoder().encode(e.data)); if (u8[0] === 48) escrever(new TextDecoder().decode(u8.subarray(1))); };
      ws.onclose = () => { estado(); if (!abriu) { escrever('❌ Não achei o terminal. Celular: no Termux cole o comando do 📋. Computador: rode o ttyd.\n'); ok(false); } };
      ws.onerror = () => {};
      setTimeout(() => { if (!abriu) ok(false); }, 4000);
    });
  }
  const mandar = (t) => { if (ligado()) ws.send('0' + t); };
  function estado() { const e = $('#mt-estado'); if (e) e.innerHTML = ligado() ? '● ligado' : '● desligado'; if (e) e.style.color = ligado() ? '#3fb950' : '#f85149'; }
  function barra() {
    let t = $('#mt-term'); if (t) return t;
    t = document.createElement('div'); t.id = 'mt-term';
    t.style.cssText = 'position:fixed;left:0;right:0;bottom:0;height:36dvh;z-index:30;background:#07110d;color:#d7f5e3;border-top:2px solid #2f81f7;display:flex;flex-direction:column;font-size:13px';
    t.innerHTML = '<div style="display:flex;gap:6px;align-items:center;padding:4px 6px;overflow-x:auto;flex-shrink:0">' +
      '<b>⌨️</b><span id="mt-estado"></span><button class="bt peq" id="mt-con">🔁 Conectar</button><button class="bt peq" id="mt-cp" title="Copiar o comando que liga o terminal">📋 Ligar</button>' +
      '<button class="bt peq" id="mt-c">Ctrl+C</button><button class="bt peq" id="mt-volta">↩ Saída</button><button class="bt peq" id="mt-x">✕</button></div>' +
      '<div id="mt-kits" style="display:flex;gap:6px;padding:2px 6px 4px;overflow-x:auto;flex-shrink:0"></div>' +
      '<pre id="mt-saida" style="flex:1;margin:0;padding:6px 8px;overflow:auto;white-space:pre-wrap;word-break:break-word;font:12px/1.4 ui-monospace,Consolas,monospace"></pre>' +
      '<div style="display:flex;gap:4px;padding:4px 6px;flex-shrink:0"><input id="mt-in" class="campo" style="flex:1;font-family:ui-monospace,monospace;margin:0" placeholder="comando e Enter" autocapitalize="off" autocorrect="off" spellcheck="false"><button class="bt peq primario" id="mt-ir">⏎</button></div>';
    document.body.appendChild(t);
    $('#mt-saida').textContent = saida; estado();
    if (MC.kits) MC.kits.pintar($('#mt-kits'));
    $('#mt-con').onclick = () => conectar();
    $('#mt-cp').onclick = () => PC ? MC.aviso('No programa do PC o terminal já vem ligado: toque em 🔁 Conectar.') : MC.copiar(/Windows|Win64|Win32/.test(navigator.userAgent) ? LIGAR_PC : LIGAR_CEL);
    $('#mt-c').onclick = () => mandar('\x03');
    $('#mt-volta').onclick = () => { const s = saida.trim().slice(-3000); if (!s) return MC.aviso('O terminal ainda não mostrou nada.'); pCaixa('Saída do terminal:\n```\n' + s + '\n```'); };
    $('#mt-x').onclick = () => trocarTerm(false);
    const ir = () => { const i = $('#mt-in'); mandar(i.value + '\r'); i.value = ''; };
    $('#mt-ir').onclick = ir; $('#mt-in').onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); ir(); } };
    return t;
  }
  async function rodar(texto) {
    const cmd = String(texto).split('\n').map((l) => l.replace(/^\s*\$ /, '').replace(/\s+$/, '')).filter((l) => l.trim() && !/^\s*#/.test(l)).join('\n');
    if (!cmd) return;
    if (PERIGO.test(cmd) && !confirm('⚠️ Este comando APAGA ou desfaz coisas:\n\n' + cmd.slice(0, 600) + '\n\nRodar mesmo assim?')) return;
    if (!termOn()) trocarTerm(true);
    if (!ligado() && !(await conectar())) return MC.aviso('⌨️ O terminal não está ligado. Toque em 📋 Ligar, cole no Termux e depois 🔁 Conectar.', 'erro');
    for (const l of cmd.split('\n')) { mandar(l + '\r'); await pausa(120); }
  }
  function trocarTerm(on) {
    MC.pref.set('term-chat', on);
    document.body.classList.toggle('mt-on', on);
    const b = $('#bt-ghterm'); if (b) b.style.outline = on ? '2px solid #2f81f7' : '';
    if (on) { barra().hidden = false; if (!ligado()) conectar(); } else { const t = $('#mt-term'); if (t) t.hidden = true; }
  }
  // botões nos códigos da IA: ▶ Rodar (comandos, com terminal ligado) e ☁️ (manda para o repositório)
  function enfeitar(raiz) {
    (raiz || document).querySelectorAll('.codigo').forEach((cb) => {
      if (cb.dataset.mt) return; cb.dataset.mt = '1';
      const cab = cb.querySelector('.cab-cod'); if (!cab) return;
      const lang = ((cab.querySelector('b') || {}).textContent || '').trim();
      const code = () => ((cb.querySelector('pre code') || cb.querySelector('pre') || cb.querySelector('code') || {}).textContent || '');
      if (LINGUAS.test(lang) || PARECE.test(code())) { const b = document.createElement('button'); b.className = 'bt peq mt-rodar'; b.textContent = '▶ Rodar'; b.title = 'Rodar no terminal'; b.onclick = (e) => { e.stopPropagation(); rodar(code()); }; cab.appendChild(b); }
      const n = document.createElement('button'); n.className = 'bt peq'; n.textContent = '☁️'; n.title = 'Mandar para o repositório'; n.onclick = (e) => { e.stopPropagation(); mandarCodigo(code(), lang.toLowerCase()); }; cab.appendChild(n);
    });
  }
  const st = document.createElement('style');
  st.textContent = 'body:not(.mt-on) .mt-rodar{display:none}body.mt-on #app{height:64dvh!important;max-height:64dvh!important;min-height:0!important}';
  document.head.appendChild(st);
  new MutationObserver((ms) => { for (const m of ms) for (const n of m.addedNodes) if (n.nodeType === 1) enfeitar(n); }).observe(document.body, { childList: true, subtree: true });
  function botoes() {
    const cofre = $('#bt-cofre'); if (!cofre || $('#bt-ghrepo')) return;
    const r = document.createElement('button'); r.className = 'ic'; r.id = 'bt-ghrepo'; r.title = 'Repositório (GitHub): trazer e mandar'; r.textContent = '☁️'; r.onclick = painelRepo;
    const t = document.createElement('button'); t.className = 'ic'; t.id = 'bt-ghterm'; t.title = 'Terminal no chat (liga/desliga)'; t.textContent = '⌨️'; t.onclick = () => trocarTerm(!termOn());
    cofre.before(r, t);
    enfeitar();
    if (termOn()) trocarTerm(true);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', botoes); else botoes();
  MC.repo = { abrir: painelRepo, mandarArq };
  // manda um arquivo do app para ~/sk/NOME no terminal (em pedaços) — os 🧰 Kits usam
  async function arquivo(nome, dados) {
    if (PC) { // no PC: a ponte do programa grava o arquivo direto (sem pedaços)
      const u8 = typeof dados === 'string' ? new TextEncoder().encode(dados) : dados; let d = ''; for (let i = 0; i < u8.length; i += 0x8000) d += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000));
      const r = await fetch('http://127.0.0.1:' + window.miniskPC.portas.ponte + '/enviar', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Codigo': window.miniskPC.codigo }, body: JSON.stringify({ projeto: 'sk', arquivos: [{ p: nome, b64: btoa(d) }] }) }).then((x) => x.json());
      if (!r.ok) throw new Error(r.erro || 'a ponte do PC não gravou');
      return r.pasta + '\\' + nome.split('/').join('\\');
    }
    const u8 = typeof dados === 'string' ? new TextEncoder().encode(dados) : dados; let d = ''; for (let i = 0; i < u8.length; i += 0x8000) d += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); d = btoa(d);
    nome = String(nome).replace(/["']/g, '').replace(/(^|\/)\.\.(?=\/)/g, '');
    const alvo = '"$HOME/sk/' + nome + '"', tmp = '"$HOME/sk/' + nome + '.b64"';
    mandar(' mkdir -p "$(dirname ' + alvo + ')"; : > ' + tmp + '\r'); await pausa(200);
    for (let i = 0; i < d.length; i += 900) { mandar(" printf %s '" + d.slice(i, i + 900) + "' >> " + tmp + '\r'); await pausa(140); }
    mandar(' base64 -d ' + tmp + ' > ' + alvo + ' && rm ' + tmp + '\r'); await pausa(300);
    return '~/sk/' + nome;
  }
  async function garantir() { if (!termOn()) trocarTerm(true); if (ligado()) return true; const ok = await conectar(); if (!ok) MC.aviso('⌨️ Ligue o terminal: toque em 📋 Ligar, cole no Termux e depois 🔁 Conectar.', 'erro'); return ok; }
  MC.terminal = { PC, rodar, mandar, arquivo, garantir, ligado, ligar: () => trocarTerm(true), desligar: () => trocarTerm(false) };
})(window.MC);
