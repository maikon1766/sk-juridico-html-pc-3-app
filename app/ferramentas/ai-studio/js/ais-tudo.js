/* =========================================================================
   AI Studio — ais-tudo.js (08/12-L)
   🌓 Claro/escuro com um toque (só os temas simples).
   🧰 Kits na barra do ⌨️ terminal: 🌐 Servir · 🔗 Juntar · ✂️ Dividir · 🗣 Voz · 🦙 Ollama · 🧹 Faxina · 🚀 Forçar abrir · 👁 portas
      (celular: Termux; computador: o terminal do programa).
   💰 Econômico de novo: os 📚 pacotes (texto escondido em toda mensagem) ficam DESLIGADOS de fábrica.
   ========================================================================= */
(function () {
  'use strict';
  const $id = (i) => document.getElementById(i);
  const toast = (t, k) => { try { MODULE_UI.toast(t, k || 'info'); } catch (e) { console.log(t); } };
  const pausa = (ms) => new Promise((r) => setTimeout(r, ms));
  const PCX = () => window.PC_EXTRAS || {};
  const NO_PC = () => !!(window.miniskPC && window.miniskPC.portas && window.miniskPC.portas.terminal);
  const K = () => window.MC_KITS || {};

  /* 💰 pacotes desligados (uma vez) */
  try {
    if (localStorage.getItem('ais_pacotes_off_v1') !== '1') {
      const d = JSON.parse(localStorage.getItem('ais_pacotes') || '{}') || {};
      let tinha = false; Object.keys(d).forEach((k) => { if (d[k] === true || (d[k] && d[k].ligado)) tinha = true; if (typeof d[k] === 'boolean') d[k] = false; else if (d[k] && typeof d[k] === 'object') d[k].ligado = false; });
      localStorage.setItem('ais_pacotes', JSON.stringify(d)); localStorage.setItem('ais_pacotes_off_v1', '1');
      if (tinha) setTimeout(() => toast('💰 Desliguei os 📚 pacotes: eles iam escondidos em toda mensagem e gastavam. Ligue só quando precisar.', 'success'), 1500);
    }
  } catch (e) {}

  /* 🌓 tema */
  const st = document.createElement('style');
  st.textContent = ':root[data-tema="claro"]{--bg:#f6f8fa;--bg2:#ffffff;--bg3:#eaeef2;--border:#d0d7de;--text:#1f2328;--text2:#57606a;--accent:#0969da;--green:#1a7f37;--red:#cf222e;--yellow:#9a6700;--purple:#8250df;--orange:#bc4c00}' +
    ':root[data-tema="claro"] input,:root[data-tema="claro"] textarea,:root[data-tema="claro"] select{background:#fff;color:#1f2328}';
  document.head.appendChild(st);
  const lerTema = () => { try { return localStorage.getItem('ais:tema') || ''; } catch (e) { return ''; } };
  function aplicarTema() { const t = lerTema(); if (t) document.documentElement.dataset.tema = t; else delete document.documentElement.dataset.tema; const m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = t === 'claro' ? '#f6f8fa' : '#0d1117'; }
  aplicarTema();
  function botaoTema() {
    const hs = document.querySelector('.header .hscroll'); if (!hs || $id('temaBtn')) return;
    const b = document.createElement('button'); b.className = 'btn icon'; b.id = 'temaBtn'; b.title = 'Claro / escuro'; b.textContent = '🌓';
    b.onclick = () => { const novo = lerTema() === 'claro' ? 'escuro' : 'claro'; try { localStorage.setItem('ais:tema', novo); } catch (e) {} aplicarTema(); toast(novo === 'claro' ? '☀️ Claro' : '🌙 Escuro'); };
    const ref = $id('termBtnCel'); if (ref && ref.parentElement === hs) ref.after(b); else hs.appendChild(b);
  }

  /* 🧰 kits */
  function escolher(aceita, varios) { return new Promise((ok) => { const i = document.createElement('input'); i.type = 'file'; i.accept = aceita || ''; i.multiple = !!varios; i.onchange = () => ok([...i.files]); i.click(); }); }
  const TEXTO = /\.(html?|css|js|mjs|cjs|json|txt|md|svg|xml|ts|tsx|jsx|py|sh|yml|yaml|webmanifest)$/i;
  async function projeto() {
    const fs = await escolher('.zip,.html,.htm,.js,.css,.json', true); if (!fs.length) return null;
    const mapa = new Map();
    if (fs.length === 1 && /\.zip$/i.test(fs[0].name)) {
      if (!window.JSZip) throw new Error('leitor de zip não carregou');
      const z = await JSZip.loadAsync(fs[0]);
      const nomes = Object.keys(z.files).filter((p) => !z.files[p].dir && !/(^|\/)(node_modules|\.git)\//.test(p) && !/(^|\/)\.env/.test(p));
      const raiz = nomes.length && nomes.every((p) => p.includes('/') && p.split('/')[0] === nomes[0].split('/')[0]) ? nomes[0].split('/')[0] + '/' : '';
      for (const p of nomes) mapa.set(p.slice(raiz.length), TEXTO.test(p) ? await z.files[p].async('string') : await z.files[p].async('uint8array'));
    } else for (const f of fs) mapa.set(f.name, TEXTO.test(f.name) ? await f.text() : new Uint8Array(await f.arrayBuffer()));
    return mapa;
  }
  const b64 = (dados) => { const u8 = typeof dados === 'string' ? new TextEncoder().encode(dados) : dados; let d = ''; for (let i = 0; i < u8.length; i += 0x8000) d += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return btoa(d); };
  async function ponte(projetoNome, arquivos) {
    const r = await fetch('http://127.0.0.1:' + window.miniskPC.portas.ponte + '/enviar', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Codigo': window.miniskPC.codigo }, body: JSON.stringify({ projeto: projetoNome, arquivos }) }).then((x) => x.json());
    if (!r.ok) throw new Error(r.erro || 'a ponte do PC não gravou'); return r.pasta;
  }
  const mandar = (t) => PCX()._mandar && PCX()._mandar(t);
  async function garantir() {
    if (!$id('pcTerm')) PCX().abrirTerminal && PCX().abrirTerminal();
    for (let i = 0; i < 20 && !(PCX()._ligado && PCX()._ligado()); i++) await pausa(250);
    if (PCX()._ligado && PCX()._ligado()) return true;
    toast(NO_PC() ? 'O terminal do PC não ligou.' : 'Ligue o Termux com o ttyd (o terminal mostra como).', 'warn'); return false;
  }
  async function arquivo(nome, dados) {
    if (NO_PC()) { const pasta = await ponte('sk', [{ p: nome, b64: b64(dados) }]); return pasta + '\\' + nome.split('/').join('\\'); }
    const d = b64(dados); nome = String(nome).replace(/["']/g, '');
    const alvo = '"$HOME/sk/' + nome + '"', tmp = '"$HOME/sk/' + nome + '.b64"';
    mandar(' mkdir -p "$(dirname ' + alvo + ')"; : > ' + tmp + '\r'); await pausa(200);
    for (let i = 0; i < d.length; i += 900) { mandar(" printf %s '" + d.slice(i, i + 900) + "' >> " + tmp + '\r'); await pausa(140); }
    mandar(' base64 -d ' + tmp + ' > ' + alvo + ' && rm ' + tmp + '\r'); await pausa(300);
    return '~/sk/' + nome;
  }
  async function mandarProjeto(mapa) {
    if (NO_PC()) { const arqs = []; for (const [p, v] of mapa) arqs.push({ p, b64: b64(v) }); return ponte('sk-projeto', arqs); }
    mandar(' rm -rf ~/sk/projeto; mkdir -p ~/sk/projeto\r'); await pausa(300);
    let n = 0; for (const [p, v] of mapa) { await arquivo('projeto/' + p, v); toast('⬆ ' + (++n) + '/' + mapa.size + ' ' + p); }
    return '~/sk/projeto';
  }
  const q = (x) => '"' + x + '"';
  const ver = (porta) => { try { window.open('http://127.0.0.1:' + porta + '/', '_blank'); } catch (e) {} };
  const KITS = {
    async site() { if (!(await garantir())) return; const m = await projeto(); if (!m || !m.size) return; const P = await mandarProjeto(m);
      if (NO_PC()) { const ini = m.has('index.html') ? 'index.html' : ([...m.keys()].find((p) => /\.html?$/i.test(p)) || ''); return window.open('http://127.0.0.1:' + window.miniskPC.portas.app + '/casa/sk-projeto/' + ini, '_blank'); }
      await arquivo('servir.py', K()['servir.py'] || ''); mandar(' pkill -f "servir.py" 2>/dev/null; nohup python ~/sk/servir.py ' + P + ' 8080 > ~/sk/servir.log 2>&1 & sleep 2; tail -4 ~/sk/servir.log\r'); setTimeout(() => ver(8080), 2500); },
    async juntar() { if (!(await garantir())) return; const m = await projeto(); if (!m || !m.size) return; const P = await mandarProjeto(m); const k = await arquivo('juntar.py', K()['juntar.py'] || '');
      if (NO_PC()) { mandar('python ' + q(k) + ' ' + q(P) + '\r'); if (window.miniskPC.abrirPasta) setTimeout(() => window.miniskPC.abrirPasta(P + '\\..'), 4000); return toast('🔗 O sk-projeto-UNICO.html aparece na pasta que vai abrir.', 'success'); }
      mandar(' termux-setup-storage 2>/dev/null; python ' + k + ' ' + P + ' && cp ~/sk/projeto-UNICO.html ~/storage/downloads/ && echo "✅ Está em Downloads"\r'); toast('🔗 Juntando… vai para Downloads.', 'success'); },
    async dividir() { if (!(await garantir())) return; const m = await projeto(); if (!m || !m.size) return; const P = await mandarProjeto(m); const k = await arquivo('dividir.py', K()['dividir.py'] || '');
      if (NO_PC()) { mandar('python ' + q(k) + ' ' + q(P) + '\r'); if (window.miniskPC.abrirPasta) setTimeout(() => window.miniskPC.abrirPasta(P), 4000); return toast('✂️ A pasta -dividido aparece na pasta que vai abrir.', 'success'); }
      mandar(' termux-setup-storage 2>/dev/null; python ' + k + ' ' + P + ' && cp -r ~/sk/projeto/*-dividido ~/storage/downloads/ && echo "✅ Está em Downloads"\r'); toast('✂️ Dividindo… vai para Downloads.', 'success'); },
    async voz() { if (NO_PC()) return toast('🗣 No programa do PC a voz já vem ligada.', 'success'); if (!(await garantir())) return; await arquivo('voz-francisco.py', K()['voz-francisco.py'] || '');
      mandar(' command -v python >/dev/null || pkg install -y python; python -c "import edge_tts" 2>/dev/null || pip install edge-tts; nohup python ~/sk/voz-francisco.py > ~/sk/voz.log 2>&1 & sleep 3; tail -3 ~/sk/voz.log\r'); toast('🗣 Ligando a voz Francisco…', 'success'); },
    async ollama() { if (NO_PC() && window.miniskPC.ligarOllama) { await window.miniskPC.ligarOllama(); return toast('🦙 Ollama ligado no PC.', 'success'); } if (!(await garantir())) return;
      mandar(' command -v ollama >/dev/null || pkg install -y ollama; pgrep -f "ollama serve" >/dev/null || (nohup ollama serve > ~/sk/ollama.log 2>&1 &); sleep 3; ollama list\r'); toast('🦙 Ligando o Ollama…', 'success'); },
    async faxina() { if (NO_PC()) return toast('🧹 A faxina é do celular (Termux).', 'warn'); if (!(await garantir())) return; const k = await arquivo('organizar.py', K()['organizar.py'] || '');
      mandar(' termux-setup-storage 2>/dev/null; python ' + k + '\r'); toast('🧹 Siga o menu no terminal. Nada é apagado sem você escrever APAGAR.', 'success'); },
    async forcar() { if (!(await garantir())) return; const m = await projeto(); if (!m || !m.size) return; if (![...m.keys()].some((p) => /(^|\/)package\.json$/.test(p))) return toast('Sem package.json — use 🌐 Servir.', 'warn'); const P = await mandarProjeto(m);
      mandar(NO_PC() ? 'cd /d ' + q(P) + ' && npm install && npm run dev\r' : ' cd ' + P + ' && (command -v node >/dev/null || pkg install -y nodejs) && npm install && (npm run dev -- --host 127.0.0.1 || npm start)\r'); toast('🚀 Instalando e ligando…', 'success'); },
  };
  function kitsNoTerminal() {
    const t = $id('pcTerm'); if (!t || $id('aisKits')) return;
    const linha = document.createElement('div'); linha.id = 'aisKits';
    linha.style.cssText = 'display:flex;gap:6px;padding:4px 8px;overflow-x:auto;background:#111821;flex-shrink:0';
    linha.innerHTML = '<span style="align-self:center">🧰</span>' + [['site', '🌐 Servir'], ['juntar', '🔗 Juntar'], ['dividir', '✂️ Dividir'], ['voz', '🗣 Voz'], ['ollama', '🦙 Ollama'], ['faxina', '🧹 Faxina'], ['forcar', '🚀 Forçar abrir']].map(([k, r]) => '<button class="btn sm" data-aiskit="' + k + '" style="flex-shrink:0">' + r + '</button>').join('') +
      [8080, 5173, 3000].map((p) => '<button class="btn sm" data-aisporta="' + p + '" style="flex-shrink:0">👁 ' + p + '</button>').join('');
    linha.onclick = (e) => { const k = e.target.closest('[data-aiskit]'), p = e.target.closest('[data-aisporta]'); if (k) KITS[k.dataset.aiskit]().catch((er) => toast('⚠ ' + er.message, 'error')); if (p) ver(+p.dataset.aisporta); };
    t.insertBefore(linha, t.children[1] || null);
  }
  new MutationObserver(() => kitsNoTerminal()).observe(document.body, { childList: true });
  function iniciar() { botaoTema(); setTimeout(() => { const b = $id('temaBtn'), ref = $id('termBtnCel'); if (b && ref) ref.after(b); else botaoTema(); }, 3000); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
  window.AIS_tudo = { KITS, aplicarTema };
})();
