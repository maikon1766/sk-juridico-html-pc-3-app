/* =========================================================================
   Assistente Jurídico — 12-voz.js
   🎤 Ditado (falar e virar texto) e 🔊 leitura em voz NATURAL.
   A voz é a do Gemini (gente de verdade, não robô) — usa a mesma chave grátis.
   Voz "de robô" do aparelho NUNCA é usada. No navegador Edge, as vozes
   "Natural" da Microsoft (ex.: Francisca, Antonio) podem ser escolhidas.
   ========================================================================= */
(function (J) {
  'use strict';
  const MODELO_TTS = 'gemini-2.5-flash-preview-tts';
  const VOZES = [
    { id: 'Charon', nome: 'Charon — masculina, calma (padrão)' },
    { id: 'Orus', nome: 'Orus — masculina, firme' },
    { id: 'Fenrir', nome: 'Fenrir — masculina, animada' },
    { id: 'Puck', nome: 'Puck — masculina, leve' },
    { id: 'Kore', nome: 'Kore — feminina, firme' },
    { id: 'Aoede', nome: 'Aoede — feminina, suave' },
    { id: 'Leda', nome: 'Leda — feminina, jovem' },
    { id: 'Zephyr', nome: 'Zephyr — feminina, clara' },
  ];
  // padrão: a voz GRÁTIS do aparelho (a do Gemini gasta o limite da chave). Quem estava no Gemini passa para a grátis uma vez.
  try { const v = J.pref.get('voz', {}); if (!J.pref.get('voz:gratis', false)) { if (v.motor === 'gemini') { v.motor = 'navegador'; J.pref.set('voz', v); } J.pref.set('voz:gratis', true); } } catch {}
  const noPC = () => { try { return !!(window.miniskPC || (window.parent && window.parent.miniskPC)); } catch { return false; } };
  const cfg = () => Object.assign({ motor: noPC() ? 'francisco' : 'navegador', voz: 'Charon', vozNavegador: '', vozFrancisco: 'pt-BR-FranciscoNeural' }, J.pref.get('voz', {}));
  // 🗣 Francisco grátis: o servidorzinho voz-francisco.py (Termux no celular, ou Python no PC) faz o áudio
  const FRANCISCO = 'http://127.0.0.1:7790';
  async function audioFrancisco(texto, sinal) {
    let r;
    try { r = await fetch(FRANCISCO + '/falar', { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ texto, voz: cfg().vozFrancisco }), signal: sinal }); }
    catch (e) { if (e.name === 'AbortError') throw e; const x = new Error('O 🗣 servidor de voz não está ligado. No Termux (ou no PC), rode: python voz-francisco.py'); x.desligado = true; throw x; }
    if (!r.ok) { let m = ''; try { m = (await r.json()).erro; } catch {} throw new Error('A voz Francisco falhou' + (m ? ': ' + m : '') + '. Confira a internet.'); }
    return r.blob();
  }
  async function francisco(metodo) { const r = await fetch(FRANCISCO + metodo); if (!r.ok) throw new Error('respondeu ' + r.status); return r.json(); }

  // ── texto limpo para ler (sem #, *, links…) ────────────────────────────────
  function limpar(t) {
    return String(t || '').replace(/```[\s\S]*?```/g, ' ').replace(/[#*_`>|]+/g, ' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/\bart\.\s/gi, 'artigo ').replace(/\bfls?\.\s/gi, 'folhas ').replace(/\bn[ºo°]\s?/gi, 'número ').replace(/§\s?/g, 'parágrafo ')
      .replace(/[ \t]+/g, ' ').replace(/\n{2,}/g, '\n').trim();
  }
  function pedacos(t, max) {
    max = max || 1100; const out = []; let atual = '';
    for (const frase of t.split(/(?<=[.!?;:\n])\s+/)) {
      if ((atual + ' ' + frase).length > max && atual) { out.push(atual.trim()); atual = ''; }
      if (frase.length > max) { for (let i = 0; i < frase.length; i += max) out.push(frase.slice(i, i + max)); continue; }
      atual += ' ' + frase;
    }
    if (atual.trim()) out.push(atual.trim());
    return out;
  }
  function wav(pcm, taxa) {
    const h = new ArrayBuffer(44), v = new DataView(h); const w = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
    w(0, 'RIFF'); v.setUint32(4, 36 + pcm.length, true); w(8, 'WAVE'); w(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, taxa, true); v.setUint32(28, taxa * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, pcm.length, true);
    return new Blob([h, pcm], { type: 'audio/wav' });
  }
  async function audioGemini(texto, sinal) {
    const c = cfg();
    const r = await J.ia.gFetch('https://generativelanguage.googleapis.com/v1beta/models/' + MODELO_TTS + ':generateContent', {
      method: 'POST', signal: sinal, headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: [{ parts: [{ text: texto }] }], generationConfig: { responseModalities: ['AUDIO'], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: c.voz || 'Charon' } } } } }),
    });
    const d = await r.json();
    const parte = d.candidates && d.candidates[0] && d.candidates[0].content && (d.candidates[0].content.parts || []).find((p) => p.inlineData);
    if (!parte) throw new Error('A voz do Gemini não veio. Tente de novo em 1 minuto.');
    const taxa = Number((/rate=(\d+)/.exec(parte.inlineData.mimeType || '') || [])[1] || 24000);
    const bin = atob(parte.inlineData.data); const u8 = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
    return wav(u8, taxa);
  }

  // ── tocar ──────────────────────────────────────────────────────────────────
  let sessao = 0, audio = null, controle = null;
  const estado = { falando: false };
  function parar() {
    sessao++; estado.falando = false;
    if (controle) { try { controle.abort(); } catch {} controle = null; }
    if (audio) { try { audio.pause(); } catch {} audio = null; }
    try { window.speechSynthesis && speechSynthesis.cancel(); } catch {}
    J.emit('voz', false);
  }
  function vozesNaturais() {
    if (!window.speechSynthesis) return [];
    // todas as vozes em português do aparelho: as naturais (ex.: Francisco, no Edge do PC) primeiro, depois as do Brasil
    const nat = (v) => /natural|online|neural/i.test(v.name), br = (v) => /pt[-_]BR/i.test(v.lang);
    return speechSynthesis.getVoices().filter((v) => /^pt/i.test(v.lang)).sort((a, b) => (nat(b) - nat(a)) || (br(b) - br(a)) || (/francisco/i.test(b.name) - /francisco/i.test(a.name)));
  }
  async function falar(texto, opcoes) {
    opcoes = opcoes || {};
    parar();
    const minha = ++sessao; estado.falando = true; J.emit('voz', true);
    const partes = pedacos(limpar(texto));
    const fim = () => { if (minha === sessao) { estado.falando = false; J.emit('voz', false); if (opcoes.aoTerminar) opcoes.aoTerminar(); } };
    if (!partes.length) return fim();
    const c = cfg();
    try {
      if (c.motor === 'navegador') {
        const v = vozesNaturais().find((x) => x.name === c.vozNavegador) || vozesNaturais()[0];
        if (!v) throw new Error('Este aparelho não tem voz em português instalada. Use a voz do Gemini (⚙️ Config).');
        for (const p of partes) {
          if (minha !== sessao) return;
          await new Promise((ok) => { const u = new SpeechSynthesisUtterance(p); u.voice = v; u.lang = v.lang; u.onend = ok; u.onerror = ok; speechSynthesis.speak(u); });
        }
        return fim();
      }
      controle = new AbortController();
      const gerarAudio = c.motor === 'francisco' ? audioFrancisco : audioGemini;
      let proximo = gerarAudio(partes[0], controle.signal);
      // se o servidor do Francisco estiver desligado, lê com a voz grátis do aparelho desta vez
      if (c.motor === 'francisco') { try { await proximo; } catch (e) { if (e.desligado) { J.aviso('🔊 ' + e.message + ' — por enquanto, li com a voz do aparelho.', 'erro'); J.pref.set('voz', Object.assign({}, c, { motor: 'navegador' })); try { return await falar(texto, opcoes); } finally { J.pref.set('voz', c); } } throw e; } }
      for (let i = 0; i < partes.length; i++) {
        const blob = await proximo;
        if (minha !== sessao) return;
        if (i + 1 < partes.length) proximo = gerarAudio(partes[i + 1], controle.signal); // já pede o próximo enquanto este toca
        await new Promise((ok, erro) => {
          audio = new Audio(URL.createObjectURL(blob));
          audio.onended = ok; audio.onerror = () => erro(new Error('Não consegui tocar o áudio.'));
          audio.play().catch(erro);
        });
      }
      fim();
    } catch (e) {
      if (minha !== sessao || e.name === 'AbortError') return;
      estado.falando = false; J.emit('voz', false);
      J.aviso('🔊 ' + e.message, 'erro');
      if (opcoes.aoTerminar) opcoes.aoTerminar(e);
    }
  }

  // ── ditado ─────────────────────────────────────────────────────────────────
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  // 🎙 05/12: no programa do PC (Electron) o ditado do Chrome não funciona (ele depende do Google).
  // Então: GRAVA o microfone, percebe quando você parou de falar e manda o áudio virar texto
  // (Groq Whisper, grátis, se tiver a chave do Groq; senão o Gemini, com a chave grátis dele).
  const temGravador = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
  const usarGravador = () => !SR || /Electron/i.test(navigator.userAgent) || J.pref.get('voz:gravador', false);
  async function transcrever(blob) {
    const c = J.ia.cfg();
    if (c.groqChave) {
      const fd = new FormData(); fd.append('file', blob, 'fala.webm'); fd.append('model', 'whisper-large-v3-turbo'); fd.append('language', 'pt'); fd.append('response_format', 'json');
      const r = await fetch('https://api.groq.com/openai/v1/audio/transcriptions', { method: 'POST', headers: { Authorization: 'Bearer ' + c.groqChave }, body: fd });
      if (r.ok) { const j = await r.json(); return String(j.text || '').trim(); }
      if (!c.chave && !c.gAuth) throw new Error('O Groq não transcreveu (' + r.status + ').');
    }
    if (!c.chave && !c.gAuth) throw new Error('Para o microfone funcionar aqui, coloque em ⚙️ Config a chave grátis do Groq (gsk_…) ou do Gemini.');
    const b64 = await new Promise((ok) => { const fr = new FileReader(); fr.onload = () => ok(String(fr.result).split(',')[1]); fr.readAsDataURL(blob); });
    const r = await J.ia.gFetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent', { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: [{ parts: [{ text: 'Transcreva exatamente, em português do Brasil, o que foi falado neste áudio. Responda só com o texto falado, sem comentários. Se não tiver fala, responda vazio.' }, { inline_data: { mime_type: (blob.type || 'audio/webm').split(';')[0], data: b64 } }] }], generationConfig: { temperature: 0 } }) });
    const d = await r.json();
    return ((d.candidates && d.candidates[0] && d.candidates[0].content && d.candidates[0].content.parts) || []).map((p) => p.text || '').join('').trim();
  }
  function ditarGravando(opcoes) {
    let ativo = true, stream = null, ctx = null, intervalo = 0, gravador = null;
    const pausa = Math.max(800, (opcoes.pausaMs || 1300));
    const fim = () => { ativo = false; clearInterval(intervalo); try { gravador && gravador.state !== 'inactive' && gravador.stop(); } catch {} try { stream && stream.getTracks().forEach((t) => t.stop()); } catch {} try { if (ctx && ctx.state !== 'closed') ctx.close().catch(() => {}); } catch {} };
    (async () => {
      try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }); }
      catch (e) { ativo = false; J.aviso('Não consegui usar o microfone: ' + (e.name === 'NotAllowedError' ? 'o acesso foi negado. Libere o microfone nas permissões.' : e.message), 'erro', 8000); if (opcoes.aoFim) opcoes.aoFim(); return; }
      if (!ativo) return fim();
      ctx = new (window.AudioContext || window.webkitAudioContext)(); const an = ctx.createAnalyser(); an.fftSize = 1024; ctx.createMediaStreamSource(stream).connect(an);
      const buf = new Float32Array(an.fftSize); let piso = 0.01, amostras = 0;
      const nivel = () => { an.getFloatTimeDomainData(buf); let t = 0; for (const x of buf) t += x * x; return Math.sqrt(t / buf.length); };
      const umaFala = () => new Promise((ok) => {
        const partes = []; let falou = false, ultimaVoz = 0; const t0 = Date.now();
        gravador = new MediaRecorder(stream); gravador.ondataavailable = (e) => { if (e.data && e.data.size) partes.push(e.data); };
        gravador.onstop = () => ok(falou ? new Blob(partes, { type: gravador.mimeType || 'audio/webm' }) : null);
        gravador.start(250);
        intervalo = setInterval(() => {
          if (!ativo) { clearInterval(intervalo); try { gravador.stop(); } catch {} return; }
          const v = nivel(); if (amostras < 6) { piso = Math.max(piso, v); amostras++; return; }
          const limiar = Math.max(0.015, piso * 2.5);
          if (v > limiar) { falou = true; ultimaVoz = Date.now(); if (opcoes.aoOuvir) opcoes.aoOuvir(); }
          if ((falou && Date.now() - ultimaVoz > pausa) || Date.now() - t0 > 60000) { clearInterval(intervalo); try { gravador.stop(); } catch {} }
        }, 100);
      });
      while (ativo) {
        const blob = await umaFala();
        if (!ativo) break;
        if (!blob) continue;
        if (opcoes.aoTranscrever) opcoes.aoTranscrever();
        try { const t = await transcrever(blob); if (t && opcoes.aoTexto) opcoes.aoTexto(t, ''); }
        catch (e) { J.aviso('🎙 ' + e.message, 'erro', 8000); }
        if (opcoes.umaVez) break;
      }
      fim(); if (opcoes.aoFim) opcoes.aoFim();
    })();
    return { parar: fim, gravador: true };
  }
  function ditar(opcoes) {
    if (usarGravador()) {
      if (!temGravador) { J.aviso('Ditado não funciona aqui. Use o 🎤 do teclado do celular.', 'erro', 7000); return null; }
      return ditarGravando(opcoes);
    }
    let ativo = true; const rec = new SR();
    rec.lang = 'pt-BR'; rec.continuous = true; rec.interimResults = true;
    rec.onresult = (ev) => {
      let final = '', parcial = '';
      for (let i = ev.resultIndex; i < ev.results.length; i++) { const t = ev.results[i][0].transcript; if (ev.results[i].isFinal) final += t; else parcial += t; }
      if (opcoes.aoTexto) opcoes.aoTexto(final, parcial);
    };
    rec.onerror = (e) => { if (e.error === 'not-allowed') { ativo = false; J.aviso('O microfone foi bloqueado. Libere nas permissões do navegador.', 'erro'); }
      else if ((e.error === 'network' || e.error === 'service-not-allowed') && temGravador) { ativo = false; J.pref.set('voz:gravador', true); J.aviso('🎙 O ditado do navegador não funcionou aqui: daqui em diante uso o gravador (o áudio vira texto pelo Groq ou Gemini). Toque de novo.', 'erro', 9000); } };
    rec.onend = () => { if (ativo && !opcoes.umaVez) { try { rec.start(); } catch {} } else if (opcoes.aoFim) opcoes.aoFim(); };
    try { rec.start(); } catch (e) { J.aviso('Não consegui ligar o microfone: ' + e.message, 'erro'); return null; }
    return { parar() { ativo = false; try { rec.stop(); } catch {} } };
  }
  // botão de ditado pronto: escreve no campo (textarea/input) ou chama aoTexto
  function botaoDitado(botao, campo, aoTexto) {
    let ctl = null, base = '';
    botao.addEventListener('click', () => {
      if (ctl) { ctl.parar(); ctl = null; botao.classList.remove('gravando'); return; }
      base = campo ? campo.value : '';
      ctl = ditar({
        aoTexto(final, parcial) {
          if (final) base = (base && !/\s$/.test(base) ? base + ' ' : base) + final.trim();
          if (campo) { campo.value = base + (parcial ? ' ' + parcial : ''); campo.dispatchEvent(new Event('input')); }
          if (aoTexto && final) aoTexto(final.trim());
        },
        aoFim() { botao.classList.remove('gravando'); ctl = null; },
      });
      if (ctl) botao.classList.add('gravando');
    });
  }

  if (window.speechSynthesis) { try { speechSynthesis.getVoices(); speechSynthesis.onvoiceschanged = () => J.emit('vozes-navegador'); } catch {} }
  J.voz = { francisco, FRANCISCO, falar, parar, ditar, botaoDitado, transcrever, VOZES, vozesNaturais, cfg, temDitado: !!SR || temGravador, get usaGravador() { return usarGravador(); }, get falando() { return estado.falando; } };
})(window.J);
