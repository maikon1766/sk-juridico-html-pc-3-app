/* Estúdio de Histórias — 70-config.js: chave da IA e projeto. */
(function (H) {
  function mostrar() {
    const c = H.ia.config();
    H.$('#ia-prov').value = c.prov || 'gemini'; H.$('#ia-chave').value = c.chave || ''; H.$('#ia-modelo').value = c.modelo || ''; H.$('#ia-url').value = c.url || '';
    H.$('#ia-url').hidden = !/^(compat|ollama)$/.test(H.$('#ia-prov').value);
    H.$('#ia-proxy').checked = H.pref.get('proxyGratis', false);
    H.$('#tema').value = H.pref.get('tema', '');
    if (typeof mostrarOllama === 'function') mostrarOllama();
  }
  H.$('#ia-prov').onchange = () => {
    const v = H.$('#ia-prov').value; H.$('#ia-url').hidden = !/^(compat|ollama)$/.test(v);
    H.$('#ia-url').placeholder = v === 'ollama' ? 'Endereço do Ollama (vazio = http://127.0.0.1:11434/v1)' : 'Endereço (só para "Outra"), ex.: https://api.deepseek.com/v1';
    H.$('#ia-chave').placeholder = v === 'ollama' ? 'O Ollama não precisa de chave' : 'Cole a chave aqui';
    mostrarOllama();
  };
  // 🦙 Ollama: acha o servidor e mostra os modelos instalados
  function baseOllama() { return (H.$('#ia-url').value.trim() || 'http://127.0.0.1:11434/v1').replace(/\/v1\/?$/, '').replace(/\/+$/, ''); }
  function mostrarOllama() { H.$('#ollama-caixa').hidden = H.$('#ia-prov').value !== 'ollama'; }
  H.$('#ollama-achar').onclick = async () => {
    const m = H.$('#ollama-msg'), base = baseOllama(); m.innerHTML = '⏳ Procurando em ' + H.esc(base) + '…';
    let r;
    try { r = await fetch(base + '/api/tags', { signal: AbortSignal.timeout(5000) }); }
    catch (e) {
      m.innerHTML = '❌ <b>Não achei o Ollama ligado.</b> No Termux (ou no PC), rode:<br><code>OLLAMA_ORIGINS=* ollama serve</code><br>e deixe aberto. No PC (Windows), basta abrir o programa do Ollama.';
      return;
    }
    const d = await r.json().catch(() => ({})), l = (d.models || []).map((x) => x.name);
    if (!l.length) {
      m.innerHTML = '⚠️ <b>O Ollama está ligado, mas sem nenhum modelo</b> (a limpeza apagou). Baixe um pequeno, em outra aba do Termux:<br><code>ollama pull qwen2.5:1.5b</code><br>(celular) ou <code>ollama pull llama3.1</code> (PC). Depois toque em 🔎 de novo.';
      return;
    }
    H.$('#ia-modelos').innerHTML = l.map((n) => '<option value="' + H.esc(n) + '">').join('');
    if (!l.includes(H.$('#ia-modelo').value)) H.$('#ia-modelo').value = l[0];
    m.innerHTML = '✅ <b>Achei o Ollama</b> com ' + l.length + ' modelo(s): ' + l.map(H.esc).join(', ') + '. Escolhi <b>' + H.esc(H.$('#ia-modelo').value) + '</b>. Toque em 💾 Salvar.';
  };
  H.$('#ia-proxy').onchange = () => { H.pref.set('proxyGratis', H.$('#ia-proxy').checked); };
  H.aplicarTema = () => { const t = H.pref.get('tema', ''); if (t) document.documentElement.dataset.tema = t; else delete document.documentElement.dataset.tema; };
  H.$('#tema').onchange = () => { H.pref.set('tema', H.$('#tema').value); H.aplicarTema(); };
  H.aplicarTema();
  function gravar() { H.pref.set('ia', { prov: H.$('#ia-prov').value, chave: H.$('#ia-chave').value.trim(), modelo: H.$('#ia-modelo').value.trim(), url: H.$('#ia-url').value.trim() }); }
  H.$('#ia-salvar').onclick = () => { gravar(); H.$('#ia-msg').textContent = '✅ Salvo.'; };
  H.$('#ia-testar').onclick = async () => {
    gravar(); const m = H.$('#ia-msg'); m.textContent = '⏳ Testando…';
    try { const r = await H.ia.pedir('Responda só: ok', 'Diga ok.', false); m.textContent = '✅ Funcionou: ' + r.trim().slice(0, 40); }
    catch (e) { m.textContent = '❌ ' + e.message; }
  };
  H.on('aba', async (n) => {
    if (n !== 'config') return; mostrar();
    try { const e = await navigator.storage.estimate(); H.$('#espaco').textContent = 'Espaço usado por este app: ' + (e.usage / 1048576).toFixed(1) + ' MB'; } catch (e) {}
  });
  // 🩺 verifica tudo de uma vez
  H.$('#verificar').onclick = async () => {
    const out = H.$('#verificar-res'), linhas = [];
    const pinta = () => { out.innerHTML = '<ul class="pequeno" style="padding-left:18px">' + linhas.map((l) => '<li style="margin:6px 0">' + l + '</li>').join('') + '</ul>'; };
    const add = (ok, txt, dica) => { linhas.push((ok ? '✅ ' : ok === null ? '➖ ' : '❌ ') + '<b>' + txt + '</b>' + (dica ? '<br>' + dica : '')); pinta(); };
    const ping = async (u) => { try { const r = await fetch(u, { cache: 'no-store', signal: AbortSignal.timeout(3000) }); return r.ok ? r : null; } catch (e) { return null; } };
    linhas.length = 0; out.innerHTML = '⏳ Verificando…';
    // IA do roteiro
    if (!H.ia.pronta()) add(false, 'IA do roteiro: falta a chave', 'Cole a chave acima (Gemini e Groq são grátis) e toque em 💾 Salvar.');
    else { try { await H.ia.pedir('Responda só: ok', 'ok', false); add(true, 'IA do roteiro (' + H.ia.config().prov + ') respondeu'); } catch (e) { add(false, 'IA do roteiro não respondeu', H.esc(e.message)); } }
    // voz Francisco
    if (await H.vozIA.ponte.ligada()) add(true, 'Voz Francisco ligada'); else add(false, 'Voz Francisco desligada', 'No PC: abra pelo programa do PC (já vem dentro). No celular: 🎙️ Voz → Voz Francisco → ⬇ Baixar a voz e rode no Termux.');
    // voz clonada
    const cl = await ping('http://127.0.0.1:7791/ping');
    if (cl) { const s = await cl.json().catch(() => ({})); add(true, 'Voz clonada ligada' + (s.amostra ? ' (amostra ok)' : ''), s.amostra ? '' : 'Falta gravar a amostra: 🎙️ Voz → 🧬 Minha voz clonada.'); }
    else add(null, 'Voz clonada não está ligada', 'Só no PC: 🎙️ Voz → 🧬 Minha voz clonada → "Como instalar no PC".');
    // voz da IA (Gemini)
    add(H.vozIA.chave() ? true : null, H.vozIA.chave() ? 'Voz da IA do Google: chave do Gemini ok' : 'Voz da IA do Google: sem chave do Gemini', H.vozIA.chave() ? '' : 'Opcional: com a chave do Gemini, 30 vozes de IA.');
    // Ollama
    const ol = await ping('http://127.0.0.1:11434/api/tags');
    if (ol) { const d = await ol.json().catch(() => ({})); const n = (d.models || []).length; add(n > 0, 'Ollama ligado com ' + n + ' modelo(s)', n ? '' : 'Baixe um modelo leve: ollama pull qwen2.5:1.5b'); }
    else add(null, 'Ollama não está ligado', 'Opcional. No Termux: OLLAMA_ORIGINS=* ollama serve · no PC: abra o programa do Ollama.');
    // microfone
    try { const p = await navigator.permissions.query({ name: 'microphone' }); add(p.state !== 'denied', 'Microfone: ' + ({ granted: 'liberado', prompt: 'vai pedir na hora', denied: 'BLOQUEADO' }[p.state] || p.state), p.state === 'denied' ? 'Libere o microfone nas configurações do navegador para este app.' : ''); }
    catch (e) { add(null, 'Microfone: não deu para conferir (normal em alguns aparelhos)'); }
    // gravar vídeo
    const tv = window.MediaRecorder && ['video/mp4', 'video/webm'].some((t) => MediaRecorder.isTypeSupported(t));
    add(!!tv, tv ? 'Este navegador grava vídeo' : 'Este navegador NÃO grava vídeo', tv ? '' : 'Use o Chrome.');
    // espaço
    try { const e = await navigator.storage.estimate(); add(true, 'Espaço usado pelo app: ' + (e.usage / 1048576).toFixed(1) + ' MB'); } catch (e) {}
  };

  H.$('#bt-apagar-proj').onclick = async () => {
    const t = prompt('Para apagar o projeto "' + (H.p.titulo || 'sem nome') + '" com as gravações e imagens dele, escreva APAGAR:');
    if (!t || t.trim().toUpperCase() !== 'APAGAR') { H.aviso('Nada foi apagado.'); return; }
    for (const c of H.p.cenas) { await H.banco.apagarMidia(c.audioId); await H.banco.apagarMidia(c.audioOrigId); await H.banco.apagarMidia(c.imgId); }
    await H.banco.apagarProjeto(H.p.id); H.aviso('🗑 Projeto apagado.', 'ok');
    H.emit('recarregar');
  };
})(window.H);
