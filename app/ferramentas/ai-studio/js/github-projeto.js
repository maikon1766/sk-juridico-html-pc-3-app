/* AI Studio — github-projeto.js (10/12): 🐙 PROJETO DO GITHUB, igual ao ☁️ do Meu Chat.
   • 📦 Projeto → 🐙 Do GitHub: aparece a lista dos seus repositórios (os 100 mais recentes); toca num → cada arquivo vira uma ABA
     (o projeto fica separado em partes, do jeito que está no repositório). Nada fica guardado no aparelho além das abas.
   • ▶ Rodar (já existe) abre na tela ou manda para o PC/Termux.
   • ⬆ GitHub manda as abas de volta num envio só (commit) — pergunta antes; não apaga nada lá; o .env nunca vai.
   O token é o MESMO do 💬 Meu Chat / ☁️ repositório (fica só neste aparelho). Nunca cole token em chat. */
(function () {
  'use strict';
  const API = 'https://api.github.com';
  const PULAR = /(^|\/)(node_modules|\.git|\.next|dist|build|\.cache|__pycache__|\.venv|venv)\//i;
  const SEGREDO = /(^|\/)(\.env(\..*)?|.*\.pem|.*\.key|id_rsa.*|credentials\.json|\.npmrc)$/i;
  const T = (m, k) => { try { (window.toast || console.log)(m, k); } catch (e) {} };
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  function token() {
    const tenta = [() => JSON.parse(localStorage.getItem('meuchat:gh-token') || '""'), () => localStorage.getItem('ais:gh-token') || '', () => JSON.parse(localStorage.getItem('sk_repo') || '{}').token || '', () => { const k = Object.keys(localStorage).find((x) => /repo/i.test(x) && /ghp_|github_pat_/.test(localStorage.getItem(x) || '')); return k ? (JSON.parse(localStorage.getItem(k)).token || '') : ''; }];
    for (const f of tenta) { try { const v = f(); if (v && /^(ghp_|github_pat_|gho_)/.test(v)) return v; } catch (e) {} }
    return '';
  }
  async function gh(caminho, op) {
    const tk = token(); if (!tk) throw new Error('Falta o token do GitHub.');
    const r = await fetch(API + caminho, Object.assign({}, op, { headers: Object.assign({ Authorization: 'Bearer ' + tk, Accept: 'application/vnd.github+json' }, op && op.body ? { 'Content-Type': 'application/json' } : {}) }));
    if (!r.ok) { const t = await r.text(); throw new Error(r.status === 401 ? 'O GitHub não aceitou o token (vencido ou errado).' : r.status === 403 ? 'O token não tem permissão (precisa de "repo").' : r.status === 404 ? 'Não achei (repositório ou ramo).' : 'GitHub ' + r.status + ': ' + t.slice(0, 160)); }
    return r.status === 204 ? null : r.json();
  }
  function janela(html) {
    const f = document.createElement('div'); f.style.cssText = 'position:fixed;inset:0;z-index:9750;background:rgba(0,0,0,.6);display:flex;align-items:flex-end;justify-content:center';
    f.innerHTML = '<div style="width:100%;max-width:600px;max-height:88vh;overflow:auto;background:var(--bg2,#161b22);color:var(--text,#c9d1d9);border:1px solid var(--border,#30363d);border-radius:14px 14px 0 0;padding:14px 14px calc(14px + env(safe-area-inset-bottom))">' + html + '</div>';
    f.addEventListener('click', (e) => { if (e.target === f || e.target.closest('[data-fechar]')) f.remove(); });
    document.body.appendChild(f); return f;
  }
  function pedirToken() {
    return new Promise((ok) => {
      const f = janela('<b style="font-size:16px">🐙 Token do GitHub</b><p style="font-size:13px;opacity:.8">Uma vez só. É o mesmo do 💬 Meu Chat. Crie em github.com → Settings → Developer settings → Tokens, com a permissão <b>repo</b>. Fica só neste aparelho. <b>Nunca cole em chat.</b></p><input id="ghp-tk" type="password" autocomplete="off" placeholder="ghp_… ou github_pat_…" style="width:100%;padding:10px;border-radius:8px;border:1px solid var(--border,#30363d);background:var(--bg,#0d1117);color:inherit"><div style="display:flex;gap:8px;margin-top:10px"><button class="btn" id="ghp-ok">✅ Guardar</button><button class="btn" data-fechar>Cancelar</button></div>');
      f.querySelector('#ghp-ok').onclick = () => { const v = f.querySelector('#ghp-tk').value.trim(); if (!/^(ghp_|github_pat_|gho_)/.test(v)) return T('Cole o token (começa com ghp_ ou github_pat_).', 'warn'); try { localStorage.setItem('ais:gh-token', v); localStorage.setItem('meuchat:gh-token', JSON.stringify(v)); } catch (e) {} f.remove(); ok(true); };
      f.addEventListener('click', (e) => { if (e.target === f || e.target.closest('[data-fechar]')) ok(false); });
    });
  }
  // ── ⬇ trazer ──
  async function abrir() {
    if (!token() && !(await pedirToken())) return;
    const f = janela('<b style="font-size:16px">🐙 Meus repositórios</b> <span style="font-size:12px;opacity:.7">(os 100 mais recentes — nada é baixado até você tocar)</span><input id="ghp-busca" placeholder="🔎 procurar" style="width:100%;margin:8px 0;padding:9px;border-radius:8px;border:1px solid var(--border,#30363d);background:var(--bg,#0d1117);color:inherit"><button class="btn" id="ghp-backup" style="width:100%;margin-bottom:6px">💾 Backup do AI Studio (conversas e memória)</button><div id="ghp-lista">⏳ Carregando…</div><div style="display:flex;gap:8px;margin-top:10px"><button class="btn" data-fechar>Fechar</button><button class="btn" id="ghp-sair" style="margin-left:auto">🔑 Trocar token</button></div>');
    f.querySelector('#ghp-backup').onclick = () => { f.remove(); const b = document.getElementById('skrepo-ai-studio'); if (b) { window.__ghBackup = true; b.click(); window.__ghBackup = false; } else T('O backup não está disponível aqui.', 'warn'); };
    f.querySelector('#ghp-sair').onclick = async () => { f.remove(); try { localStorage.removeItem('ais:gh-token'); } catch (e) {} if (await pedirToken()) abrir(); };
    let repos = [];
    try { repos = await gh('/user/repos?per_page=100&sort=updated&affiliation=owner,collaborator'); } catch (e) { f.querySelector('#ghp-lista').textContent = '⚠ ' + e.message; return; }
    const pintar = () => { const q = f.querySelector('#ghp-busca').value.toLowerCase(); f.querySelector('#ghp-lista').innerHTML = repos.filter((r) => !q || r.full_name.toLowerCase().includes(q)).map((r) => '<button class="btn" data-r="' + esc(r.full_name) + '" data-b="' + esc(r.default_branch) + '" style="display:block;width:100%;text-align:left;margin:4px 0">' + (r.private ? '🔒 ' : '🌐 ') + '<b>' + esc(r.name) + '</b> <span style="font-size:12px;opacity:.7">· ' + new Date(r.updated_at).toLocaleDateString('pt-BR') + (r.description ? ' · ' + esc(r.description.slice(0, 60)) : '') + '</span></button>').join('') || 'Nenhum.'; };
    f.querySelector('#ghp-busca').oninput = pintar; pintar();
    f.querySelector('#ghp-lista').onclick = async (e) => { const b = e.target.closest('[data-r]'); if (!b) return; f.remove(); menuRepo(b.dataset.r, b.dataset.b).catch((er) => T('⚠ ' + er.message, 'error')); };
  }
  // 10/12: tocou no repositório → VER os arquivos, BAIXAR um, BAIXAR tudo (.zip) ou ABRIR no Editor
  async function arvoreDe(full, ramo) {
    const ref = await gh('/repos/' + full + '/git/ref/heads/' + encodeURIComponent(ramo));
    const arv = await gh('/repos/' + full + '/git/trees/' + ref.object.sha + '?recursive=1');
    return { truncada: !!arv.truncated, itens: (arv.tree || []).filter((x) => x.type === 'blob' && !PULAR.test(x.path) && !SEGREDO.test(x.path)) };
  }
  async function blob(full, sha) { const b = await gh('/repos/' + full + '/git/blobs/' + sha); const bin = atob(String(b.content || '').replace(/\n/g, '')); const u8 = new Uint8Array(bin.length); for (let k = 0; k < bin.length; k++) u8[k] = bin.charCodeAt(k); return u8; }
  function baixarArq(nome, dados) { const u = URL.createObjectURL(dados instanceof Blob ? dados : new Blob([dados])); const a = document.createElement('a'); a.href = u; a.download = nome; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 5000); }
  const tam = (n) => n > 1e6 ? (n / 1e6).toFixed(1) + ' MB' : n > 1e3 ? Math.round(n / 1e3) + ' KB' : n + ' B';
  async function menuRepo(full, ramo) {
    const f = janela('<b style="font-size:16px">🐙 ' + esc(full) + '</b> <span style="font-size:12px;opacity:.7">ramo ' + esc(ramo) + '</span><div style="display:flex;flex-direction:column;gap:8px;margin:10px 0"><button class="btn" data-m="abrir">📂 Abrir no Editor (cada arquivo vira uma aba) e ▶ Rodar</button><button class="btn" data-m="zip">⬇ Baixar o projeto inteiro (.zip)</button></div><b>👁 Os arquivos</b> <span style="font-size:12px;opacity:.7">(toque em ⬇ para baixar só aquele)</span><input id="ghp-fb" placeholder="🔎 procurar arquivo" style="width:100%;margin:6px 0;padding:8px;border-radius:8px;border:1px solid var(--border,#30363d);background:var(--bg,#0d1117);color:inherit"><div id="ghp-arqs">⏳ Lendo a lista…</div><div id="ghp-ver" style="display:none;margin-top:8px"></div><div style="display:flex;gap:8px;margin-top:10px"><button class="btn" data-fechar>Fechar</button><button class="btn" data-m="voltar">← Repositórios</button></div>');
    let A; try { A = await arvoreDe(full, ramo); } catch (e) { f.querySelector('#ghp-arqs').textContent = '⚠ ' + e.message; return; }
    const pintar = () => { const q = f.querySelector('#ghp-fb').value.toLowerCase(); f.querySelector('#ghp-arqs').innerHTML = (A.truncada ? '<p style="font-size:12px">⚠ Repositório grande: a lista veio cortada.</p>' : '') + A.itens.filter((x) => !q || x.path.toLowerCase().includes(q)).slice(0, 500).map((x) => '<div style="display:flex;gap:6px;align-items:center;padding:4px 0;border-bottom:1px solid var(--border,#30363d)"><span style="flex:1;min-width:0;overflow-wrap:anywhere;font-size:13px">' + esc(x.path) + ' <span style="opacity:.6">· ' + tam(x.size || 0) + '</span></span><button class="btn sm" data-v="' + esc(x.sha) + '" data-p="' + esc(x.path) + '">👁</button><button class="btn sm" data-d="' + esc(x.sha) + '" data-p="' + esc(x.path) + '">⬇</button></div>').join(''); };
    f.querySelector('#ghp-fb').oninput = pintar; pintar();
    f.addEventListener('click', async (e) => {
      const m = e.target.closest('[data-m]'), d = e.target.closest('[data-d]'), v = e.target.closest('[data-v]');
      try {
        if (m && m.dataset.m === 'voltar') { f.remove(); return abrir(); }
        if (m && m.dataset.m === 'abrir') { f.remove(); return trazer(full, ramo); }
        if (m && m.dataset.m === 'zip') { if (typeof JSZip === 'undefined') throw new Error('Falta o leitor de zip.'); const z = new JSZip(); let n = 0; T('⬇ Baixando ' + A.itens.length + ' arquivos…'); for (const x of A.itens) { z.file(x.path, await blob(full, x.sha)); if (++n % 10 === 0) T('⬇ ' + n + '/' + A.itens.length + '…'); } baixarArq(full.split('/')[1] + '.zip', await z.generateAsync({ type: 'blob', compression: 'DEFLATE' })); T('✅ ' + full.split('/')[1] + '.zip baixado (' + n + ' arquivos, sem .env).', 'success'); }
        if (d) { baixarArq(d.dataset.p.split('/').pop(), await blob(full, d.dataset.d)); T('⬇ ' + d.dataset.p, 'success'); }
        if (v) { const u8 = await blob(full, v.dataset.v); const box = f.querySelector('#ghp-ver'); box.style.display = 'block'; box.innerHTML = '<b>' + esc(v.dataset.p) + '</b><pre style="white-space:pre-wrap;overflow-wrap:anywhere;font-size:12px;max-height:45vh;overflow:auto;background:var(--bg,#0d1117);padding:8px;border-radius:8px">' + esc(new TextDecoder().decode(u8).slice(0, 200000)) + '</pre>'; box.scrollIntoView({ behavior: 'smooth' }); }
      } catch (er) { T('⚠ ' + er.message, 'error'); }
    });
  }
  async function trazer(full, ramo) {
    T('🐙 Lendo ' + full + '…');
    const ref = await gh('/repos/' + full + '/git/ref/heads/' + encodeURIComponent(ramo));
    const arv = await gh('/repos/' + full + '/git/trees/' + ref.object.sha + '?recursive=1');
    const itens = (arv.tree || []).filter((x) => x.type === 'blob' && !PULAR.test(x.path) && !SEGREDO.test(x.path) && x.size < 1.5e6).slice(0, 600);
    const arq = []; let i = 0;
    const um = async () => { while (i < itens.length) { const x = itens[i++]; const b = await gh('/repos/' + full + '/git/blobs/' + x.sha); const bin = atob(String(b.content || '').replace(/\n/g, '')); const u8 = new Uint8Array(bin.length); for (let k = 0; k < bin.length; k++) u8[k] = bin.charCodeAt(k); arq.push({ p: x.path, u8 }); if (arq.length % 10 === 0) T('🐙 ' + arq.length + '/' + itens.length + ' arquivos…'); } };
    await Promise.all([um(), um(), um(), um(), um(), um()]);
    arq.sort((a, b) => a.p.localeCompare(b.p));
    try { localStorage.setItem('ais:gh-origem', JSON.stringify({ full, ramo })); } catch (e) {}
    await window.AIS_editorProjeto.carregarNoEditor({ nome: full.split('/')[1], arq });
    if (arv.truncated || itens.length >= 600) T('⚠ O repositório é muito grande: trouxe só os primeiros arquivos.', 'warn');
  }
  // ── ⬆ mandar de volta (um envio só) ──
  async function mandar() {
    if (!token() && !(await pedirToken())) return;
    const P = window.AIS_editorProjeto.projetoDasAbas(); if (!P.arquivos.length) return T('O Editor está vazio.', 'warn');
    let o = null; try { o = JSON.parse(localStorage.getItem('ais:gh-origem') || 'null'); } catch (e) {}
    const alvo = prompt('Mandar para qual repositório? (dono/nome)\nSe não existir, eu crio PRIVADO.', o ? o.full : '');
    if (!alvo || !/^[\w.-]+\/[\w.-]+$/.test(alvo.trim())) return; const full = alvo.trim();
    const arqs = P.arquivos.filter((a) => !SEGREDO.test(a.p) && !PULAR.test(a.p));
    let repo; try { repo = await gh('/repos/' + full); } catch (e) {
      if (!/Não achei/.test(e.message)) throw e;
      if (!confirm('O repositório ' + full + ' não existe. Criar PRIVADO e mandar os ' + arqs.length + ' arquivos?')) return;
      repo = await gh('/user/repos', { method: 'POST', body: JSON.stringify({ name: full.split('/')[1], private: true, auto_init: true }) });
      await new Promise((r) => setTimeout(r, 1500));
    }
    const ramo = (o && o.full === full && o.ramo) || repo.default_branch || 'main';
    if (!confirm('Mandar ' + arqs.length + ' arquivo(s) para ' + full + ' (ramo ' + ramo + ')?\n\nOs que têm o mesmo nome lá são TROCADOS por estes. Nada é apagado lá. O .env e chaves nunca vão.')) return;
    T('⬆ Mandando ' + arqs.length + ' arquivos…');
    const ref = await gh('/repos/' + full + '/git/ref/heads/' + encodeURIComponent(ramo)); const base = await gh('/repos/' + full + '/git/commits/' + ref.object.sha);
    const b64 = (u8) => { let s = ''; for (let k = 0; k < u8.length; k += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(k, k + 0x8000)); return btoa(s); };
    const tree = []; let i = 0;
    const um = async () => { while (i < arqs.length) { const a = arqs[i++]; const bl = await gh('/repos/' + full + '/git/blobs', { method: 'POST', body: JSON.stringify({ content: b64(a.u8), encoding: 'base64' }) }); tree.push({ path: a.p, mode: '100644', type: 'blob', sha: bl.sha }); } };
    await Promise.all([um(), um(), um(), um()]);
    const nt = await gh('/repos/' + full + '/git/trees', { method: 'POST', body: JSON.stringify({ base_tree: base.tree.sha, tree }) });
    const msg = prompt('Mensagem do envio (opcional):', 'AI Studio: ' + new Date().toLocaleString('pt-BR')) || 'AI Studio';
    const c = await gh('/repos/' + full + '/git/commits', { method: 'POST', body: JSON.stringify({ message: msg, tree: nt.sha, parents: [ref.object.sha] }) });
    await gh('/repos/' + full + '/git/refs/heads/' + encodeURIComponent(ramo), { method: 'PATCH', body: JSON.stringify({ sha: c.sha }) });
    try { localStorage.setItem('ais:gh-origem', JSON.stringify({ full, ramo })); } catch (e) {}
    T('✅ Mandado para ' + full + ' (' + arqs.length + ' arquivos, um envio só).', 'success');
  }
  window.AIS_github = { abrir, trazer, mandar };
  // botão ⬆ GitHub no cabeçalho do código
  function botao() {
    const h = document.querySelector('#codePanel .code-panel-header'); if (!h || h.querySelector('[data-gh]')) return;
    const b = document.createElement('button'); b.className = 'btn sm'; b.dataset.gh = '1'; b.title = 'Mandar as abas para um repositório do GitHub'; b.textContent = '⬆ GitHub';
    b.onclick = () => mandar().catch((e) => T('⚠ ' + e.message, 'error'));
    const z = h.querySelector('[data-ep="zip"]'); if (z) z.after(b); else h.appendChild(b);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(botao, 300)); else setTimeout(botao, 300);
  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('#skrepo-ai-studio'); if (!b || window.__ghBackup) return;
    e.stopImmediatePropagation(); e.preventDefault(); abrir().catch((er) => T('⚠ ' + er.message, 'error'));
  }, true);
  const titulo = () => { const b = document.getElementById('skrepo-ai-studio'); if (b) b.title = '☁️ Meus repositórios do GitHub (projetos e backup)'; else setTimeout(titulo, 800); }; titulo();
})();
