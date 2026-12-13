/* =========================================================================
   AI Studio — receitas.js (10/12-E) · 📜 RECEITAS (scripts prontos de 1 toque)
   - Todo bloco de código Python / Node / bash / .bat / PowerShell que a IA
     mandar ganha:  ▶ Rodar   e   💾 Receita.
   - ▶ Rodar: grava o arquivo INTEIRO no terminal e executa (não cola linha por
     linha — era isso que quebrava o Python). PC: cmd do programa. Celular: Termux.
     Sem terminal (playground / navegador): Python roda AQUI mesmo, num
     "quartinho" separado (Worker) — se travar, ⛔ Parar mata só ele, o app não trava.
   - 💾 Receita: guarda o script separado, com nome. 📜 Receitas lista tudo:
     ▶ Rodar · ↗ Editor · ⬇ Baixar · ✏ Nome · 🗑 Apagar (pergunta antes).
   - Script que apaga coisas pede confirmação antes de rodar.
   Nada vai escondido para a IA: o botão "💡 Pedir à IA" só escreve na caixa.
   ========================================================================= */
(function () {
  'use strict';
  if (window.AIS_receitas) return;
  const K = 'ais:receitas';
  const $id = (i) => document.getElementById(i);
  const toast = (t, k) => { try { MODULE_UI.toast(t, k || 'info'); } catch (e) { console.log(t); } };
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pausa = (ms) => new Promise((r) => setTimeout(r, ms));
  const ler = () => { try { const a = JSON.parse(localStorage.getItem(K) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } };
  const gravar = (a) => { try { localStorage.setItem(K, JSON.stringify(a)); return true; } catch (e) { toast('Não coube na memória do navegador. Baixe as receitas (⬇ Todas) e apague umas velhas.', 'error'); return false; } };

  // ---------- que tipo de script é ----------
  const TIPOS = {
    py: { ext: '.py', nome: 'Python', re: /^(python|py|python3)$/i },
    js: { ext: '.js', nome: 'Node', re: /^(js|javascript|node|nodejs|mjs|cjs)$/i },
    sh: { ext: '.sh', nome: 'bash', re: /^(bash|sh|shell|zsh|termux)$/i },
    bat: { ext: '.bat', nome: '.bat', re: /^(bat|batch|cmd)$/i },
    ps1: { ext: '.ps1', nome: 'PowerShell', re: /^(powershell|ps1|ps|pwsh)$/i }
  };
  function tipoDe(lang, code, nome) {
    const n = String(nome || '');
    for (const k in TIPOS) if (n.toLowerCase().endsWith(TIPOS[k].ext)) return k;
    for (const k in TIPOS) if (TIPOS[k].re.test(String(lang || '').trim())) return k;
    if (/^\s*#!.*python/.test(code) || /^\s*(import |from \w+ import |def \w+\(|print\()/m.test(code) && !/^\s*(const|let|var|function) /m.test(code)) return 'py';
    return '';
  }
  // JS de página (document/window) não é script de terminal
  const ehJsDePagina = (code) => /\b(document\.|window\.|addEventListener\(|localStorage)/.test(code) && !/\brequire\(|process\.|import .* from ['"](fs|path|child_process|os)/.test(code);
  function nomeDe(code, tipo, sug) {
    const m = /^\s*(?:\/\/|#|::|rem|<!--|\/\*|--)\s*arquivo:\s*([^\s*>]+)/im.exec(code || '');
    let n = (m ? m[1].split(/[\\/]/).pop() : (sug || 'script')).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^\w.\-]+/g, '_').replace(/^_+|_+$/g, '') || 'script';
    const ext = TIPOS[tipo] ? TIPOS[tipo].ext : '';
    if (ext && !n.toLowerCase().endsWith(ext)) n = n.replace(/\.[a-z0-9]{1,4}$/i, '') + ext;
    return n;
  }
  const PERIGO = /\brm\s+-[a-z]*[rf]|\brmdir\b|\bdel\s+\/[sqf]|\bformat\s+[a-z]:|\bmkfs|\bdd\s+if=|shutil\.rmtree|os\.(remove|unlink|rmdir)\(|\.unlink\(|rmSync\(|unlinkSync\(|Remove-Item\b|\bshred\b|DROP\s+(TABLE|DATABASE)|reg\s+delete|diskpart|bcdedit/i;

  // ---------- terminal (PC / Termux) ----------
  const noPC = () => !!(window.miniskPC && window.miniskPC.portas);
  const temTerminal = () => !!(window.PC_EXTRAS && PC_EXTRAS.escreverArquivo && PC_EXTRAS.abrirTerminal);
  const ligado = () => !!(window.PC_EXTRAS && PC_EXTRAS._ligado && PC_EXTRAS._ligado());
  async function ligarTerminal() {
    if (!temTerminal()) return false;
    if (ligado()) return true;
    if (!$id('pcTerm')) PC_EXTRAS.abrirTerminal();
    for (let i = 0; i < 24 && !ligado(); i++) await pausa(250);
    return ligado();
  }
  function comandoDe(tipo, c) {
    const pc = noPC(), m = [];
    if (tipo === 'py') {
      if (pc) { m.push('set "SKPY=python" & where py >nul 2>nul && set "SKPY=py"'); m.push('%SKPY% -u "' + c + '"'); }
      else m.push(' command -v python >/dev/null || pkg install -y python; python -u ' + c);
    } else if (tipo === 'js') {
      m.push(pc ? 'node "' + c + '"' : ' command -v node >/dev/null || pkg install -y nodejs; node ' + c);
    } else if (tipo === 'sh') {
      m.push(pc ? 'bash "' + c + '"' : ' bash ' + c);
    } else if (tipo === 'bat') {
      if (!pc) return null; m.push('call "' + c + '"');
    } else if (tipo === 'ps1') {
      if (!pc) return null; m.push('powershell -NoProfile -ExecutionPolicy Bypass -File "' + c + '"');
    }
    return m;
  }

  // ---------- Python aqui no navegador (sem terminal) ----------
  const PYODIDE = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';
  let worker = null;
  function caixaSaida(titulo) {
    let w = $id('rcSaida');
    if (!w) {
      w = document.createElement('div'); w.id = 'rcSaida';
      w.innerHTML = '<div class="rc-cx"><div class="rc-top"><b id="rcSaidaT"></b><button class="cb-btn" id="rcParar">⛔ Parar</button><button class="cb-btn" id="rcCopiar">📋 Copiar</button><button class="cb-btn" id="rcAoChat">↩ Para o chat</button><button class="cb-btn" id="rcFechar">✕</button></div><pre id="rcSaidaP"></pre></div>';
      document.body.appendChild(w);
      $id('rcParar').onclick = () => parar();
      $id('rcFechar').onclick = () => { parar(true); w.remove(); };
      $id('rcCopiar').onclick = () => { try { navigator.clipboard.writeText($id('rcSaidaP').textContent); toast('📋 Copiado'); } catch (e) {} };
      $id('rcAoChat').onclick = () => { const i = $id('userInput'); if (!i) return; i.value = (i.value ? i.value + '\n\n' : '') + 'O script deu esta saída:\n```\n' + $id('rcSaidaP').textContent.slice(-6000) + '\n```'; i.dispatchEvent(new Event('input')); w.remove(); i.focus(); };
    }
    $id('rcSaidaT').textContent = titulo; $id('rcSaidaP').textContent = '';
    return (t) => { const p = $id('rcSaidaP'); if (!p) return; p.textContent += t; if (p.textContent.length > 200000) p.textContent = p.textContent.slice(-150000); p.scrollTop = p.scrollHeight; };
  }
  function parar(quieto) {
    if (worker) { worker.terminate(); worker = null; const p = $id('rcSaidaP'); if (p && !quieto) p.textContent += '\n⛔ Parado.\n'; }
  }
  function pythonAqui(code, nome, aceita) {
    parar(true);
    const out = caixaSaida('🐍 ' + nome + ' — rodando aqui no navegador');
    const precisa = /\bescolher\(|\bpegar_projeto\(/.test(code);
    if (!precisa) return iniciar(code, out, []);
    // a receita trabalha com arquivos: você escolhe aqui e eles vão para a "pasta Downloads" dela
    const p = $id('rcSaidaP');
    p.innerHTML = '';
    const d = document.createElement('div'); d.style.cssText = 'display:flex;flex-direction:column;gap:8px;white-space:normal';
    d.innerHTML = '<b>Esta receita precisa de arquivo(s).</b><span style="opacity:.8;font-size:13px">Escolha ' + (aceita ? 'o(s) ' + aceita.replace(/,/g, ' / ') : 'os arquivos') + ' — eles ficam só aqui no aparelho.</span>';
    const inp = document.createElement('input'); inp.type = 'file'; inp.multiple = true; if (aceita) inp.accept = aceita; inp.hidden = true;
    const b = document.createElement('button'); b.className = 'cb-btn'; b.textContent = '📂 Escolher arquivos e rodar'; b.style.cssText = 'padding:10px;font-weight:700';
    b.onclick = () => inp.click();
    inp.onchange = async () => {
      const fs = [...inp.files]; if (!fs.length) return;
      p.textContent = '';
      const arqs = []; for (const f of fs) arqs.push({ name: f.name, u8: new Uint8Array(await f.arrayBuffer()) });
      out('📂 ' + arqs.map((a) => a.name).join(', ') + '\n');
      iniciar(code, out, arqs);
    };
    d.append(b, inp); p.appendChild(d);
  }
  function iniciar(code, out, arqs) {
    out('⏳ Preparando o Python (a 1ª vez baixa uns 10 MB; depois fica guardado)…\n');
    const src = 'importScripts("' + PYODIDE + 'pyodide.js");let py=null;' +
      'onmessage=async(e)=>{const {code,arqs}=e.data;try{if(!py){py=await loadPyodide({indexURL:"' + PYODIDE + '"});py.setStdout({batched:(s)=>postMessage({o:s+"\\n"})});py.setStderr({batched:(s)=>postMessage({o:s+"\\n"})});py.setStdin({stdin:()=>{const r=(self._skRespostas||[]).shift();if(r!=null){postMessage({o:"[respondi: "+r+"]\\n"});return r;}postMessage({o:"[input() não funciona aqui: respondi vazio]\\n"});return "";}});postMessage({o:"✅ Python pronto.\\n\\n"});}' +
      'const D="/home/pyodide/Downloads";py.FS.mkdirTree(D);const nomes=[];for(const a of arqs){py.FS.writeFile(D+"/"+a.name,a.u8);nomes.push(D+"/"+a.name);}' +
      'self._skRespostas=nomes.slice(0,1);py.globals.set("_sk_esc",JSON.stringify(nomes));await py.runPythonAsync("import os\\nos.environ[\\"HOME\\"]=\\"/home/pyodide\\"\\nos.chdir(\\"/home/pyodide\\")\\nif _sk_esc != \\"[]\\": os.environ[\\"SK_ESCOLHIDOS\\"]=_sk_esc\\nimport sys, json\\nsys.argv=[\\"receita.py\\"]+json.loads(_sk_esc)");' +
      'if(/pypdf/.test(code)){postMessage({o:"⏳ Instalando o leitor de PDF (só da 1ª vez)…\\n"});await py.loadPackage("micropip");await py.runPythonAsync("import micropip\\nawait micropip.install(\\"pypdf\\")");}' +
      'try{await py.loadPackagesFromImports(code);}catch(x){}' +
      'let erro=null;try{await py.runPythonAsync(code);}catch(x){const m=String(x&&x.message||x);if(!/SystemExit/.test(m))erro=m;}' +
      'const saida=[];const andar=(d)=>{for(const n of py.FS.readdir(d)){if(n==="."||n==="..")continue;const c=d+"/"+n;const st=py.FS.stat(c);if(py.FS.isDir(st.mode))andar(c);else if(!nomes.includes(c))saida.push({name:c.slice(D.length+1),u8:py.FS.readFile(c)});}};try{andar(D);}catch(x){}' +
      'postMessage({fim:erro?2:1,erro,saida});}catch(x){postMessage({o:"\\n❌ "+String(x&&x.message||x)+"\\n",fim:2});}};';
    let url;
    try { url = URL.createObjectURL(new Blob([src], { type: 'text/javascript' })); worker = new Worker(url); }
    catch (e) { out('❌ Este navegador não deixou rodar Python aqui (' + e.message + '). Use ⬇ Baixar.\n'); return; }
    worker.onmessage = (e) => {
      const d = e.data; if (d.o) out(d.o);
      if (d.fim) {
        if (d.erro) out('\n❌ ' + d.erro.split('\n').slice(-3).join('\n') + '\n');
        out(d.fim === 1 ? '\n✅ Terminou.\n' : '\n(parou com erro — toque em ↩ Para o chat e peça para a IA corrigir)\n');
        if (d.saida && d.saida.length) resultados(d.saida);
      }
    };
    worker.onerror = (e) => { out('\n❌ ' + (e.message || 'Não consegui carregar o Python (sem internet?)') + '\n'); };
    worker.postMessage({ code, arqs });
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  }
  function resultados(lista) {
    const p = $id('rcSaidaP'); if (!p) return;
    const d = document.createElement('div'); d.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;white-space:normal';
    const tit = document.createElement('b'); tit.textContent = '📥 A receita criou ' + lista.length + ' arquivo(s):'; tit.style.width = '100%'; d.appendChild(tit);
    if (lista.length > 1 && window.JSZip) {
      const bz = document.createElement('button'); bz.className = 'cb-btn'; bz.textContent = '⬇ Baixar tudo (.zip)';
      bz.onclick = async () => { const z = new JSZip(); lista.forEach((a) => z.file(a.name, a.u8)); baixarBlob('resultado-receita.zip', await z.generateAsync({ type: 'blob' })); };
      d.appendChild(bz);
    }
    lista.slice(0, 20).forEach((a) => { const b = document.createElement('button'); b.className = 'cb-btn'; b.textContent = '⬇ ' + a.name.split('/').pop(); b.onclick = () => baixarBlob(a.name.split('/').pop(), new Blob([a.u8])); d.appendChild(b); });
    p.appendChild(d); p.scrollTop = p.scrollHeight;
  }
  function baixarBlob(nome, blob) { const u = URL.createObjectURL(blob), l = document.createElement('a'); l.href = u; l.download = nome; document.body.appendChild(l); l.click(); l.remove(); setTimeout(() => URL.revokeObjectURL(u), 5000); }
  function baixar(nome, code) {
    const u = URL.createObjectURL(new Blob([code], { type: 'text/plain' }));
    const l = document.createElement('a'); l.href = u; l.download = nome; document.body.appendChild(l); l.click(); l.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000);
  }

  // ---------- ▶ RODAR ----------
  let ocupado = false;
  async function rodar(code, lang, sugNome, extra) {
    extra = extra || {};
    const tipo = tipoDe(lang, code, sugNome);
    if (!tipo) return toast('Este bloco não é um script que roda no terminal.', 'warn');
    const nome = nomeDe(code, tipo, sugNome);
    if (PERIGO.test(code) && !confirm('⚠️ Este script APAGA ou muda coisas no aparelho:\n\n' + (code.match(PERIGO) || [''])[0] + '\n\nRodar ' + nome + ' mesmo assim?')) return;
    if (ocupado) return toast('Espere: ainda estou mandando o script anterior.', 'warn');
    ocupado = true;
    try {
      if (await ligarTerminal()) {
        const pc = noPC();
        const cmds = comandoDe(tipo, '{C}');
        if (!cmds) { toast(TIPOS[tipo].nome + ' só roda no computador. Baixei o arquivo.', 'warn'); baixar(nome, code); return; }
        toast('⏳ Mandando ' + nome + ' para o terminal…');
        const c = await PC_EXTRAS.escreverArquivo(nome, pc && tipo === 'bat' ? code.replace(/\r?\n/g, '\r\n') : code);
        for (const l of comandoDe(tipo, c)) { PC_EXTRAS._mandar(l + '\r'); await pausa(300); }
        toast('▶ ' + nome + ' está rodando no terminal. Se travar: botão Ctrl+C do terminal. Quando acabar: ↩ Saída leva o resultado para o chat.', 'success');
        return;
      }
      if (tipo === 'py' && extra.onde === 'pc') { toast('💻 Esta receita só roda no computador (precisa do terminal). Baixei o arquivo .py para você levar.', 'warn'); baixar(nome, code); return; }
      if (tipo === 'py') return pythonAqui(code, nome, extra.aceita || '');
      baixar(nome, code);
      toast('Aqui não tem terminal ligado: baixei ' + nome + '. ' + (temTerminal() ? (noPC() ? 'Espere o terminal ligar e toque de novo.' : 'No celular, ligue o Termux (⌨️) e toque de novo.') : ''), 'warn');
    } catch (e) { toast('▶ ' + (e.message || e), 'error'); }
    finally { ocupado = false; }
  }

  // ---------- 🎯 ARQUIVO PRIMEIRO, RECEITA DEPOIS (13/12-K) ----------
  // Você escolhe o arquivo (ex.: o .zip do jurídico) e depois QUALQUER receita para rodar nele.
  const caminhoPC = (f) => { try { return (window.miniskPC && window.miniskPC.caminhoDe && window.miniskPC.caminhoDe(f)) || ''; } catch (e) { return ''; } };
  const extDe = (n) => ((/\.([a-z0-9]+)$/i.exec(n || '') || [])[1] || '').toLowerCase();
  const serve = (aceita, files) => !aceita || files.some((f) => aceita.split(',').map((x) => x.trim().replace(/^\./, '').toLowerCase()).includes(extDe(f.name)));
  const usaArquivo = (code) => { const c = String(code).replace(/^\s*def \w+\(.*$/gm, ''); return /\bescolher\(|\bpegar_projeto\(|SK_ESCOLHIDOS|sys\.argv\[1\]|askopenfilename/.test(c); };
  const tam = (n) => n > 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.ceil(n / 1024) + ' KB';
  async function escreverBinario(nome, u8) { // Termux/PC sem caminho: copia pelo terminal (só arquivo pequeno)
    let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); const d = btoa(s), m = PC_EXTRAS._mandar;
    if (noPC()) {
      m('mkdir "%TEMP%\\sk\\in" 2>nul & del /q "%TEMP%\\sk\\in\\' + nome + '.b64" 2>nul\r'); await pausa(250);
      for (let i = 0; i < d.length; i += 700) { m('>>"%TEMP%\\sk\\in\\' + nome + '.b64" echo ' + d.slice(i, i + 700) + '\r'); await pausa(110); }
      m('certutil -f -decode "%TEMP%\\sk\\in\\' + nome + '.b64" "%TEMP%\\sk\\in\\' + nome + '" >nul && del /q "%TEMP%\\sk\\in\\' + nome + '.b64"\r'); await pausa(700);
      return '%TEMP%\\sk\\in\\' + nome;
    }
    m(' mkdir -p ~/sk/in; : > ~/sk/in/' + nome + '.b64\r'); await pausa(200);
    for (let i = 0; i < d.length; i += 900) { m(" printf %s '" + d.slice(i, i + 900) + "' >> ~/sk/in/" + nome + '.b64\r'); await pausa(150); }
    m(' base64 -d ~/sk/in/' + nome + '.b64 > ~/sk/in/' + nome + ' && rm ~/sk/in/' + nome + '.b64\r'); await pausa(400);
    return '~/sk/in/' + nome;
  }
  async function rodarNosArquivos(r, files) {
    const tipo = r.tipo || tipoDe('', r.code, r.nome) || 'py', nome = nomeDe(r.code, tipo, r.nome || (r.id || '').slice(3));
    if (PERIGO.test(r.code) && !confirm('⚠️ Esta receita APAGA ou muda coisas:\n\n' + (r.code.match(PERIGO) || [''])[0] + '\n\nRodar "' + (r.nome || nome) + '" mesmo assim?')) return;
    const w = $id('rcPainel'); if (w) w.remove();
    if (await ligarTerminal()) {
      const cmds = comandoDe(tipo, '{C}'); if (!cmds) return toast(TIPOS[tipo].nome + ' só roda no computador.', 'warn');
      let caminhos = files.map(caminhoPC);
      if (caminhos.some((c) => !c)) {
        const total = files.reduce((s, f) => s + f.size, 0);
        if (total > 3 * 1048576) {
          if (tipo === 'py' && r.onde !== 'pc' && confirm('O arquivo tem ' + tam(total) + ': grande demais para mandar pelo terminal.\n\nRodar AQUI no navegador (Python do app) em vez do terminal?')) return pythonComArquivos(r.code, nome, files);
          return toast('Arquivo grande demais para mandar ao terminal (' + tam(total) + '). Use o AI Studio do PC (.exe), que pega o arquivo direto.', 'warn');
        }
        toast('⏳ Mandando ' + files.length + ' arquivo(s) para o terminal…');
        caminhos = []; for (const f of files) caminhos.push(await escreverBinario(f.name.replace(/[^\w.\-]+/g, '_'), new Uint8Array(await f.arrayBuffer())));
      }
      toast('⏳ Mandando ' + nome + ' para o terminal…');
      const c = await PC_EXTRAS.escreverArquivo(nome, noPC() && tipo === 'bat' ? r.code.replace(/\r?\n/g, '\r\n') : r.code);
      const lista = JSON.stringify(caminhos.map((p) => p.replace(/^~\//, '/data/data/com.termux/files/home/')));
      const args = caminhos.map((p) => noPC() ? '"' + p + '"' : "'" + p.replace(/^~\//, "'\"$HOME\"'/") + "'").join(' ');
      if (noPC()) PC_EXTRAS._mandar('set "SK_ESCOLHIDOS=' + lista.replace(/%/g, '%%') + '"\r'); else PC_EXTRAS._mandar(" export SK_ESCOLHIDOS='" + lista.replace(/'/g, "'\\''") + "'\r");
      await pausa(250);
      const ls = comandoDe(tipo, c); for (let i = 0; i < ls.length; i++) { PC_EXTRAS._mandar(ls[i] + (i === ls.length - 1 ? ' ' + args : '') + '\r'); await pausa(300); }
      PC_EXTRAS._mandar(noPC() ? 'set "SK_ESCOLHIDOS="\r' : ' unset SK_ESCOLHIDOS\r');
      return toast('▶ "' + (r.nome || nome) + '" rodando no terminal com ' + files.map((f) => f.name).join(', ') + '.', 'success');
    }
    if (tipo !== 'py') return toast('Aqui não tem terminal ligado e esta receita não é Python. Ligue o terminal (PC ou Termux).', 'warn');
    if (r.onde === 'pc') return toast('💻 Esta receita só roda no computador (precisa do terminal). Abra o AI Studio do PC.', 'warn');
    return pythonComArquivos(r.code, nome, files);
  }
  async function pythonComArquivos(code, nome, files) {
    parar(true); const out = caixaSaida('🐍 ' + nome + ' — com ' + files.length + ' arquivo(s), aqui no navegador');
    const arqs = []; for (const f of files) arqs.push({ name: f.name, u8: new Uint8Array(await f.arrayBuffer()) });
    out('📂 ' + arqs.map((a) => a.name).join(', ') + '\n'); iniciar(code, out, arqs);
  }
  function comArquivos(files) {
    files = [...(files || [])]; if (!files.length) return;
    let w = $id('rcPainel'); if (!w) painel(); w = $id('rcPainel');
    const todas = (window.AIS_RECEITAS_PRONTAS || []).map((r) => Object.assign({ pronta: 1 }, r)).concat(ler());
    const aqui = () => temTerminal() && ligado();
    const boas = todas.filter((r) => r.pronta ? (r.aceita && serve(r.aceita, files)) : r.aceita ? serve(r.aceita, files) : usaArquivo(r.code))
      .sort((x, y) => (aqui() ? 0 : (x.onde === 'pc') - (y.onde === 'pc')));
    const outras = todas.filter((r) => !boas.includes(r));
    const item = (r, i) => '<div class="rc-item"><div class="rc-nome"><b>' + esc(r.nome) + '</b><small>' + (r.pronta ? '⭐ pronta · ' + (r.onde === 'ambos' ? '📱💻' : '💻 só PC') : '📁 sua') + (r.desc ? ' — ' + esc(r.desc) : '') + '</small></div><div class="rc-bts"><button class="cb-btn rc-run" data-ra="' + i + '">▶ Rodar neste arquivo</button></div></div>';
    const cx = document.createElement('div'); cx.id = 'rcComArq'; cx.style.cssText = 'display:flex;flex-direction:column;gap:6px;border:2px solid var(--accent,#2f81f7);border-radius:10px;padding:8px';
    cx.innerHTML = '<div style="display:flex;gap:6px;align-items:center"><b style="flex:1">🎯 ' + esc(files.map((f) => f.name + ' (' + tam(f.size) + ')').join(', ')) + '</b><button class="cb-btn" id="rcComArqX">✕</button></div>' +
      '<small style="opacity:.8">Escolha a receita para rodar nele' + (temTerminal() && ligado() ? ' no terminal' : ' (sem terminal: Python roda aqui no navegador)') + ':</small>' +
      (boas.length ? '<b style="font-size:13px">✅ Servem para este arquivo (' + boas.length + ')</b>' + boas.map((r) => item(r, todas.indexOf(r))).join('') : '<small>Nenhuma receita diz que usa este tipo de arquivo.</small>') +
      (outras.length ? '<details><summary style="cursor:pointer;font-size:13px">Outras receitas (' + outras.length + ') — podem não ler arquivo</summary>' + outras.map((r) => item(r, todas.indexOf(r))).join('') + '</details>' : '');
    const velho = $id('rcComArq'); if (velho) velho.remove();
    $id('rcProntas').before(cx);
    $id('rcComArqX').onclick = () => cx.remove();
    cx.onclick = (e) => { const b = e.target.closest('[data-ra]'); if (b) rodarNosArquivos(todas[+b.dataset.ra], files); };
    cx.scrollIntoView({ block: 'start' });
  }
  function escolherArquivoPrimeiro() {
    const inp = document.createElement('input'); inp.type = 'file'; inp.multiple = true; inp.hidden = true; document.body.appendChild(inp);
    inp.onchange = () => { const fs = [...inp.files]; inp.remove(); comArquivos(fs); }; inp.click();
  }

  // ---------- 💾 RECEITAS ----------
  function guardar(code, lang, sugNome) {
    const tipo = tipoDe(lang, code, sugNome) || 'py';
    let nome = prompt('Nome da receita (para achar depois):', nomeDe(code, tipo, sugNome).replace(/\.[a-z0-9]+$/i, '').replace(/_/g, ' '));
    if (nome == null) return;
    nome = nome.trim() || 'Receita';
    const a = ler();
    const igual = a.find((r) => r.code === code);
    if (igual) { igual.nome = nome; gravar(a); toast('💾 Já estava guardada — mudei o nome para "' + nome + '".', 'success'); pintar(); return; }
    a.unshift({ id: 'r' + Date.now().toString(36), nome, tipo, code, quando: new Date().toISOString() });
    if (gravar(a)) toast('💾 Guardei "' + nome + '" em 📜 Receitas.', 'success');
    pintar();
  }
  function painel() {
    let w = $id('rcPainel');
    if (w) { w.remove(); return; }
    w = document.createElement('div'); w.id = 'rcPainel';
    w.innerHTML = '<div class="rc-cx"><div class="rc-top"><b style="flex:1">📜 Receitas — scripts prontos</b><button class="cb-btn" id="rcFech">✕</button></div>' +
      '<div class="rc-dica">Toque em <b>▶ Rodar</b> e ele executa sozinho' + (temTerminal() ? ' no ' + (noPC() ? 'terminal do computador' : 'Termux') : '') + '. Python sem terminal roda aqui mesmo.</div>' +
      '<button class="cb-btn" id="rcArqPrim" style="font-weight:700;padding:10px;border:2px solid var(--accent,#2f81f7)">🎯 Escolher o arquivo → depois a receita</button><div class="rc-acoes"><button class="cb-btn" id="rcPedir">💡 Pedir à IA um script</button><button class="cb-btn" id="rcDaAba">＋ Da aba do Editor</button><button class="cb-btn" id="rcExp">⬇ Todas</button><button class="cb-btn" id="rcImp">⬆ Trazer</button><input type="file" id="rcImpF" accept=".json,.py,.sh,.js,.bat,.ps1,.txt,.md,application/json,text/plain" multiple hidden><button class="cb-btn" id="rcColar">📋 Colar da IA</button></div>' +
      '<details id="rcProntas" open style="min-height:0"><summary style="cursor:pointer;font-weight:700;padding:4px 0">⭐ Prontas (vêm com o app) — 📱💻 = roda no celular também</summary><div id="rcListaP" style="display:flex;flex-direction:column;gap:6px;max-height:42dvh;overflow:auto"></div></details>' +
      '<b style="font-size:14px">📁 Minhas receitas</b><div id="rcLista"></div></div>';
    document.body.appendChild(w);
    w.addEventListener('click', (e) => { if (e.target === w) w.remove(); });
    $id('rcFech').onclick = () => w.remove();
    $id('rcArqPrim').onclick = escolherArquivoPrimeiro;
    $id('rcPedir').onclick = () => {
      const i = $id('userInput'); if (!i) return;
      i.value = 'Faça um script em ' + (noPC() ? 'Python para Windows' : 'Python') + ' que: [escreva aqui o que quer — ex.: verificar se o computador tem Python, Node e Git e mostrar o que falta]\n\nRegras: UM bloco só ```python, completo; a 1ª linha é "# arquivo: nome.py"; roda sozinho sem perguntar nada (sem input()); mostra com print() cada passo e "PRONTO" no fim; não apaga nada sem eu pedir; se precisar de biblioteca, use só as que já vêm com o Python.';
      i.dispatchEvent(new Event('input')); w.remove(); i.focus();
      try { i.setSelectionRange(i.value.indexOf('['), i.value.indexOf(']') + 1); } catch (e) {}
    };
    $id('rcDaAba').onclick = () => {
      try { MODULE_Code.sync && MODULE_Code.sync(); const t = STATE.codeTabs[STATE.activeCodeTab]; if (!t || !t.content) return toast('Abra uma aba com código no Editor.', 'warn'); guardar(t.content, t.language, t.name); }
      catch (e) { toast('Abra o Editor primeiro.', 'warn'); }
    };
    $id('rcExp').onclick = () => { const a = ler(); if (!a.length) return toast('Ainda não tem receita.', 'warn'); baixar('receitas-ai-studio.json', JSON.stringify(a, null, 1)); };
    $id('rcImp').onclick = () => $id('rcImpF').click();
    // 13/12-J: aceita o .json do AI Studio, JSON torto da Monica, vários ```python e .py/.sh soltos
    const trazer = (lotes) => {
      let tudo = [], ruins = [];
      for (const [t, n] of lotes) { try { const r = window.SKReceitasLer ? SKReceitasLer(t, n) : JSON.parse(t); if (r.length) tudo = tudo.concat(r); else ruins.push(n || 'texto colado'); } catch (x) { ruins.push((n || 'texto colado') + ': ' + x.message); } }
      if (!tudo.length) return toast('Não achei receita' + (ruins.length ? ' em: ' + ruins.join(' · ') : '') + '. Peça à IA no formato do botão 💡.', 'error');
      const j = window.SKReceitasJuntar ? SKReceitasJuntar(ler(), tudo) : { lista: ler().concat(tudo), novas: tudo.length, repetidas: 0 };
      if (gravar(j.lista)) toast('⬆ ' + j.novas + ' receita(s) nova(s)' + (j.repetidas ? ' · ' + j.repetidas + ' repetida(s) ficaram de fora' : '') + (ruins.length ? ' · não li: ' + ruins.join(', ') : '') + '.', 'success');
      pintar();
    };
    $id('rcImpF').onchange = async (e) => {
      const fs = [...e.target.files]; if (!fs.length) return;
      const lotes = []; for (const f of fs) lotes.push([await f.text(), f.name]); e.target.value = ''; trazer(lotes);
    };
    $id('rcColar').onclick = () => {
      if ($id('rcColarCx')) return $id('rcColarCx').remove();
      const d = document.createElement('div'); d.id = 'rcColarCx'; d.style.cssText = 'display:flex;flex-direction:column;gap:6px';
      d.innerHTML = '<textarea id="rcColarT" placeholder="Cole aqui o que a IA mandou (JSON, ```python …``` ou o script)" style="min-height:120px;font-size:14px;font-family:monospace;width:100%;box-sizing:border-box"></textarea><button class="cb-btn" id="rcColarOk">⬆ Trazer o que colei</button>';
      $id('rcProntas').before(d);
      $id('rcColarOk').onclick = () => { const t = $id('rcColarT').value; if (t.trim()) { trazer([[t, '']]); d.remove(); } };
      $id('rcColarT').focus();
    };
    pintar();
  }
  function pintarProntas() {
    const L = $id('rcListaP'); if (!L) return; const P = window.AIS_RECEITAS_PRONTAS || [];
    if (!P.length) { $id('rcProntas').hidden = true; return; }
    L.innerHTML = P.map((r, i) => '<div class="rc-item"><div class="rc-nome"><b>' + esc(r.nome) + '</b><small>' + (r.onde === 'ambos' ? '📱💻 celular e PC' : '💻 só no PC') + ' — ' + esc(r.desc || '') + '</small></div>' +
      '<div class="rc-bts"><button class="cb-btn rc-run" data-p="rodar" data-i="' + i + '">▶ Rodar</button><button class="cb-btn" data-p="ed" data-i="' + i + '">↗ Editor</button><button class="cb-btn" data-p="dl" data-i="' + i + '">⬇</button></div></div>').join('');
    L.onclick = (e) => {
      const b = e.target.closest('button[data-p]'); if (!b) return; const r = P[+b.dataset.i]; const nome = nomeDe(r.code, 'py', r.id.slice(3));
      if (b.dataset.p === 'rodar') { const w = $id('rcPainel'); if (w) w.remove(); rodar(r.code, 'py', nome, { onde: r.onde, aceita: r.aceita }); }
      else if (b.dataset.p === 'dl') baixar(nome, r.code);
      else { try { MODULE_Code.newTab(nome, r.code, 'python'); MODULE_Code.open && MODULE_Code.open(); toast('↗ Aberto no Editor'); } catch (x) { toast('Editor indisponível.', 'warn'); } }
    };
  }
  function pintar() {
    pintarProntas();
    const L = $id('rcLista'); if (!L) return;
    const a = ler();
    if (!a.length) { L.innerHTML = '<div class="rc-vazio">Nenhuma receita ainda.<br>Quando a IA mandar um script, toque em <b>💾 Receita</b> embaixo dele.</div>'; return; }
    L.innerHTML = a.map((r) => '<div class="rc-item" data-id="' + esc(r.id) + '"><div class="rc-nome"><b>' + esc(r.nome) + '</b><small>' + esc((TIPOS[r.tipo] || { nome: '?' }).nome) + ' · ' + r.code.split('\n').length + ' linhas</small></div>' +
      '<div class="rc-bts"><button class="cb-btn rc-run" data-a="rodar">▶ Rodar</button><button class="cb-btn" data-a="ed">↗ Editor</button><button class="cb-btn" data-a="dl">⬇</button><button class="cb-btn" data-a="nm">✏</button><button class="cb-btn" data-a="rm">🗑</button></div></div>').join('');
    L.onclick = (e) => {
      const b = e.target.closest('button[data-a]'); if (!b) return;
      const id = b.closest('.rc-item').dataset.id, a2 = ler(), r = a2.find((x) => x.id === id); if (!r) return;
      const nome = nomeDe(r.code, r.tipo, r.nome);
      if (b.dataset.a === 'rodar') { const w = $id('rcPainel'); if (w) w.remove(); rodar(r.code, r.tipo, nome); }
      else if (b.dataset.a === 'ed') { try { MODULE_Code.newTab(nome, r.code, r.tipo === 'py' ? 'python' : r.tipo === 'js' ? 'javascript' : r.tipo === 'sh' ? 'bash' : 'plaintext'); MODULE_Code.open && MODULE_Code.open(); toast('↗ Aberto no Editor'); } catch (x) { toast('Editor indisponível.', 'warn'); } }
      else if (b.dataset.a === 'dl') baixar(nome, r.code);
      else if (b.dataset.a === 'nm') { const n = prompt('Novo nome:', r.nome); if (n && n.trim()) { r.nome = n.trim(); gravar(a2); pintar(); } }
      else if (b.dataset.a === 'rm') { if (confirm('Apagar a receita "' + r.nome + '"?\n(Não dá para desfazer — se quiser, baixe antes com ⬇.)')) { gravar(a2.filter((x) => x.id !== id)); pintar(); toast('🗑 Apagada.'); } }
    };
  }

  // ---------- botões nos blocos de código da IA ----------
  window.__rcReg = window.__rcReg || {};
  if (typeof codeBox === 'function' && !window.__codeBoxRc) {
    const orig = codeBox; window.__codeBoxRc = true;
    codeBox = function (b) {
      const h = orig(b);
      const code = b.code || '', tipo = tipoDe(b.lang, code);
      if (!tipo || (tipo === 'js' && ehJsDePagina(code)) || code.trim().split('\n').length < 2 && tipo !== 'py') return h;
      const id = 'rc' + Object.keys(window.__rcReg).length; window.__rcReg[id] = { code, lang: b.lang };
      const soGuardar = tipo === 'sh' || tipo === 'bat' || tipo === 'ps1'; // esses já têm ⌨ Rodar no terminal
      const bt = (soGuardar ? '' : '<button class="cb-btn cb-script" onclick="AIS_receitas._bloco(\'' + id + '\',0)">▶ Rodar</button>') + '<button class="cb-btn cb-script" onclick="AIS_receitas._bloco(\'' + id + '\',1)">💾 Receita</button>';
      return h.replace('</div><pre>', bt + '</div><pre>');
    };
  }
  function _bloco(id, g) { const b = window.__rcReg[id]; if (!b) return; if (g) guardar(b.code, b.lang); else rodar(b.code, b.lang); }

  // ---------- botão 📜 na barra do chat ----------
  function botao() {
    const bar = document.querySelector('.chat-toolbar'); if (!bar) return setTimeout(botao, 500);
    if ($id('rcBtn')) return;
    const b = document.createElement('button'); b.id = 'rcBtn'; b.className = 'btn sm'; b.textContent = '📜 Receitas'; b.title = 'Scripts guardados — ▶ roda com um toque';
    b.onclick = painel; bar.appendChild(b);
  }
  const st = document.createElement('style');
  st.textContent = '#rcPainel,#rcSaida{position:fixed;inset:0;z-index:9000;background:rgba(0,0,0,.55);display:flex;align-items:flex-end;justify-content:center}' +
    '#rcSaida{background:rgba(0,0,0,.35)}' +
    '.rc-cx{background:var(--bg2,#161b22);color:var(--text,#e6edf3);border:1px solid var(--border,#30363d);border-radius:12px 12px 0 0;width:100%;max-width:720px;max-height:86dvh;display:flex;flex-direction:column;box-sizing:border-box;padding:10px;gap:8px;overflow:auto;overscroll-behavior:contain}.rc-cx>*{flex-shrink:0}' +
    '.rc-top{display:flex;gap:6px;align-items:center;flex-wrap:wrap}#rcSaidaT{flex:1;min-width:0;overflow-wrap:anywhere;font-size:13px}' +
    '#rcSaidaP{margin:0;flex:1;min-height:160px;overflow:auto;background:#0b0f14;color:#cfe3cf;padding:8px;border-radius:8px;font-size:12px;white-space:pre-wrap;overflow-wrap:anywhere}' +
    '.rc-dica{font-size:12px;opacity:.85}.rc-acoes{display:flex;gap:6px;flex-wrap:wrap}#rcLista{overflow:auto;display:flex;flex-direction:column;gap:6px;min-height:0}' +
    '.rc-item{border:1px solid var(--border,#30363d);border-radius:8px;padding:8px;display:flex;flex-direction:column;gap:6px;min-width:0;flex-shrink:0}#rcLista,#rcListaP{display:flex;flex-direction:column;gap:6px}' +
    '.rc-nome{display:flex;flex-direction:column;min-width:0}.rc-nome b{overflow-wrap:anywhere}.rc-nome small{opacity:.7}.rc-bts{display:flex;gap:6px;flex-wrap:wrap}' +
    '.rc-run,.cb-script:first-of-type{font-weight:700}.rc-vazio{opacity:.8;text-align:center;padding:20px 8px;font-size:13px}' +
    '.cb-btn,#rcPainel button,#rcSaida button{min-height:30px}';
  document.head.appendChild(st);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', botao); else botao();
  window.AIS_receitas = { rodar, guardar, painel, parar, _bloco, lista: ler, tipoDe, comArquivos, escolherArquivoPrimeiro };
})();
