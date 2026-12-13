/* 💻 Editor ↔ Projeto ↔ Terminal — AI Studio (04/12)
   O 💻 Editor agora trabalha com PROJETO, não só com um arquivo:
   • 📦 Projeto: traz um zip, vários arquivos, uma pasta ou o projeto do Caça-Bug — CADA ARQUIVO VIRA UMA ABA
     com o caminho certo (css/estilo.css, js/app.js…), sem embolar. Projeto grande abre o 📑 índice para escolher.
   • 📑 Índice: lista todas as abas em ordem para pular direto para uma.
   • ▶ Rodar: pega TODAS as abas e roda o projeto (servir no PC/Termux, abrir aqui ou juntar num HTML).
   • ⌨ Terminal: manda a aba aberta para o terminal e executa (Python, Node, .bat, .sh).
   • 📥 Trazer: depois de servir no PC, traz de volta o que o terminal mudou ou criou (C:\Mini-SK\NOME).
   • ⬇ Zip: baixa todas as abas como projeto .zip, com as pastas. */
(function () {
  'use strict';
  const $ = (i) => document.getElementById(i);
  const toast = (t, tipo) => { try { MODULE_UI.toast(t, tipo || 'info'); } catch (e) { console.log(t); } };
  const TEXTO = /\.(html?|css|scss|less|js|mjs|cjs|jsx|ts|tsx|json|md|txt|py|sh|bat|cmd|ps1|sql|xml|svg|ya?ml|toml|ini|env\.example|csv|vue|svelte|php|java|kt|go|rs|rb|c|cpp|h|cs|webmanifest|gitignore)$/i;
  const PULAR = /(^|\/)(node_modules|\.git|\.cache|\.pythonlibs|\.upm|__pycache__|\.npm|\.venv|venv|site-packages|\.gradle|\.next|\.expo|__MACOSX|coverage|dist\/assets)(\/|$)/;
  const _pausa = () => new Promise((r) => setTimeout(r, 0));
  const _aviso = (n) => { try { MODULE_UI.toast('📦 Lendo… ' + n + ' arquivos (pulando o lixo)', 'info'); } catch (e) {} };
  const _grande = (f) => { if (f && f.size > 400e6) throw new Error('Esse .zip tem ' + (f.size / 1e9).toFixed(1) + ' GB — grande demais para o navegador. Passe antes pela receita 🗂 Raio-X da pasta (no PC): ela tira o lixo e faz um .zip pequeno.'); };
  const binarios = new Map(); // imagens e fontes do projeto (não viram aba, mas vão junto no ▶ Rodar)
  let nomeProjeto = '';
  const dec = new TextDecoder();
  const langDe = (n) => { try { return MODULE_Code.langFromName(n); } catch (e) { return 'text'; } };

  function tirarPastaDeFora(arq) {
    const partes = arq.map((a) => a.p.split('/'));
    if (partes.length && partes.every((x) => x.length > 1 && x[0] === partes[0][0])) arq.forEach((a) => { a.p = a.p.slice(partes[0][0].length + 1); });
    return arq;
  }
  async function lerArquivos(files) {
    files = [...files]; let arq = [], nome = 'projeto';
    if (files.length === 1 && /\.zip$/i.test(files[0].name)) {
      nome = files[0].name.replace(/\.zip$/i, '');
      _grande(files[0]); const z = await JSZip.loadAsync(files[0]); let _n = 0;
      for (const e of Object.values(z.files)) { if (e.dir || PULAR.test(e.name) || (e._data && e._data.uncompressedSize > 30e6)) continue; arq.push({ p: e.name, u8: await e.async('uint8array') }); if (++_n % 400 === 0) { _aviso(_n); await _pausa(); } }
    } else {
      let _n = 0, _fora = 0; for (const f of files) { const p = f.webkitRelativePath || f.name; if (PULAR.test(p) || f.size > 30e6) { _fora++; continue; } arq.push({ p, u8: new Uint8Array(await f.arrayBuffer()) }); if (++_n % 400 === 0) { _aviso(_n); await _pausa(); } } if (_fora) try { MODULE_UI.toast('🧹 Pulei ' + _fora + ' arquivo(s) de lixo/grandes (node_modules, .cache, .pythonlibs…)', 'info'); } catch (e) {}
      if (files[0].webkitRelativePath) nome = files[0].webkitRelativePath.split('/')[0];
    }
    return { nome, arq: tirarPastaDeFora(arq) };
  }
  async function doCacaBug() {
    const SK = window.parent !== window && window.parent.SK; const A = SK && SK.projeto && SK.projeto.ativo; if (!A) return null;
    const ent = await SK.projeto.entradasDe(A.id);
    return { nome: A.nome.replace(/\.zip$/i, ''), arq: tirarPastaDeFora(ent.filter((e) => !PULAR.test(e.name)).map((e) => ({ p: e.name, u8: e.data }))) };
  }

  // coloca o projeto nas abas
  async function carregarNoEditor(proj) {
    if (!proj || !proj.arq.length) return toast('Não achei arquivos.', 'warn');
    let textos = proj.arq.filter((a) => TEXTO.test(a.p) && a.u8.length < 2e6 && !/\.min\.(js|css)$/i.test(a.p) && !/package-lock\.json$/.test(a.p));
    const outros = proj.arq.filter((a) => !textos.includes(a));
    if (textos.length > 40 && window.AIS_indiceZip) {
      const falsos = textos.map((a) => ({ name: a.p, _data: { uncompressedSize: a.u8.length }, a }));
      const r = await AIS_indiceZip(proj.nome + ' (para o Editor)', falsos, falsos, (t) => Math.ceil(String(t).length / 4));
      if (!r) return toast('Cancelado.');
      if (!r.soArvore) textos = r.arquivos.map((x) => x.a);
    }
    const trocar = !STATE.codeTabs.length || confirm('Abrir o projeto "' + proj.nome + '" no Editor.\n\nOK = TROCAR as abas atuais pelas do projeto\nCancelar = JUNTAR com as abas que já estão abertas');
    MODULE_Code.sync && MODULE_Code.sync();
    if (trocar) { STATE.codeTabs = []; binarios.clear(); }
    for (const a of textos) {
      const i = STATE.codeTabs.findIndex((t) => t.name === a.p);
      const t = { id: 'tab' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), name: a.p, content: dec.decode(a.u8), language: langDe(a.p) };
      if (i >= 0) STATE.codeTabs[i] = Object.assign(STATE.codeTabs[i], { content: t.content }); else STATE.codeTabs.push(t);
    }
    outros.forEach((a) => binarios.set(a.p, a.u8));
    nomeProjeto = proj.nome;
    STATE.codeTabs.sort((x, y) => (/(^|\/)index\.html?$/i.test(y.name) ? 1 : 0) - (/(^|\/)index\.html?$/i.test(x.name) ? 1 : 0) || x.name.localeCompare(y.name));
    STATE.activeCodeTab = 0;
    MODULE_Code.loadTab ? MODULE_Code.loadTab() : MODULE_Code.switchTab(0);
    MODULE_Storage.save();
    if (!$('codePanel').classList.contains('open')) MODULE_Code.togglePanel();
    toast('📦 ' + proj.nome + ': ' + textos.length + ' arquivos viraram abas' + (outros.length ? ' (+' + outros.length + ' imagens/fontes guardadas para o ▶ Rodar)' : '') + '. Use o 📑 para achar.', 'success');
  }

  // monta o projeto a partir das abas (para rodar, juntar ou baixar)
  function projetoDasAbas() {
    MODULE_Code.sync && MODULE_Code.sync();
    const enc = new TextEncoder();
    const arquivos = STATE.codeTabs.map((t) => ({ p: t.name.replace(/^\/+/, ''), u8: enc.encode(t.content || '') }));
    binarios.forEach((u8, p) => { if (!arquivos.some((a) => a.p === p)) arquivos.push({ p, u8 }); });
    let idx = arquivos.map((a) => a.p).find((p) => /(^|\/)index\.html?$/i.test(p)) || (arquivos.find((a) => /\.html?$/i.test(a.p)) || {}).p;
    if (!idx) { // abas soltas (ex.: só HTML/CSS/JS sem nome certo): cria uma página com tudo
      const css = STATE.codeTabs.filter((t) => t.language === 'css').map((t) => t.content).join('\n');
      const js = STATE.codeTabs.filter((t) => t.language === 'javascript').map((t) => t.content).join('\n');
      const h = STATE.codeTabs.find((t) => t.language === 'html');
      if (h || css || js) { arquivos.push({ p: 'index.html', u8: enc.encode('<!doctype html><html><head><meta charset="utf-8"><style>' + css + '</style></head><body>' + (h ? h.content : '') + '<script>' + js.replace(/<\/script/gi, '<\\/script') + '</script></body></html>') }); idx = 'index.html'; }
    }
    return { nome: (nomeProjeto || 'meu-projeto').replace(/[^\w.\- ]+/g, '_').slice(0, 60), arquivos, idx };
  }

  async function rodar() { if (!STATE.codeTabs.length) return toast('O Editor está vazio. Use 📦 Projeto ou peça o código para a IA.', 'warn'); if (!window.AIS_rodarProjeto) return toast('Falta o rodar-projeto.js.', 'error'); window.AIS_rodarProjeto('rodar', projetoDasAbas()); }
  async function baixarZip() {
    const P = projetoDasAbas(); if (!P.arquivos.length) return toast('O Editor está vazio.', 'warn');
    const z = new JSZip(); P.arquivos.forEach((a) => z.file(a.p, a.u8));
    const b = await z.generateAsync({ type: 'blob', compression: 'DEFLATE' });
    const u = URL.createObjectURL(b), l = document.createElement('a'); l.href = u; l.download = P.nome + '.zip'; document.body.appendChild(l); l.click(); l.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000);
    toast('⬇ ' + P.nome + '.zip com ' + P.arquivos.length + ' arquivos.', 'success');
  }
  async function noTerminal() {
    MODULE_Code.sync && MODULE_Code.sync();
    const t = STATE.codeTabs[STATE.activeCodeTab]; if (!t || !t.content) return toast('Abra uma aba com código.', 'warn');
    if (!window.PC_EXTRAS || !PC_EXTRAS.escreverArquivo) return toast('O terminal não está disponível aqui.', 'warn');
    if (!$('pcTerm')) { PC_EXTRAS.abrirTerminal(); await new Promise((r) => setTimeout(r, 1500)); }
    if (!(PC_EXTRAS._ligado && PC_EXTRAS._ligado())) return toast('O terminal ainda não conectou. Espere 2 s (no celular: conecte o Termux) e toque de novo.', 'warn');
    const pc = !!(window.miniskPC && window.miniskPC.portas);
    const nome = t.name.split('/').pop().replace(/[^\w.\-]+/g, '_') || 'codigo.txt';
    const c = await PC_EXTRAS.escreverArquivo(nome, pc && /\.(bat|cmd)$/i.test(nome) ? t.content.replace(/\r?\n/g, '\r\n') : t.content);
    const L = t.language, mandar = (s) => PC_EXTRAS._mandar(s);
    if (L === 'python' || /\.py$/i.test(nome)) mandar((pc ? 'python "' + c + '"' : ' python ' + c) + '\r');
    else if (L === 'javascript' || /\.(js|mjs|cjs)$/i.test(nome)) mandar((pc ? 'node "' + c + '"' : ' node ' + c) + '\r');
    else if (/\.(bat|cmd)$/i.test(nome)) mandar('call "' + c + '"\r');
    else if (L === 'bash' || /\.sh$/i.test(nome)) mandar((pc ? 'bash "' + c + '"' : ' bash ' + c) + '\r');
    else if (/\.ps1$/i.test(nome)) mandar('powershell -ExecutionPolicy Bypass -File "' + c + '"\r');
    else { toast('📄 ' + nome + ' foi para ' + c + ' (não é programa para executar; para HTML use ▶ Rodar).', 'info'); return; }
    toast('⌨ ' + nome + ' foi para o terminal e está rodando.', 'success');
  }
  async function trazerDoPC() {
    const M = window.miniskPC; if (!(M && M.portas && M.portas.ponte)) return toast('Só no programa do PC.', 'warn');
    const nome = window.AIS_ultimoServido || nomeProjeto; if (!nome) return toast('Primeiro use ▶ Rodar → Servir no computador.', 'warn');
    const r = await fetch('http://127.0.0.1:' + M.portas.ponte + '/listar?projeto=' + encodeURIComponent(nome), { headers: { 'X-Codigo': M.codigo } });
    const j = await r.json(); if (!r.ok) return toast('A ponte do PC recusou: ' + (j.erro || r.status), 'error');
    const arq = (j.arquivos || []).map((a) => ({ p: a.p, u8: Uint8Array.from(atob(a.b64), (ch) => ch.charCodeAt(0)) }));
    nomeProjeto = nome;
    await carregarNoEditor({ nome, arq });
  }
  function indice(sel) {
    MODULE_Code.sync && MODULE_Code.sync();
    sel.innerHTML = '<option value="">📑 ' + STATE.codeTabs.length + ' abas</option>' + STATE.codeTabs.map((t, i) => ({ t, i })).sort((a, b) => a.t.name.localeCompare(b.t.name)).map(({ t, i }) => '<option value="' + i + '"' + (i === STATE.activeCodeTab ? ' selected' : '') + '>' + t.name.replace(/[<>&]/g, '') + '</option>').join('');
  }
  function escolherFonte() {
    const temCB = (() => { try { const SK = window.parent !== window && window.parent.SK; return !!(SK && SK.projeto && SK.projeto.ativo); } catch (e) { return false; } })();
    const inp = document.createElement('input'); inp.type = 'file'; inp.multiple = true; inp.accept = '.zip,.html,.htm,.css,.js,.json,.py,.md,.txt,.svg,.png,.jpg,.webp,.ico';
    const pasta = document.createElement('input'); pasta.type = 'file'; pasta.webkitdirectory = true; pasta.multiple = true;
    const lidar = async (files) => { try { toast('📦 Lendo…'); await carregarNoEditor(await lerArquivos(files)); } catch (e) { toast('⚠ ' + e.message, 'error'); } };
    inp.onchange = () => lidar(inp.files); pasta.onchange = () => lidar(pasta.files);
    const f = document.createElement('div'); f.style.cssText = 'position:fixed;inset:0;z-index:9700;background:rgba(0,0,0,.6);display:flex;align-items:flex-end;justify-content:center';
    f.innerHTML = '<div style="width:100%;max-width:560px;background:var(--bg2,#161b22);color:var(--text,#c9d1d9);border:1px solid var(--border,#30363d);border-radius:14px 14px 0 0;padding:14px 14px calc(14px + env(safe-area-inset-bottom))"><h3 style="margin:0 0 6px;font-size:16px">📦 Trazer um projeto para o Editor</h3><p style="font-size:13px;opacity:.8;margin:0 0 10px">Cada arquivo vira uma aba, com o caminho certo. Depois: ▶ Rodar, ⌨ Terminal ou ⬇ Zip.</p>' +
      '<div style="display:flex;flex-direction:column;gap:8px">' + (temCB ? '<button class="btn" data-o="cb">📁 O projeto em uso no Caça-Bug</button>' : '') + '<button class="btn" data-o="gh">🐙 Do GitHub (meus repositórios)</button><button class="btn" data-o="arq">📦 Um zip ou vários arquivos</button><button class="btn" data-o="pasta">📁 Uma pasta inteira</button>' + (window.miniskPC && window.miniskPC.portas ? '<button class="btn" data-o="pc">📥 Trazer de volta do PC (o que o terminal mudou)</button>' : '') + '<button class="btn" data-o="x">Cancelar</button></div></div>';
    document.body.appendChild(f);
    f.onclick = async (e) => {
      const b = e.target.closest('[data-o]'); if (!b && e.target !== f) return; f.remove(); if (!b) return;
      try { if (b.dataset.o === 'cb') await carregarNoEditor(await doCacaBug()); if (b.dataset.o === 'gh') await window.AIS_github.abrir(); if (b.dataset.o === 'arq') inp.click(); if (b.dataset.o === 'pasta') pasta.click(); if (b.dataset.o === 'pc') await trazerDoPC(); } catch (er) { toast('⚠ ' + er.message, 'error'); }
    };
  }

  function montar() {
    const h = document.querySelector('#codePanel .code-panel-header'); if (!h || h.querySelector('[data-ep]')) return;
    const st = document.createElement('style');
    st.textContent = '.code-panel-header{flex-wrap:wrap;row-gap:4px}#codeIndice{font-size:12px;min-height:28px;max-width:46%;background:var(--bg,#0d1117);color:inherit;border:1px solid var(--border,#30363d);border-radius:6px}.code-tabs{scrollbar-width:thin}';
    document.head.appendChild(st);
    const imp = h.querySelector('[onclick="MODULE_Code.importFile()"]');
    const novo = document.createElement('span'); novo.style.cssText = 'display:contents';
    novo.innerHTML = '<button class="btn sm" data-ep="proj" title="Trazer um projeto: cada arquivo vira uma aba">📦 Projeto</button><select id="codeIndice" title="Índice: pular para um arquivo"></select><button class="btn sm" data-ep="rodar" title="Rodar o projeto das abas (servir, abrir aqui ou juntar)">▶ Rodar</button><button class="btn sm" data-ep="term" title="Mandar a aba aberta para o terminal e executar">⌨ Terminal</button><button class="btn sm" data-ep="zip" title="Baixar todas as abas como .zip">⬇ Zip</button>';
    if (imp) imp.after(novo); else h.appendChild(novo);
    const sel = $('codeIndice');
    sel.onfocus = sel.onmousedown = sel.ontouchstart = () => indice(sel);
    sel.onchange = () => { if (sel.value !== '') MODULE_Code.switchTab(+sel.value); };
    indice(sel);
    h.addEventListener('click', (e) => {
      const b = e.target.closest('[data-ep]'); if (!b) return;
      const a = b.dataset.ep;
      Promise.resolve(a === 'proj' ? escolherFonte() : a === 'rodar' ? rodar() : a === 'term' ? noTerminal() : baixarZip()).catch((er) => toast('⚠ ' + er.message, 'error'));
    });
  }
  // 09/12 · 10/12: ZIP por QUALQUER botão (📂 do código ou 📎 do chat) não vira mais "um monte de letra":
  // abre o projeto no painel de código, cada arquivo numa aba, pronto para ▶ Rodar (sem gastar IA).
  const ehZip = (f) => /\.zip$/i.test(f.name || '') || /zip/i.test(f.type || '');
  document.addEventListener('change', async (e) => {
    const inp = e.target; if (!inp || (inp.id !== 'fileImportCode' && inp.id !== 'fileAttach')) return;
    const fs = [...(inp.files || [])]; const zips = fs.filter(ehZip); if (!zips.length) return;
    e.stopImmediatePropagation(); e.preventDefault();
    const resto = fs.filter((f) => !ehZip(f));
    try {
      for (const f of zips) await carregarNoEditor(await lerArquivos([f]));
      if (resto.length) { const ev = { target: { files: resto, value: '' } }; if (inp.id === 'fileAttach' && window.MODULE_Chat) MODULE_Chat.handleAttach(ev); else if (window.MODULE_Code) MODULE_Code.handleFileImport(ev); }
    } catch (er) { toast('⚠ ' + er.message, 'error'); }
    inp.value = '';
  }, true);
  window.AIS_editorProjeto = { carregarNoEditor, projetoDasAbas, rodar, baixarZip, noTerminal, trazerDoPC };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', montar); else montar();
})();
