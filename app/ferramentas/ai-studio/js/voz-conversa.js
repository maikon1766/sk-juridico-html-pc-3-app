/* 🎙 CONVERSAR POR VOZ — comum ao ⚡ AI Studio e ao 💬 Chat oficial (05/12)
   Igual ao do jurídico: botão grandão com as ondas; você fala, ela responde FALANDO
   (a voz natural do app: Francisco/Francisca ou a melhor do aparelho) e volta a escutar sozinha.
   Só para quando você diz "pode parar", "chega", "tchau" — ou toca em ⏹.
   No PC (programa .exe) o ditado do navegador não funciona: aí ela GRAVA e transforma em texto
   pela chave grátis do Groq (Whisper) ou do Gemini.
   Ela também faz: 🧹 faxina (PC: direto; celular: abre a Faxina SK), 💳 diz o crédito que sobra,
   e dentro do Caça-Bug abre as abas e as ferramentas.
   Cada app liga com SK_VOZ.instalar({ ...adaptador }). */
(function () {
  'use strict';
  if (window.SK_VOZ) return;
  const PARAR = /\b(pode parar|para de falar|parar a conversa|chega|encerrar|encerra|tchau|desliga|acabou|fim da conversa)\b/i;
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const temGravador = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
  const PREF = 'sk_voz_conversa';
  const cfg = () => { try { return Object.assign({ pausa: 2, fazer: true, interromper: false, gravador: false }, JSON.parse(localStorage.getItem(PREF) || '{}')); } catch (e) { return { pausa: 2, fazer: true, interromper: false, gravador: false }; } };
  const gravar = (c) => { try { localStorage.setItem(PREF, JSON.stringify(c)); } catch (e) {} };
  const usarGravador = () => !SR || /Electron/i.test(navigator.userAgent) || cfg().gravador;
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const SK = () => { try { return window.parent !== window && window.parent.SK ? window.parent.SK : window.SK; } catch (e) { return null; } };
  const ehCaca = () => { const S = SK(); return !!(S && S.app && S.app.irPara && S.ferramentas); };
  const PCx = () => { try { return window.miniskPC || (window.parent && window.parent.miniskPC) || null; } catch (e) { return null; } };
  const REGRAS = 'VOCÊ ESTÁ CONVERSANDO POR VOZ. Fale natural, como um professor e colega: no máximo 3 ou 4 frases curtas, sem listas, sem asteriscos, sem markdown, sem código. Uma ideia de cada vez; quando fizer sentido, termine devolvendo a vez com UMA pergunta curta. Se não souber, diga. Português do Brasil.';
  const ACOES = () => 'VOCÊ PODE FAZER COISAS. Quando ele pedir, diga numa frase o que vai fazer e ponha NO FIM, cada uma numa linha:\n' +
    '[[faxina: analisar|repetidos|quarentena|devolver|temporarios]] (limpeza do aparelho; quarentena só MOVE, nada é apagado)\n[[credito]] (diz quanto de crédito sobra)\n' +
    (ehCaca() ? '[[abrir: projetos|ferramentas|terminal|ia]] (abas do Caça-Bug)\n[[ferramenta: nome]] (abre uma ferramenta do Caça-Bug)\n' : '') + 'Só use quando ele pedir.';
  function saldoTexto() {
    const S = window.SK_SALDO; if (!S) return '';
    const nomes = { anthropic: 'Claude', openai: 'OpenAI', monica: 'Monica', openrouter: 'OpenRouter', perplexity: 'Perplexity', gemini: 'Gemini', deepseek: 'DeepSeek' };
    const l = Object.keys(nomes).map((p) => [p, S.restante(p)]).filter((x) => x[1] != null);
    return l.length ? 'Crédito que sobra (conta aproximada): ' + l.map(([p, v]) => nomes[p] + ' ' + S.fmt(v).replace('US$ ', '') + ' dólares').join('; ') + '.' : 'Ainda não tem crédito cadastrado no 💳.';
  }

  // ── transcrever áudio (para o gravador) ──
  async function transcrever(blob, ch) {
    if (ch.groq) {
      const fd = new FormData(); fd.append('file', blob, 'fala.webm'); fd.append('model', 'whisper-large-v3-turbo'); fd.append('language', 'pt'); fd.append('response_format', 'json');
      const r = await fetch('https://api.groq.com/openai/v1/audio/transcriptions', { method: 'POST', headers: { Authorization: 'Bearer ' + ch.groq }, body: fd });
      if (r.ok) return String((await r.json()).text || '').trim();
      if (!ch.gemini) throw new Error('O Groq não transcreveu (' + r.status + ').');
    }
    if (!ch.gemini) throw new Error('Para o microfone funcionar aqui, ponha a chave grátis do Groq (gsk_…) ou do Gemini.');
    const b64 = await new Promise((ok) => { const fr = new FileReader(); fr.onload = () => ok(String(fr.result).split(',')[1]); fr.readAsDataURL(blob); });
    const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent', { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': ch.gemini },
      body: JSON.stringify({ contents: [{ parts: [{ text: 'Transcreva exatamente, em português do Brasil, o que foi falado. Só o texto falado; se não tiver fala, responda vazio.' }, { inline_data: { mime_type: (blob.type || 'audio/webm').split(';')[0], data: b64 } }] }], generationConfig: { temperature: 0 } }) });
    if (!r.ok) throw new Error('O Gemini não transcreveu (' + r.status + ').');
    const d = await r.json();
    return ((d.candidates && d.candidates[0] && d.candidates[0].content && d.candidates[0].content.parts) || []).map((p) => p.text || '').join('').trim();
  }
  // ── escutar: ditado do navegador, ou gravador ──
  function escutar(op) {
    if (usarGravador()) {
      if (!temGravador) { op.erro && op.erro('Este navegador não deixa usar o microfone.'); return null; }
      let ativo = true, stream = null, ctx = null, iv = 0, gr = null;
      const fim = () => { ativo = false; clearInterval(iv); try { gr && gr.state !== 'inactive' && gr.stop(); } catch (e) {} try { stream && stream.getTracks().forEach((t) => t.stop()); } catch (e) {} try { if (ctx && ctx.state !== 'closed') ctx.close().catch(() => {}); } catch (e) {} };
      (async () => {
        try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }); }
        catch (e) { op.erro && op.erro(e.name === 'NotAllowedError' ? 'O microfone foi negado. Libere nas permissões.' : 'Microfone: ' + e.message); return; }
        if (!ativo) return fim();
        ctx = new (window.AudioContext || window.webkitAudioContext)(); const an = ctx.createAnalyser(); an.fftSize = 1024; ctx.createMediaStreamSource(stream).connect(an);
        const buf = new Float32Array(an.fftSize); let piso = 0.01, n = 0;
        const nivel = () => { an.getFloatTimeDomainData(buf); let t = 0; for (const x of buf) t += x * x; return Math.sqrt(t / buf.length); };
        while (ativo) {
          const blob = await new Promise((ok) => {
            const partes = []; let falou = false, ult = 0; const t0 = Date.now();
            gr = new MediaRecorder(stream); gr.ondataavailable = (e) => { if (e.data && e.data.size) partes.push(e.data); };
            gr.onstop = () => ok(falou ? new Blob(partes, { type: gr.mimeType || 'audio/webm' }) : null); gr.start(250);
            iv = setInterval(() => {
              if (!ativo) { clearInterval(iv); try { gr.stop(); } catch (e) {} return; }
              const v = nivel(); if (n < 6) { piso = Math.max(piso, v); n++; return; }
              if (v > Math.max(0.015, piso * 2.5)) { falou = true; ult = Date.now(); }
              if ((falou && Date.now() - ult > op.pausa) || Date.now() - t0 > 60000) { clearInterval(iv); try { gr.stop(); } catch (e) {} }
            }, 100);
          });
          if (!ativo) break; if (!blob) continue;
          op.transcrevendo && op.transcrevendo();
          try { const t = await transcrever(blob, op.chaves()); if (t) { op.texto(t); break; } } catch (e) { op.erro && op.erro(e.message); break; }
        }
        fim();
      })();
      return { parar: fim };
    }
    let ativo = true, timer = 0, ouvido = '', parcial = ''; const rec = new SR();
    rec.lang = 'pt-BR'; rec.continuous = true; rec.interimResults = true;
    const mandar = () => { const t = (ouvido + ' ' + parcial).trim(); ativo = false; try { rec.stop(); } catch (e) {} if (t) op.texto(t); };
    rec.onresult = (ev) => { parcial = ''; for (let i = ev.resultIndex; i < ev.results.length; i++) { const t = ev.results[i][0].transcript; if (ev.results[i].isFinal) ouvido = (ouvido + ' ' + t).trim(); else parcial += t; } op.parcial && op.parcial((ouvido + ' ' + parcial).trim()); clearTimeout(timer); if ((ouvido + parcial).trim()) timer = setTimeout(mandar, op.pausa); };
    rec.onerror = (e) => { if (e.error === 'not-allowed') { ativo = false; op.erro && op.erro('O microfone foi bloqueado. Libere nas permissões do navegador.'); } else if ((e.error === 'network' || e.error === 'service-not-allowed') && temGravador) { ativo = false; const c = cfg(); c.gravador = true; gravar(c); op.erro && op.erro('O ditado do navegador não funciona aqui: daqui em diante uso o gravador. Toque de novo.'); } };
    rec.onend = () => { if (ativo) { try { rec.start(); } catch (e) {} } };
    try { rec.start(); } catch (e) { op.erro && op.erro('Não liguei o microfone: ' + e.message); return null; }
    return { parar() { ativo = false; clearTimeout(timer); try { rec.stop(); } catch (e) {} } };
  }

  const CSS = '#skv{position:fixed;inset:0;z-index:9850;background:var(--bg,#11151c);color:var(--text,var(--tx,#e7eaf0));display:flex;flex-direction:column;overscroll-behavior:none;padding:max(10px,env(safe-area-inset-top)) 16px calc(14px + env(safe-area-inset-bottom));font-family:system-ui,sans-serif}' +
    '#skv [hidden]{display:none!important}#skv button.b{min-height:40px;padding:6px 12px;border-radius:10px;border:1px solid rgba(127,127,127,.4);background:transparent;color:inherit;font:inherit;cursor:pointer}' +
    '#skv .tp{display:flex;gap:8px;align-items:center;flex-wrap:wrap}#skv .tp b{flex:1;font-size:18px}' +
    '#skv .fala{flex:1;overflow:auto;margin:10px 0;display:flex;flex-direction:column;gap:8px;overscroll-behavior:contain}' +
    '#skv .m{max-width:88%;padding:8px 12px;border-radius:14px;font-size:16px;line-height:1.45;white-space:pre-wrap}#skv .m.eu{align-self:flex-end;background:#1d4ed8;color:#fff}#skv .m.ia{align-self:flex-start;border:1px solid rgba(127,127,127,.35)}#skv .m.ac{align-self:center;font-size:13px;opacity:.8;border:1px dashed rgba(127,127,127,.5)}' +
    '#skv .ct{display:flex;flex-direction:column;align-items:center;gap:8px}#skv .st{font-size:17px;font-weight:600;text-align:center}#skv .pc{font-size:14px;opacity:.75;min-height:1.3em;text-align:center}' +
    '#skv .gr{width:160px;height:160px;border-radius:50%;border:0;background:#1d4ed8;color:#fff;display:flex;align-items:center;justify-content:center;gap:6px;cursor:pointer}#skv .gr i{display:block;width:9px;height:24px;border-radius:5px;background:#fff}' +
    '#skv[data-e=ouvindo] .gr{background:#0a7a3d}#skv[data-e=ouvindo] .gr i{animation:skvO .9s ease-in-out infinite}#skv[data-e=pensando] .gr{background:#9a6a00}#skv[data-e=pensando] .gr i{animation:skvO 1.6s ease-in-out infinite;height:14px}' +
    '#skv[data-e=falando] .gr{animation:skvP 1.4s ease-out infinite}#skv[data-e=falando] .gr i{animation:skvO .6s ease-in-out infinite}' +
    '#skv .gr i:nth-child(2){animation-delay:.12s!important}#skv .gr i:nth-child(3){animation-delay:.24s!important}#skv .gr i:nth-child(4){animation-delay:.36s!important}#skv .gr i:nth-child(5){animation-delay:.48s!important}' +
    '@keyframes skvO{0%,100%{transform:scaleY(.45)}50%{transform:scaleY(2.2)}}@keyframes skvP{0%{box-shadow:0 0 0 0 rgba(29,78,216,.55)}100%{box-shadow:0 0 0 34px rgba(29,78,216,0)}}' +
    '@media (prefers-reduced-motion:reduce){#skv .gr,#skv .gr i{animation:none!important}}' +
    '#skv .op{border:1px solid rgba(127,127,127,.35);border-radius:12px;padding:10px;margin-top:8px;font-size:14px;display:grid;gap:8px}#skv .op label{display:flex;gap:8px;align-items:center}#skv select{font-size:15px}' +
    '#skv.mini{inset:auto 0 0 0;height:auto;border-top:1px solid rgba(127,127,127,.4);box-shadow:0 -6px 20px rgba(0,0,0,.25)}#skv.mini .fala,#skv.mini .op,#skv.mini .pc{display:none!important}#skv.mini .ct{flex-direction:row;justify-content:center;gap:12px}#skv.mini .gr{width:76px;height:76px}#skv.mini .gr i{width:6px;height:16px}';

  function instalar(A) {
    let w = null, ativo = false, rec = null, hist = [], estado = 'parado', ctl = null;
    const $ = (s) => w && w.querySelector(s);
    const sistema = () => [A.sistemaBase ? A.sistemaBase() : '', REGRAS, cfg().fazer ? ACOES() : '', cfg().fazer ? saldoTexto() : ''].filter((t) => String(t).trim()).join('\n\n');
    function mudar(e, t) { estado = e; if (!w) return; w.dataset.e = e; $('.st').textContent = t || { parado: 'Toque para conversar', ouvindo: '🎤 Estou ouvindo…', pensando: '💭 Pensando…', falando: '🔊 Falando — toque para interromper' }[e]; $('#skv-parar').hidden = !ativo; }
    function bolha(c, t) { if (!w) return; const d = document.createElement('div'); d.className = 'm ' + c; d.textContent = t; const f = $('.fala'); f.appendChild(d); f.scrollTop = f.scrollHeight; }
    function mini(s) { if (!w) return; w.classList.toggle('mini', !!s); $('#skv-mini').textContent = s ? '⤢ Aumentar' : '⤡ Ver o app'; }
    function abrir() {
      if (w) return;
      if (!document.getElementById('skv-css')) { const s = document.createElement('style'); s.id = 'skv-css'; s.textContent = CSS; document.head.appendChild(s); }
      w = document.createElement('div'); w.id = 'skv'; w.dataset.e = 'parado'; const c = cfg();
      w.innerHTML = '<div class="tp"><b>🎙 Conversar — ' + esc(A.nome) + '</b><button class="b" id="skv-mini">⤡ Ver o app</button><button class="b" id="skv-opc">⚙️</button><button class="b" id="skv-x">✕ Fechar</button></div>' +
        '<div class="op" id="skv-op" hidden><label>Mandar depois de <select id="skv-pausa"><option>1</option><option>2</option><option>3</option><option>4</option></select> s de silêncio</label>' +
        '<label><input type="checkbox" id="skv-fazer"> Ela pode fazer coisas (faxina, crédito, abrir)</label>' +
        '<label><input type="checkbox" id="skv-int"> Interromper falando por cima (use fone)</label>' +
        '<label><input type="checkbox" id="skv-grav"> Usar o gravador (para o PC; precisa da chave do Groq ou do Gemini)</label>' +
        '<p style="margin:0;opacity:.75">A voz é a do app (' + esc(A.ondeVoz || '⚙️') + ').</p><button class="b" id="skv-ver">ℹ️ O que vai junto</button></div>' +
        '<div class="fala"><div class="m ac">Toque no botão e fale. Para acabar, diga “pode parar” ou toque em ⏹.</div></div>' +
        '<div class="ct"><div class="st">Toque para conversar</div><div class="pc"></div><button class="gr" id="skv-bt" aria-label="Conversar"><i></i><i></i><i></i><i></i><i></i></button><button class="b" id="skv-parar" hidden>⏹ Parar a conversa</button></div>';
      document.body.appendChild(w);
      $('#skv-pausa').value = String(c.pausa); $('#skv-fazer').checked = c.fazer; $('#skv-int').checked = c.interromper; $('#skv-grav').checked = usarGravador();
      w.addEventListener('change', () => { const cc = cfg(); cc.pausa = +$('#skv-pausa').value; cc.fazer = $('#skv-fazer').checked; cc.interromper = $('#skv-int').checked; cc.gravador = $('#skv-grav').checked; gravar(cc); });
      $('#skv-opc').onclick = () => { mini(false); $('#skv-op').hidden = !$('#skv-op').hidden; };
      $('#skv-mini').onclick = () => mini(!w.classList.contains('mini'));
      $('#skv-x').onclick = fechar; $('#skv-parar').onclick = () => encerrar('Conversa encerrada.');
      $('#skv-ver').onclick = () => { bolha('ac', 'VAI JUNTO (~' + Math.ceil(sistema().length / 4) + ' tokens):\n' + sistema()); };
      $('#skv-bt').onclick = tocou;
    }
    function fechar() { encerrar(); if (w) { w.remove(); w = null; } }
    function tocou() {
      if (!ativo) { ativo = true; hist = []; ouvir(); return; }
      if (estado === 'falando') { A.pararFala(); ouvir(); return; }
      if (estado === 'pensando') { if (ctl) try { ctl.abort(); } catch (e) {} ouvir(); return; }
    }
    function pararRec() { if (rec) { const r = rec; rec = null; try { r.parar(); } catch (e) {} } }
    function ouvir() {
      if (!ativo) return; pararRec(); mudar('ouvindo'); if (w) $('.pc').textContent = '';
      rec = escutar({ pausa: cfg().pausa * 1000, chaves: A.chaves, parcial: (t) => { if (w) $('.pc').textContent = t; }, transcrevendo: () => { if (w) $('.pc').textContent = '📝 escrevendo o que você falou…'; },
        texto: (t) => { rec = null; enviar(t); }, erro: (m) => { bolha('ac', '⚠ ' + m); encerrar(); } });
      if (!rec) { bolha('ac', '⚠ Este navegador não deixa ouvir. Use o Chrome, ou ligue "Usar o gravador" no ⚙️.'); encerrar(); }
    }
    async function enviar(t) {
      if (w) $('.pc').textContent = ''; bolha('eu', t);
      if (PARAR.test(t) && t.split(/\s+/).length <= 6) return encerrar('Tudo bem, parei. Quando quiser, é só tocar de novo.', true);
      mudar('pensando'); hist.push({ role: 'user', content: t }); ctl = new AbortController();
      let r;
      try { r = await A.perguntar(hist.slice(-12), sistema(), ctl.signal); }
      catch (e) { if (e.name === 'AbortError') return; bolha('ac', '❌ ' + e.message); return falar('Não consegui responder: ' + e.message); }
      finally { ctl = null; }
      if (!ativo) return;
      const ac = []; const limpo = String(r.texto || '').replace(/\[\[\s*(faxina|credito|crédito|abrir|ferramenta)\s*(?::\s*([\s\S]*?))?\]\]/gi, (_, k, v) => { ac.push([k.toLowerCase(), (v || '').trim()]); return ''; }).trim();
      hist.push({ role: 'assistant', content: limpo }); bolha('ia', limpo); if (r.gasto) bolha('ac', r.gasto);
      let extra = '';
      if (cfg().fazer) for (const [k, v] of ac) { const x = await fazer(k, v); if (x) extra += ' ' + x; }
      falar(limpo + extra);
    }
    function falar(t) {
      if (!ativo) return; mudar('falando');
      if (cfg().interromper && !usarGravador()) { pararRec(); rec = escutar({ pausa: cfg().pausa * 1000, chaves: A.chaves, parcial: (x) => { if (estado === 'falando' && x.split(/\s+/).length >= 2) { A.pararFala(); mudar('ouvindo'); } }, texto: (x) => { rec = null; if (estado !== 'pensando') { A.pararFala(); enviar(x); } }, erro: () => {} }); }
      A.falar(t, () => { if (ativo && estado === 'falando') ouvir(); });
    }
    function encerrar(msg, dizer) { const era = ativo; ativo = false; pararRec(); if (ctl) try { ctl.abort(); } catch (e) {} if (msg) bolha('ac', msg); if (dizer && era && msg) A.falar(msg, () => {}); else try { A.pararFala(); } catch (e) {} mudar('parado'); }
    async function fazer(k, v) {
      try {
        if (k === 'credito' || k === 'crédito') return saldoTexto();
        if (k === 'faxina') {
          const a = ['analisar', 'repetidos', 'quarentena', 'devolver', 'temporarios'].find((x) => (v || '').toLowerCase().includes(x.slice(0, 6))) || 'analisar';
          const P = PCx();
          if (!(P && P.faxina)) { mini(true); window.open('http://127.0.0.1:8766/', '_blank'); bolha('ac', '🧹 Abri a Faxina SK'); return 'Abri a Faxina SK. Se não abrir, ligue no Termux com python faxina.py, ou no PC com o FaxinaSK.'; }
          bolha('ac', '🧹 Faxina: ' + a + '…'); const r = await P.faxina(a, '');
          if (typeof r === 'string') { bolha('ac', r.slice(0, 400)); return r.slice(0, 400); }
          if (r && r.lista) return 'Achei ' + r.n + ' arquivos repetidos ou velhos, somando ' + r.total + '. Se quiser, mando para a quarentena: nada é apagado.';
          if (r && r.livre) return 'Livre no disco: ' + r.livre + '.';
          return 'Feito.';
        }
        const S = SK();
        if (k === 'abrir' && ehCaca()) { mini(true); S.app.irPara(String(v || 'ferramentas').toLowerCase().trim()); bolha('ac', '↗ Abri: ' + v); return ''; }
        if (k === 'ferramenta' && ehCaca()) {
          const q = String(v || '').toLowerCase(); const lista = (window.parent.CB_FERRAMENTAS || window.CB_FERRAMENTAS || []);
          const f = lista.find((x) => (x.nome || '').toLowerCase().includes(q) || (x.id || '').includes(q));
          if (!f) return 'Não achei a ferramenta ' + v + '.';
          mini(true); S.app.irPara('ferramentas'); S.ferramentas.abrir(f.id); bolha('ac', '🧰 Abri: ' + f.nome); return '';
        }
      } catch (e) { bolha('ac', '❌ ' + e.message); }
      return '';
    }
    // botão 🎙 no app
    const pôr = () => { const ref = A.botaoAntes && A.botaoAntes(); if (!ref || !ref.parentElement) return setTimeout(pôr, 500); if (document.getElementById('skv-abrir')) return; const b = document.createElement('button'); b.id = 'skv-abrir'; b.className = A.classeBotao || ''; b.textContent = '🎙'; b.title = 'Conversar por voz (botão grandão)'; b.onclick = abrir; ref.parentElement.insertBefore(b, ref); };
    if (document.readyState === 'complete') pôr(); else window.addEventListener('load', pôr);
    return { abrir, fechar };
  }
  window.SK_VOZ = { instalar, transcrever };
})();
