/* =========================================================================
   Assistente Jurídico — 42-voz-conversa.js (05/12)
   🎙 CONVERSAR POR VOZ — igual ao copiloto: um botão grandão com as ondas.
   • Toca uma vez → ela escuta. Você fala; depois de uns segundos de silêncio ela manda sozinha.
   • Ela responde FALANDO (voz neural: Francisco/Francisca, Gemini ou a melhor voz do aparelho)
     e volta a escutar sozinha — conversa de verdade, como um professor: curta, e devolve a vez.
   • Só para quando você manda: "pode parar", "chega", "encerrar", "tchau" — ou toca em ⏹.
   • Tocar no botão enquanto ela fala = interromper e falar você.
   • Ela também FAZ as coisas: abrir uma aba, fazer a peça, resumir, analisar, escrever no Editor,
     ler o resultado. Ela diz o que vai fazer e faz.
   Nada vai escondido: o texto que vai para a IA aparece em "ℹ️ O que vai junto".
   ========================================================================= */
(function (J) {
  'use strict';
  const PARAR = /\b(pode parar|para de falar|parar a conversa|chega|encerrar|encerra|tchau|desliga|acabou|fim da conversa)\b/i;
  const ABAS = { processar: 'processar', editor: 'editor', documentos: 'documentos', clientes: 'clientes', modelos: 'biblioteca', ementas: 'biblioteca', biblioteca: 'biblioteca', regras: 'regras', codigos: 'codigos', ferramentas: 'ferramentas', config: 'config', configuracoes: 'config' };
  const ACOES_MOTOR = () => (J.motor && J.motor.ACOES ? J.motor.ACOES : []).map((a) => a.id);
  const SIS = {
    juridico: 'Você conversa POR VOZ com o Maikon, advogado em Minas Gerais, dentro do app jurídico dele. Fale como um professor e colega: natural, calmo, em português do Brasil.',
    livre: 'Você conversa POR VOZ com o Maikon. Fale como um amigo paciente e um bom professor: natural, calmo, em português do Brasil.',
  };
  const REGRAS_VOZ = 'COMO FALAR: no máximo 3 ou 4 frases curtas por vez, sem listas, sem asteriscos, sem markdown, sem links. Uma ideia de cada vez. Quando fizer sentido, termine devolvendo a vez com UMA pergunta curta, para a conversa continuar. Se ele pedir para explicar, explique em partes, como professor, e confira se ele entendeu. Lei: cite o artigo de forma natural. Nunca invente jurisprudência; se não souber, diga.';
  function regrasAcoes() {
    return 'VOCÊ PODE FAZER COISAS NO APP. Quando ele pedir, diga numa frase o que vai fazer e coloque NO FIM da resposta, cada uma numa linha:\n' +
      '[[abrir: processar|editor|documentos|clientes|modelos|regras|ferramentas|config]]\n' +
      '[[fazer: ' + ACOES_MOTOR().join('|') + ']] (usa o texto que está no ⚡ Processar)\n' +
      '[[texto: o que ele ditou para colocar no Processar]]\n' +
      '[[escrever: texto para pôr no Editor]]\n' +
      '[[ler]] (lê em voz o resultado do Processar)\n' +
      '[[faxina: analisar|repetidos|quarentena|devolver|temporarios]] (limpeza: no PC faz direto — quarentena só MOVE, nada é apagado; no celular abre a Faxina SK)\n' +
      '[[credito]] (diz quanto de crédito sobra)\n' +
      'Só use quando ele pedir. Não invente outras.';
  }
  const cfgConv = () => Object.assign({ assunto: 'juridico', pausa: 2, fazer: true, interromperFalando: false }, J.pref.get('vozConversa', {}));
  const salvarCfg = (c) => J.pref.set('vozConversa', c);

  let w = null, ativo = false, rec = null, hist = [], conv = null, controle = null, estado = 'parado', timer = 0, ouvido = '', parcialTxt = '';
  const $ = (s) => w && w.querySelector(s);

  function contexto() {
    const t = (document.getElementById('pr-texto') || {}).value || '';
    const u = J.processar && J.processar.ultimo;
    return (J.ia.saldoTexto ? J.ia.saldoTexto() + '\n' : '') + 'AGORA NO APP: texto no ⚡ Processar: ' + (t ? t.length.toLocaleString('pt-BR') + ' caracteres (começa assim: "' + t.slice(0, 160).replace(/\s+/g, ' ') + '…")' : 'vazio') +
      (u ? '. Último resultado: ' + u.nomeAcao + ' (' + (u.md || '').length.toLocaleString('pt-BR') + ' caracteres).' : '.');
  }
  function sistema() {
    const c = cfgConv();
    return [SIS[c.assunto] || SIS.juridico, REGRAS_VOZ, c.fazer ? regrasAcoes() : '', c.fazer ? contexto() : ''].filter(Boolean).join('\n\n');
  }

  // ── a tela ────────────────────────────────────────────────────────────────
  const CSS = '#vc{position:fixed;inset:0;z-index:9800;background:var(--bg,#11151c);color:var(--fg,#e7eaf0);display:flex;flex-direction:column;overscroll-behavior:none;padding:max(10px,env(safe-area-inset-top)) 16px calc(14px + env(safe-area-inset-bottom))}' +
    '#vc [hidden]{display:none!important}#vc .bt{background:var(--papel);color:var(--fg);border:1px solid var(--linha)}#vc select{background:var(--papel);color:var(--fg);border:1px solid var(--linha);border-radius:8px;padding:6px}#vc.mini{inset:auto 0 0 0;height:auto;padding-top:8px;border-top:1px solid var(--linha);box-shadow:0 -6px 20px rgba(0,0,0,.25)}#vc.mini .fala,#vc.mini .opc,#vc.mini .parcial{display:none!important}#vc.mini .centro{flex-direction:row;justify-content:center;gap:12px}#vc.mini .grande{width:76px;height:76px}#vc.mini .grande i{width:6px;height:16px}#vc.mini .vc-topo b{font-size:15px}' +
    '#vc .vc-topo{display:flex;gap:8px;align-items:center;flex-wrap:wrap}#vc .vc-topo b{flex:1;font-size:18px}' +
    '#vc .fala{flex:1;overflow:auto;margin:10px 0;display:flex;flex-direction:column;gap:8px;overscroll-behavior:contain}' +
    '#vc .m{max-width:88%;padding:8px 12px;border-radius:14px;font-size:16px;line-height:1.45;white-space:pre-wrap}#vc .m.eu{align-self:flex-end;background:#1d4ed8;color:#fff}#vc .m.ia{align-self:flex-start;background:var(--papel);border:1px solid var(--linha)}#vc .m.acao{align-self:center;font-size:13px;opacity:.8;background:none;border:1px dashed rgba(127,127,127,.5)}' +
    '#vc .centro{display:flex;flex-direction:column;align-items:center;gap:8px}' +
    '#vc .grande{width:168px;height:168px;border-radius:50%;border:0;background:#1d4ed8;color:#fff;display:flex;align-items:center;justify-content:center;gap:6px;cursor:pointer;box-shadow:0 0 0 0 rgba(29,78,216,.5);transition:background .2s}' +
    '#vc .grande i{display:block;width:9px;height:24px;border-radius:5px;background:#fff;opacity:.95}' +
    '#vc[data-e=ouvindo] .grande{background:#0a7a3d}#vc[data-e=ouvindo] .grande i{animation:vcOnda .9s ease-in-out infinite}' +
    '#vc[data-e=pensando] .grande{background:#9a6a00}#vc[data-e=pensando] .grande i{animation:vcOnda 1.6s ease-in-out infinite;height:14px}' +
    '#vc[data-e=falando] .grande{background:#1d4ed8;animation:vcPulso 1.4s ease-out infinite}#vc[data-e=falando] .grande i{animation:vcOnda .6s ease-in-out infinite}' +
    '#vc .grande i:nth-child(2){animation-delay:.12s!important}#vc .grande i:nth-child(3){animation-delay:.24s!important}#vc .grande i:nth-child(4){animation-delay:.36s!important}#vc .grande i:nth-child(5){animation-delay:.48s!important}' +
    '@keyframes vcOnda{0%,100%{transform:scaleY(.45)}50%{transform:scaleY(2.2)}}@keyframes vcPulso{0%{box-shadow:0 0 0 0 rgba(29,78,216,.55)}100%{box-shadow:0 0 0 34px rgba(29,78,216,0)}}' +
    '@media (prefers-reduced-motion:reduce){#vc .grande,#vc .grande i{animation:none!important}}' +
    '#vc .st{font-size:17px;font-weight:600;min-height:1.4em;text-align:center}#vc .parcial{font-size:14px;opacity:.75;min-height:1.3em;text-align:center}' +
    '#vc .opc{border:1px solid rgba(127,127,127,.35);border-radius:12px;padding:10px;margin-top:8px;font-size:14px;display:grid;gap:8px}#vc .opc label{display:flex;gap:8px;align-items:center;flex-wrap:wrap}#vc select{font-size:15px;max-width:100%}';

  function abrir() {
    if (w) return;
    const s = document.createElement('style'); s.id = 'vc-css'; s.textContent = CSS; document.head.appendChild(s);
    w = document.createElement('div'); w.id = 'vc'; w.dataset.e = 'parado';
    const c = cfgConv(), v = J.voz.cfg();
    w.innerHTML = '<div class="vc-topo"><b>🎙 Conversar</b><button class="bt mini" id="vc-mini" title="Diminuir para ver o app enquanto conversa">⤡ Ver o app</button><button class="bt mini" id="vc-opc">⚙️</button><button class="bt mini" id="vc-fechar">✕ Fechar</button></div>' +
      '<div class="opc" id="vc-opcoes" hidden>' +
      '<label>Assunto: <select id="vc-assunto"><option value="juridico">⚖️ Jurídico (professor)</option><option value="livre">💬 Conversa livre</option></select></label>' +
      '<label>Voz: <select id="vc-motor"><option value="francisco">🗣 Francisco/Francisca (neural, grátis — precisa do servidor de voz)</option><option value="navegador">📱 A melhor voz do aparelho</option><option value="gemini">✨ Gemini (neural, gasta a cota)</option></select></label>' +
      '<label id="vc-l-nav">Voz do aparelho: <select id="vc-vnav"></select></label>' +
      '<label id="vc-l-fr">Neural: <select id="vc-vfr"><option value="pt-BR-FranciscoNeural">Francisco</option><option value="pt-BR-AntonioNeural">Antonio</option><option value="pt-BR-FranciscaNeural">Francisca</option><option value="pt-BR-ThalitaMultilingualNeural">Thalita</option><option value="pt-BR-MacerioMultilingualNeural">Macério</option></select></label>' +
      '<label id="vc-l-gem">Gemini: <select id="vc-vgem">' + J.voz.VOZES.map((x) => '<option value="' + x.id + '">' + J.esc(x.nome) + '</option>').join('') + '</select></label>' +
      '<label>Mandar depois de <select id="vc-pausa"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select> s de silêncio</label>' +
      '<label><input type="checkbox" id="vc-fazer"> Ela pode fazer as coisas no app (abrir, fazer a peça, escrever no Editor…)</label>' +
      '<label><input type="checkbox" id="vc-interr"> Interromper falando por cima (use fone de ouvido)</label>' +
      '<button class="bt mini" id="vc-testar">🔊 Testar a voz</button><button class="bt mini" id="vc-ver">ℹ️ O que vai junto</button></div>' +
      '<div class="fala" id="vc-fala"><div class="m acao">Toque no botão e fale. Para acabar, diga “pode parar” ou toque em ⏹.</div></div>' +
      '<div class="centro"><div class="st" id="vc-st">Toque para conversar</div><div class="parcial" id="vc-parcial"></div>' +
      '<button class="grande" id="vc-bt" aria-label="Conversar"><i></i><i></i><i></i><i></i><i></i></button>' +
      '<button class="bt" id="vc-parar" hidden>⏹ Parar a conversa</button></div>';
    document.body.appendChild(w);
    $('#vc-assunto').value = c.assunto; $('#vc-pausa').value = String(c.pausa); $('#vc-fazer').checked = c.fazer; $('#vc-interr').checked = c.interromperFalando;
    $('#vc-motor').value = v.motor; $('#vc-vfr').value = v.vozFrancisco || 'pt-BR-FranciscoNeural'; $('#vc-vgem').value = v.voz || 'Charon';
    const pintarVozes = () => { const l = J.voz.vozesNaturais(); $('#vc-vnav').innerHTML = l.map((x) => '<option' + (x.name === J.voz.cfg().vozNavegador ? ' selected' : '') + '>' + J.esc(x.name) + '</option>').join('') || '<option value="">(nenhuma voz em português)</option>'; };
    const mostrarVoz = () => { const m = $('#vc-motor').value; $('#vc-l-nav').hidden = m !== 'navegador'; $('#vc-l-fr').hidden = m !== 'francisco'; $('#vc-l-gem').hidden = m !== 'gemini'; };
    pintarVozes(); mostrarVoz(); J.on('vozes-navegador', () => w && pintarVozes());
    w.addEventListener('change', (e) => {
      const cc = cfgConv(); cc.assunto = $('#vc-assunto').value; cc.pausa = +$('#vc-pausa').value; cc.fazer = $('#vc-fazer').checked; cc.interromperFalando = $('#vc-interr').checked; salvarCfg(cc);
      const vv = Object.assign({}, J.pref.get('voz', {}), { motor: $('#vc-motor').value, vozFrancisco: $('#vc-vfr').value, voz: $('#vc-vgem').value, vozNavegador: $('#vc-vnav').value });
      J.pref.set('voz', vv); mostrarVoz();
    });
    $('#vc-opc').onclick = () => { mini(false); $('#vc-opcoes').hidden = !$('#vc-opcoes').hidden; };
    $('#vc-mini').onclick = () => mini(!w.classList.contains('mini'));
    $('#vc-fechar').onclick = fechar;
    $('#vc-parar').onclick = () => encerrar('Conversa encerrada.');
    $('#vc-testar').onclick = () => J.voz.falar('Olá, Maikon. Esta é a minha voz. Pode falar comigo quando quiser.');
    $('#vc-ver').onclick = () => alert(sistema());
    $('#vc-bt').onclick = tocou;
  }
  function mini(sim) { if (!w) return; w.classList.toggle('mini', !!sim); $('#vc-mini').textContent = sim ? '⤢ Aumentar' : '⤡ Ver o app'; }
  function fechar() { encerrar(); if (w) { w.remove(); w = null; } const s = document.getElementById('vc-css'); if (s) s.remove(); }
  function mudar(e, txt) { estado = e; if (!w) return; w.dataset.e = e; $('#vc-st').textContent = txt || { parado: 'Toque para conversar', ouvindo: '🎤 Estou ouvindo…', pensando: '💭 Pensando…', falando: '🔊 Falando — toque para interromper' }[e]; $('#vc-parar').hidden = !ativo; }
  function bolha(tipo, t) { if (!w) return; const d = document.createElement('div'); d.className = 'm ' + tipo; d.textContent = t; const f = $('#vc-fala'); f.appendChild(d); f.scrollTop = f.scrollHeight; }

  // ── o ciclo: ouvir → pensar → falar → ouvir de novo ─────────────────────────
  function tocou() {
    if (!ativo) { ativo = true; hist = []; conv = { id: J.uid(), titulo: 'Conversa por voz — ' + J.data(), msgs: [], criado: Date.now() }; ouvir(); return; }
    if (estado === 'falando') { J.voz.parar(); ouvir(); return; }
    if (estado === 'pensando') { if (controle) controle.abort(); ouvir(); return; }
    if (estado === 'ouvindo') { enviarAgora(); }
  }
  function pararRec() { clearTimeout(timer); if (rec) { const r = rec; rec = null; try { r.parar(); } catch (e) {} } }
  function ouvir() {
    if (!ativo) return;
    pararRec(); ouvido = ''; parcialTxt = ''; if (w) $('#vc-parcial').textContent = '';
    if (!J.voz.temDitado) { mudar('parado', '⚠ Este navegador não escuta. Use o Chrome.'); ativo = false; return; }
    mudar('ouvindo');
    const grav = J.voz.usaGravador;
    rec = J.voz.ditar({
      pausaMs: cfgConv().pausa * 1000,
      aoTranscrever() { if (w) $('#vc-parcial').textContent = '📝 escrevendo o que você falou…'; },
      aoTexto(final, parcial) {
        if (grav) { ouvido = (final || '').trim(); parcialTxt = ''; if (ouvido) enviarAgora(); return; }
        if (final) ouvido = (ouvido + ' ' + final).trim();
        parcialTxt = parcial || '';
        if (w) $('#vc-parcial').textContent = (ouvido + ' ' + parcialTxt).trim();
        clearTimeout(timer);
        if ((ouvido + parcialTxt).trim()) timer = setTimeout(enviarAgora, cfgConv().pausa * 1000);
      },
    });
  }
  function enviarAgora() {
    const t = (ouvido + ' ' + parcialTxt).trim(); pararRec();
    if (!t) { ouvir(); return; }
    if (w) $('#vc-parcial').textContent = '';
    bolha('eu', t);
    if (PARAR.test(t) && t.split(/\s+/).length <= 6) { encerrar('Tudo bem, parei. Quando quiser, é só tocar de novo.', true); return; }
    responder(t);
  }
  async function responder(t) {
    mudar('pensando');
    hist.push({ role: 'user', content: t }); conv.msgs.push({ role: 'user', content: t, t: Date.now() });
    controle = new AbortController();
    let r;
    try { r = await J.ia.gerar({ mensagens: hist.slice(-12), sistema: sistema(), sinal: controle.signal, opcoes: { maxTokens: 700 } }); }
    catch (e) { if (e.name === 'AbortError') return; bolha('acao', '❌ ' + e.message); falar('Não consegui responder agora: ' + e.message); return; }
    finally { controle = null; }
    if (!ativo) return;
    const acoes = []; const limpo = String(r || '').replace(/\[\[\s*(abrir|fazer|texto|escrever|ler|faxina|credito|crédito)\s*(?::\s*([\s\S]*?))?\]\]/gi, (_, k, v) => { acoes.push([k.toLowerCase(), (v || '').trim()]); return ''; }).trim();
    hist.push({ role: 'assistant', content: limpo }); conv.msgs.push({ role: 'assistant', content: limpo, t: Date.now() });
    bolha('ia', limpo);
    if (J.ia.ultimoGasto) bolha('acao', J.ia.ultimoGasto);
    let depois = null;
    if (cfgConv().fazer) for (const [k, v] of acoes) { const x = await executar(k, v); if (x && x.falar) depois = x.falar; }
    falar(limpo + (depois ? ' ' + depois : ''));
  }
  function falar(t) {
    if (!ativo) return;
    mudar('falando');
    if (cfgConv().interromperFalando && J.voz.temDitado) {
      // ouvindo por cima: se ele falar 2+ palavras enquanto ela fala, ela para e escuta
      pararRec(); ouvido = '';
      rec = J.voz.ditar({ aoTexto(final, parcial) { const x = (final || parcial || '').trim(); if (x.split(/\s+/).length >= 2 && estado === 'falando') { J.voz.parar(); ouvido = final ? final.trim() : ''; parcialTxt = final ? '' : x; mudar('ouvindo'); clearTimeout(timer); timer = setTimeout(enviarAgora, cfgConv().pausa * 1000); } else if (estado === 'ouvindo') { if (final) ouvido = (ouvido + ' ' + final).trim(); parcialTxt = parcial || ''; clearTimeout(timer); timer = setTimeout(enviarAgora, cfgConv().pausa * 1000); } } });
    }
    J.voz.falar(t, { aoTerminar: () => { if (ativo && estado === 'falando') ouvir(); } });
  }
  function encerrar(msg, falarMsg) {
    const estava = ativo; ativo = false; pararRec(); if (controle) try { controle.abort(); } catch (e) {}
    if (conv && conv.msgs.length) J.db.guardar('conversas', conv).catch(() => {});
    if (msg && w) bolha('acao', msg);
    if (falarMsg && estava && msg) J.voz.falar(msg); else J.voz.parar();
    mudar('parado');
  }

  // ── fazer as coisas no app ─────────────────────────────────────────────────
  function esperar(cond, ms) { return new Promise((ok) => { const t0 = Date.now(); const v = () => { if (cond()) ok(true); else if (Date.now() - t0 > ms) ok(false); else setTimeout(v, 700); }; v(); }); }
  async function executar(k, v) {
    try {
      mini(true);
      if (k === 'abrir') { const a = ABAS[(v || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim()]; if (!a) return; J.abrirAba(a); bolha('acao', '↗ Abri: ' + v); return; }
      if (k === 'texto') { J.abrirAba('processar'); J.processar.colocarTexto(v); bolha('acao', '📝 Coloquei o texto no ⚡ Processar'); return; }
      if (k === 'escrever') { J.abrirAba('editor'); await new Promise((ok) => setTimeout(ok, 300)); J.editor.inserirHtml(J.texto.textoParaHtml(v)); bolha('acao', '✏️ Escrevi no Editor'); return; }
      if (k === 'fazer') {
        const id = (v || '').trim(); const b = document.querySelector('#pr-acoes [data-acao="' + id + '"]');
        if (!b) { bolha('acao', '⚠ Não achei a ação ' + id); return { falar: 'Não achei essa ação no Processar.' }; }
        if (!((document.getElementById('pr-texto') || {}).value || '').trim()) { bolha('acao', '⚠ O ⚡ Processar está vazio'); return { falar: 'O Processar está vazio. Cole ou dite o texto do processo primeiro.' }; }
        J.abrirAba('processar'); b.click(); bolha('acao', '⚙️ Fazendo: ' + b.textContent.split('\n')[0]);
        const ok = await esperar(() => { const x = document.getElementById('pr-bts'); return x && !x.hidden; }, 5 * 60000);
        bolha('acao', ok ? '✅ Pronto: está na tela' : '⏳ Ainda fazendo…');
        return { falar: ok ? 'Pronto, ficou na tela. Quer que eu leia?' : 'Ainda está fazendo; te aviso na tela.' };
      }
      if (k === 'credito' || k === 'crédito') { return { falar: J.ia.saldoTexto ? J.ia.saldoTexto() : 'O medidor de crédito não está ligado.' }; }
      if (k === 'faxina') {
        const a = ['analisar', 'repetidos', 'quarentena', 'devolver', 'temporarios'].find((x) => (v || '').toLowerCase().includes(x.slice(0, 6))) || 'analisar';
        const PC = window.miniskPC;
        if (!(PC && PC.faxina)) { window.open('http://127.0.0.1:8766/', '_blank'); bolha('acao', '🧹 Abri a Faxina SK'); return { falar: 'Abri a Faxina SK. Se ela não abrir, ligue no Termux com python faxina.py. Lá você confere e apaga.' }; }
        bolha('acao', '🧹 Faxina: ' + a + '…');
        const r = await PC.faxina(a, '');
        if (typeof r === 'string') { bolha('acao', r.slice(0, 400)); return { falar: r.slice(0, 500) }; }
        if (r && r.lista) { bolha('acao', '🧹 ' + r.n + ' arquivo(s), ' + r.total); return { falar: 'Achei ' + r.n + ' arquivos repetidos ou velhos, somando ' + r.total + '. Se quiser, eu mando para a quarentena: nada é apagado, dá para devolver.' }; }
        if (r && r.pastas) { return { falar: 'Livre no disco: ' + r.livre + '. O que mais ocupa: ' + (r.pastas || []).slice(0, 3).map((x) => (x.nome || x.pasta || '') + ' ' + (x.tamanho || '')).join(', ') + '.' }; }
        return { falar: 'Feito.' };
      }
      if (k === 'ler') { const u = J.processar && J.processar.ultimo; if (!u) return { falar: 'Ainda não tem resultado no Processar.' }; return { falar: (u.md || '').slice(0, 6000) }; }
    } catch (e) { bolha('acao', '❌ ' + e.message); }
  }

  J.vozConversa = { abrir, fechar };
})(window.J);
