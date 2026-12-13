/* =========================================================================
   AI Studio — modo-juridico.js (13/12-A) · ⚖️ MODO JURÍDICO
   O mesmo jeito do AI Studio (importar → rodar → IA), só que para PROCESSO:
   📥 Entrada  — PDF (um ou vários), Word, .txt, imagens, .zip, ou do 🐙 repositório.
                 Páginas que são FOTO: 📷 OCR (lê a imagem) aqui mesmo.
   1️⃣ Organizar — separa as peças, datas, ordem cronológica (mesmo motor da receita Python).
                 ⌨️ No PC: roda a receita "Resumir processo" no terminal de verdade.
   2️⃣ Limpar   — filtros com nome + frases para tirar + REGEX (tira só o que casa).
   3️⃣ Resumo   — manda o texto já limpo para a IA do AI Studio (gasta pouco).
   ⚖️ Levar para o Jurídico — o texto limpo/resumo vai para o ⚡ Processar.
   ========================================================================= */
(function () {
  'use strict';
  if (window.AIS_modoJuridico) return;
  const PDFJS = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/';
  const $id = (i) => document.getElementById(i);
  const E = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const toast = (t, k) => { try { MODULE_UI.toast(t, k || 'info'); } catch (e) { console.log(t); } };
  const pref = { get: (k, d) => { try { const v = localStorage.getItem('mj:' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }, set: (k, v) => { try { localStorage.setItem('mj:' + k, JSON.stringify(v)); } catch (e) {} } };
  const pausa = () => new Promise((r) => setTimeout(r, 0));
  let pdfjs = null, paginas = [], fontes = [], res = null, nome = 'processo';
  const FILTROS = [['rodape', '🧾 Rodapé do sistema (Num. … Pág., nº do documento, evento)'], ['assinatura', '✍️ Assinatura eletrônica e autenticidade'], ['links', '🔗 Linhas que são só link'], ['paginas', '🔢 Números de página soltos'], ['repetidos', '📑 Cabeçalho repetido em muitas páginas'], ['juntar', '🧵 Juntar linhas quebradas no meio da frase']];

  // ───────── leitura ─────────
  async function pdf() { if (!pdfjs) { pdfjs = await import(PDFJS + 'pdf.min.mjs'); pdfjs.GlobalWorkerOptions.workerSrc = PDFJS + 'pdf.worker.min.mjs'; } return pdfjs; }
  async function lerArquivo(f, st) {
    const n = f.name;
    if (/\.pdf$/i.test(n)) {
      const P = await pdf(), u8 = new Uint8Array(await f.arrayBuffer()), doc = await P.getDocument({ data: u8.slice() }).promise;
      fontes.push({ nome: n, doc });
      for (let i = 1; i <= doc.numPages; i++) { const pg = await doc.getPage(i), tc = await pg.getTextContent(); let t = ''; for (const it of tc.items) { t += it.str; if (it.hasEOL) t += '\n'; } paginas.push({ arq: n, n: i, texto: t, doc }); if (i % 10 === 0) { st('📄 ' + n + ': ' + i + '/' + doc.numPages); await pausa(); } }
    } else if (/\.docx$/i.test(n)) {
      const z = await JSZip.loadAsync(f); let x = await z.file('word/document.xml').async('string'); x = x.replace(/<\/w:p>/g, '\n').replace(/<[^>]+>/g, '');
      const d = document.createElement('textarea'); d.innerHTML = x; paginas.push({ arq: n, n: 1, texto: d.value });
    } else if (/\.(png|jpe?g|webp|bmp|gif)$/i.test(n)) { paginas.push({ arq: n, n: 1, texto: '', img: f });
    } else if (/\.zip$/i.test(n)) {
      const z = await JSZip.loadAsync(f);
      for (const k of Object.keys(z.files).sort()) { const a = z.files[k]; if (a.dir || !/\.(pdf|docx|txt|md|png|jpe?g|webp)$/i.test(k) || /(^|\/)(__MACOSX|node_modules)\//.test(k)) continue; await lerArquivo(new File([await a.async('blob')], k.split('/').pop()), st); }
    } else paginas.push({ arq: n, n: 1, texto: await f.text() });
  }
  const semTexto = () => paginas.filter((p) => (p.texto || '').trim().length < 20);
  async function ocrPaginas(st) {
    if (!window.PC_EXTRAS || !PC_EXTRAS.ocr) throw new Error('o leitor de imagem (OCR) não está neste AI Studio');
    const l = semTexto(); let i = 0;
    for (const p of l) {
      i++; st('📷 Lendo a imagem ' + i + ' de ' + l.length + ' (' + p.arq + ' p.' + p.n + ')… pode demorar');
      let img = p.img;
      if (!img && p.doc) { const pg = await p.doc.getPage(p.n), vp = pg.getViewport({ scale: 2 }), c = document.createElement('canvas'); c.width = vp.width; c.height = vp.height; await pg.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise; img = await new Promise((ok) => c.toBlob(ok, 'image/png')); }
      try { p.texto = await PC_EXTRAS.ocr(img); p.ocr = true; } catch (e) { p.texto = ''; }
    }
  }

  // ───────── 🐙 do repositório ─────────
  function tokenGH() { for (const k of ['meuchat:gh-token', 'ais:gh-token']) { try { const v = JSON.parse(localStorage.getItem(k) || 'null'); if (v) return v; } catch (e) { const v = localStorage.getItem(k); if (v) return v; } } try { const r = JSON.parse(localStorage.getItem('sk_repo') || '{}'); return r.token || ''; } catch (e) { return ''; } }
  async function gh(url, raw) { const r = await fetch('https://api.github.com' + url, { headers: Object.assign({ Accept: raw ? 'application/vnd.github.raw' : 'application/vnd.github+json' }, tokenGH() ? { Authorization: 'Bearer ' + tokenGH() } : {}) }); if (!r.ok) throw new Error('GitHub ' + r.status); return raw ? r.blob() : r.json(); }
  async function doRepositorio(el, st) {
    if (!tokenGH()) throw new Error('ponha o token do GitHub primeiro (☁️ / 🐙 GitHub no AI Studio)');
    st('🐙 Buscando seus repositórios…');
    const repos = await gh('/user/repos?per_page=100&sort=updated');
    const box = el.querySelector('#mj-gh'); box.hidden = false;
    box.innerHTML = '<b>🐙 Escolha o repositório</b><select id="mj-repo" style="width:100%;margin:6px 0">' + repos.map((r) => '<option value="' + E(r.full_name) + '|' + E(r.default_branch) + '">' + E(r.full_name) + '</option>').join('') + '</select><button class="btn" id="mj-repo-ok">Ver os arquivos de processo</button><div id="mj-gh-l"></div>';
    box.querySelector('#mj-repo-ok').onclick = async () => {
      const [rep, br] = box.querySelector('#mj-repo').value.split('|'); st('🐙 Lendo ' + rep + '…');
      const t = await gh('/repos/' + rep + '/git/trees/' + encodeURIComponent(br) + '?recursive=1');
      const fs = (t.tree || []).filter((x) => x.type === 'blob' && /\.(pdf|docx|txt|md|png|jpe?g)$/i.test(x.path) && !/node_modules\//.test(x.path));
      box.querySelector('#mj-gh-l').innerHTML = fs.length ? fs.slice(0, 300).map((x) => '<label style="display:flex;gap:6px;font-size:13px;padding:3px 0"><input type="checkbox" value="' + E(x.path) + '"> ' + E(x.path) + '</label>').join('') + '<button class="btn primary" id="mj-gh-pegar" style="width:100%">⬇ Trazer os marcados</button>' : '<p class="small">Nenhum PDF/Word/texto nesse repositório.</p>';
      st('');
      const b = box.querySelector('#mj-gh-pegar'); if (!b) return;
      b.onclick = async () => {
        const marc = [...box.querySelectorAll('input:checked')].map((c) => c.value); if (!marc.length) return; paginas = []; fontes = [];
        for (const p of marc) { st('⬇ ' + p); const bl = await gh('/repos/' + rep + '/contents/' + p.split('/').map(encodeURIComponent).join('/') + '?ref=' + encodeURIComponent(br), true); await lerArquivo(new File([bl], p.split('/').pop()), st); }
        nome = marc[0].split('/').pop().replace(/\.\w+$/, ''); box.hidden = true; depoisDeLer(el, st);
      };
    };
    st('');
  }

  // ───────── tela ─────────
  const card = (h) => '<div style="border:1px solid var(--border,#30363d);border-radius:10px;padding:10px;margin:8px 0">' + h + '</div>';
  function abrir() {
    let w = $id('mjFundo'); if (w) w.remove();
    w = document.createElement('div'); w.id = 'mjFundo';
    w.style.cssText = 'position:fixed;inset:0;z-index:9500;background:var(--bg,#0d1117);color:var(--text,#e6edf3);display:flex;flex-direction:column';
    const f = pref.get('filtros', {});
    w.innerHTML = '<div style="display:flex;align-items:center;gap:8px;padding:8px 12px;border-bottom:1px solid var(--border,#30363d)"><b style="flex:1">⚖️ Modo Jurídico</b><button class="btn sm" id="mj-x">✕ Fechar</button></div>' +
      '<div id="mj-corpo" style="flex:1;min-height:0;overflow:auto;padding:10px 12px 60px;max-width:880px;width:100%;margin:0 auto">' +
      card('<b>📥 Entrada — o processo</b><p class="small" style="opacity:.8">PDF (um ou vários), Word, .txt, fotos, .zip — ou do seu repositório. Fica só no aparelho.</p>' +
        '<input type="file" id="mj-ent" multiple accept=".pdf,.docx,.txt,.md,.zip,.png,.jpg,.jpeg,.webp" hidden><div style="display:flex;gap:6px;flex-wrap:wrap"><button class="btn primary" id="mj-esc">📂 Escolher arquivos</button><button class="btn" id="mj-gh-b">🐙 Do repositório</button><button class="btn" id="mj-colar-b">✍️ Colar texto</button></div>' +
        '<div id="mj-gh" hidden style="margin-top:8px"></div><div id="mj-colar" hidden style="margin-top:8px"><textarea id="mj-txt" style="width:100%;min-height:100px"></textarea><button class="btn" id="mj-txt-ok">Usar o texto</button></div><p class="small" id="mj-st"></p><div id="mj-foto"></div>') +
      card('<b>1️⃣ Organizar</b> <span class="small" style="opacity:.8">peças, datas, ordem cronológica — o mesmo motor da receita Python</span><div id="mj-org" class="small" style="margin-top:4px;opacity:.85">Escolha o processo acima.</div>' +
        '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px"><button class="btn" id="mj-pc" title="Roda a receita ⚖️🤖 Resumir processo no terminal do PC">⌨️ Fazer no terminal do PC (organiza + resume)</button></div>') +
      card('<b>2️⃣ Limpar</b> <span class="small" style="opacity:.8">desligue o que não quiser — só sai o que é do sistema</span>' + FILTROS.map(([k, n]) => '<label style="display:flex;gap:8px;padding:3px 0;font-size:14px"><input type="checkbox" data-f="' + k + '"' + (f[k] === false ? '' : ' checked') + '>' + n + '</label>').join('') +
        '<b style="display:block;margin-top:8px">✂️ Frases para tirar</b><span class="small" style="opacity:.8">uma por linha — tira só a frase</span><textarea id="mj-frases" style="width:100%;min-height:55px">' + E((f.frases || []).join('\n')) + '</textarea>' +
        '<b style="display:block;margin-top:8px">🧩 Regras regex</b><span class="small" style="opacity:.8">uma por linha — tira só o que casar (ex.: <code>Documento assinado digitalmente.*</code>)</span><textarea id="mj-regex" style="width:100%;min-height:55px;font-family:monospace">' + E((f.regex || []).join('\n')) + '</textarea>' +
        '<button class="btn" id="mj-limpar" style="width:100%">🧹 Aplicar a limpeza</button><div id="mj-limpo" class="small"></div>') +
      card('<b>3️⃣ Resumo e saída</b><div id="mj-tipos" style="display:flex;flex-wrap:wrap;gap:4px 12px;margin:6px 0"></div>' +
        '<div style="display:flex;gap:6px;flex-wrap:wrap"><button class="btn primary" data-o="ia">🤖 Resumir com a IA</button><button class="btn" data-o="jur">⚖️ Levar para o Jurídico</button><button class="btn" data-o="md">⬇ PARA-IA.md</button><button class="btn" data-o="txt">⬇ Texto limpo</button><button class="btn" data-o="cp">📋 Copiar</button></div>') +
      '<div id="mj-pecas"></div></div>';
    document.body.appendChild(w);
    const st = (h) => { const s = $id('mj-st'); if (s) s.innerHTML = h; };
    $id('mj-x').onclick = () => w.remove();
    $id('mj-esc').onclick = () => $id('mj-ent').click();
    $id('mj-ent').onchange = async (e) => {
      const fs = [...e.target.files]; if (!fs.length) return; e.target.value = ''; paginas = []; fontes = []; nome = fs[0].name.replace(/\.\w+$/, '');
      try { st('⏳ Lendo…'); for (const f of fs) await lerArquivo(f, st); depoisDeLer(w, st); } catch (x) { st('❌ ' + E(x.message)); }
    };
    $id('mj-gh-b').onclick = () => doRepositorio(w, st).catch((x) => st('❌ ' + E(x.message)));
    $id('mj-colar-b').onclick = () => { $id('mj-colar').hidden = !$id('mj-colar').hidden; };
    $id('mj-txt-ok').onclick = () => { const t = $id('mj-txt').value; if (!t.trim()) return; paginas = [{ arq: 'texto', n: 1, texto: t }]; nome = 'texto-colado'; depoisDeLer(w, st); };
    $id('mj-limpar').onclick = () => organizar(w);
    w.addEventListener('change', (e) => { if (e.target.dataset.f && paginas.length) organizar(w); });
    $id('mj-pc').onclick = () => noTerminal().catch((x) => toast('⌨️ ' + x.message, 'warn'));
    w.addEventListener('click', (e) => { const b = e.target.closest('[data-o]'); if (b) saida(b.dataset.o, w); });
    if (paginas.length) depoisDeLer(w, st);
  }
  function depoisDeLer(w, st) {
    const fotos = semTexto();
    st('✅ ' + paginas.length + ' página(s) lidas.');
    $id('mj-foto').innerHTML = fotos.length ? '<p class="small" style="color:#d29922">📷 ' + fotos.length + ' página(s) são <b>foto</b> (sem texto). <button class="btn sm" id="mj-ocr">📷 Ler as fotos (OCR)</button></p>' : '';
    const b = $id('mj-ocr'); if (b) b.onclick = async () => { b.disabled = true; try { await ocrPaginas(st); st('✅ Fotos lidas.'); $id('mj-foto').innerHTML = ''; organizar(w); } catch (x) { st('❌ ' + E(x.message)); b.disabled = false; } };
    organizar(w);
  }
  function filtros() {
    const f = {}; document.querySelectorAll('#mjFundo [data-f]').forEach((c) => (f[c.dataset.f] = c.checked));
    f.frases = $id('mj-frases').value.split('\n').map((x) => x.trim()).filter(Boolean);
    f.regex = $id('mj-regex').value.split('\n').map((x) => x.trim()).filter(Boolean);
    pref.set('filtros', f); return f;
  }
  function organizar(w) {
    if (!paginas.length) return;
    res = OF.processo.organizar(paginas, filtros());
    const fd = OF.processo.fd, tipos = [...new Set(res.pecas.map((p) => p.tipo))], so = pref.get('so', null);
    $id('mj-org').innerHTML = '📂 <b>' + E(res.cnj ? 'Processo ' + res.cnj : nome) + '</b> — ' + res.pecas.length + ' peça(s) em ordem: ' + res.pecas.slice(0, 8).map((p) => fd(p.data) + ' ' + E(p.tipo)).join(' → ') + (res.pecas.length > 8 ? ' …' : '');
    const inv = res.saiu.filter((x) => x.startsWith('[regex inválido]'));
    $id('mj-limpo').innerHTML = '🧹 Saíram ' + res.saiu.length + ' linha(s)/trecho(s) de sistema. ' + (inv.length ? '<span style="color:#f85149">' + inv.length + ' regra regex com erro: ' + E(inv.map((x) => x.slice(17)).join(' · ')) + '</span> ' : '') + '<details><summary>🗑 ver o que saiu</summary><pre style="white-space:pre-wrap;max-height:35vh;overflow:auto;font-size:12px">' + E(res.saiu.join('\n')) + '</pre></details>';
    $id('mj-tipos').innerHTML = '<span class="small" style="width:100%">🎯 Levar só:</span>' + tipos.map((t) => '<label style="font-size:13px"><input type="checkbox" data-t="' + E(t) + '"' + (!so || so.includes(t) ? ' checked' : '') + '> ' + E(t) + '</label>').join('');
    $id('mj-tipos').onchange = () => { pref.set('so', escolhidos()); mostrarPecas(); };
    mostrarPecas();
  }
  function escolhidos() { const all = [...document.querySelectorAll('#mj-tipos [data-t]')], t = all.filter((c) => c.checked).map((c) => c.dataset.t); return t.length === all.length ? null : t; }
  function mostrarPecas() {
    const t = escolhidos(), fd = OF.processo.fd;
    $id('mj-pecas').innerHTML = res.pecas.filter((p) => !t || t.includes(p.tipo)).map((p) => '<details style="border:1px solid var(--border,#30363d);border-radius:10px;margin:6px 0;padding:8px"><summary><b>' + fd(p.data) + '</b> · ' + E(p.tipo) + ' <span class="small" style="opacity:.7">' + E(p.onde) + '</span></summary>' +
      (p.trecho ? '<div style="border-left:3px solid #3fb950;padding:6px 8px;margin:6px 0;white-space:pre-wrap;font-size:14px"><b>Trecho decisivo (copiado):</b>\n' + E(p.trecho) + '</div>' : '') + '<pre style="white-space:pre-wrap;font-size:13px;max-height:45vh;overflow:auto">' + E(p.texto) + '</pre></details>').join('');
  }
  const PEDIDO = 'Faça um RESUMO deste processo, em português simples, usando SÓ o material abaixo (não invente fatos, datas nem jurisprudência; cite a página entre colchetes):\n1) EM QUE PÉ ESTÁ\n2) LINHA DO TEMPO (data — o que aconteceu [página])\n3) ÚLTIMA DECISÃO e o que ela manda fazer\n4) PRAZOS E PRÓXIMO PASSO POSSÍVEL (lembre que o advogado deve conferir o prazo no sistema)\n5) PONTOS DE ATENÇÃO\n\n';
  function saida(o, w) {
    if (!res) return toast('Escolha o processo primeiro.', 'warn');
    const t = escolhidos(), md = OF.processo.paraIA(res, nome, t), limpo = OF.processo.textoLimpo(res, t);
    const material = md + (md.length + limpo.length < 80000 ? '\n\n# TEXTO LIMPO (em ordem)\n' + limpo : '');
    if (o === 'ia') { const inp = $id('userInput'); if (!inp) return toast('Não achei a caixa do chat.', 'warn'); inp.value = PEDIDO + material; inp.dispatchEvent(new Event('input')); try { MODULE_UI.autoResize(inp); } catch (e) {} w.remove(); inp.focus(); toast('🤖 O processo limpo está na caixa do chat (' + Math.round(inp.value.length / 1000) + ' mil letras). Confira e toque Enviar.', 'success'); }
    if (o === 'jur') {
      const d = { texto: limpo, titulo: 'Processo ' + (res.cnj || nome) + ' (limpo, em ordem)' };
      try { if (window.parent !== window) { window.parent.postMessage({ mjMandar: d }, '*'); toast('⚖️ Mandado para o ⚡ Processar do Jurídico.', 'success'); w.remove(); } else { localStorage.setItem('juridico:mandar', JSON.stringify(d)); baixar(nome + '-TEXTO-LIMPO.txt', limpo); toast('⚖️ Aqui o AI Studio está fora do Jurídico: baixei o texto limpo — no Jurídico, abra ⚡ Processar → 📂 e escolha ele.', 'warn'); } } catch (e) { toast(e.message, 'error'); }
    }
    if (o === 'md') baixar(nome + '-PARA-IA.md', md);
    if (o === 'txt') baixar(nome + '-TEXTO-LIMPO.txt', limpo);
    if (o === 'cp') navigator.clipboard.writeText(material).then(() => toast('📋 Copiado.'), () => toast('Não deu para copiar.', 'warn'));
  }
  function baixar(n, t) { const u = URL.createObjectURL(new Blob([t], { type: 'text/plain;charset=utf-8' })), a = document.createElement('a'); a.href = u; a.download = n; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); }

  // ───────── ⌨️ terminal do PC: roda a receita Python de verdade ─────────
  async function noTerminal() {
    if (!res) throw new Error('escolha o processo primeiro');
    if (!(window.PC_EXTRAS && PC_EXTRAS.escreverArquivo)) throw new Error('aqui não tem o terminal do PC (use o AI Studio do PC).');
    if (!PC_EXTRAS._ligado || !PC_EXTRAS._ligado()) { PC_EXTRAS.abrirTerminal(); for (let i = 0; i < 24 && !PC_EXTRAS._ligado(); i++) await new Promise((r) => setTimeout(r, 250)); }
    if (!PC_EXTRAS._ligado()) throw new Error('o terminal não ligou');
    const rec = (window.AIS_RECEITAS_PRONTAS || []).find((r) => r.id === 'pr-resumir_processo');
    if (!rec) throw new Error('a receita de resumo não está neste AI Studio');
    const txt = await PC_EXTRAS.escreverArquivo(nome.replace(/[^\w.\-]+/g, '_') + '-texto-limpo.txt', OF.processo.textoLimpo(res, escolhidos()));
    const py = await PC_EXTRAS.escreverArquivo('resumir_processo.py', rec.code);
    const ponte = await PC_EXTRAS.escreverArquivo('mj_rodar.py', 'import os, json, runpy\nos.environ["SK_ESCOLHIDOS"] = json.dumps([r"' + txt + '"])\nrunpy.run_path(r"' + py + '", run_name="__main__")\n');
    const pc = !!(window.miniskPC && window.miniskPC.portas);
    if (pc) { PC_EXTRAS._mandar('set "SKPY=python" & where py >nul 2>nul && set "SKPY=py"\r'); await new Promise((r) => setTimeout(r, 300)); PC_EXTRAS._mandar('%SKPY% -u "' + ponte + '"\r'); }
    else PC_EXTRAS._mandar(' command -v python >/dev/null || pkg install -y python; pip install -q pypdf 2>/dev/null; python -u ' + ponte + '\r');
    toast('⌨️ Rodando no terminal: organiza e resume. Na 1ª vez ele pede a chave grátis da IA numa janelinha.', 'success');
  }

  // ───────── botão ─────────
  function botao() {
    const bar = document.querySelector('.chat-toolbar'); if (!bar) return setTimeout(botao, 500);
    if ($id('mjBtn')) return;
    const b = document.createElement('button'); b.id = 'mjBtn'; b.className = 'btn sm'; b.textContent = '⚖️ Modo Jurídico'; b.title = 'Processo: importar → organizar → limpar (regex) → resumir → levar ao Jurídico'; b.onclick = abrir;
    bar.insertBefore(b, bar.firstChild);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', botao); else botao();
  window.AIS_modoJuridico = { abrir };
})();
