/* =========================================================================
   Meu Chat — 89-kits.js (08/12-B) · 🧰 KITS NO TERMINAL + ✂️ DIVIDIR / 🔗 JUNTAR
   Na barra do ⌨️ terminal (toca e já faz, sem digitar):
     🗣 Ligar a voz Francisco (instala o edge-tts se faltar e liga o servidorzinho, sem prender o terminal)
     🌐 Abrir projeto como site: escolhe o ZIP (ou HTML) → manda para o terminal → liga na porta 8080 → abre
     🚀 Forçar abrir (projeto com package.json): npm install e liga
     👁 Ver porta 8080 / 5173 / 3000
   Ao lado do 📎: ✂️ — dividir um texto/código grande em partes (para a IA gastar menos e não cortar)
     e 🔗 juntar vários arquivos num texto só, ou juntar os códigos das últimas respostas num arquivo.
   ========================================================================= */
(function (MC) {
  'use strict';
  const $ = (s) => document.querySelector(s);
  const E = MC.esc;
  const pausa = (ms) => new Promise((r) => setTimeout(r, ms));
  const K = () => window.MC_KITS || {};
  const TEXTO = /\.(html?|css|js|mjs|cjs|json|txt|md|svg|xml|ts|tsx|jsx|py|sh|yml|yaml|webmanifest)$/i;
  async function zipLib() {
    if (window.JSZip) return;
    await new Promise((ok, erro) => { const s = document.createElement('script'); s.src = 'js/lib/jszip.min.js'; s.onload = ok; s.onerror = () => erro(new Error('leitor de zip não carregou')); document.head.appendChild(s); });
  }
  function escolher(aceita, varios) { return new Promise((ok) => { const i = document.createElement('input'); i.type = 'file'; i.accept = aceita || ''; i.multiple = !!varios; i.onchange = () => ok([...i.files]); i.click(); }); }
  async function arquivosDoProjeto() {
    const fs = await escolher('.zip,.html,.htm,.js,.css,.json', true); if (!fs.length) return null;
    const mapa = new Map();
    if (fs.length === 1 && /\.zip$/i.test(fs[0].name)) {
      await zipLib(); const z = await JSZip.loadAsync(fs[0]);
      const nomes = Object.keys(z.files).filter((p) => !z.files[p].dir && !/(^|\/)(node_modules|\.git)\//.test(p) && !/(^|\/)\.env/.test(p));
      const raiz = nomes.length && nomes.every((p) => p.split('/')[0] === nomes[0].split('/')[0] && p.includes('/')) ? nomes[0].split('/')[0] + '/' : '';
      for (const p of nomes) mapa.set(p.slice(raiz.length), TEXTO.test(p) ? await z.files[p].async('string') : await z.files[p].async('uint8array'));
    } else for (const f of fs) mapa.set(f.name, TEXTO.test(f.name) ? await f.text() : new Uint8Array(await f.arrayBuffer()));
    return mapa;
  }
  const PC = () => MC.terminal && MC.terminal.PC;
  const q = (x) => '"' + x + '"';
  async function mandarProjetoPC(mapa) {
    const arqs = []; for (const [p, v] of mapa) { const u8 = typeof v === 'string' ? new TextEncoder().encode(v) : v; let d = ''; for (let i = 0; i < u8.length; i += 0x8000) d += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); arqs.push({ p, b64: btoa(d) }); }
    const r = await fetch('http://127.0.0.1:' + window.miniskPC.portas.ponte + '/enviar', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Codigo': window.miniskPC.codigo }, body: JSON.stringify({ projeto: 'sk-projeto', arquivos: arqs }) }).then((x) => x.json());
    if (!r.ok) throw new Error(r.erro || 'a ponte do PC não gravou'); return r.pasta;
  }
  async function mandarProjeto(mapa) {
    if (PC()) return mandarProjetoPC(mapa);
    const T = MC.terminal;
    T.mandar(' rm -rf ~/sk/projeto; mkdir -p ~/sk/projeto\r'); await pausa(300);
    let n = 0; for (const [p, v] of mapa) { await T.arquivo('projeto/' + p, v); n++; MC.aviso('⬆ ' + n + '/' + mapa.size + ' ' + p); }
  }
  const KITS = {
    async voz() {
      if (PC()) return MC.aviso('🗣 No programa do PC a voz Francisco já vem ligada (sem Python). Escolha "Francisco" em ⚙️ → Voz.', 'ok');
      if (!(await MC.terminal.garantir())) return;
      await MC.terminal.arquivo('voz-francisco.py', K()['voz-francisco.py'] || '');
      MC.terminal.mandar(' command -v python >/dev/null || pkg install -y python; python -c "import edge_tts" 2>/dev/null || pip install edge-tts; nohup python ~/sk/voz-francisco.py > ~/sk/voz.log 2>&1 & sleep 3; tail -3 ~/sk/voz.log\r');
      MC.aviso('🗣 Ligando a voz Francisco… Depois escolha "Francisco" em ⚙️ → Voz.', 'ok');
    },
    async site() {
      if (PC()) { const mapa = await arquivosDoProjeto(); if (!mapa || !mapa.size) return; await mandarProjetoPC(mapa); const ini = mapa.has('index.html') ? 'index.html' : ([...mapa.keys()].find((p) => /\.html?$/i.test(p)) || ''); window.open('http://127.0.0.1:' + window.miniskPC.portas.app + '/casa/sk-projeto/' + ini, '_blank'); return MC.aviso('🌐 Aberto numa janela do programa.', 'ok'); }
      if (!(await MC.terminal.garantir())) return;
      const mapa = await arquivosDoProjeto(); if (!mapa || !mapa.size) return;
      await mandarProjeto(mapa);
      await MC.terminal.arquivo('servir.py', K()['servir.py'] || '');
      MC.terminal.mandar(' pkill -f "servir.py" 2>/dev/null; nohup python ~/sk/servir.py ~/sk/projeto 8080 > ~/sk/servir.log 2>&1 & sleep 2; tail -4 ~/sk/servir.log\r');
      setTimeout(() => ver(8080), 2500);
    },
    async juntar() {
      if (!(await MC.terminal.garantir())) return;
      const mapa = await arquivosDoProjeto(); if (!mapa || !mapa.size) return;
      if (PC()) { const pasta = await mandarProjetoPC(mapa); const kit = await MC.terminal.arquivo('juntar.py', K()['juntar.py'] || ''); MC.terminal.mandar('python ' + q(kit) + ' ' + q(pasta) + '\r'); window.miniskPC.abrirPasta && setTimeout(() => window.miniskPC.abrirPasta(pasta + '\\..'), 4000); return MC.aviso('🔗 Juntando… o arquivo sk-projeto-UNICO.html aparece na pasta que vai abrir.', 'ok'); }
      await mandarProjeto(mapa); await MC.terminal.arquivo('juntar.py', K()['juntar.py'] || '');
      MC.terminal.mandar(' termux-setup-storage 2>/dev/null; python ~/sk/juntar.py ~/sk/projeto && cp ~/sk/projeto-UNICO.html ~/storage/downloads/ && echo "✅ Pronto: está em Downloads (projeto-UNICO.html)"\r');
      MC.aviso('🔗 Juntando… o arquivo pronto vai para a pasta Downloads.', 'ok');
    },
    async dividir() {
      if (!(await MC.terminal.garantir())) return;
      const mapa = await arquivosDoProjeto(); if (!mapa || !mapa.size) return;
      if (PC()) { const pasta = await mandarProjetoPC(mapa); const kit = await MC.terminal.arquivo('dividir.py', K()['dividir.py'] || ''); MC.terminal.mandar('python ' + q(kit) + ' ' + q(pasta) + '\r'); window.miniskPC.abrirPasta && setTimeout(() => window.miniskPC.abrirPasta(pasta), 4000); return MC.aviso('✂️ Dividindo… a pasta -dividido aparece na pasta que vai abrir.', 'ok'); }
      await mandarProjeto(mapa); await MC.terminal.arquivo('dividir.py', K()['dividir.py'] || '');
      MC.terminal.mandar(' termux-setup-storage 2>/dev/null; python ~/sk/dividir.py ~/sk/projeto && cp -r ~/sk/projeto/*-dividido ~/storage/downloads/ && echo "✅ Pronto: a pasta -dividido está em Downloads"\r');
      MC.aviso('✂️ Dividindo… a pasta pronta vai para Downloads.', 'ok');
    },
    async ollama() {
      if (PC() && window.miniskPC.ligarOllama) { await window.miniskPC.ligarOllama(); return MC.aviso('🦙 Ollama ligado no PC. Escolha 🦙 Ollama em ⚙️.', 'ok'); }
      if (!(await MC.terminal.garantir())) return;
      MC.terminal.mandar(' command -v ollama >/dev/null || pkg install -y ollama; pgrep -f "ollama serve" >/dev/null || (nohup ollama serve > ~/sk/ollama.log 2>&1 &); sleep 3; ollama list\r');
      MC.aviso('🦙 Ligando o Ollama… depois escolha 🦙 Ollama em ⚙️ (grátis, no aparelho).', 'ok');
    },
    async faxina() {
      if (PC()) return MC.aviso('🧹 A faxina é do celular (Termux). No PC use o programa 🖥 Painel do PC.', 'erro');
      if (!(await MC.terminal.garantir())) return;
      await MC.terminal.arquivo('organizar.py', K()['organizar.py'] || '');
      MC.terminal.mandar(' termux-setup-storage 2>/dev/null; python ~/sk/organizar.py\r');
      MC.aviso('🧹 Faxina aberta no terminal: siga o menu. Nada é apagado sem você escrever APAGAR.', 'ok');
    },
    async forcar() {
      if (!(await MC.terminal.garantir())) return;
      const mapa = await arquivosDoProjeto(); if (!mapa || !mapa.size) return;
      if (![...mapa.keys()].some((p) => /(^|\/)package\.json$/.test(p))) return MC.aviso('Esse projeto não tem package.json — use 🌐 Servir.', 'erro');
      if (PC()) { const pasta = await mandarProjetoPC(mapa); MC.terminal.mandar('cd /d ' + q(pasta) + ' && npm install && npm run dev\r'); return MC.aviso('🚀 Instalando e ligando no PC… quando aparecer o endereço, toque em 👁.', 'ok'); }
      await mandarProjeto(mapa);
      MC.terminal.mandar(' cd ~/sk/projeto && (command -v node >/dev/null || pkg install -y nodejs) && npm install && (npm run dev -- --host 127.0.0.1 || npm start)\r');
      MC.aviso('🚀 Instalando e ligando… Quando aparecer o endereço, toque em 👁 5173 ou 3000.', 'ok');
    },
  };
  function ver(porta) { try { window.open('http://127.0.0.1:' + porta + '/', '_blank'); } catch (e) {} MC.aviso('👁 Abrindo http://127.0.0.1:' + porta + ' (se não abrir, o servidor ainda está ligando).'); }
  function pintar(el) {
    if (!el) return;
    el.innerHTML = '<span class="mudo pequeno" style="align-self:center">🧰</span>' +
      '<button class="bt peq" data-kit="site">🌐 Servir</button><button class="bt peq" data-kit="juntar">🔗 Juntar</button><button class="bt peq" data-kit="dividir">✂️ Dividir</button>' +
      '<button class="bt peq" data-kit="voz">🗣 Voz</button><button class="bt peq" data-kit="ollama">🦙 Ollama</button><button class="bt peq" data-kit="faxina">🧹 Faxina</button><button class="bt peq" data-kit="forcar">🚀 Forçar abrir</button>' +
      [8080, 5173, 3000].map((p) => '<button class="bt peq" data-porta="' + p + '">👁 ' + p + '</button>').join('');
    el.onclick = (e) => { const k = e.target.closest('[data-kit]'), p = e.target.closest('[data-porta]'); if (k) KITS[k.dataset.kit]().catch((er) => MC.aviso('⚠ ' + er.message, 'erro')); if (p) ver(+p.dataset.porta); };
  }

  /* ───── ✂️ dividir / 🔗 juntar ───── */
  function partes(t, tam) {
    const out = []; let cur = '';
    for (const bloco of String(t).split(/(\n\s*\n)/)) { if ((cur + bloco).length > tam && cur) { out.push(cur); cur = ''; } if (bloco.length > tam) { for (let i = 0; i < bloco.length; i += tam) out.push(bloco.slice(i, i + tam)); } else cur += bloco; }
    if (cur.trim()) out.push(cur); return out;
  }
  const pCaixa = (t) => { const c = $('#entrada'); c.value += (c.value.trim() ? '\n\n' : '') + t; c.dispatchEvent(new Event('input', { bubbles: true })); MC.aviso('➡ Na caixa (~' + Math.round(t.length / 4) + ' tokens). Confira e envie.', 'ok'); };
  let texto = '', aba = 'dividir';
  function painel() {
    let p = $('#painel-partes'); if (!p) { p = document.createElement('aside'); p.id = 'painel-partes'; p.className = 'painel'; p.hidden = true; document.body.appendChild(p); }
    const tam = MC.pref.get('tam-parte', 6000);
    const ps = texto ? partes(texto, tam) : [];
    p.innerHTML = '<div class="cab"><b>✂️ Dividir · 🔗 Juntar</b><button class="ic" data-fechar>✕</button></div>' +
      '<div class="linha"><button class="bt' + (aba === 'dividir' ? ' primario' : '') + '" data-ab="dividir">✂️ Dividir</button><button class="bt' + (aba === 'juntar' ? ' primario' : '') + '" data-ab="juntar">🔗 Juntar</button></div>' +
      (aba === 'dividir'
        ? '<p class="mudo pequeno">Texto ou código grande vira partes. A IA recebe uma de cada vez: gasta menos e não corta no meio.</p>' +
          '<textarea class="campo" id="pt-txt" rows="7" placeholder="cole aqui…">' + E(texto) + '</textarea>' +
          '<div class="linha"><button class="bt" id="pt-abrir">📂 Abrir arquivo</button><select class="campo" id="pt-tam" style="flex:1">' + [[2000, 'pequena'], [4000, 'média'], [6000, 'normal'], [10000, 'grande']].map(([n, r]) => '<option value="' + n + '"' + (n === tam ? ' selected' : '') + '>' + r + ' (~' + Math.round(n / 4) + ' tokens)</option>').join('') + '</select></div>' +
          (ps.length ? '<p><b>' + ps.length + ' parte(s)</b> · ~' + Math.round(texto.length / 4) + ' tokens</p>' + ps.map((x, i) => '<div class="linha" style="align-items:center"><span class="pequeno" style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">Parte ' + (i + 1) + '/' + ps.length + ' · ' + E(x.trim().slice(0, 40)) + '</span><button class="bt peq" data-pc="' + i + '">➡ Caixa</button><button class="bt peq" data-cp="' + i + '">📋</button></div>').join('') +
            '<p class="mudo pequeno">Mande a Parte 1, espere a IA dizer "ok", depois a Parte 2…</p>' : '')
        : '<p class="mudo pequeno">Vários arquivos viram UM texto (cada um com "// arquivo: nome").</p><button class="bt primario" id="pt-varios">📂 Escolher os arquivos</button>' +
          '<p class="mudo pequeno" style="margin-top:10px">Ou junte os códigos das últimas respostas da IA (quando ela mandou em partes):</p><button class="bt" id="pt-resp">🔗 Juntar códigos das respostas</button>');
    MC.abrirPainel('painel-partes');
    p.onclick = async (e) => {
      const ab = e.target.closest('[data-ab]'); if (ab) { aba = ab.dataset.ab; return painel(); }
      const pc = e.target.closest('[data-pc]'); if (pc) { pCaixa('[Parte ' + (+pc.dataset.pc + 1) + '/' + ps.length + ']\n' + ps[+pc.dataset.pc]); MC.fecharPaineis(); return; }
      const cp = e.target.closest('[data-cp]'); if (cp) return MC.copiar(ps[+cp.dataset.cp]);
      if (e.target.id === 'pt-abrir') { const [f] = await escolher('', false); if (f) { texto = '// arquivo: ' + f.name + '\n' + await f.text(); painel(); } }
      if (e.target.id === 'pt-varios') { const fs = await escolher('', true); if (!fs.length) return; const l = []; for (const f of fs) l.push('// arquivo: ' + f.name + '\n' + await f.text()); texto = l.join('\n\n'); aba = 'dividir'; painel(); MC.aviso('🔗 ' + fs.length + ' arquivo(s) juntos. Agora dá para ✂️ dividir ou ➡ mandar.', 'ok'); }
      if (e.target.id === 'pt-resp') {
        const blocos = [...document.querySelectorAll('.msg.ia')].slice(-10).flatMap((m) => [...m.querySelectorAll('.codigo pre, .codigo code')].filter((x, i, a) => !(x.tagName === 'CODE' && a.includes(x.parentElement))).map((x) => x.textContent));
        if (!blocos.length) return MC.aviso('Nenhum código nas últimas respostas.', 'erro');
        MC.baixar('codigo-junto.txt', blocos.join('\n\n')); MC.aviso('🔗 ' + blocos.length + ' código(s) juntos e baixados.', 'ok');
      }
    };
    const tx = $('#pt-txt'); if (tx) tx.onchange = () => { texto = tx.value; painel(); };
    const tm = $('#pt-tam'); if (tm) tm.onchange = () => { MC.pref.set('tam-parte', +tm.value); painel(); };
  }
  function botao() {
    const arq = $('#bt-arq'); if (!arq || $('#bt-partes')) return;
    const b = document.createElement('button'); b.className = 'ic'; b.id = 'bt-partes'; b.title = 'Dividir texto grande em partes / juntar arquivos'; b.textContent = '✂️'; b.onclick = painel;
    arq.after(b);
    // 🌓 claro / escuro com um toque (só os temas simples)
    const cfg = $('#bt-config');
    if (cfg && !$('#bt-tema')) {
      const t = document.createElement('button'); t.className = 'ic'; t.id = 'bt-tema'; t.title = 'Claro / escuro'; t.textContent = '🌓';
      t.onclick = () => { const atual = document.documentElement.dataset.tema || (matchMedia('(prefers-color-scheme: light)').matches ? 'claro' : 'escuro'); const novo = atual === 'claro' ? 'escuro' : 'claro'; MC.pref.set('tema', novo); document.documentElement.dataset.tema = novo; const m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = novo === 'claro' ? '#f6f7fb' : '#0f172a'; MC.aviso(novo === 'claro' ? '☀️ Claro' : '🌙 Escuro'); };
      cfg.before(t);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', botao); else botao();
  MC.kits = { pintar, ...KITS, ver };
  const el = $('#mt-kits'); if (el) pintar(el);
})(window.MC);
