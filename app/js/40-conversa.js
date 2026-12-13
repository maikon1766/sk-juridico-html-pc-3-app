/* =========================================================================
   Assistente Jurídico — 40-conversa.js
   💬 Conversa com a IA sobre o caso — por texto ou por VOZ.
   📎 Contexto: o documento do Editor, o texto do Processar ou um arquivo.
   🔁 Modo voz: você fala → a IA responde em voz natural → escuta de novo.
   As conversas ficam salvas no aparelho.
   ========================================================================= */
(function (J) {
  'use strict';
  let painel, conv = null, controle = null, modoVoz = false, escutando = null;
  const $ = (s) => J.$(s, painel);
  const SO_JURIDICO = 'ASSUNTO: SÓ JURÍDICO. Responda apenas sobre direito, processos, prazos, peças e a rotina do escritório. Se o assunto fugir disso, diga com gentileza, numa frase, que aqui você só fala de jurídico, e pergunte em que pode ajudar no caso.';
  const APOIO = 'Você é uma companhia de conversa acolhedora para o Maikon, advogado em Minas Gerais que passa por uma fase difícil (luto, cansaço, solidão e pressão do trabalho). Fale em português do Brasil, com calma, respeito e calor humano, como um amigo sensato. ' +
    'Primeiro escute e mostre que entendeu; depois, se fizer sentido, ofereça UM passo pequeno e possível para hoje. Não dê diagnóstico, não receite remédio e não finja ser psicólogo: você é apoio, não tratamento. Quando couber, incentive com delicadeza conversar com alguém de confiança ou com um profissional. ' +
    'Se ele falar em se machucar, em não querer viver ou em perigo, acolha sem julgamento e diga que ele pode ligar agora para o CVV, no 188 (de graça, 24 horas), ou entrar em cvv.org.br. Nunca mencione o SAMU. Não invente fatos.';
  const ASSUNTO_INFO = { juridico: 'A IA só fala de jurídico; se fugir do assunto, ela avisa e volta.', apoio: 'Conversa de apoio: escuta, acolhe e ajuda com um passo de cada vez. Não substitui um profissional.', meu: 'Escreva acima o assunto e as regras: a IA fica só nisso.' };
  const nova = () => ({ id: J.uid(), titulo: 'Conversa de ' + J.data(), msgs: [], contexto: null, criado: Date.now() });

  function montar(el) {
    painel = el;
    el.innerHTML =
      '<div class="cartao">' +
      '  <div class="linha"><select id="cv-lista" class="cresce" aria-label="Conversas salvas"></select><button class="bt" id="cv-nova">＋ Nova</button><button class="bt mini perigo" id="cv-apagar" title="Apagar esta conversa">🗑</button></div>' +
      '  <div class="linha" style="margin-top:8px"><span class="peq mut">📎 Sobre o quê:</span><span id="cv-ctx" class="peq"><i>nada anexado (conversa livre)</i></span></div>' +
      '  <div class="linha" style="margin-top:6px"><button class="bt mini" id="cv-ctx-editor">✏️ Documento do Editor</button><button class="bt mini" id="cv-ctx-proc">⚡ Texto do Processar</button><button class="bt mini" id="cv-ctx-arq">📂 Arquivo</button><button class="bt mini" id="cv-ctx-tirar" hidden>✕ Tirar</button></div>' +
      '  <div class="linha" style="margin-top:8px"><label class="peq"><input type="checkbox" id="cv-ler"> 🔊 ler as respostas em voz alta</label><label class="peq"><input type="checkbox" id="cv-internet"> 🌐 pesquisar na internet</label><button class="bt mini" id="cv-modo-voz">🔁 Modo conversa por voz</button></div>' +
      '  <div class="linha" style="margin-top:8px"><label class="peq">Assunto: <select id="cv-assunto"><option value="juridico">⚖️ Só jurídico</option><option value="apoio">💚 Apoio e orientação</option><option value="meu">✍️ Meu assunto</option></select></label>' +
      '<label class="peq">Mandar depois de <select id="cv-pausa"><option value="2">2 s</option><option value="3">3 s</option><option value="4">4 s</option><option value="5">5 s</option></select> de silêncio</label></div>' +
      '  <textarea id="cv-meu" hidden placeholder="Escreva o assunto e as regras. Ex.: Só fale de organização da rotina e do trabalho; respostas calmas e práticas." style="margin-top:6px;min-height:80px"></textarea>' +
      '  <p class="peq mut" id="cv-assunto-info" style="margin:6px 0 0"></p>' +
      '</div>' +
      '<div class="chat" id="cv-chat"></div>' +
      '<div class="entrada-chat"><textarea id="cv-texto" placeholder="Pergunte sobre o caso… (Enter manda; Shift+Enter pula linha)"></textarea>' +
      '<button class="bt" id="cv-mic" title="Ditar">🎤</button><button class="bt forte" id="cv-enviar">➤</button></div>';
    $('#cv-ler').checked = J.pref.get('lerRespostas', false);
    $('#cv-internet').checked = J.pref.get('internetConversa', false); $('#cv-internet').onchange = (e) => J.pref.set('internetConversa', e.target.checked);
    $('#cv-ler').onchange = (e) => J.pref.set('lerRespostas', e.target.checked);
    $('#cv-nova').onclick = () => { conv = nova(); pintar(); };
    $('#cv-apagar').onclick = async () => { if (!conv || !confirm('Apagar esta conversa?')) return; await J.db.apagar('conversas', conv.id); conv = nova(); await listar(); pintar(); };
    $('#cv-lista').onchange = async (e) => { const c = await J.db.pegar('conversas', e.target.value); if (c) { conv = c; pintar(); } };
    $('#cv-ctx-editor').onclick = () => { const t = J.editor.texto(); if (!t) return J.aviso('O Editor está vazio.'); definirContexto(J.editor.atual.titulo || 'Documento do Editor', t); };
    $('#cv-ctx-proc').onclick = () => { const t = (J.$('#pr-texto') || {}).value || ''; if (!t.trim()) return J.aviso('O ⚡ Processar está vazio.'); definirContexto('Texto do Processar', t); };
    $('#cv-ctx-arq').onclick = async () => { const [f] = await J.importar.escolher(); if (!f) return; try { J.aviso('Lendo ' + f.name + '…'); const r = await J.importar.lerArquivo(f); definirContexto(f.name, r.texto); } catch (e) { J.aviso(e.message, 'erro'); } };
    $('#cv-ctx-tirar').onclick = () => { conv.contexto = null; pintarContexto(); guardar(); };
    const ta = $('#cv-texto');
    ta.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey && !/Android|iPhone/i.test(navigator.userAgent)) { e.preventDefault(); enviar(); } });
    $('#cv-enviar').onclick = () => (controle ? controle.abort() : enviar());
    J.voz.botaoDitado($('#cv-mic'), ta);
    $('#cv-modo-voz').onclick = alternarModoVoz;
    // 02/12: assunto da conversa (só jurídico, apoio ou um assunto seu) e a pausa de silêncio do modo voz
    $('#cv-assunto').value = J.pref.get('conversa:assunto', 'juridico');
    $('#cv-pausa').value = String(J.pref.get('conversa:pausa', 3));
    $('#cv-meu').value = J.pref.get('conversa:meu', '');
    const pintarAssunto = () => { const a = $('#cv-assunto').value; $('#cv-meu').hidden = a !== 'meu'; $('#cv-assunto-info').textContent = ASSUNTO_INFO[a] || ''; };
    $('#cv-assunto').onchange = () => { J.pref.set('conversa:assunto', $('#cv-assunto').value); pintarAssunto(); };
    $('#cv-pausa').onchange = () => J.pref.set('conversa:pausa', +$('#cv-pausa').value);
    $('#cv-meu').oninput = () => J.pref.set('conversa:meu', $('#cv-meu').value);
    pintarAssunto();
    $('#cv-chat').addEventListener('click', (e) => {
      const b = e.target.closest('[data-m]'); if (!b) return;
      const m = conv.msgs[+b.dataset.i]; if (!m) return;
      if (b.dataset.m === 'ouvir') { if (J.voz.falando) J.voz.parar(); else J.voz.falar(m.content); }
      if (b.dataset.m === 'copiar') J.copiar(m.content);
      if (b.dataset.m === 'editor') { J.editor.inserirHtml(J.texto.mdParaHtml(m.content)); J.aviso('Colocado no ✏️ Editor (onde estava o cursor).', 'ok'); }
      if (b.dataset.m === 'lembrar') { const t = prompt('Nome para guardar na 🧠 Memória:', (conv.titulo || 'Da conversa').slice(0, 60)); if (t) J.regras.lembrar(t, m.content).then(() => J.aviso('🧠 Guardado na Memória. A IA passa a saber disto (aba 📜).', 'ok')); }
      if (b.dataset.m === 'word') J.docx.baixar('Resposta da IA — ' + new Date().toLocaleDateString('pt-BR'), J.texto.mdParaHtml(m.content));
    });
    conv = nova(); listar(); pintar();
  }

  function definirContexto(nome, texto) {
    if (!conv) conv = nova();
    conv.contexto = { nome, texto: String(texto) };
    if (texto.length > 600000) J.aviso('Texto muito grande: usei só o começo. Para processos enormes, passe antes no 🧹 Limpador.');
    pintarContexto(); guardar(); J.aviso('📎 Agora a conversa é sobre: ' + nome, 'ok');
  }
  function pintarContexto() {
    const c = conv && conv.contexto;
    $('#cv-ctx').innerHTML = c ? '<b>' + J.esc(c.nome) + '</b> <span class="mut">(' + c.texto.length.toLocaleString('pt-BR') + ' caracteres)</span>' : '<i>nada anexado (conversa livre)</i>';
    $('#cv-ctx-tirar').hidden = !c;
  }
  async function listar() {
    const todas = (await J.db.todos('conversas')).sort((a, b) => b.atualizado - a.atualizado);
    const sel = $('#cv-lista');
    sel.innerHTML = (conv && !todas.some((x) => x.id === conv.id) ? '<option value="' + conv.id + '">' + J.esc(conv.titulo) + ' (nova)</option>' : '') + todas.map((c) => '<option value="' + c.id + '">' + J.esc(c.titulo) + '</option>').join('');
    if (conv) sel.value = conv.id;
  }
  function pintar() {
    pintarContexto();
    const chat = $('#cv-chat');
    chat.innerHTML = conv.msgs.length ? conv.msgs.map((m, i) => m.role === 'user'
      ? '<div class="msg eu">' + J.esc(m.content).replace(/\n/g, '<br>') + '</div>'
      : '<div class="msg ia">' + J.texto.mdParaHtml(m.content) + '<div class="msg-bts"><button class="bt mini" data-m="ouvir" data-i="' + i + '">🔊</button><button class="bt mini" data-m="copiar" data-i="' + i + '">📋</button><button class="bt mini" data-m="editor" data-i="' + i + '">✏️ Editor</button><button class="bt mini" data-m="word" data-i="' + i + '">⬇ Word</button><button class="bt mini" data-m="lembrar" data-i="' + i + '" title="Guardar na 🧠 Memória: a IA passa a saber disto sempre">🧠 Lembrar</button></div></div>').join('')
      : '<p class="mut">Pergunte o que quiser: “quais os pontos fracos?”, “faça a réplica”, “explique a decisão para o cliente”… Se anexar um documento (📎), a IA responde com base nele.</p>';
    listar();
  }
  async function guardar() { if (conv && conv.msgs.length) await J.db.guardar('conversas', conv); }

  async function enviar(textoFalado) {
    const ta = $('#cv-texto');
    const t = (textoFalado || ta.value).trim(); if (!t) return;
    if (!J.ia.temChave()) { J.aviso('Falta a chave da IA (⚙️ Config).', 'erro'); return J.abrirAba('config'); }
    ta.value = '';
    if (!conv.msgs.length) conv.titulo = t.slice(0, 60);
    conv.msgs.push({ role: 'user', content: t, t: Date.now() });
    pintar();
    const chat = $('#cv-chat');
    const esp = document.createElement('div'); esp.className = 'msg ia'; esp.innerHTML = '<span class="carregando"></span> pensando…'; chat.appendChild(esp);
    esp.scrollIntoView({ behavior: 'smooth', block: 'end' });
    $('#cv-enviar').textContent = '⏹';
    controle = new AbortController();
    try {
      const jeito = modoVoz ? ' por voz: responda em até dois parágrafos curtos, sem listas, títulos ou símbolos, como numa conversa falada de verdade.' : ': seja direto e útil.';
      const docTxt = conv.contexto ? '\n\nDOCUMENTO EM ANÁLISE ("' + conv.contexto.nome + '"):\n' + conv.contexto.texto : '';
      const assunto = J.pref.get('conversa:assunto', 'juridico');
      let sistema;
      if (assunto === 'apoio') sistema = APOIO + '\n\nVocê está conversando' + jeito + docTxt;
      else if (assunto === 'meu' && J.pref.get('conversa:meu', '').trim()) sistema = 'Você conversa com o Maikon, advogado, em português do Brasil.\nASSUNTO E REGRAS DESTA CONVERSA (siga sempre; se ele sair do assunto, lembre com gentileza e volte ao assunto):\n' + J.pref.get('conversa:meu', '').trim() + '\n\nNão invente fatos, leis nem jurisprudência.\nVocê está conversando' + jeito + docTxt;
      else sistema = J.ia.sistemaBase('Você está CONVERSANDO com o advogado' + jeito + '\n' + SO_JURIDICO + docTxt);
      const resp = await J.ia.gerar({ mensagens: conv.msgs.slice(-24).map((m) => ({ role: m.role, content: m.content })), sistema, sinal: controle.signal, opcoes: { internet: $('#cv-internet').checked } });
      conv.msgs.push({ role: 'assistant', content: resp, t: Date.now() });
      pintar(); guardar();
      chat.lastElementChild && chat.lastElementChild.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (modoVoz || $('#cv-ler').checked) J.voz.falar(resp, { aoTerminar: () => { if (modoVoz) escutar(); } });
    } catch (e) {
      esp.remove();
      if (e.name !== 'AbortError') { const d = document.createElement('div'); d.className = 'caixa ruim'; d.textContent = '❌ ' + e.message; chat.appendChild(d); }
      if (modoVoz) setTimeout(escutar, 800);
    } finally { controle = null; $('#cv-enviar').textContent = '➤'; }
  }

  // ── modo voz: escuta → manda → fala → escuta de novo ───────────────────────
  // 02/12: como era na Replit — escuta sem parar e manda sozinho depois de X segundos de silêncio (padrão 3 s)
  function escutar() {
    if (!modoVoz) return;
    let dito = '', parcialAgora = '', relogio = null;
    const pausa = Math.max(2, +J.pref.get('conversa:pausa', 3) || 3) * 1000;
    escutando = J.voz.ditar({
      aoTexto(final, parcial) {
        if (final) dito += ' ' + final;
        parcialAgora = parcial || '';
        $('#cv-texto').value = (dito + ' ' + parcialAgora).trim();
        clearTimeout(relogio);
        if ((dito + parcialAgora).trim()) relogio = setTimeout(() => { if (escutando) escutando.parar(); }, pausa);
      },
      aoFim() {
        clearTimeout(relogio); escutando = null; if (!modoVoz) return;
        const t = (dito + ' ' + parcialAgora).trim();
        if (t) enviar(t); else setTimeout(escutar, 300);
      },
    });
    if (!escutando) { modoVoz = false; pintarModo(); }
  }
  function alternarModoVoz() {
    modoVoz = !modoVoz; pintarModo();
    if (modoVoz) { J.aviso('🔁 Modo voz ligado: fale a sua pergunta. Toque de novo para desligar.', 'ok'); J.voz.parar(); escutar(); }
    else { if (escutando) escutando.parar(); J.voz.parar(); }
  }
  function pintarModo() { const b = $('#cv-modo-voz'); b.classList.toggle('gravando', modoVoz); b.textContent = modoVoz ? '⏹ Desligar modo voz' : '🔁 Modo conversa por voz'; }

  J.conversa = {
    comContexto(nome, texto) { conv = nova(); pintar(); definirContexto(nome, texto); },
  };
  J.registrar({ aba: 'conversa', montar });
})(window.J);
