/* ▶ Rodar meu projeto · 🧩 Juntar num HTML — AI Studio (04/12)
   Um lugar só para jogar o código MODULAR (um .zip, vários arquivos ou uma pasta) e:
   • ▶ SERVIR (abrir rodando, como na Replit):
       - no PC: os arquivos vão para C:\Mini-SK\NOME e abrem pelo próprio programa (não precisa de Python);
       - no celular com o Termux conectado: vão para ~/sk/NOME e o servidorzinho (servir.py) abre;
   • 👁 ABRIR AQUI: junta tudo e mostra aqui dentro na hora (sem terminal);
   • 🧩 JUNTAR: vira UM arquivo .html que abre sozinho em qualquer lugar (baixar, copiar ou mandar para a IA). */
(function () {
  'use strict';
  const toast = (t, tipo) => { try { MODULE_UI.toast(t, tipo || 'info'); } catch (e) { console.log(t); } };
  const pausa = (ms) => new Promise((r) => setTimeout(r, ms));
  const PC = () => !!(window.miniskPC && window.miniskPC.portas && window.miniskPC.portas.ponte);
  const termuxLigado = () => !PC() && window.PC_EXTRAS && PC_EXTRAS._ligado && PC_EXTRAS._ligado();
  const PULAR = /(^|\/)(node_modules|\.git|\.cache|\.pythonlibs|\.upm|__pycache__|\.npm|\.venv|venv|site-packages|\.gradle|\.next|\.expo|__MACOSX|coverage|dist\/assets)(\/|$)/;
  const _pausa = () => new Promise((r) => setTimeout(r, 0));
  const _aviso = (n) => { try { MODULE_UI.toast('📦 Lendo… ' + n + ' arquivos (pulando o lixo)', 'info'); } catch (e) {} };
  const _grande = (f) => { if (f && f.size > 400e6) throw new Error('Esse .zip tem ' + (f.size / 1e9).toFixed(1) + ' GB — grande demais para o navegador. Passe antes pela receita 🗂 Raio-X da pasta (no PC): ela tira o lixo e faz um .zip pequeno.'); };
  const MIME = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp', svg: 'image/svg+xml', ico: 'image/x-icon', woff: 'font/woff', woff2: 'font/woff2', ttf: 'font/ttf', mp3: 'audio/mpeg', wav: 'audio/wav' };
  const nomeProj = (n) => String(n || 'projeto').replace(/\.zip$/i, '').replace(/[^\w.\- ]+/g, '_').replace(/^\.+/, '').slice(0, 60) || 'projeto';
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const b64u8 = (u8) => { let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return btoa(s); };
  let P = null; // { nome, arquivos: [{p, u8}], idx }

  // ── ler o que você jogou (zip, arquivos soltos ou pasta) ──
  async function ler(files) {
    files = [...files]; if (!files.length) return null;
    let arq = [], nome = 'projeto';
    if (files.length === 1 && /\.zip$/i.test(files[0].name)) {
      if (!window.JSZip) throw new Error('o leitor de zip ainda não carregou — tente de novo em 2 segundos');
      nome = files[0].name;
      _grande(files[0]); const z = await JSZip.loadAsync(files[0]); let _n = 0;
      for (const e of Object.values(z.files)) { if (e.dir || PULAR.test(e.name) || (e._data && e._data.uncompressedSize > 30e6)) continue; arq.push({ p: e.name, u8: await e.async('uint8array') }); if (++_n % 400 === 0) { _aviso(_n); await _pausa(); } }
    } else {
      let _n = 0, _fora = 0; for (const f of files) { const p = f.webkitRelativePath || f.name; if (PULAR.test(p) || f.size > 30e6) { _fora++; continue; } arq.push({ p, u8: new Uint8Array(await f.arrayBuffer()) }); if (++_n % 400 === 0) { _aviso(_n); await _pausa(); } } if (_fora) try { MODULE_UI.toast('🧹 Pulei ' + _fora + ' arquivo(s) de lixo/grandes (node_modules, .cache, .pythonlibs…)', 'info'); } catch (e) {}
      const r = files[0].webkitRelativePath; nome = r ? r.split('/')[0] : (files.find((f) => /index\.html?$/i.test(f.name)) ? 'meu-projeto' : files[0].name.replace(/\.\w+$/, ''));
    }
    // tira a pasta de fora quando todos estão dentro dela
    const partes = arq.map((a) => a.p.split('/'));
    if (partes.length && partes.every((x) => x.length > 1 && x[0] === partes[0][0])) arq.forEach((a) => { a.p = a.p.slice(partes[0][0].length + 1); });
    const idx = arq.map((a) => a.p).filter((p) => /(^|\/)index\.html?$/i.test(p)).sort((a, b) => (/(^|\/)(dist|build|public|www)\//.test(a) ? -1 : 0) - (/(^|\/)(dist|build|public|www)\//.test(b) ? -1 : 0) || a.split('/').length - b.split('/').length)[0]
      || (arq.find((a) => /\.html?$/i.test(a.p)) || {}).p;
    return { nome: nomeProj(nome), arquivos: arq, idx };
  }

  // 04/12: dentro do Caça-Bug, usa o projeto que já está em uso lá (não precisa mandar o zip de novo)
  function cacaBug() { try { const SK = window.parent !== window && window.parent.SK; return SK && SK.projeto && SK.projeto.ativo ? SK : null; } catch (e) { return null; } }
  async function doCacaBug() {
    const SK = cacaBug(); if (!SK) return null;
    const A = SK.projeto.ativo; const ent = await SK.projeto.entradasDe(A.id);
    const arq = ent.filter((e) => !PULAR.test(e.name)).map((e) => ({ p: e.name, u8: e.data }));
    const partes = arq.map((a) => a.p.split('/'));
    if (partes.length && partes.every((x) => x.length > 1 && x[0] === partes[0][0])) arq.forEach((a) => { a.p = a.p.slice(partes[0][0].length + 1); });
    const idx = arq.map((a) => a.p).filter((p) => /(^|\/)index\.html?$/i.test(p)).sort((a, b) => (/(^|\/)(dist|build|public|www)\//.test(a) ? -1 : 0) - (/(^|\/)(dist|build|public|www)\//.test(b) ? -1 : 0) || a.split('/').length - b.split('/').length)[0] || (arq.find((a) => /\.html?$/i.test(a.p)) || {}).p;
    return { nome: nomeProj(A.nome), arquivos: arq, idx };
  }

  // ── 🧩 juntar: CSS, JS e imagens dentro do HTML ──
  function juntar(p) {
    if (!p.idx) throw new Error('não achei nenhum .html para abrir');
    const mapa = new Map(p.arquivos.map((a) => [a.p, a.u8]));
    const dec = new TextDecoder();
    const usados = [], faltou = [];
    const achar = (rel, base) => {
      if (!rel || /^(https?:|data:|blob:|\/\/|#|mailto:|javascript:)/i.test(rel)) return null;
      const dir = base.includes('/') ? base.slice(0, base.lastIndexOf('/') + 1) : '';
      let alvo; try { alvo = decodeURIComponent(new URL(rel.split('?')[0].split('#')[0], 'http://x/' + dir).pathname.slice(1)); } catch (e) { return null; }
      const d = mapa.get(alvo); if (d) usados.push(alvo); else faltou.push(rel); return d ? { p: alvo, d } : null;
    };
    const dataUri = (p, d) => 'data:' + (MIME[(p.split('.').pop() || '').toLowerCase()] || 'application/octet-stream') + ';base64,' + b64u8(d);
    const cssCom = (css, base) => css.replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/g, (t, q, u) => { const a = achar(u, base); return a ? 'url(' + dataUri(a.p, a.d) + ')' : t; });
    let h = dec.decode(mapa.get(p.idx));
    let modulos = /<script[^>]*type=["']module["']/i.test(h);
    h = h.replace(/<link\b[^>]*rel=["']?stylesheet["']?[^>]*>/gi, (t) => { const m = t.match(/href=["']([^"']+)["']/i); const a = m && achar(m[1], p.idx); return a ? '<style>' + cssCom(dec.decode(a.d), a.p) + '</style>' : t; });
    h = h.replace(/<script\b([^>]*)\bsrc=["']([^"']+)["']([^>]*)>\s*<\/script>/gi, (t, x, src, y) => { const a = achar(src, p.idx); if (!a) return t; const js = dec.decode(a.d); if (/^\s*(import|export)\s/m.test(js)) modulos = true; return '<script' + x + y + '>' + js.replace(/<\/script/gi, '<\\/script') + '</script>'; });
    h = h.replace(/(<img\b[^>]*\bsrc=["'])([^"']+)(["'])/gi, (t, a1, src, a3) => { const a = achar(src, p.idx); return a ? a1 + dataUri(a.p, a.d) + a3 : t; });
    h = h.replace(/(<link\b[^>]*rel=["'][^"']*icon[^"']*["'][^>]*href=["'])([^"']+)(["'])/gi, (t, a1, src, a3) => { const a = achar(src, p.idx); return a ? a1 + dataUri(a.p, a.d) + a3 : t; });
    h = h.replace(/<style>([\s\S]*?)<\/style>/gi, (t, css) => '<style>' + cssCom(css, p.idx) + '</style>');
    return { html: h, usados: [...new Set(usados)].length, faltou: [...new Set(faltou)], modulos };
  }

  // ── ▶ servir ──
  async function servirPC(p) {
    const M = window.miniskPC, url = 'http://127.0.0.1:' + M.portas.ponte;
    const lotes = []; let lote = [], tam = 0;
    for (const a of p.arquivos) { lote.push({ p: a.p, b64: b64u8(a.u8) }); tam += a.u8.length; if (tam > 8e6) { lotes.push(lote); lote = []; tam = 0; } }
    if (lote.length) lotes.push(lote);
    let pasta = '';
    for (let i = 0; i < lotes.length; i++) {
      estado('Mandando para o computador… ' + (i + 1) + ' de ' + lotes.length);
      const r = await fetch(url + '/enviar', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Codigo': M.codigo }, body: JSON.stringify({ projeto: p.nome, arquivos: lotes[i] }) });
      const j = await r.json(); if (!r.ok) throw new Error(j.erro || 'a ponte do PC recusou'); pasta = j.pasta;
    }
    const abrir = 'http://127.0.0.1:' + M.portas.app + '/casa/' + encodeURIComponent(p.nome) + '/' + p.idx.split('/').map(encodeURIComponent).join('/');
    estado('✅ Pronto: está em ' + pasta + '. Abrindo…');
    try { PC_EXTRAS._escrever && PC_EXTRAS._escrever('\n▶ Projeto ' + p.nome + ' em ' + pasta + '\n  Abre em: ' + abrir + '\n'); } catch (e) {}
    if (M.navegador) M.navegador(abrir); else window.open(abrir, '_blank');
    return abrir;
  }
  async function servirTermux(p) {
    const total = p.arquivos.reduce((n, a) => n + a.u8.length, 0);
    if (total > 1.5e6) throw new Error('grande demais para mandar pelo terminal do celular (' + Math.round(total / 1e6) + ' MB). Use 👁 Abrir aqui ou 🧩 Juntar.');
    const z = new JSZip(); p.arquivos.forEach((a) => z.file(a.p, a.u8));
    const d = b64u8(await z.generateAsync({ type: 'uint8array', compression: 'DEFLATE' }));
    const mandar = (t) => PC_EXTRAS._mandar(t);
    const kit = await (await fetch('kits/servir.py')).text();
    const k64 = b64u8(new TextEncoder().encode(kit));
    mandar(' mkdir -p ~/sk; : > ~/sk/servir.py.b64; : > ~/sk/' + p.nome + '.zip.b64\r'); await pausa(250);
    for (let i = 0; i < k64.length; i += 900) { mandar(" printf %s '" + k64.slice(i, i + 900) + "' >> ~/sk/servir.py.b64\r"); await pausa(150); }
    for (let i = 0; i < d.length; i += 900) { estado('Mandando para o Termux… ' + Math.round(i / d.length * 100) + '%'); mandar(" printf %s '" + d.slice(i, i + 900) + "' >> ~/sk/" + p.nome + '.zip.b64\r'); await pausa(150); }
    mandar(' base64 -d ~/sk/servir.py.b64 > ~/sk/servir.py; base64 -d ~/sk/' + p.nome + '.zip.b64 > ~/sk/' + p.nome + '.zip; rm -f ~/sk/*.b64; command -v unzip >/dev/null || pkg install -y unzip; command -v python >/dev/null || pkg install -y python; rm -rf ~/sk/' + p.nome + '; mkdir -p ~/sk/' + p.nome + ' && unzip -oq ~/sk/' + p.nome + '.zip -d ~/sk/' + p.nome + ' && python ~/sk/servir.py ~/sk/' + p.nome + '\r');
    estado('✅ Mandado. O endereço para abrir aparece no terminal (o servidorzinho mostra).');
  }

  // ── tela ──
  const css = `#rpFundo{position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:9700;display:flex;align-items:flex-end;justify-content:center}
#rpCaixa{width:100%;max-width:760px;max-height:92vh;overflow:auto;overscroll-behavior:contain;background:var(--bg2,#161b22);color:var(--text,#c9d1d9);border:1px solid var(--border,#30363d);border-radius:14px 14px 0 0;padding:14px 14px calc(14px + env(safe-area-inset-bottom))}
#rpCaixa h3{margin:0 0 4px;font-size:17px}#rpCaixa .p{font-size:13px;opacity:.8;margin:4px 0 10px}
#rpSolta{border:2px dashed var(--border,#30363d);border-radius:12px;padding:18px;text-align:center;font-size:15px;margin:8px 0}
#rpSolta.em{border-color:var(--accent,#58a6ff);background:rgba(88,166,255,.08)}
.rpL{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}.rpL button,.rpL label{flex:1 1 9em;min-height:44px;display:flex;align-items:center;justify-content:center;border:1px solid var(--border,#30363d);background:var(--bg3,#21262d);color:inherit;border-radius:8px;font-size:14px;cursor:pointer;text-align:center;padding:4px 8px}
.rpL .f{background:var(--accent,#58a6ff);color:#0d1117;font-weight:600}.rpL button:disabled{opacity:.45}
#rpInfo{font-size:14px;margin:8px 0;white-space:pre-wrap}#rpEstado{font-size:14px;min-height:1.3em;margin-top:8px}
#rpVer{position:fixed;inset:0;z-index:9800;background:#fff;display:flex;flex-direction:column}#rpVer .b{display:flex;gap:8px;padding:8px;background:#0d1117}#rpVer iframe{flex:1;border:0;width:100%}`;
  function estado(t) { const e = document.getElementById('rpEstado'); if (e) e.textContent = t; }
  function abrirPainel(modo, pronto) {
    if (!document.getElementById('rpCss')) { const st = document.createElement('style'); st.id = 'rpCss'; st.textContent = css; document.head.appendChild(st); }
    const f = document.createElement('div'); f.id = 'rpFundo';
    const ondeServir = PC() ? 'no computador (C:\\Mini-SK)' : termuxLigado() ? 'no Termux' : '';
    f.innerHTML = '<div id="rpCaixa"><h3>' + (modo === 'juntar' ? '🧩 Juntar num HTML só' : '▶ Rodar meu projeto') + '</h3>' +
      '<p class="p">Jogue aqui o seu código modular: um <b>.zip</b>, vários arquivos (index.html, .css, .js) ou uma <b>pasta</b> inteira.</p>' +
      (cacaBug() ? '<div class="rpL"><button class="f" data-rp="cb">📁 Usar o projeto do Caça-Bug: ' + esc(cacaBug().projeto.ativo.nome) + '</button></div><p class="p">…ou outro:</p>' : '') +
      '<div id="rpSolta">📥 Solte aqui, ou escolha:<div class="rpL"><label>📦 Zip ou arquivos<input type="file" id="rpArq" multiple accept=".zip,.html,.htm,.css,.js,.mjs,.json,.svg,.png,.jpg,.jpeg,.webp,.ico,.woff,.woff2,.ttf" hidden></label><label>📁 Uma pasta<input type="file" id="rpPasta" webkitdirectory multiple hidden></label></div></div>' +
      '<div id="rpInfo"></div>' +
      '<div class="rpL"><button class="f" data-rp="servir" disabled>▶ Servir ' + (ondeServir || '(precisa do PC ou do Termux)') + '</button><button data-rp="ver" disabled>👁 Abrir aqui</button><button data-rp="limpar" disabled>🧽 Limpar e pôr em ordem</button></div>' +
      '<div class="rpL"><button data-rp="baixar" disabled>🧩 Baixar HTML único</button><button data-rp="copiar" disabled>📋 Copiar o HTML</button><button data-rp="ia" disabled>➤ Mandar para a IA</button><button data-rp="receita" disabled>📜 Rodar uma receita neste projeto</button></div>' +
      '<div id="rpEstado"></div><div class="rpL"><button data-rp="fechar">Fechar</button></div></div>';
    document.body.appendChild(f);
    const caixa = f.querySelector('#rpSolta');
    let originais = [];
    const carregar = async (files) => {
      originais = [...files];
      try {
        estado('Lendo…'); P = await ler(files); if (!P) return estado('');
        mostrarInfo();
      } catch (e) { estado('⚠ ' + e.message); }
    };
    function mostrarInfo() {
      {
        const tam = P.arquivos.reduce((n, a) => n + a.u8.length, 0);
        f.querySelector('#rpInfo').textContent = '📦 ' + P.nome + ' — ' + P.arquivos.length + ' arquivos (' + (tam / 1024).toFixed(0) + ' KB)\n' + (P.idx ? '🏠 Página principal: ' + P.idx : '⚠ Não achei index.html: não dá para abrir como app.');
        f.querySelectorAll('[data-rp]').forEach((b) => { if (b.dataset.rp !== 'fechar') b.disabled = b.dataset.rp === 'receita' ? !P : !P.idx || (b.dataset.rp === 'servir' && !ondeServir); });
        estado(P.idx ? 'Pronto. Escolha o que fazer.' : '');
      }
    }
    if (pronto) { P = pronto; setTimeout(mostrarInfo, 0); }
    f.querySelector('#rpArq').onchange = (e) => carregar(e.target.files);
    f.carregarCB = async () => { try { estado('Pegando o projeto do Caça-Bug…'); P = await doCacaBug(); mostrarInfo(); } catch (e) { estado('⚠ ' + e.message); } };
    f.querySelector('#rpPasta').onchange = (e) => carregar(e.target.files);
    caixa.addEventListener('dragover', (e) => { e.preventDefault(); caixa.classList.add('em'); });
    caixa.addEventListener('dragleave', () => caixa.classList.remove('em'));
    caixa.addEventListener('drop', (e) => { e.preventDefault(); caixa.classList.remove('em'); carregar(e.dataTransfer.files); });
    f.addEventListener('click', async (e) => {
      const b = e.target.closest('[data-rp]'); if (!b || b.disabled) return;
      const a = b.dataset.rp;
      if (a === 'fechar') return f.remove();
      if (a === 'cb') return f.carregarCB();
      if (a === 'receita') {
        if (!window.AIS_receitas || !AIS_receitas.comArquivos) return estado('⚠ As receitas não carregaram.');
        let fs = originais.length === 1 && /\.zip$/i.test(originais[0].name) ? originais : null;
        if (!fs) { if (!window.JSZip) return estado('⚠ O leitor de zip não carregou.'); estado('⏳ Juntando o projeto num .zip…'); const z = new JSZip(); P.arquivos.forEach((x) => z.file(x.p, x.u8)); fs = [new File([await z.generateAsync({ type: 'blob' })], String(P.nome || 'projeto').replace(/\.zip$/i, '') + '.zip', { type: 'application/zip' })]; }
        f.remove(); AIS_receitas.comArquivos(fs); return;
      }
      try {
        if (a === 'servir') { b.disabled = true; if (PC()) await servirPC(P); else await servirTermux(P); window.AIS_ultimoServido = P.nome; b.disabled = false; return; }
        if (a === 'limpar') { limpar(P, f); return; }
        let j;
        try { estado('⏳ Montando a prévia (módulos, .tsx, JSON, imagens)…'); const v = await window.AIS_previaViva(P.arquivos, P.idx); j = { html: v.html, faltou: [], modulos: 0, avisosV: v.avisos }; }
        catch (x) { j = juntar(P); j.avisosV = ['(modo simples: ' + x.message + ')']; }
        const aviso = (j.avisosV && j.avisosV.length ? j.avisosV.slice(0, 4).join(' · ') + ' ' : '') + (j.faltou.length ? '⚠ Não achei: ' + j.faltou.slice(0, 6).join(', ') + (j.faltou.length > 6 ? '…' : '') + '. ' : '') + '';
        if (a === 'ver') { mostrar(j.html, P.nome); estado('👁 Aberto. ' + aviso); }
        if (a === 'baixar') { const bl = new Blob([j.html], { type: 'text/html' }); const u = URL.createObjectURL(bl); const l = document.createElement('a'); l.href = u; l.download = P.nome + '-UNICO.html'; document.body.appendChild(l); l.click(); l.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); estado('🧩 ' + P.nome + '-UNICO.html baixado (' + j.usados + ' arquivos juntados). ' + aviso); }
        if (a === 'copiar') { await navigator.clipboard.writeText(j.html); estado('📋 HTML copiado (' + (j.html.length / 1024).toFixed(0) + ' KB). ' + aviso); }
        if (a === 'ia') { const inp = document.getElementById('userInput'); inp.value = (inp.value ? inp.value + '\n\n' : '') + 'Arquivo único do projeto ' + P.nome + ':\n```html\n' + j.html + '\n```\n'; try { MODULE_UI.autoResize(inp); } catch (er) {} f.remove(); toast('➤ O HTML juntado foi para a caixa (~' + Math.ceil(j.html.length / 4).toLocaleString('pt-BR') + ' tokens).', 'success'); }
      } catch (er) { estado('⚠ ' + er.message); b.disabled = false; }
    });
  }
  // ── 🧽 limpar: começa no index e segue quem chama quem; o que ninguém chama sai ──
  const LIXO_RX = /(^|\/)(node_modules|\.git|\.cache|\.pythonlibs|\.upm|__pycache__|\.npm|\.venv|venv|site-packages|\.gradle|\.next|\.expo|__MACOSX|coverage)(\/|$)|(^|\/)(\.DS_Store|Thumbs\.db)$|\.(log|tmp|bak)$/i;
  const SEMPRE_RX = /(^|\/)(package\.json|tsconfig\.json|vite\.config\.\w+|manifest\.json|[^/]*\.webmanifest|sw\.js|service-worker\.js|\.replit|replit\.nix|capacitor\.config\.\w+)$|(^|\/)\.github\/workflows\/|(^|\/)(readme|leia|plano|manual|mapa)[^/]*\.(md|txt)$/i;
  function ligacoes(P) {
    const M = new Map(P.arquivos.map((a) => [a.p, a])), nomes = new Map(); P.arquivos.forEach((a) => { const b = a.p.split('/').pop().toLowerCase(); if (!nomes.has(b)) nomes.set(b, []); nomes.get(b).push(a.p); });
    const pastas = new Set(); P.arquivos.forEach((a) => { const s = a.p.split('/'); for (let i = 1; i < s.length; i++) pastas.add(s.slice(0, i).join('/') + '/'); });
    const norm = (p) => { const o = []; for (const s of p.split('/')) { if (s === '..') o.pop(); else if (s && s !== '.') o.push(s); } return o.join('/'); };
    const tenta = (b) => { for (const e of ['', '.js', '.ts', '.tsx', '.jsx', '.mjs', '.json', '.css', '/index.js', '/index.ts', '/index.tsx']) if (M.has(b + e)) return [b + e]; return pastas.has(b.replace(/\/?$/, '/')) ? P.arquivos.filter((a) => a.p.startsWith(b.replace(/\/?$/, '/'))).map((a) => a.p) : []; };
    const res = (de, r) => { r = r.split(/[?#]/)[0]; if (!r || /^(https?:|data:|blob:|mailto:|#|\/\/)/i.test(r)) return []; const d = de.includes('/') ? de.slice(0, de.lastIndexOf('/') + 1) : '';
      let o = r.startsWith('/') ? tenta(norm(r.slice(1))) : /^[@~]\//.test(r) ? ['client/src/', 'src/', ''].map((b) => tenta(norm(b + r.slice(2)))).find((x) => x.length) || [] : tenta(norm(d + r));
      if (!o.length) { const b = r.split('/').pop().toLowerCase(); if (b.includes('.') && nomes.has(b)) o = nomes.get(b); } return o; };
    const usado = new Map(), fila = [], dec = new TextDecoder();
    const por = (p, por) => { if (!usado.has(p) && !LIXO_RX.test(p)) { usado.set(p, por); fila.push(p); } };
    if (P.idx) por(P.idx, 'início');
    P.arquivos.forEach((a) => { if (SEMPRE_RX.test(a.p)) por(a.p, 'configuração/manual'); if (/(^|\/)(src|client\/src)\/(main|index)\.(tsx|ts|jsx|js)$/.test(a.p)) por(a.p, 'início'); });
    const ordem = [];
    while (fila.length) {
      const p = fila.shift(); ordem.push(p); if (!/\.(html?|css|m?js|cjs|jsx|tsx?|json|webmanifest|svg|vue)$/i.test(p)) continue;
      const t = dec.decode(M.get(p).u8), refs = new Set();
      t.replace(/(?:src|href|data|poster)\s*=\s*["']([^"'<>]+)["']/gi, (m, r) => refs.add(r)); t.replace(/url\(\s*["']?([^"')]+)["']?\s*\)/gi, (m, r) => refs.add(r));
      t.replace(/from\s*["']([^"']+)["']|import\s*\(?\s*["']([^"']+)["']|require\(\s*["']([^"']+)["']|importScripts\(\s*["']([^"']+)["']|Worker\(\s*["']([^"']+)["']|fetch\(\s*["']([^"']+)["']/g, (m, ...g) => { const r = g.slice(0, 6).find(Boolean); if (r) refs.add(r); });
      t.replace(/["'`]([\w@~.\-\/]{2,160}\.[a-z0-9]{1,6})["'`]/gi, (m, r) => refs.add(r)); t.replace(/["'`]((?:\.{0,2}\/)?[\w@~.\-]+(?:\/[\w@~.\-]+)*\/)["'`]/g, (m, r) => refs.add(r));
      refs.forEach((r) => res(p, r).forEach((x) => por(x, p)));
    }
    return { usado, ordem };
  }
  function limpar(P, f) {
    const { usado, ordem } = ligacoes(P);
    const lixo = P.arquivos.filter((a) => LIXO_RX.test(a.p)), sobra = P.arquivos.filter((a) => !usado.has(a.p) && !LIXO_RX.test(a.p));
    const peso = (p) => /\.html?$/i.test(p) ? 0 : /\.css$/i.test(p) ? 1 : /\.(m?js|tsx?|jsx)$/i.test(p) ? 2 : 3;
    const fica = ordem.map((p) => P.arquivos.find((a) => a.p === p)).sort((a, b) => (a.p === P.idx ? -1 : b.p === P.idx ? 1 : 0) || peso(a.p) - peso(b.p) || ordem.indexOf(a.p) - ordem.indexOf(b.p));
    const box = document.createElement('div'); box.id = 'rpLimpo';
    box.innerHTML = '<p><b>🧽 Fica: ' + fica.length + '</b> (o que o projeto usa, em ordem: página → estilos → scripts → resto). <b>Sai: ' + (sobra.length + lixo.length) + '</b> (' + sobra.length + ' que ninguém chama + ' + lixo.length + ' de lixo). Os de "ninguém chama" vêm desmarcados — marque o que quiser manter.</p>' +
      '<div style="max-height:34vh;overflow:auto;font-size:13px">' + sobra.map((a) => '<label style="display:flex;gap:6px;padding:3px 0"><input type="checkbox" data-sobra="' + esc(a.p) + '"> ' + esc(a.p) + '</label>').join('') + '</div>' +
      '<div class="rpL"><button class="f" data-lp="editor">📂 Abrir o projeto limpo no Editor</button><button data-lp="zip">⬇ Baixar o .zip limpo</button><button data-lp="usar">👁 Usar o limpo aqui</button></div>';
    const velho = f.querySelector('#rpLimpo'); if (velho) velho.remove();
    f.querySelector('#rpEstado').before(box);
    const escolhido = () => { const extra = [...box.querySelectorAll('[data-sobra]:checked')].map((c) => P.arquivos.find((a) => a.p === c.dataset.sobra)); return { nome: P.nome + '-limpo', arquivos: fica.concat(extra), idx: P.idx }; };
    box.onclick = async (e) => {
      const b = e.target.closest('[data-lp]'); if (!b) return; const L = escolhido();
      if (b.dataset.lp === 'editor') { if (window.AIS_editorProjeto) { await AIS_editorProjeto.carregarNoEditor({ nome: L.nome, arq: L.arquivos }); f.remove(); } else estado('Editor indisponível.'); }
      if (b.dataset.lp === 'zip') { const z = new JSZip(); L.arquivos.forEach((a) => z.file(L.nome + '/' + a.p, a.u8)); z.file(L.nome + '/LIMPEZA.md', '# Ficaram de fora\n' + sobra.filter((a) => !L.arquivos.includes(a)).map((a) => '- ' + a.p).join('\n') + '\n\n(+ ' + lixo.length + ' arquivos de lixo)\n'); const bl = await z.generateAsync({ type: 'blob', compression: 'DEFLATE' }); const u = URL.createObjectURL(bl), l = document.createElement('a'); l.href = u; l.download = L.nome + '.zip'; document.body.appendChild(l); l.click(); l.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); estado('🧽 Zip limpo: ' + L.arquivos.length + ' arquivos.'); }
      if (b.dataset.lp === 'usar') { P.arquivos = L.arquivos; P.nome = L.nome; estado('🧽 Agora o 👁 Abrir aqui usa o projeto limpo (' + L.arquivos.length + ' arquivos).'); }
    };
    estado('🧽 Pronto — confira abaixo.');
  }
  function mostrar(html, nome) {
    const v = document.createElement('div'); v.id = 'rpVer';
    v.innerHTML = '<div class="b"><button class="btn sm" id="rpVoltar">← Voltar</button><b style="color:#c9d1d9;align-self:center">👁 ' + esc(nome) + '</b></div><iframe allow="clipboard-read; clipboard-write; microphone"></iframe>';
    document.body.appendChild(v); v.querySelector('iframe').srcdoc = html; v.querySelector('#rpVoltar').onclick = () => v.remove();
  }
  window.AIS_rodarProjeto = abrirPainel;
  window.AIS_juntarProjeto = juntar;
})();
