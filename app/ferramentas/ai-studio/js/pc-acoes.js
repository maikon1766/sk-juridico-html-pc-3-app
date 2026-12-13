/* AI Studio — pc-acoes.js (01/12)
   ⚡ AÇÕES NO TERMINAL, num toque — o "terminal completo" do Laboratório, dentro do AI Studio:
   📱 Celular (Termux): 🧰 Verificar e instalar · 🦙 Ligar Ollama · 🦙 Modelos · 🗣 Voz Francisco · 🧹 Faxina do celular · 📦 Kits
   💻 PC: 🧰 Verificar e instalar · 🦙 Ligar Ollama · 🦙 Modelos · 🩺 Saúde do PC · 🧹 Limpar temporários / cache do npm · 📦 Kits
   Os arquivos vão do próprio app para o terminal (em pedaços), sem baixar nada e sem ponte. */
(function () {
  'use strict';
  if (!window.PC_EXTRAS) return;
  const $id = (i) => document.getElementById(i);
  const toast = (t, tipo) => { try { MODULE_UI.toast(t, tipo || 'info'); } catch (e) { console.log(t); } };
  const pausa = (ms) => new Promise((r) => setTimeout(r, ms));
  const PC = () => !!(window.miniskPC && window.miniskPC.portas && window.miniskPC.portas.terminal);
  const ligado = () => PC_EXTRAS._ligado && PC_EXTRAS._ligado();
  const mandar = (t) => PC_EXTRAS._mandar(t);
  const escrever = (t) => PC_EXTRAS._escrever && PC_EXTRAS._escrever(t);
  const b64 = (txt) => { const u8 = new TextEncoder().encode(txt); let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return btoa(s); };
  async function kit(nome) { const r = await fetch('kits/' + nome); if (!r.ok) throw new Error('não achei o ' + nome + ' dentro do app'); return r.text(); }
  const CMD_OLLAMA = 'termux-wake-lock 2>/dev/null; command -v ollama >/dev/null || pkg install -y ollama; pkill -f "ollama serve"; OLLAMA_ORIGINS="*" OLLAMA_NUM_PARALLEL=1 OLLAMA_MAX_LOADED_MODELS=1 OLLAMA_CONTEXT_LENGTH=4096 OLLAMA_KEEP_ALIVE=10m nohup ollama serve > ~/ollama.log 2>&1 & sleep 2; echo "✅ Ollama ligado. Escolha o provedor Ollama no AI Studio (modelo leve no celular: llama3.2:1b ou qwen2.5:1.5b)."';

  // escreve um arquivo do app no terminal (Termux: ~/sk/NOME · PC: %TEMP%\sk\NOME) e devolve o caminho
  async function escreverArquivo(nome, texto) {
    const d = b64(texto);
    if (PC()) {
      mandar('mkdir "%TEMP%\\sk" 2>nul & del /q "%TEMP%\\sk\\' + nome + '.b64" 2>nul\r'); await pausa(250);
      for (let i = 0; i < d.length; i += 700) { mandar('>>"%TEMP%\\sk\\' + nome + '.b64" echo ' + d.slice(i, i + 700) + '\r'); await pausa(120); }
      mandar('certutil -f -decode "%TEMP%\\sk\\' + nome + '.b64" "%TEMP%\\sk\\' + nome + '" >nul && del /q "%TEMP%\\sk\\' + nome + '.b64"\r'); await pausa(700);
      return '%TEMP%\\sk\\' + nome;
    }
    mandar(' mkdir -p ~/sk; : > ~/sk/' + nome + '.b64\r'); await pausa(200);
    for (let i = 0; i < d.length; i += 900) { mandar(" printf %s '" + d.slice(i, i + 900) + "' >> ~/sk/" + nome + '.b64\r'); await pausa(170); }
    mandar(' base64 -d ~/sk/' + nome + '.b64 > ~/sk/' + nome + ' && rm ~/sk/' + nome + '.b64\r'); await pausa(400);
    return '~/sk/' + nome;
  }
  async function precisaLigado() { if (ligado()) return true; toast(PC() ? 'O terminal do computador ainda não ligou. Espere 2 s e toque de novo.' : 'Conecte o Termux primeiro (🔁 Conectar — os 2 comandos estão no terminal).', 'warn'); return false; }

  const ACOES = {
    async verificar() {
      if (!(await precisaLigado())) return;
      toast('🧰 Mandando o verificador… olhe o terminal (✅ tem · ⏳ instalando · ❌ faltou).', 'info');
      if (PC()) { const c = await escreverArquivo('verificar.bat', (await kit('verificar.bat')).replace(/\r?\n/g, '\r\n')); mandar('call "' + c + '"\r'); }
      else { const c = await escreverArquivo('verificar.sh', await kit('verificar.sh')); mandar(' bash ' + c + '\r'); }
    },
    async ollama() {
      if (PC()) { if (!window.miniskPC.ligarOllama) return toast('Este programa do PC não liga o Ollama sozinho.', 'warn'); const r = await window.miniskPC.ligarOllama(); escrever && escrever('\n🦙 Ollama: ' + r + '\n'); return toast('🦙 Ollama: ' + r, /não/.test(r) ? 'warn' : 'success'); }
      if (!(await precisaLigado())) return; mandar(' ' + CMD_OLLAMA + '\r'); toast('🦙 Ligando o Ollama no Termux (na 1ª vez instala: alguns minutos)…', 'info');
    },
    async modelos() { if (!(await precisaLigado())) return; mandar((PC() ? 'ollama list' : ' ollama list') + '\r'); },
    async voz() {
      if (PC()) return toast('🗣 No computador a voz Francisco já liga sozinha com o programa.', 'info');
      if (!(await precisaLigado())) return;
      toast('🗣 Mandando a voz Francisco para o Termux…', 'info');
      const c = await escreverArquivo('voz-francisco.py', await kit('voz-francisco.py'));
      mandar(' termux-wake-lock 2>/dev/null; command -v python >/dev/null || pkg install -y python; python -c "import edge_tts" 2>/dev/null || pip install edge-tts; pkill -f voz-francisco.py; nohup python ' + c + ' > ~/voz.log 2>&1 & sleep 4; (curl -s 127.0.0.1:7790/ >/dev/null && echo "✅ Voz Francisco LIGADA (porta 7790).") || (echo "❌ A voz ainda não respondeu (na 1ª vez demora instalando):"; tail -n 15 ~/voz.log)\r');
    },
    async faxina() {
      if (PC()) return ACOES.saude();
      if (!(await precisaLigado())) return;
      toast('🧹 Mandando a faxina do celular… ela só APAGA se você escrever APAGAR.', 'info');
      const c = await escreverArquivo('organizar.py', await kit('organizar.py'));
      mandar(' termux-setup-storage 2>/dev/null; command -v python >/dev/null || pkg install -y python; python ' + c + '\r');
    },
    async saude() {
      if (!PC() || !window.miniskPC.analisar) return toast('A saúde do computador só funciona no programa do PC.', 'warn');
      toast('🩺 Olhando o computador…', 'info');
      const r = await window.miniskPC.analisar(); if (r && r.erro) return toast('⚠ ' + r.erro, 'error');
      const P = r.pastas || {}, M = r.memoria || {};
      const t = '\n🩺 SAÚDE DO COMPUTADOR (' + r.quando + ')\n' +
        '• Memória: ' + M.usado + '% usada (' + M.livre + ' livres de ' + M.total + ')\n' +
        '• Discos: ' + (r.discos || []).map((d) => d.raiz + ' ' + d.livre + ' livres de ' + d.total + (d.alerta ? ' ⚠' : '')).join(' · ') + '\n' +
        '• Programas: ' + Object.entries(r.pecas || {}).map(([k, v]) => k + ' ' + (v ? '✅' : '❌')).join(' · ') + '\n' +
        '• Mais pesados agora: ' + (r.pesados || []).map((x) => x.nome + ' ' + x.mem).join(', ') + '\n' +
        '• Temporários: ' + P.temporarios + ' · cache do npm: ' + P.npmCache + '\n' +
        '• Projetos em ' + P.casa + ': ' + (P.projetos || []).slice(0, 8).map((x) => x.nome + ' ' + x.total + (x.pecas ? ' (peças ' + x.pecas + ')' : '')).join(', ') + '\n' +
        '→ Para limpar: 🧹 Temporários ou 🧹 Cache do npm (não mexem nos seus projetos).\n';
      escrever && escrever(t);
    },
    async temp() { if (!window.miniskPC || !window.miniskPC.limpar) return; const r = await window.miniskPC.limpar('temporarios'); escrever && escrever('\n' + r + '\n'); toast(r, 'success'); },
    async npm() { if (!window.miniskPC || !window.miniskPC.limpar) return; const r = await window.miniskPC.limpar('npm-cache'); escrever && escrever('\n' + r + '\n'); toast(r, 'success'); },
    rodar() { if (!window.AIS_rodarProjeto) return toast('Falta o módulo rodar-projeto.js.', 'error'); window.AIS_rodarProjeto('rodar'); },
    juntar() { if (!window.AIS_rodarProjeto) return toast('Falta o módulo rodar-projeto.js.', 'error'); window.AIS_rodarProjeto('juntar'); },
    async kit(nome) {
      if (!(await precisaLigado())) return;
      const c = await escreverArquivo(nome, await kit(nome));
      if (PC()) mandar('echo. & echo ✅ ' + nome + ' em ' + c + ' & echo Para usar com uma pasta: python "' + c + '" NOME-DA-PASTA & (where python >nul 2>nul || echo ⚠ Falta o Python: winget install Python.Python.3.12)\r');
      else mandar(' clear; echo "✅ ' + nome + ' em ' + c + '"; command -v python >/dev/null || pkg install -y python; python ' + c + '\r');
    },
  };

  function barra() {
    const t = $id('pcTerm'); if (!t || t.querySelector('.sk-acoes')) return;
    const pc = PC();
    const b = document.createElement('div'); b.className = 'sk-acoes';
    b.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap;padding:6px 8px;background:#0e141c;border-bottom:1px solid #1f2a37;overflow-x:auto';
    const bt = (a, txt, tit) => '<button class="btn sm" data-sk-acao="' + a + '" title="' + (tit || '') + '">' + txt + '</button>';
    b.innerHTML = bt('verificar', '🧰 Verificar e instalar', 'Instala só o que falta (Node, Python, Git…). Não apaga nada.') + bt('ollama', '🦙 Ligar Ollama') + bt('modelos', '🦙 Modelos') +
      (pc ? bt('saude', '🩺 Saúde do PC') + bt('temp', '🧹 Temporários') + bt('npm', '🧹 Cache do npm') : bt('voz', '🗣 Voz Francisco') + bt('faxina', '🧹 Faxina do celular', 'Acha repetidos; só apaga se você escrever APAGAR')) +
      bt('rodar', '▶ Rodar meu projeto', 'Jogue um zip, arquivos ou uma pasta de código modular: abre rodando (servidorzinho), aqui dentro ou vira um HTML só') + bt('juntar', '🧩 Juntar num HTML', 'Junta index.html + css + js + imagens num arquivo só');
    b.onclick = (e) => { const x = e.target.closest('[data-sk-acao]'); if (!x) return; const [a, arg] = x.dataset.skAcao.split(':'); Promise.resolve(arg ? ACOES.kit(arg) : ACOES[a]()).catch((er) => toast('⚠ ' + er.message, 'error')); };
    t.firstElementChild.after(b);
  }
  const orig = PC_EXTRAS.abrirTerminal;
  PC_EXTRAS.abrirTerminal = function () { const r = orig.apply(this, arguments); setTimeout(barra, 0); return r; };
  PC_EXTRAS.acoes = ACOES;
  PC_EXTRAS.escreverArquivo = escreverArquivo; // 04/12: o 💻 Editor usa para mandar a aba para o terminal
})();
