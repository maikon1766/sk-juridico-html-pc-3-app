/* =========================================================================
   AI Studio — partes-juntar.js · ✂️ DIVIDIR e 🧩 JUNTAR, DENTRO do chat (06/12)
   Substitui a 🧰 Ferramentas (que abria páginas HTML separadas e ficava branca).
   Tudo aqui é JS do próprio AI Studio — abre em qualquer lugar.
   ✂️ Dividir: texto/arquivo grande → partes do tamanho que você escolhe →
      ➡ manda uma por uma (a IA espera a próxima) ou põe a parte que quiser na caixa.
   🧩 Juntar arquivos: vários arquivos viram UM texto (cada um com "// arquivo: nome").
   🧩 Juntar as respostas: os códigos das últimas respostas da IA viram um arquivo só.
   ========================================================================= */
(function () {
  'use strict';
  const $ = (i) => document.getElementById(i);
  const toast = (t, tipo) => { try { MODULE_UI.toast(t, tipo || 'info'); } catch (e) { console.log(t); } };
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const TAMS = [[2000, 'pequena (~500 tokens)'], [4000, 'média (~1.000 tokens)'], [6000, 'normal (~1.500 tokens)'], [10000, 'grande (~2.500 tokens)'], [20000, 'muito grande (~5.000 tokens)']];
  const lerTam = () => { try { return JSON.parse(localStorage.getItem('pc:tamParte') || '6000') || 6000; } catch (e) { return 6000; } };
  const gravarTam = (n) => { try { localStorage.setItem('pc:tamParte', JSON.stringify(n)); } catch (e) {} };
  function dividir(texto, tam) {
    if (window.PC_EXTRAS && PC_EXTRAS.partes) return PC_EXTRAS.partes(texto, tam);
    const out = []; for (let i = 0; i < texto.length; i += tam) out.push(texto.slice(i, i + tam)); return out;
  }
  function pCaixa(t) {
    const inp = $('userInput'); if (!inp) return;
    inp.value += (inp.value.trim() ? '\n\n' : '') + t; try { MODULE_UI.autoResize(inp); } catch (e) {}
    toast('➡ Foi para a caixa (~' + Math.round(t.length / 4) + ' tokens). Confira e toque em Enviar.', 'success');
  }
  function baixar(nome, t) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([t], { type: 'text/plain;charset=utf-8' })); a.download = nome; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); }
  async function copiar(t) { try { await navigator.clipboard.writeText(t); toast('📋 Copiado.', 'success'); } catch (e) { toast('Não deu para copiar aqui.', 'warn'); } }

  let aba = 'dividir', texto = '', partesAtuais = [];
  function abrir() {
    let w = $('pjFundo'); if (w) { w.remove(); return; }
    w = document.createElement('div'); w.id = 'pjFundo';
    w.style.cssText = 'position:fixed;inset:0;z-index:9600;background:rgba(0,0,0,.55);display:flex;align-items:flex-end;justify-content:center;overscroll-behavior:none';
    w.innerHTML = '<div id="pjCaixa" style="width:100%;max-width:760px;max-height:92vh;display:flex;flex-direction:column;background:var(--bg2,#161b22);color:var(--text,#c9d1d9);border:1px solid var(--border,#30363d);border-radius:14px 14px 0 0;padding:10px 12px calc(12px + env(safe-area-inset-bottom))">' +
      '<div style="display:flex;gap:6px;align-items:center"><b style="flex:1;font-size:16px">✂️ Dividir · 🧩 Juntar</b><button class="btn sm" id="pjX">✕</button></div>' +
      '<div style="display:flex;gap:6px;margin:8px 0;flex-wrap:wrap"><button class="btn sm" data-pj="dividir">✂️ Dividir</button><button class="btn sm" data-pj="juntar">🧩 Juntar arquivos</button><button class="btn sm" data-pj="respostas">🧩 Juntar as respostas</button></div>' +
      '<div id="pjCorpo" style="flex:1;overflow:auto;overscroll-behavior:contain;min-height:0"></div></div>';
    w.addEventListener('click', clique); w.addEventListener('input', digitou); w.addEventListener('change', mudou);
    document.body.appendChild(w); pintar();
  }
  function pintar() {
    const c = $('pjCorpo'); if (!c) return;
    document.querySelectorAll('[data-pj]').forEach((b) => b.classList.toggle('primary', b.dataset.pj === aba));
    const tam = lerTam();
    if (aba === 'dividir') {
      partesAtuais = texto ? dividir(texto, tam) : [];
      c.innerHTML = '<p style="font-size:13px;opacity:.8;margin:0 0 6px">Cole o texto/código grande (ou abra um arquivo). Ele vira partes; a IA recebe uma de cada vez — <b>gasta menos e não corta no meio</b>.</p>' +
        '<textarea id="pjTexto" class="input-box" style="width:100%;min-height:120px;max-height:30vh;font-size:14px" placeholder="cole aqui…">' + esc(texto) + '</textarea>' +
        '<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin:6px 0"><button class="btn sm" id="pjAbrir">📂 Abrir arquivo</button><label style="font-size:13px">Tamanho de cada parte <select id="pjTam">' + TAMS.map(([n, r]) => '<option value="' + n + '"' + (n === tam ? ' selected' : '') + '>' + r + '</option>').join('') + '</select></label></div>' +
        (partesAtuais.length ? '<div style="font-size:14px;margin:6px 0"><b>' + partesAtuais.length + ' parte(s)</b> · ~' + Math.round(texto.length / 4) + ' tokens no total</div>' +
          '<button class="btn primary" id="pjMandar" style="width:100%;min-height:44px">➡ Mandar uma por uma para a IA</button>' +
          '<div style="margin-top:8px">' + partesAtuais.map((p, i) => '<div style="display:flex;gap:6px;align-items:center;padding:6px 0;border-bottom:1px solid var(--border,#30363d)"><span style="flex:1;font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">Parte ' + (i + 1) + ' · ~' + Math.round(p.length / 4) + ' tk · ' + esc(p.trim().slice(0, 50)) + '</span><button class="btn sm" data-caixa="' + i + '" title="Pôr esta parte na caixa">➡</button><button class="btn sm" data-cp="' + i + '" title="Copiar">📋</button></div>').join('') + '</div>' : '');
    } else if (aba === 'juntar') {
      c.innerHTML = '<p style="font-size:13px;opacity:.8;margin:0 0 6px">Escolha vários arquivos: viram UM texto, cada um com "// arquivo: nome" no começo (a IA entende onde começa cada um).</p>' +
        '<button class="btn primary" id="pjVarios" style="width:100%;min-height:44px">📂 Escolher os arquivos</button><div id="pjJunto"></div>';
    } else {
      const conv = (typeof activeConv === 'function') ? activeConv() : null;
      const blocos = [];
      (conv ? conv.messages : []).filter((m) => m.role === 'assistant').slice(-10).forEach((m) => { for (const x of String(m.content || '').matchAll(/```([^\n`]*)\n?([\s\S]*?)```/g)) blocos.push(x[2].replace(/\n$/, '')); });
      const junto = blocos.join('\n\n');
      c.innerHTML = '<p style="font-size:13px;opacity:.8;margin:0 0 6px">Pega os códigos das últimas respostas da IA (quando ela mandou em partes) e junta num arquivo só.</p>' +
        (blocos.length ? '<div style="font-size:14px;margin:6px 0"><b>' + blocos.length + ' código(s)</b> · ' + junto.split('\n').length + ' linhas</div><textarea id="pjResp" class="input-box" style="width:100%;min-height:160px;max-height:40vh;font:12px/1.4 monospace">' + esc(junto) + '</textarea>' +
          '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px"><button class="btn sm primary" id="pjRespBaixar">💾 Baixar</button><button class="btn sm" id="pjRespCp">📋 Copiar</button><button class="btn sm" id="pjRespEd">↗ Editor</button></div>' : '<p>Nenhum código nas últimas respostas desta conversa.</p>');
    }
  }
  function digitou(e) { if (e.target.id === 'pjTexto') { texto = e.target.value; clearTimeout(digitou._t); digitou._t = setTimeout(() => { const pos = e.target.selectionStart; pintar(); const t = $('pjTexto'); if (t) { t.focus(); try { t.setSelectionRange(pos, pos); } catch (er) {} } }, 500); } }
  function mudou(e) { if (e.target.id === 'pjTam') { gravarTam(+e.target.value); pintar(); } }
  async function clique(e) {
    const t = e.target;
    if (t.id === 'pjFundo' || t.id === 'pjX') { $('pjFundo').remove(); return; }
    const pj = t.closest('[data-pj]'); if (pj) { aba = pj.dataset.pj; pintar(); return; }
    const cx = t.closest('[data-caixa]'); if (cx) { pCaixa(partesAtuais[+cx.dataset.caixa]); return; }
    const cp = t.closest('[data-cp]'); if (cp) { copiar(partesAtuais[+cp.dataset.cp]); return; }
    if (t.id === 'pjAbrir') { const i = document.createElement('input'); i.type = 'file'; i.onchange = async () => { const f = i.files[0]; if (!f) return; texto = '// arquivo: ' + f.name + '\n' + (await f.text()); pintar(); }; i.click(); }
    if (t.id === 'pjMandar') {
      if (!window.PC_EXTRAS || !PC_EXTRAS.enviarEmPartes) return toast('Este AI Studio não tem o envio em partes.', 'warn');
      $('pjFundo').remove(); PC_EXTRAS.enviarEmPartes(texto);
    }
    if (t.id === 'pjVarios') {
      const i = document.createElement('input'); i.type = 'file'; i.multiple = true;
      i.onchange = async () => {
        const fs = [...i.files]; if (!fs.length) return;
        const partes = []; for (const f of fs) partes.push('// arquivo: ' + (f.webkitRelativePath || f.name) + '\n' + (await f.text()));
        const junto = partes.join('\n\n');
        $('pjJunto').innerHTML = '<div style="font-size:14px;margin:8px 0"><b>' + fs.length + ' arquivo(s)</b> juntos · ~' + Math.round(junto.length / 4) + ' tokens</div>' +
          '<div style="display:flex;gap:6px;flex-wrap:wrap"><button class="btn sm primary" id="pjJDiv">✂️ Dividir e mandar</button><button class="btn sm" id="pjJCaixa">➡ Pôr na caixa</button><button class="btn sm" id="pjJBaixar">💾 Baixar</button><button class="btn sm" id="pjJCp">📋 Copiar</button></div>';
        $('pjJDiv').onclick = () => { texto = junto; aba = 'dividir'; pintar(); };
        $('pjJCaixa').onclick = () => pCaixa(junto);
        $('pjJBaixar').onclick = () => baixar('juntos.txt', junto);
        $('pjJCp').onclick = () => copiar(junto);
      };
      i.click();
    }
    if (t.id === 'pjRespBaixar') baixar('codigo-junto.txt', $('pjResp').value);
    if (t.id === 'pjRespCp') copiar($('pjResp').value);
    if (t.id === 'pjRespEd') { try { const v = $('pjResp').value; MODULE_Code.newTab('codigo-junto', v); if (MODULE_Code.open) MODULE_Code.open(); else if (document.getElementById('codePanel').classList.contains('hidden')) MODULE_Code.togglePanel(); $('pjFundo').remove(); } catch (er) { copiar($('pjResp').value); } }
  }
  // o botão ✂️ fica na linha de digitar (ao lado do 📎) — e a 🧰 antiga some
  function botao() {
    const anexo = document.querySelector('.input-row [onclick*="fileAttach"]');
    if (anexo && !$('pjBtn')) { const b = document.createElement('button'); b.className = 'btn icon'; b.id = 'pjBtn'; b.title = 'Dividir texto grande em partes / juntar arquivos ou respostas'; b.textContent = '✂️'; b.onclick = abrir; anexo.after(b); }
    document.querySelectorAll('[onclick*="abrirFerramentas"]').forEach((b) => b.remove());
  }
  window.AIS_partes = { abrir, dividir };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', botao); else botao();
})();
