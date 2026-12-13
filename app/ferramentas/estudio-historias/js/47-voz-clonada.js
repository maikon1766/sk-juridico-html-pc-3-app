/* Estúdio de Histórias — 47-voz-clonada.js: 🧬 a SUA voz falando qualquer texto (no PC, com o voz-clonada.py).
   1) grava uma amostra de ~40 s lendo o texto da tela; 2) o app limpa o ruído; 3) manda para o programa do PC;
   4) qualquer cena sai com a sua voz, em português. */
(function (H) {
  const URL_CL = 'http://127.0.0.1:7791';
  const TEXTO = 'Olá! Meu nome é Maikon e eu sou advogado em Minas Gerais. Hoje eu vou contar uma história que aconteceu de verdade. ' +
    'Uma senhora trabalhou a vida inteira na roça, de sol a sol, colhendo café e feijão. Quando pediu a aposentadoria, ouviu um não. ' +
    'Mas nós não desistimos: juntamos fotos, testemunhas e documentos antigos. E sabe o que aconteceu? O juiz reconheceu o direito dela! ' +
    'Por isso eu sempre digo: guarde seus papéis, confie na justiça e nunca deixe de lutar pelo que é seu.';
  let gravador = null, fluxo = null, partes = [], amostraBlob = null;

  async function status() {
    try { const r = await fetch(URL_CL + '/ping', { cache: 'no-store', signal: AbortSignal.timeout(2500) }); return r.ok ? await r.json() : null; } catch (e) { return null; }
  }
  H.clone = {
    async falar(texto) {
      let r;
      try { r = await fetch(URL_CL + '/falar', { method: 'POST', headers: { 'content-type': 'text/plain' }, body: JSON.stringify({ texto: H.limpo(texto).replace(/…/g, '...') }) }); }
      catch (e) { throw new Error('A voz clonada não está ligada. No PC, abra o instalar-voz-clonada.bat (ou python voz-clonada.py).'); }
      if (!r.ok) { let m = ''; try { m = (await r.json()).erro; } catch (e) {} throw new Error('A voz clonada falhou: ' + (m || r.status)); }
      return r.blob();
    },
    painel() {
      return '<div id="cl-status" class="caixa">⏳ Procurando a voz clonada…</div>' +
        '<details class="caixa" id="cl-gravar-caixa"><summary><b>🎙️ Gravar a amostra da minha voz</b> (uma vez só, ~40 segundos)</summary>' +
        '<p class="pequeno">Fique num lugar quieto, celular ou microfone perto da boca. Leia com calma, do seu jeito natural:</p>' +
        '<div class="prompter">' + H.esc(TEXTO) + '</div>' +
        '<div class="linha"><button class="bt forte" id="cl-rec">⏺ Gravar</button><span class="pequeno" id="cl-rec-msg"></span></div>' +
        '<div id="cl-amostra"></div></details>' +
        '<div class="linha"><button class="bt" id="cl-teste">▶ Ouvir uma frase com a minha voz</button></div>' +
        '<button class="bt forte largo" id="cl-todas">🧬 Gerar as cenas que faltam com a minha voz</button><p class="pequeno" id="cl-msg">No processador é lento: ~1 a 3 minutos por cena. Pode deixar trabalhando.</p>' +
        '<details><summary class="pequeno">Como instalar no PC (uma vez só)</summary><ol class="pequeno">' +
        '<li>Toque em <b>⬇ Baixar os 2 arquivos</b> e coloque os dois na mesma pasta do PC.</li>' +
        '<li>Dê dois cliques no <b>instalar-voz-clonada.bat</b>: ele confere o Python, instala o motor (Chatterbox, grátis e liberado para YouTube) e liga a voz.</li>' +
        '<li>Da primeira vez ele baixa ~2 GB e demora. Deixe a janela aberta.</li>' +
        '<li>Volte aqui: aparece 🟢. Grave a amostra e pronto.</li></ol>' +
        '<div class="linha"><button class="bt" id="cl-baixar">⬇ Baixar os 2 arquivos</button></div>' +
        '<p class="pequeno">Funciona no <b>computador</b> (precisa de memória e processador). No celular não roda.</p></details>';
    },
    async pintarStatus() {
      const box = H.$('#cl-status'); if (!box) return;
      const s = await status();
      if (!s) {
        box.innerHTML = '🔴 <b>A voz clonada não está ligada.</b> Ela roda no <b>PC</b>: veja "Como instalar no PC" aqui embaixo. Depois toque em <button class="bt" id="cl-ver">🔄</button>';
        return;
      }
      box.innerHTML = '🟢 <b>Voz clonada ligada</b>' + (s.motor ? ' (' + H.esc(s.motor) + ')' : '') + '. ' +
        (s.amostra ? '✅ A amostra da sua voz já está guardada.' : '⚠️ Falta gravar a <b>amostra da sua voz</b> (abra o quadro abaixo).') +
        ' <button class="bt" id="cl-ver">🔄</button>';
      if (!s.amostra) { const d = H.$('#cl-gravar-caixa'); if (d) d.open = true; }
    },
    async clique(b) {
      const id = b.id;
      if (id === 'cl-ver') return H.clone.pintarStatus();
      if (id === 'cl-baixar') {
        for (const f of ['voz-clonada.py', 'instalar-voz-clonada.bat']) { try { const r = await fetch(f); H.baixar(await r.blob(), f); } catch (e) { H.aviso('Não achei ' + f, 'erro'); } }
        return;
      }
      if (id === 'cl-rec') {
        if (gravador && gravador.state === 'recording') { gravador.stop(); return; }
        try { if (!fluxo) fluxo = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: true, channelCount: 1 } }); }
        catch (e) { H.aviso('O microfone foi bloqueado.', 'erro'); return; }
        partes = []; gravador = new MediaRecorder(fluxo);
        gravador.ondataavailable = (e) => { if (e.data.size) partes.push(e.data); };
        gravador.onstop = async () => {
          b.textContent = '⏺ Gravar de novo'; b.classList.remove('gravando');
          const bruto = new Blob(partes, { type: gravador.mimeType || 'audio/webm' });
          H.$('#cl-rec-msg').textContent = '✨ Limpando o ruído…';
          try { amostraBlob = await H.som.melhorar(bruto, 'limpa'); } catch (e) { H.aviso('Não consegui limpar: ' + e.message, 'erro'); return; }
          fluxo.getTracks().forEach((t) => t.stop()); fluxo = null;
          const u = URL.createObjectURL(amostraBlob);
          H.$('#cl-rec-msg').textContent = '';
          H.$('#cl-amostra').innerHTML = '<audio controls src="' + u + '"></audio><div class="linha"><button class="bt forte" id="cl-enviar">✅ Usar esta amostra</button><button class="bt" id="cl-baixar-amostra">⬇ Baixar a amostra</button></div>';
        };
        gravador.start(); b.textContent = '⏹ Parar'; b.classList.add('gravando'); H.$('#cl-rec-msg').textContent = '● gravando… leia o texto todo';
        return;
      }
      if (id === 'cl-baixar-amostra' && amostraBlob) { H.baixar(amostraBlob, 'amostra.wav'); return; }
      if (id === 'cl-enviar' && amostraBlob) {
        try { const r = await fetch(URL_CL + '/amostra', { method: 'POST', body: amostraBlob }); if (!r.ok) throw new Error((await r.json()).erro); H.aviso('✅ Amostra guardada no PC. Agora qualquer texto sai com a sua voz.', 'ok', 5000); H.clone.pintarStatus(); }
        catch (e) { H.aviso('Não consegui mandar para a voz clonada (ela está ligada?). Você pode ⬇ Baixar a amostra e colocar como amostra.wav na pasta do programa.', 'erro', 8000); }
        return;
      }
      if (id === 'cl-teste') {
        b.disabled = true; b.textContent = '⏳ Gerando (pode demorar)…';
        try { const bl = await H.clone.falar('Olá! Essa é a minha voz, contando a próxima história.'); new Audio(URL.createObjectURL(bl)).play(); }
        catch (e) { H.aviso('❌ ' + e.message, 'erro', 8000); }
        b.disabled = false; b.textContent = '▶ Ouvir uma frase com a minha voz'; return;
      }
      if (id === 'cl-todas') {
        const falta = H.p.cenas.filter((c) => !c.audioId); if (!falta.length) { H.aviso('Todas as cenas já têm voz.'); return; }
        b.disabled = true; const msg = H.$('#cl-msg');
        try {
          for (let k = 0; k < falta.length; k++) { msg.textContent = '⏳ Cena ' + (k + 1) + ' de ' + falta.length + ' (no processador demora)…'; await H.vozIA.porAudioCena(falta[k], await H.clone.falar(falta[k].texto), 'clonada'); }
          H.aviso('✅ Cenas com a sua voz prontas.', 'ok');
        } catch (e) { H.aviso('❌ ' + e.message, 'erro', 8000); }
        b.disabled = false; H.emit('aba', 'voz');
      }
    }
  };
})(window.H);
