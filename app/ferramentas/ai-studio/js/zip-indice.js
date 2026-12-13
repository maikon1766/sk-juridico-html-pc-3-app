/* 📑 Índice do zip — AI Studio (04/12)
   Antes de mandar um projeto .zip para a IA, mostra a lista dos arquivos com o tamanho
   (em tokens) e você marca só o que precisa. Mandar menos = gastar menos.
   Também dá para mandar só o índice (a árvore) e pedir os arquivos depois. */
(function () {
  'use strict';
  const css = `#zxFundo{position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:9700;display:flex;align-items:flex-end;justify-content:center}
#zxCaixa{width:100%;max-width:760px;max-height:90vh;display:flex;flex-direction:column;background:var(--bg2,#161b22);color:var(--text,#c9d1d9);border:1px solid var(--border,#30363d);border-radius:14px 14px 0 0;padding:12px 12px calc(12px + env(safe-area-inset-bottom))}
#zxCaixa h3{margin:0 0 4px;font-size:16px}#zxCaixa .p{font-size:13px;opacity:.75;margin:2px 0 8px}
#zxBusca{width:100%;box-sizing:border-box;font-size:16px;padding:8px;border-radius:8px;border:1px solid var(--border,#30363d);background:var(--bg,#0d1117);color:inherit}
#zxLista{flex:1;min-height:200px;overflow:auto;overscroll-behavior:contain;margin:8px 0;border:1px solid var(--border,#30363d);border-radius:8px}
#zxLista label{display:flex;gap:8px;align-items:center;padding:7px 8px;border-bottom:1px solid var(--border,#30363d);font-size:14px;cursor:pointer}
#zxLista label span{flex:1;min-width:0;overflow-wrap:anywhere}#zxLista label small{opacity:.7;white-space:nowrap}
.zxL{display:flex;gap:6px;flex-wrap:wrap}.zxL button{flex:1 1 7em;min-height:40px;border:1px solid var(--border,#30363d);background:var(--bg3,#21262d);color:inherit;border-radius:8px;font-size:14px;cursor:pointer}
.zxL button.f{background:var(--accent,#58a6ff);color:#0d1117;font-weight:600}#zxTotal{font-size:14px;margin:4px 0 8px}`;
  const PRINCIPAL = /(^|\/)(index\.html?|main\.(js|ts|tsx|jsx)|app\.(js|ts|tsx|jsx)|package\.json|manifest\.json|sw\.js|server\.(js|ts)|routes\.(js|ts)|vite\.config\.\w+|README\.md|LEIA-ME\.md)$/i;
  window.AIS_indiceZip = function (nome, todos, uteis, est) {
    return new Promise(async (ok) => {
      if (!document.getElementById('zxCss')) { const st = document.createElement('style'); st.id = 'zxCss'; st.textContent = css; document.head.appendChild(st); }
      const tam = {}; for (const x of uteis) { try { tam[x.name] = (x._data && x._data.uncompressedSize) || 0; } catch (e) { tam[x.name] = 0; } }
      const tok = (n) => Math.ceil(n / 4);
      const marcado = new Set(uteis.filter((x) => PRINCIPAL.test(x.name)).map((x) => x.name));
      const f = document.createElement('div'); f.id = 'zxFundo';
      f.innerHTML = '<div id="zxCaixa"><h3>📑 Índice de ' + nome.replace(/[<>&]/g, '') + '</h3><p class="p">' + todos.length + ' arquivos no zip, ' + uteis.length + ' de código ou texto. Marque só o que a IA precisa ler: quanto menos, mais barato. Já deixei marcados os principais.</p>' +
        '<input id="zxBusca" type="search" placeholder="🔎 Procurar arquivo (ex.: index, routes, .css)">' +
        '<div class="zxL" style="margin-top:6px"><button data-z="todos">Marcar todos</button><button data-z="nenhum">Desmarcar todos</button><button data-z="vistos">Marcar os que aparecem</button></div>' +
        '<div id="zxLista"></div><div id="zxTotal"></div>' +
        '<div class="zxL"><button class="f" data-z="mandar">➤ Mandar os marcados</button><button data-z="arvore">🌳 Só o índice</button><button data-z="cancelar">Cancelar</button></div></div>';
      document.body.appendChild(f);
      const lista = f.querySelector('#zxLista'), busca = f.querySelector('#zxBusca');
      const visiveis = () => { const q = busca.value.toLowerCase().trim(); return uteis.filter((x) => !q || x.name.toLowerCase().includes(q)); };
      const total = () => { let n = 0; marcado.forEach((k) => { n += tam[k] || 0; }); f.querySelector('#zxTotal').textContent = marcado.size + ' marcados · uns ' + tok(n).toLocaleString('pt-BR') + ' tokens (mais a pergunta e as regras)'; };
      const pintar = () => { const v = visiveis().slice(0, 1500); lista.innerHTML = v.map((x, i) => '<label><input type="checkbox" data-n="' + encodeURIComponent(x.name) + '"' + (marcado.has(x.name) ? ' checked' : '') + '><span>' + x.name.replace(/[<>&]/g, '') + '</span><small>' + (tam[x.name] ? '~' + tok(tam[x.name]).toLocaleString('pt-BR') + ' tk' : '') + '</small></label>').join('') || '<p class="p" style="padding:8px">Nada com essa busca.</p>'; total(); };
      lista.addEventListener('change', (e) => { const n = e.target.dataset && e.target.dataset.n; if (!n) return; const k = decodeURIComponent(n); if (e.target.checked) marcado.add(k); else marcado.delete(k); total(); });
      busca.oninput = pintar; pintar();
      const fim = (v) => { f.remove(); ok(v); };
      f.addEventListener('click', (e) => {
        const b = e.target.closest('[data-z]'); if (!b) return;
        const z = b.dataset.z;
        if (z === 'todos') { uteis.forEach((x) => marcado.add(x.name)); pintar(); }
        else if (z === 'nenhum') { marcado.clear(); pintar(); }
        else if (z === 'vistos') { visiveis().forEach((x) => marcado.add(x.name)); pintar(); }
        else if (z === 'arvore') fim({ soArvore: true });
        else if (z === 'cancelar') fim(null);
        else if (z === 'mandar') { if (!marcado.size) return fim({ soArvore: true }); fim({ arquivos: uteis.filter((x) => marcado.has(x.name)) }); }
      });
    });
  };
})();
