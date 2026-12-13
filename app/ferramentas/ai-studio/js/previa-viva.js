/* =========================================================================
   AI Studio — previa-viva.js (11/12-A) · 👁 PRÉVIA QUE RODA PROJETO MODULAR
   Pega TODOS os arquivos do projeto e monta UMA página que roda sozinha:
   - CSS (com imagens/fontes de dentro), scripts normais, na ordem do index;
   - módulos (import/export) que chamam outros módulos — inclusive .ts/.tsx/.jsx;
   - fetch('dados/x.json') e afins respondem com os arquivos do projeto;
   - pacotes (react, lucide…) vêm da internet (esm.sh);
   - erros aparecem numa faixa vermelha em cima (toque para encolher).
   window.AIS_previaViva(arquivos [{p,u8}], idx) -> { html, avisos[], usados }
   ========================================================================= */
(function () {
  'use strict';
  const BABEL = 'https://cdn.jsdelivr.net/npm/@babel/standalone@7.26.4/babel.min.js';
  const REACT = '18.3.1';
  const MIME = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp', ico: 'image/x-icon', svg: 'image/svg+xml', woff2: 'font/woff2', woff: 'font/woff', ttf: 'font/ttf', otf: 'font/otf', mp3: 'audio/mpeg', mp4: 'video/mp4', wav: 'audio/wav', json: 'application/json', txt: 'text/plain', md: 'text/plain', csv: 'text/csv', html: 'text/html', htm: 'text/html', xml: 'application/xml', css: 'text/css', js: 'text/javascript', webmanifest: 'application/json', pdf: 'application/pdf' };
  const ext = (p) => (p.split('.').pop() || '').toLowerCase();
  const b64 = (u8) => { let s = ''; for (let i = 0; i < u8.length; i += 32768) s += String.fromCharCode.apply(null, u8.subarray(i, i + 32768)); return btoa(s); };
  const RE_IMP = /(\bimport\s*(?:[\w$*{}\s,]+?\s*from\s*)?|\bexport\s*(?:\*\s*(?:as\s+\w+\s*)?|\{[^}]*\}\s*)from\s*|\bimport\s*\(\s*)(['"])([^'"]+)\2/g;
  let babelP = null;
  const carregarBabel = () => window.Babel ? Promise.resolve() : (babelP = babelP || new Promise((ok, erro) => { const s = document.createElement('script'); s.src = BABEL; s.onload = ok; s.onerror = () => { babelP = null; erro(new Error('não consegui baixar o leitor de TSX (sem internet?)')); }; document.head.appendChild(s); }));

  async function montar(arquivos, idx) {
    const M = new Map(arquivos.map((a) => [a.p.replace(/^\.?\//, ''), a.u8]));
    const dec = new TextDecoder(), txt = (p) => dec.decode(M.get(p));
    const avisos = [], usados = new Set([idx]);
    const dirDe = (p) => p.includes('/') ? p.slice(0, p.lastIndexOf('/') + 1) : '';
    const norm = (p) => { const o = []; for (const s of p.split('/')) { if (s === '..') o.pop(); else if (s && s !== '.') o.push(s); } return o.join('/'); };
    const EXTS = ['', '.js', '.mjs', '.ts', '.tsx', '.jsx', '.json', '/index.js', '/index.ts', '/index.tsx', '/index.jsx'];
    const achar = (b) => { for (const e of EXTS) if (M.has(b + e)) return b + e; return null; };
    const base = dirDe(idx);
    function resolver(de, esp) {
      esp = esp.split(/[?#]/)[0];
      if (!esp || /^(https?:|data:|blob:|\/\/|#|mailto:|javascript:)/i.test(esp)) return null;
      if (esp.startsWith('/')) return achar(norm(esp.slice(1))) || achar(norm(base + esp.slice(1))) || achar(norm('client/' + esp.slice(1))) || achar(norm('public/' + esp.slice(1)));
      if (/^[@~]\//.test(esp)) { for (const b of ['client/src/', 'src/', base + 'src/', '']) { const r = achar(norm(b + esp.slice(2))); if (r) return r; } return null; }
      if (esp.startsWith('@shared/')) return achar(norm('shared/' + esp.slice(8)));
      if (esp.startsWith('@assets/')) return achar(norm('attached_assets/' + esp.slice(8)));
      if (esp.startsWith('.')) return achar(norm(dirDe(de) + esp));
      return achar(norm(dirDe(de) + esp)); // "js/x.js" sem ./ (comum em HTML)
    }
    const dataUri = (p) => { usados.add(p); return 'data:' + (MIME[ext(p)] || 'application/octet-stream') + ';base64,' + b64(M.get(p)); };
    const cssCom = (css, de) => css.replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/g, (t, q, u) => { const r = resolver(de, u); return r ? 'url(' + dataUri(r) + ')' : t; })
      .replace(/@import\s+(?:url\()?\s*['"]([^'"]+)['"]\s*\)?\s*;/g, (t, u) => { const r = resolver(de, u); return r ? (usados.add(r), cssCom(txt(r), r)) : t; });

    // ---------- módulos ----------
    const mods = new Map(), pacotes = new Set(), cssMod = [];
    let precisaBabel = false;
    async function modulo(p, codigoInline) {
      const chave = codigoInline != null ? p + '#inline' + mods.size : p;
      if (mods.has(chave)) return chave;
      mods.set(chave, { js: '', deps: [] });
      if (codigoInline == null) usados.add(p);
      const e = ext(p);
      if (codigoInline == null && e === 'css') { cssMod.push(cssCom(txt(p), p)); mods.get(chave).js = 'export default {};'; return chave; }
      if (codigoInline == null && e === 'json') { mods.get(chave).js = 'export default ' + txt(p) + ';'; return chave; }
      if (codigoInline == null && !/^(js|mjs|cjs|ts|tsx|jsx)$/.test(e)) { mods.get(chave).js = 'export default ' + JSON.stringify(dataUri(p)) + ';'; return chave; }
      let js = codigoInline != null ? codigoInline : txt(p);
      if (/^(ts|tsx|jsx)$/.test(e) || (e === 'js' && /<[A-Z][\w.]*[\s/>]|return\s*\(\s*</.test(js) && /from\s+['"]react['"]/.test(js))) {
        precisaBabel = true; await carregarBabel();
        try { js = Babel.transform(js, { filename: p, sourceType: 'module', presets: [['typescript', { isTSX: e !== 'ts', allExtensions: true }], ['react', { runtime: 'automatic' }]] }).code; }
        catch (x) { avisos.push('❌ ' + p + ': ' + String(x.message).split('\n')[0]); }
      }
      const deps = [], achados = [];
      js.replace(RE_IMP, (all, pre, q, esp) => { achados.push(esp); return all; });
      for (const esp of achados) {
        if (!/^[./~]/.test(esp) && !/^@(\/|shared\/|assets\/)/.test(esp)) { pacotes.add(esp); continue; }
        const r = resolver(p, esp);
        if (!r) { avisos.push('⚠️ ' + p + ' chama "' + esp + '", que não existe no projeto'); continue; }
        deps.push([esp, await modulo(r)]);
      }
      js = js.replace(RE_IMP, (all, pre, q, esp) => { const d = deps.find((x) => x[0] === esp); return d ? pre + q + 'sk-mod:' + d[1] + q : all; });
      js = js.replace(/import\.meta\.env/g, '(window.__ENV__)');
      Object.assign(mods.get(chave), { js, deps: deps.map((d) => d[1]) });
      return chave;
    }

    // ---------- a página ----------
    let h = txt(idx); const entradas = [];
    h = h.replace(/<link\b[^>]*rel=["']?stylesheet["']?[^>]*>/gi, (t) => { const m = t.match(/href=["']([^"']+)["']/i), r = m && resolver(idx, m[1]); if (!r) return t; usados.add(r); return '<style data-de="' + r + '">' + cssCom(txt(r), r) + '</style>'; });
    h = h.replace(/<style\b([^>]*)>([\s\S]*?)<\/style>/gi, (t, a, css) => /data-de=/.test(a) ? t : '<style' + a + '>' + cssCom(css, idx) + '</style>');
    h = h.replace(/(<(?:img|source|video|audio|link)\b[^>]*?\b(?:src|href|poster)=["'])([^"']+)(["'])/gi, (t, a1, s, a3) => { if (/rel=["']?(stylesheet|manifest)/i.test(t)) return t; const r = resolver(idx, s); return r ? a1 + dataUri(r) + a3 : t; });
    h = h.replace(/<link\b[^>]*rel=["']?manifest["']?[^>]*>/gi, '');
    // scripts: guarda para trocar depois (precisa de await)
    const scripts = []; h = h.replace(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi, (t, attrs, corpo) => { scripts.push({ attrs, corpo }); return '\u0000S' + (scripts.length - 1) + '\u0000'; });
    const prontos = [];
    for (const s of scripts) {
      const src = (s.attrs.match(/\bsrc=["']([^"']+)["']/i) || [])[1], mod = /type=["']module["']/i.test(s.attrs);
      if (src) {
        const r = resolver(idx, src);
        if (!r) { prontos.push(/^(https?:)?\/\//i.test(src) ? '<script' + s.attrs + '></' + 'script>' : '<!-- faltou: ' + src + ' -->'); if (!/^(https?:)?\/\//i.test(src)) avisos.push('⚠️ o index chama "' + src + '", que não existe'); continue; }
        if (mod || /\.(tsx?|jsx)$/i.test(r) || /^\s*(import|export)\s/m.test(txt(r))) { const k = await modulo(r); entradas.push(k); prontos.push('<!-- módulo: ' + r + ' -->'); }
        else { usados.add(r); prontos.push('<script' + s.attrs.replace(/\s*\bsrc=["'][^"']*["']/i, '') + '>/* ' + r + ' */\n' + txt(r).replace(/<\/script/gi, '<\\/script') + '\n</' + 'script>'); }
      } else if (mod) { const k = await modulo(idx, s.corpo); entradas.push(k); prontos.push('<!-- módulo de dentro do index -->'); }
      else prontos.push('<script' + s.attrs + '>' + s.corpo + '</' + 'script>');
    }
    h = h.replace(/\u0000S(\d+)\u0000/g, (t, i) => prontos[+i]);

    // ordem: dependências primeiro
    const ordem = [], vis = new Map();
    const visita = (k) => { if (vis.get(k) === 2) return; if (vis.get(k) === 1) { avisos.push('🔁 dois arquivos se chamam em roda: ' + k); return; } vis.set(k, 1); (mods.get(k) || { deps: [] }).deps.forEach(visita); vis.set(k, 2); ordem.push(k); };
    entradas.forEach(visita);
    // arquivos que o código pode pedir com fetch
    const dados = {}; let tam = 0;
    for (const [p, u8] of M) { if (/\.(json|txt|md|csv|html?|svg|xml|webmanifest)$/i.test(p) && u8.length < 1.5e6 && tam < 6e6) { dados[p] = b64(u8); tam += u8.length; } }
    // pacotes
    const mapa = { react: 'https://esm.sh/react@' + REACT, 'react/jsx-runtime': 'https://esm.sh/react@' + REACT + '/jsx-runtime', 'react-dom': 'https://esm.sh/react-dom@' + REACT + '?external=react', 'react-dom/client': 'https://esm.sh/react-dom@' + REACT + '/client?external=react' };
    pacotes.forEach((x) => { if (!mapa[x]) mapa[x] = 'https://esm.sh/' + x + '?external=react,react-dom'; });

    const runtime = '(function(){var faixa=null;function aviso(t,c){if(!faixa){faixa=document.createElement("div");faixa.style.cssText="position:fixed;left:0;right:0;top:0;z-index:2147483647;max-height:40vh;overflow:auto;background:#7f1d1d;color:#fff;font:13px/1.4 system-ui;padding:6px 10px;white-space:pre-wrap";faixa.title="toque para encolher";faixa.onclick=function(){faixa.style.maxHeight=faixa.style.maxHeight==="22px"?"40vh":"22px"};(document.body||document.documentElement).appendChild(faixa)}var d=document.createElement("div");if(c)d.style.color=c;d.textContent=t;faixa.appendChild(d)}window.__aviso=aviso;' +
      'window.__ENV__={MODE:"production",DEV:false,PROD:true,BASE_URL:"/"};addEventListener("error",function(e){aviso("❌ "+(e.message||"erro")+(e.lineno?" (linha "+e.lineno+")":""))});addEventListener("unhandledrejection",function(e){aviso("❌ "+(e.reason&&e.reason.message||e.reason))});' +
      'var D=' + JSON.stringify(dados) + ',B=' + JSON.stringify(base) + ';function achar(u){u=String(u&&u.url||u).split("#")[0].split("?")[0];if(/^(https?:|data:|blob:)/.test(u)&&u.indexOf(location.origin)!==0)return null;u=u.replace(location.origin,"").replace(/^\\.?\\//,"");var t=[u,B+u,decodeURIComponent(u)];for(var i=0;i<t.length;i++){var k=t[i].split("/").reduce(function(a,s){if(s==="..")a.pop();else if(s&&s!==".")a.push(s);return a},[]).join("/");if(D[k])return k}return null}' +
      'function bin(k){var s=atob(D[k]),u=new Uint8Array(s.length);for(var i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u}var T={json:"application/json",html:"text/html",htm:"text/html",svg:"image/svg+xml",xml:"application/xml",csv:"text/csv"};' +
      'var f0=window.fetch;window.fetch=function(u,o){var k=achar(u);if(k)return Promise.resolve(new Response(bin(k),{status:200,headers:{"Content-Type":T[k.split(".").pop()]||"text/plain; charset=utf-8"}}));var s=String(u&&u.url||u);if(/^\\/(api|auth)\\b/.test(s)){aviso("🔌 sem servidor: "+s,"#fde68a");return Promise.resolve(new Response(JSON.stringify({erro:"sem servidor (prévia)"}),{status:503,headers:{"Content-Type":"application/json"}}))}return f0.apply(this,arguments)};' +
      'var xo=XMLHttpRequest.prototype.open;XMLHttpRequest.prototype.open=function(m,u){var k=achar(u);if(k){arguments[1]=URL.createObjectURL(new Blob([bin(k)]))}return xo.apply(this,arguments)};' +
      'try{localStorage.getItem("x")}catch(e){aviso("⚠️ Esta prévia não tem localStorage — o que o app guarda pode não ficar.","#fde68a")}})();';
    const carregador = ordem.length ? 'const L=' + JSON.stringify(ordem) + ',E=' + JSON.stringify(entradas) + ',U={};for(const p of L){const el=document.querySelector(\'script[data-p="\'+CSS.escape(p)+\'"]\');let t=el?el.textContent:"";t=t.replace(/(["\'])sk-mod:([^"\']+)\\1/g,(a,q,d)=>q+(U[d]||"data:text/javascript,")+q);U[p]=URL.createObjectURL(new Blob([t],{type:"text/javascript"}))}for(const e of E){try{await import(U[e])}catch(x){window.__aviso("❌ "+(x&&x.message||x))}}' : '';
    const S = (t) => t.replace(/<\/script/gi, '<\\/script');
    let cab = '<script>' + runtime + '</' + 'script>' + (pacotes.size || precisaBabel ? '<script type="importmap">' + JSON.stringify({ imports: mapa }) + '</' + 'script>' : '') + (cssMod.length ? '<style>' + cssMod.join('\n') + '</style>' : '');
    if (/tailwind|@apply|className=["'][^"']*\b(flex|grid|p-\d|text-\w+)\b/.test([...mods.values()].map((m) => m.js).join('') + cssMod.join(''))) cab += '<script src="https://cdn.tailwindcss.com/3.4.16"></' + 'script>';
    h = /<head[^>]*>/i.test(h) ? h.replace(/<head[^>]*>/i, (m) => m + cab) : cab + h;
    const corpo = ordem.map((k) => '<script type="text/plain" data-p="' + k.replace(/"/g, '&quot;') + '">' + S(mods.get(k).js) + '</' + 'script>').join('\n') + (carregador ? '\n<script type="module">' + carregador + '</' + 'script>' : '');
    const i = h.toLowerCase().lastIndexOf('</body>'); h = i >= 0 ? h.slice(0, i) + corpo + h.slice(i) : h + corpo;
    if (!/<!doctype/i.test(h)) h = '<!doctype html>\n' + h;
    return { html: h, avisos: [...new Set(avisos)], usados: usados.size + mods.size, modulos: mods.size };
  }
  window.AIS_previaViva = montar;
})();
