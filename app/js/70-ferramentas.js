/* =========================================================================
   Assistente Jurídico — 70-ferramentas.js
   🧰 As ferramentas que já funcionam, cada uma no seu arquivo (ferramentas/),
   abertas aqui dentro. Ficam "vivas": trocar de aba não apaga o que estava
   sendo feito nelas.
   ========================================================================= */
(function (J) {
  'use strict';
  // 30/11: tudo junto, mas separado por assunto (para não se perder)
  // 02/12: o jurídico ficou só com o jurídico. Código, laboratório, Caça-Bug, navegador, estúdio e banco+chat
  // foram para o pacote separado "Laboratório SK" (nada foi apagado).
  const GRUPOS_F = [
    ['⚖️ Trabalho jurídico', ['comunicacoes', 'datajud', 'calculadora', 'conversor', 'limpador', 'perito', 'transcrever', 'montador-padroes', 'montador', 'extrator', 'extrator-fundo', 'colador']],
    ['🤖 IA', ['meuchat', 'aistudio', 'testar-ia', 'extrator-regras']],
    ['🔑 Banco e chaves', ['banco', 'chaves', 'token-pdpj']],
    ['🎬 Histórias e navegador', ['historias', 'navegador']],
    ['🧰 Outras', '*'],
  ];
  const LISTA = [
    { id: 'historias', arq: 'estudio-historias/index.html', nome: '🎬 Estúdio de Histórias', d: 'O contador de histórias: monta a história, a voz (Francisco ou a sua voz clonada) e o vídeo. Usa a chave de IA do jurídico.' },
    { id: 'navegador', arq: 'navegador-sk/index.html', nome: '🧭 Navegador', d: 'Abre páginas aqui dentro, guarda os seus links e puxa o texto de uma página.' },
    { id: 'meuchat', arq: 'meu-chat/index.html', nome: '💬 Meu Chat (chat principal)', d: 'O chat principal: ☁️ repositório, ⌨️ terminal no chat, 🧰 kits (servir, juntar, dividir, voz, Ollama), ✂️ dividir/juntar texto, 🧪 playground, 🌓 claro/escuro. Nada vai escondido para a IA.' },
    { id: 'testar-ia', arq: 'testar-ia.html', nome: '🔌 Testar chave de IA (Monica e outras)', d: 'Descobre por que uma chave não funciona: chave errada, sem crédito, modelo que não existe ou o navegador bloqueando (CORS). Faz 3 testes e diz o motivo em português. A chave não é guardada.' },
    { id: 'transcrever', arq: 'transcrever.html', nome: '🎙 Transcrever Áudio (WhatsApp)', d: 'Áudios do WhatsApp viram texto LITERAL com o tempo de cada trecho, para usar como prova. Junta a ficha do arquivo (tamanho, duração, data e a impressão digital SHA-256). Baixa em Word.' },
    { id: 'aistudio', arq: 'ai-studio/index.html', nome: '⚡ AI Studio (chat rápido e econômico)', d: 'O chat mais leve: responde mais rápido e gasta menos (Gemini, Groq, OpenRouter, Monica, Ollama). Selecione um texto no Jurídico antes de abrir e ele já vai para a caixa do chat. Tem as ferramentas de imagem, Markdown, dividir/juntar e envio em partes.' },
    { id: 'banco', arq: 'banco-neon.html', nome: '🗄 Banco de Dados (Neon/Supabase/Replit)', d: 'Cole o endereço do Neon: veja as tabelas e o que tem dentro, baixe tudo (backup) e crie tabelas. Comando que apaga pede CONFIRMO.' },
    { id: 'chaves', arq: 'gerenciador-chaves.html', nome: '🔑 Gerenciador de Chaves', d: 'Guarde as suas chaves (Gemini, Groq, Monica, Perplexity, Neon…) só neste aparelho, com senha se quiser. Teste se a chave funciona, copie e baixe (JSON, Markdown, HTML).' },
    { id: 'token-pdpj', arq: 'token-pdpj.html', nome: '🔐 Consulta PDPJ (chave PEM)', d: 'Igual à Replit: a chave PEM vira o token e consulta o Domicílio Eletrônico (conexão, comunicações, representados, habilitação, pessoa). No PC a consulta passa pelo programa (internet do Brasil, sem bloqueio).' },
    { id: 'extrator-regras', arq: 'extrator-regras.html', nome: '🧩 Extrator de Regras', d: 'Jogue os arquivos do jurídico antigo (.zip, .ts, .tsx, backups .json, .docx, .txt): eu acho as regras, os prompts e os modelos de peça, faço um índice, a IA resume, e um toque leva para 📏 Regras, ⭐ Ações, 🧠 Memória ou 📄 Modelos.' },
    { id: 'calculadora', arq: 'calculadora-sentenca.html', nome: '🧮 Calculadora da Sentença (completa)', d: 'Mês a mês pela sentença: tabela oficial do TJMG embutida (ou colada de qualquer jeito, até do Cálculo Jurídico), qualquer série do Banco Central (ao ano ou ao mês), capitalização anual, os 4 modelos de honorários e os recursais. Parecer com resumo, fontes, links e análise do cálculo da outra parte.' },
    { id: 'montador-padroes', arq: 'montador-padroes.html', nome: '🧩 Montador de Padrões (igual ao Cálculo Jurídico)', d: 'O texto entra bagunçado (PDF, Excel, CNIS, tabela de índices…): eu acho os padrões sozinho (mês/ano + valor, data + número…), você toca no padrão e diz o que é cada coluna, e eu transformo (planilha, Banco Central, JSON). Guarde como modelo e use de novo com um toque. Sem regex.' },
    { id: 'montador', arq: 'montador.html', nome: '🧩 Montador Universal (+ 🤖 regra com IA)', d: 'Abre qualquer arquivo (PDF, Excel, CSV, JSON, texto), você cria as regras tocando nas linhas e baixa no formato que quiser. 🤖 A IA escreve a regra uma vez; depois ele aplica sozinho, sem gastar IA. Guarda modelos.' },
    { id: 'datajud', arq: 'datajud.html', nome: '📡 Processos (DataJud/CNJ) e 🔎 Jurisprudência na fonte', d: 'Digite o número do processo e veja as movimentações direto do CNJ (grátis). ⭐ Acompanhe vários e toque em "Ver novidades" para saber o que mudou. E pesquise jurisprudência abrindo a busca OFICIAL do STJ, STF, TJMG e CNJ com os seus termos.' },
    { id: 'conversor', arq: 'conversor-indices.html', nome: '📈 Conversor de Índices → Bacen', d: 'Qualquer tabela de índices (TJMG, IBGE, PDF, Excel, Cálculo Jurídico) sai no formato do Banco Central: data;valor, mês a mês. Com memória de cálculo para conferir um valor.' },
    { id: 'perito', arq: 'perito.html', nome: '🔬 Perito de Metadados', d: 'Perícia em PDF/foto: autor, datas, programas, sinais de montagem. Gera relatório de apoio com resumo em palavras simples, em Word ou PDF.' },
    { id: 'comunicacoes', arq: 'comunicacoes.html', nome: '📬 Comunicações (DJEN) + 🤖 Robô de prazos', d: '🤖 Acha sessão virtual, calcula o prazo de sustentação oral e prepara o aviso ao cliente (e-mail/WhatsApp). Intimações e publicações do Diário de Justiça Eletrônico Nacional.' },
    { id: 'limpador', arq: 'limpador.html', nome: '🧹 Limpador de Processos', d: 'NOVO 10/12: 🧩 Montador de regras (perfis, ⭐ nunca tirar, 🔁 repetidos, 🎣 capturar, 🤖 regras pela IA). Não apaga mais o texto todo (sai só o pedaço), 🎚 nível, 🗑 ver o que saiu, 🎯 ficar só com as decisões. Tira a sujeira do PDF do processo (assinaturas, rodapé do PJe, links…). NOVO: 📑 índice das peças (sentença, acórdão, decisão, petição…) — deixe só as decisões e até o Ollama dá conta de processo enorme; ✍️ cria a regra a partir de uma linha de exemplo, sem saber regex. Depois divide em partes e resume com IA grátis.' },
    { id: 'extrator', arq: 'extrator.html', nome: '🌐 Extrator de Sites', d: 'Cole o endereço de uma página pública e puxe o texto inteiro (ex.: uma decisão publicada).' },
    { id: 'extrator-fundo', arq: 'extrator-juridico.html', nome: '🔍 Extrator Jurídico (pesquisa a fundo)', d: 'O seu extrator da Replit: cole o endereço de um site (cálculo, INSS, tribunal) e ele puxa a página e até 5 subpáginas, os scripts de cálculo, as fórmulas e as APIs. A 🤖 Jasmim usa as MESMAS chaves do 💬 Meu Chat e da ⚙️ Config (reconhece sozinho, lista os modelos, troca de chave quando uma acaba). Tenta 6 caminhos em cascata. 📝 Manda o texto ou o relatório como rascunho para o ⚡ Processar.' },
    { id: 'colador', arq: 'colador.html', nome: '🔗 Colador de Links', d: 'Seus links e os dos tribunais (TJMG, TRF6, STJ, Meu INSS…) num lugar só. Também guarda códigos.' },
  ];
  let painel, quadro;
  const vivos = new Map();

  function montar(el) {
    painel = el;
    el.innerHTML = '<h2>🧰 Ferramentas</h2><p class="peq mut">Abrem aqui dentro, em tela cheia. Toque em ← Voltar para voltar ao Assistente — a ferramenta continua aberta do jeito que você deixou.</p>' +
      '<h3 style="margin:10px 0 6px">⭐ Meus códigos</h3><p class="peq mut">Coloque aqui os seus códigos pequenos (.html) que já funcionam. Com a conta no Neon (e-mail e senha), eles ficam <b>na nuvem</b> e abrem em qualquer aparelho. Sem conta, ficam neste aparelho.</p>' +
      '<div class="grade" id="fr-meus"></div><p><label class="bt">➕ Adicionar meus códigos (.html)<input type="file" id="fr-add" accept=".html,.htm" multiple hidden></label></p>' +
      '<h3 style="margin:14px 0 6px">🧰 Ferramentas do jurídico</h3>' +
      GRUPOS_F.map(([tit, ids]) => { const l = ids === '*' ? LISTA.filter((f) => !GRUPOS_F.some(([, i]) => Array.isArray(i) && i.includes(f.id))) : LISTA.filter((f) => ids.includes(f.id)); return l.length ? '<h3 class="ferr-grupo" style="margin:14px 0 6px">' + tit + '</h3><div class="grade">' + l.map((f) => '<button class="ferr" data-f="' + f.id + '"><b>' + f.nome + '</b><span>' + f.d + '</span></button>').join('') + '</div>' : ''; }).join('') +
      '<div class="caixa" style="margin-top:14px">A chave do Gemini que você colocou em ⚙️ Config já vai junto para o 🧹 Limpador.</div>';
    quadro = document.createElement('div'); quadro.className = 'quadro-ferr'; quadro.hidden = true;
    quadro.innerHTML = '<div class="barra"><button class="bt mini" id="fr-voltar">← Voltar</button><b id="fr-nome"></b><button class="bt mini" id="fr-recarregar" title="Recarregar">⟳</button><button class="bt mini" id="fr-fora" title="Abrir fora">↗</button></div>';
    document.body.appendChild(quadro);
    el.addEventListener('click', (e) => {
      const t = e.target.closest('[data-tirar-meu]'); if (t) { e.stopPropagation(); if (confirm('Tirar "' + t.dataset.nome + '" da lista? (o seu arquivo original não é apagado)')) meus.tirar(t.dataset.tirarMeu).then(pintarMeus); return; }
      const m = e.target.closest('[data-meu]'); if (m) { abrirMeu(m.dataset.meu); return; }
      const b = e.target.closest('[data-f]'); if (b) abrir(b.dataset.f);
    });
    J.$('#fr-add').onchange = async (e) => {
      for (const f of [...e.target.files]) { try { await meus.guardar({ id: 'm' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), nome: f.name.replace(/\.html?$/i, ''), html: lerTexto(await f.arrayBuffer()), criado: Date.now() }); } catch (er) { J.aviso(f.name + ': ' + er.message, 'erro'); } }
      e.target.value = ''; pintarMeus(); J.aviso('⭐ Guardado em Meus códigos.', 'ok');
    };
    pintarMeus(); if (J.on) J.on('nuvem', () => setTimeout(pintarMeus, 300));
    J.$('#fr-voltar').onclick = () => { quadro.hidden = true; document.body.style.overflow = ''; };
    J.$('#fr-recarregar').onclick = () => { const f = vivos.get(quadro.dataset.atual); if (f) { if (f.srcdoc) f.srcdoc = f.srcdoc; else f.src = f.src; } };
    J.$('#fr-fora').onclick = async () => { const a = quadro.dataset.atual || ''; if (a.startsWith('meu:')) { const m = await meus.pegar(a.slice(4)); if (m) window.open(URL.createObjectURL(new Blob([m.html], { type: 'text/html;charset=utf-8' })), '_blank'); return; } const it = LISTA.find((x) => x.id === a); if (it) window.open('ferramentas/' + it.arq, '_blank'); };
  }
  // ⭐ 26/11: MEUS CÓDIGOS — os códigos pequenos do Maikon, guardados no aparelho (IndexedDB) e abertos aqui dentro
  const meus = (() => {
    const abre = () => new Promise((ok, erro) => { const r = indexedDB.open('sk-meus-codigos', 1); r.onupgradeneeded = () => r.result.createObjectStore('codigos', { keyPath: 'id' }); r.onsuccess = () => ok(r.result); r.onerror = () => erro(r.error); });
    const tx = async (modo, fn) => { const db = await abre(); return new Promise((ok, erro) => { const t = db.transaction('codigos', modo), st = t.objectStore('codigos'); const r = fn(st); t.oncomplete = () => ok(r && r.result); t.onerror = () => erro(t.error); }); };
    const local = { todos: () => tx('readonly', (st) => st.getAll()), guardar: (o) => tx('readwrite', (st) => st.put(o)), tirar: (id) => tx('readwrite', (st) => st.delete(id)), pegar: (id) => tx('readonly', (st) => st.get(id)) };
    // 🐘 26/11-E: entrou com a conta no Neon → os seus códigos ficam NA NUVEM (tabela jur_ferramentas): abre em qualquer aparelho
    const nuvem = () => !!(J.conta && J.conta.ativa() && J.conta.sessao());
    return {
      async todos() { if (!nuvem()) return local.todos(); const l = await J.conta.lista('ferramentas'); const aqui = await local.todos().catch(() => []); for (const m of aqui) { if (!l.some((x) => x.id === m.id)) { try { await J.conta.grava('ferramentas', [{ id: m.id, dados: m, atualizado: m.criado || Date.now() }]); l.push(m); await local.tirar(m.id); } catch (e) { l.push(m); } } } return l; },
      async guardar(o) { if (!nuvem()) return local.guardar(o); await J.conta.grava('ferramentas', [{ id: o.id, dados: o, atualizado: Date.now() }]); },
      async tirar(id) { if (!nuvem()) return local.tirar(id); await J.conta.grava('ferramentas', [{ id, apagado: true, atualizado: Date.now() }]); await local.tirar(id).catch(() => {}); },
      async pegar(id) { if (!nuvem()) return local.pegar(id); return (await J.conta.pega('ferramentas', id)) || (await local.pegar(id).catch(() => null)); },
    };
  })();
  function lerTexto(buf) { let b = new Uint8Array(buf); if (b[0] === 0xef && b[1] === 0xbb && b[2] === 0xbf) b = b.subarray(3); try { return new TextDecoder('utf-8', { fatal: true }).decode(b); } catch (e) { return new TextDecoder('windows-1252').decode(b); } }
  async function pintarMeus() {
    const caixa = J.$('#fr-meus'); if (!caixa) return;
    let l = []; try { l = (await meus.todos()) || []; } catch (e) {}
    l.sort((a, b) => a.nome.localeCompare(b.nome));
    caixa.innerHTML = l.length ? l.map((m) => '<div class="ferr" style="position:relative" data-meu="' + J.esc(m.id) + '" role="button" tabindex="0"><b>⭐ ' + J.esc(m.nome) + '</b><span>' + Math.round(m.html.length / 1024) + ' KB · guardado em ' + new Date(m.criado).toLocaleDateString('pt-BR') + ((J.conta && J.conta.sessao()) ? ' · ☁️ na nuvem' : ' · 📱 neste aparelho') + '</span><button class="bt mini" style="position:absolute;top:6px;right:6px" data-tirar-meu="' + J.esc(m.id) + '" data-nome="' + J.esc(m.nome) + '" title="Tirar da lista">✖</button></div>').join('') : '<p class="peq mut">Nenhum ainda.</p>';
  }
  async function abrirMeu(id) {
    const m = await meus.pegar(id); if (!m) return;
    const chave = 'meu:' + id;
    quadro.dataset.atual = chave; J.$('#fr-nome').textContent = '⭐ ' + m.nome;
    vivos.forEach((f, k) => (f.hidden = k !== chave));
    if (!vivos.has(chave)) {
      const f = document.createElement('iframe'); f.title = m.nome;
      f.setAttribute('allow', 'clipboard-read; clipboard-write; microphone; camera; fullscreen; autoplay; screen-wake-lock');
      f.srcdoc = m.html; quadro.appendChild(f); vivos.set(chave, f);
    }
    quadro.hidden = false; document.body.style.overflow = 'hidden';
  }
  function passarChave() {
    const c = J.ia.cfg(); if (!c.chave) return;
    try { const k = 'limpador:chaves'; const ch = JSON.parse(localStorage.getItem(k) || '{}'); if (!ch.gemini) { ch.gemini = c.chave; localStorage.setItem(k, JSON.stringify(ch)); } } catch {}
    // o Estúdio de Histórias já começa com a chave do Gemini do jurídico (se ele ainda não tiver uma)
    try { if (!localStorage.getItem('historias:ia')) localStorage.setItem('historias:ia', JSON.stringify({ prov: 'gemini', chave: c.chave, modelo: '', url: '' })); } catch {}
  }
  // 09/12: a ferramenta vem de um .js (js/lib/ferr/) e abre por srcdoc — funciona em qualquer lugar (PWA, APK, arquivo).
  // Se o .js não vier, abre do jeito antigo (src).
  const KIT = '<script>try{if(!window.miniskPC&&parent.miniskPC)window.miniskPC=parent.miniskPC}catch(e){}<\/script><script>(function(){var H;try{H=parent.J}catch(e){}if(!H)return;var bx=function(n,b){try{if(H.baixar)return H.baixar(n,b);}catch(e){}var a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=n;document.body.appendChild(a);K.call(a);a.remove();};' +
    'var G={},C=URL.createObjectURL;URL.createObjectURL=function(o){var u=C.apply(URL,arguments);try{if(o&&typeof o.size==="number")G[u]=o;}catch(e){}return u;};' +
    'var K=HTMLAnchorElement.prototype.click;function tenta(a){var h=a.href||"";if(!a.hasAttribute("download")||!G[h]||!H.baixar)return false;bx(a.getAttribute("download")||"arquivo",G[h]);return true;}' +
    'HTMLAnchorElement.prototype.click=function(){if(tenta(this))return;return K.apply(this,arguments);};' +
    'document.addEventListener("click",function(e){var a=e.target&&e.target.closest&&e.target.closest("a[download]");if(a&&tenta(a)){e.preventDefault();e.stopPropagation();}},true);})();<\/script>';
  function carregarJS(f, arq) {
    const chave = arq.replace('/index.html', '').replace(/[^\w-]+/g, '_');
    const por = () => {
      const h = window.J_FERR && window.J_FERR[arq];
      if (!h) { f.src = 'ferramentas/' + arq; return; }
      const pasta = 'ferramentas/' + (arq.includes('/') ? arq.slice(0, arq.lastIndexOf('/') + 1) : '');
      const extra = '<base href="' + pasta + '">' + KIT;
      const i = h.search(/<head[^>]*>/i);
      f.srcdoc = i < 0 ? extra + h : h.slice(0, h.indexOf('>', i) + 1) + extra + h.slice(h.indexOf('>', i) + 1);
    };
    if (window.J_FERR && window.J_FERR[arq]) return por();
    const s = document.createElement('script'); s.src = 'js/lib/ferr/' + chave + '.js'; s.onload = por; s.onerror = por; document.head.appendChild(s);
  }
  function abrir(id) {
    const it = LISTA.find((x) => x.id === id); if (!it) return;
    passarChave();
    quadro.dataset.atual = id; J.$('#fr-nome').textContent = it.nome;
    vivos.forEach((f, k) => (f.hidden = k !== id));
    if (!vivos.has(id)) {
      const f = document.createElement('iframe');
      f.dataset.arq = it.arq; f.title = it.nome; carregarJS(f, it.arq);
      f.setAttribute('allow', 'clipboard-read; clipboard-write; microphone; camera; fullscreen; autoplay; screen-wake-lock');
      f.addEventListener('load', () => { f.dataset.pronto = '1'; });
      quadro.appendChild(f); vivos.set(id, f);
    }
    quadro.hidden = false; document.body.style.overflow = 'hidden';
    if (id === 'aistudio' && ultimaSel.t && Date.now() - ultimaSel.q < 10 * 60000) { mandarAIStudio(ultimaSel.t, true); ultimaSel.t = ''; }
  }
  // 📤 25/11: texto selecionado no Jurídico vai para a caixa do chat do ⚡ AI Studio
  const ultimaSel = { t: '', q: 0 };
  document.addEventListener('selectionchange', () => { try { const t = String(window.getSelection() || '').trim(); if (t.length >= 15) { ultimaSel.t = t; ultimaSel.q = Date.now(); } } catch (e) {} });
  function mandarAIStudio(texto, jaAberto) {
    if (!jaAberto) abrir('aistudio');
    const f = vivos.get('aistudio'); if (!f || !texto) return;
    const enviar = () => { try { f.contentWindow.postMessage({ paraAIStudio: texto }, '*'); } catch (e) {} };
    if (f.dataset.pronto) enviar(); else f.addEventListener('load', () => { f.dataset.pronto = '1'; setTimeout(enviar, 600); }, { once: true });
  }
  J.ferramentas = { LISTA, abrir, mandarAIStudio };
  J.registrar({ aba: 'ferramentas', montar });
})(window.J);
