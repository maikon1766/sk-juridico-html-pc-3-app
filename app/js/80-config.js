/* =========================================================================
   Assistente Jurídico — 80-config.js
   ⚙️ Chave da IA (Gemini grátis + Groq de reserva), voz, seus dados e regras
   do escritório (a IA segue sempre). Tudo fica só neste aparelho.
   ========================================================================= */
(function (J) {
  'use strict';
  let painel;
  const $ = (s) => J.$(s, painel);

  function montar(el) {
    painel = el;
    const c = J.ia.cfg(), v = J.voz.cfg(), p = J.pref.get('perfil', {});
    el.innerHTML =
      '<div class="cartao"><h2>🤖 Qual IA usar</h2><select id="cf-provedor"><option value="gemini">✨ Gemini (grátis com chave; faz 🌐 pesquisa) — recomendado</option><option value="monica">🟣 Monica (a chave de API comprada em platform.monica.im)</option><option value="perplexity">🔎 Perplexity (pesquisa e traz as FONTES — bom para o jurídico)</option><option value="openrouter">🔀 OpenRouter (uma chave, centenas de IAs; tem grátis)</option><option value="claude">🟠 Claude (Anthropic — pago, muito bom em texto jurídico)</option><option value="openai">🟢 OpenAI / ChatGPT (pago)</option><option value="groq">⚡ Groq (grátis, rápida)</option><option value="ollama">🦙 Ollama (no seu computador — grátis, sem internet)</option><option value="compat">🔌 Outra IA compatível (endereço próprio)</option></select>' +
      '<p class="peq mut" style="margin:6px 0 0">As chaves ficam <b>só neste aparelho</b>. Nunca mande chave para ninguém (nem para a IA).</p>' +
      '<div id="cf-outra" hidden style="margin-top:10px"></div>' +
      '<label class="peq" style="display:block;margin-top:8px"><input type="checkbox" id="cf-reserva2"> se a IA escolhida falhar, usar o Gemini (ou a Groq) de reserva</label>' +
      '<label class="peq" style="display:block;margin-top:6px"><input type="checkbox" id="cf-revezar"> 🔁 <b>Revezamento:</b> se a IA escolhida falhar (limite, sem crédito), passar sozinho para a próxima que tem chave</label>' +
      '<label class="peq" style="display:block;margin-top:4px">Ordem do revezamento (a primeira é a mais barata):<input type="text" id="cf-ordem" placeholder="gemini, groq, claude, openrouter, openai, monica" style="width:100%"></label>' +
      '<div id="cf-ollama" hidden style="margin-top:10px"><p class="peq mut">Precisa do Ollama instalado e ligado no computador (a lhama 🦙 perto do relógio). Funciona no programa .exe.</p>' +
      '<details class="peq"><summary>📱 Usar o Ollama do celular (Termux)</summary><p>No Termux, ligue o Ollama assim (deixa o app conversar com ele):</p><div class="linha"><code style="flex:1;word-break:break-all">OLLAMA_ORIGINS="*" ollama serve</code><button class="bt mini" id="cf-ol-cp">📋</button></div><p class="mut">Deixe o Termux aberto e toque em 🧪 Testar o Ollama aqui embaixo. Se o Android fechar o Termux, rode antes: <code>termux-wake-lock</code></p></details>' +
      '<label class="campo" for="cf-ol-modelo">Modelo (o "cérebro")</label><div class="linha"><select id="cf-ol-modelo" class="cresce"></select><button class="bt mini" id="cf-ol-ver">🔄 Ver os do computador</button></div>' +
      '<div class="linha" style="margin-top:8px"><button class="bt forte" id="cf-ol-testar">🧪 Testar o Ollama</button><button class="bt" id="cf-ol-diag">🩺 Diagnóstico</button></div><div id="cf-ol-msg" class="peq" style="margin-top:6px"></div>' +
      '<div class="cartao" style="margin-top:10px"><h2>🧰 Arrumar tudo (celular e PC)</h2><p class="peq">Um programinha só que <b>verifica o que foi apagado e instala o que falta</b> (Ollama, Python, voz Francisco/edge-tts, Node, pnpm, uv, ttyd), <b>testa cada modelo do Ollama</b>, liga o Ollama e a voz, e salva o <b>relatorio-arrumar-tudo.txt</b> na pasta Downloads. Não apaga nada.</p>' +
      '<p class="peq">📱 <b>Celular:</b> baixe e digite no Termux: <code>bash ~/storage/downloads/arrumar-tudo-termux.sh</code></p><p class="peq">💻 <b>PC:</b> baixe e dê dois cliques no <b>arrumar-tudo-pc.bat</b>.</p>' +
      '<div class="linha"><button class="bt forte" id="cf-at-rodar">▶ Executar agora</button></div><div id="cf-at-msg" class="peq" style="margin-top:6px"></div><pre id="cf-at-saida" hidden style="max-height:320px;overflow:auto;white-space:pre-wrap;font-size:12px;background:#000;color:#d1fae5;padding:8px;border-radius:8px"></pre><div class="linha" hidden><input id="cf-at-ent" class="cresce" placeholder="digite aqui (ex.: CONFIRMO)"><button class="bt mini" id="cf-at-env">Enviar ↵</button></div>' +
      '<details style="margin-top:6px"><summary class="peq">⬇ Baixar o programinha (se preferir rodar na mão)</summary><div class="linha"><button class="bt" id="cf-at-sh">⬇ Celular (Termux)</button><button class="bt" id="cf-at-bat">⬇ PC</button></div></details></div>' +
      '<div class="cartao" style="margin-top:10px"><h2>🧹 Faxina (celular e PC)</h2><p class="peq">Mostra o que mais ocupa espaço, acha <b>arquivos repetidos</b> (fica 1 cópia de cada) e <b>instaladores velhos</b> (fica o mais novo), e limpa cache. <b>Só apaga se você digitar CONFIRMO.</b> A lista do que saiu fica no <b>relatorio-faxina.txt</b> em Downloads.</p>' +
      '<div class="linha"><button class="bt forte" id="cf-fx-rodar">▶ Executar a faxina</button><button class="bt" id="cf-fx-app">📦 Quanto este app ocupa</button></div><div id="cf-fx-msg" class="peq" style="margin-top:6px"></div>' + '<pre id="cf-fx-saida" hidden style="max-height:320px;overflow:auto;white-space:pre-wrap;font-size:12px;background:#000;color:#d1fae5;padding:8px;border-radius:8px"></pre><div class="linha" hidden><input id="cf-fx-ent" class="cresce" placeholder="digite aqui (ex.: CONFIRMO)"><button class="bt mini" id="cf-fx-env">Enviar ↵</button></div>' +
      '<details style="margin-top:6px"><summary class="peq">⬇ Baixar a faxina (para rodar na mão)</summary><div class="linha"><button class="bt" id="cf-fx-sh">⬇ Celular: bash ~/storage/downloads/faxina-termux.sh</button><button class="bt" id="cf-fx-bat">⬇ PC</button></div></details></div>' +
      '<div class="cartao" style="margin-top:10px"><h2>💻 Faxina do computador (sem .bat)</h2><p class="peq">Funciona <b>dentro do programa do SK para PC</b>: ver espaço, achar repetidos, quarentena (nada é apagado), devolver, limpar temporários, backup para o HD. Só apaga de vez com <b>CONFIRMO</b>. Dá para controlar tudo <b>pelo celular</b> no mesmo Wi-Fi.</p>' +
      '<div id="cf-pc-local"><div class="linha"><button class="bt forte" data-fx="analisar">📊 Ver o espaço</button><button class="bt" data-fx="repetidos">🔁 Achar repetidos</button><button class="bt" data-fx="quarentena">📦 Mandar p/ quarentena</button><button class="bt" data-fx="devolver">↩ Devolver tudo</button><button class="bt" data-fx="temporarios">🧹 Temporários</button><button class="bt" id="cf-pc-bk">💾 Backup</button></div>' +
      '<div class="linha"><input id="cf-pc-conf" class="cresce" placeholder="digite CONFIRMO para apagar de vez"><button class="bt" data-fx="esvaziar">🗑 Esvaziar quarentena</button></div>' +
      '<div class="linha"><button class="bt" id="cf-pc-cel">📱 Controlar pelo celular</button></div></div>' +
      '<div id="cf-pc-remoto" hidden><p class="peq">📱 No PC, abra o programa do SK e aperte <b>📱 Controlar pelo celular</b>. Ele mostra o endereço e o código. Escreva o endereço aqui:</p><div class="linha"><input id="cf-pc-ip" class="cresce" placeholder="ex.: 192.168.0.10"><button class="bt forte" id="cf-pc-abrir">Abrir o painel do PC</button></div></div>' +
      '<pre id="cf-pc-out" hidden style="max-height:320px;overflow:auto;white-space:pre-wrap;font-size:12px;background:#000;color:#d1fae5;padding:8px;border-radius:8px"></pre></div>' +
      '<details style="margin-top:8px"><summary class="peq">🔧 Só consertar o Ollama (versão curta)</summary>' +
      '<p class="peq">📱 <b>Celular:</b> baixe e rode no Termux: <code>bash ~/storage/downloads/consertar-ollama-termux.sh</code></p>' +
      '<p class="peq">💻 <b>PC:</b> baixe e dê dois cliques no <b>consertar-ollama-pc.bat</b>.</p>' +
      '<p class="peq">Os dois salvam o <b>relatorio-ollama.txt</b> na pasta Downloads: se continuar com erro, mande para o Claude.</p>' +
      '<div class="linha"><button class="bt" id="cf-ol-sh">⬇ Para o celular (Termux)</button><button class="bt" id="cf-ol-bat">⬇ Para o PC</button></div></details>' +
      '<details style="margin-top:8px"><summary class="peq">📚 Baixar um modelo (já explicado)</summary><div id="cf-ol-cat" class="lista" style="margin-top:6px"></div></details></div></div>' +
      '<div class="cartao" id="cf-cartao-chave"><h2>🔑 Chave da IA (Gemini)</h2>' +
      '<p class="peq mut">Gemini: grátis em <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">aistudio.google.com/apikey</a> (começa com AIza… ou AQ.…). A chave fica só neste aparelho. Nunca mande a chave para ninguém.</p>' +
      '<label class="campo" for="cf-chave">Chave do Gemini</label><div class="linha"><input type="password" id="cf-chave" class="cresce" autocomplete="off" spellcheck="false" placeholder="AIza… ou AQ.…"><button class="bt mini" id="cf-ver">👁</button></div>' +
      '<label class="campo" for="cf-modelo">Modelo</label><div class="linha"><select id="cf-modelo" class="cresce"><option value="">Automático (o melhor que estiver ligado)</option></select><button class="bt mini" id="cf-buscar">↻ Buscar modelos</button></div>' +
      '<details style="margin-top:10px"><summary class="peq">Reserva: Groq (grátis) — usada quando o Gemini estiver no limite</summary>' +
      '<p class="peq mut">Chave grátis em <a href="https://console.groq.com/keys" target="_blank" rel="noopener">console.groq.com/keys</a> (começa com gsk_).</p><input type="password" id="cf-groq" autocomplete="off" spellcheck="false" placeholder="gsk_…">' +
      '<label class="peq"><input type="checkbox" id="cf-reserva"> trocar sozinho para a Groq quando o Gemini falhar</label></details>' +
      '<div class="linha" style="margin-top:10px"><button class="bt forte" id="cf-salvar">💾 Salvar chave</button><button class="bt" id="cf-testar">🧪 Testar</button><span id="cf-teste" class="peq"></span></div></div>' +

      '<div class="cartao"><h2>🌐 Pesquisa na internet (para qualquer IA)</h2><p class="peq mut">O Gemini pesquisa sozinho. Para o 🦙 Ollama, a Groq, o Claude e as outras pesquisarem, escolha um serviço de busca e cole a chave dele (todos têm uso grátis). Depois é só marcar 🌐 no ⚡ Processar ou na 💬 Conversa. Dica: escreva no "Seu pedido" o que pesquisar.</p>' +
      '<label class="campo" for="cf-bs-tipo">Serviço de busca</label><select id="cf-bs-tipo"><option value="">— nenhum —</option>' + Object.entries(J.internet.BUSCAS).map(([k, b]) => '<option value="' + k + '">' + J.esc(b.nome) + '</option>').join('') + '</select>' +
      '<label class="campo" for="cf-bs-chave">Chave da busca <a id="cf-bs-link" target="_blank" rel="noopener" class="peq"></a></label><input type="password" id="cf-bs-chave" autocomplete="off" spellcheck="false">' +
      '<div class="linha" style="margin-top:8px"><button class="bt forte" id="cf-bs-salvar">💾 Salvar</button><button class="bt" id="cf-bs-testar">🧪 Testar</button><span id="cf-bs-msg" class="peq"></span></div></div>' +
      '<div class="cartao"><h2>🔊 Voz</h2><p class="peq mut">A do Gemini é a mais natural, mas gasta o limite da chave. A do aparelho é grátis: no PC, abra no navegador Edge para ter as vozes ⭐ naturais (Francisco, Antonio, Francisca); no celular, as vozes são mais simples.</p>' +
      '<label class="campo" for="cf-motor">De onde vem a voz</label><select id="cf-motor"><option value="francisco">🗣 Francisco (grátis — a voz do jurídico antigo; precisa do servidor de voz ligado)</option><option value="navegador">Voz do aparelho (grátis) — no Edge do PC tem o Francisco natural</option><option value="gemini">Gemini (gasta o limite da chave)</option></select>' +
      '<div id="cf-vz-fr" hidden><p class="peq">É a mesma voz do jurídico antigo, de graça e sem chave. Ela é feita por um programinha que fica ligado no <b>Termux</b> (celular) ou no <b>PC</b>:</p><ol class="peq"><li>Uma vez só, no Termux: <code>pkg install python</code> e depois <code>pip install edge-tts</code>. No PC: instale o Python (python.org, marque "Add to PATH") e rode <code>pip install edge-tts</code>.</li><li>Baixe o programinha: <button class="bt mini" id="cf-fr-baixar">⬇ voz-francisco.py</button></li><li>Ligue: <code>python voz-francisco.py</code> (na pasta onde ele está) e deixe aberto.</li></ol>' +
      '<label class="campo" for="cf-fr-voz">Qual voz</label><div class="linha"><select id="cf-fr-voz" class="cresce"><option>pt-BR-FranciscoNeural</option><option>pt-BR-AntonioNeural</option><option>pt-BR-FranciscaNeural</option><option>pt-BR-ThalitaNeural</option></select><button class="bt mini" id="cf-fr-ver">🔄 Ver todas</button></div><p class="peq" id="cf-fr-msg"></p><p class="peq mut">Se o programinha estiver desligado, o app lê com a voz do aparelho e avisa.</p></div>' +
      '<div id="cf-vz-gemini"><label class="campo" for="cf-voz">Voz do Gemini</label><select id="cf-voz">' + J.voz.VOZES.map((x) => '<option value="' + x.id + '">' + x.nome + '</option>').join('') + '</select></div>' +
      '<div id="cf-vz-nav" hidden><label class="campo" for="cf-voz-nav">Voz natural do navegador</label><select id="cf-voz-nav"></select><p class="peq mut" id="cf-sem-nat"></p></div>' +
      '<div class="linha" style="margin-top:10px"><button class="bt" id="cf-ouvir">▶ Ouvir um exemplo</button></div></div>' +

      '<div class="cartao"><h2>☁️ Google Drive (direto)</h2>' +
      '<p class="peq mut">Com isto, todo botão <b>📤 Mandar ao Drive</b> (Word, backup, regras…) manda <b>direto</b> para a pasta <b>"Assistente Jurídico"</b> do seu Drive — no celular e no computador. O app só vê os arquivos que ele mesmo criou: não mexe no resto do seu Drive.</p>' +
      '<label class="campo" for="cf-dr-id">ID do cliente do Google (Client ID)</label><input type="text" id="cf-dr-id" spellcheck="false" autocomplete="off" placeholder="1234567890-abc….apps.googleusercontent.com">' +
      '<label class="peq" style="display:block;margin-top:6px"><input type="checkbox" id="cf-dr-usar"> usar o Drive direto nos botões 📤 (desmarcado = jeito antigo, pelo "Compartilhar")</label>' +
      '<div class="linha" style="margin-top:8px"><button class="bt forte" id="cf-dr-salvar">💾 Salvar</button><button class="bt" id="cf-dr-testar">🔌 Conectar e testar</button><span id="cf-dr-msg" class="peq"></span></div>' +
      '<details style="margin-top:10px"><summary class="peq"><b>Como conseguir o ID do cliente (uma vez só, grátis)</b></summary><ol class="peq">' +
      '<li>No computador, entre em <b>console.cloud.google.com</b> com a sua conta Google.</li>' +
      '<li>Lá em cima: <b>Selecionar projeto → Novo projeto</b> → nome "Assistente Juridico" → <b>Criar</b>.</li>' +
      '<li>Menu ☰ → <b>APIs e serviços → Biblioteca</b> → procure <b>Google Drive API</b> → <b>Ativar</b>.</li>' +
      '<li>Menu ☰ → <b>APIs e serviços → Tela de permissão OAuth</b> (ou "Google Auth Platform") → tipo <b>Externo</b> → preencha o nome do app e o seu e-mail → em <b>Usuários de teste</b>, adicione <b>o seu próprio e-mail</b>.</li>' +
      '<li>Menu ☰ → <b>APIs e serviços → Credenciais → Criar credenciais → ID do cliente OAuth</b> → tipo <b>Aplicativo da Web</b>.</li>' +
      '<li>Em <b>Origens JavaScript autorizadas</b>, clique em <b>Adicionar URI</b> e cole: <code id="cf-dr-origem"></code> <button class="bt mini" id="cf-dr-cp">📋</button><br>Se você usa o app em mais de um lugar, adicione todos: o programa .exe é <code>http://127.0.0.1:7720</code> e <code>http://localhost:7720</code>; o APK é <code>https://localhost</code>; o site é o endereço dele (ex.: <code>https://seunome.github.io</code>).</li>' +
      '<li><b>Criar</b> → copie o <b>ID do cliente</b> (termina em <code>.apps.googleusercontent.com</code>) e cole aqui em cima → 💾 Salvar → 🔌 Conectar e testar.</li>' +
      '<li>Na 1ª vez o Google mostra "app não verificado": toque em <b>Avançado → Acessar (não seguro)</b>. É o seu próprio app, na sua conta.</li>' +
      '</ol><p class="peq mut">O ID do cliente não é senha (pode ficar no app). Ele só funciona nos endereços que você autorizou. Não funciona abrindo o arquivo direto do computador (file://).</p></details></div>' +

      '<div class="cartao"><h2>👤 Seus dados (vão nas peças)</h2>' +
      '<div class="linha"><div class="cresce"><label class="campo" for="cf-nome">Nome do advogado</label><input type="text" id="cf-nome"></div><div style="width:130px"><label class="campo" for="cf-oab">OAB nº</label><input type="text" id="cf-oab"></div><div style="width:80px"><label class="campo" for="cf-uf">UF</label><input type="text" id="cf-uf" maxlength="2"></div></div>' +
      '<label class="campo" for="cf-regras">Regras do escritório (a IA segue sempre)</label><textarea id="cf-regras" style="min-height:110px" placeholder="Ex.: sempre pedir justiça gratuita; usar &quot;Excelentíssimo&quot; por extenso; citar a Lei 8.213/91 pelo número do artigo…"></textarea>' +
      '<label class="campo" for="cf-cab">📄 Papel timbrado: cabeçalho do Word (cada linha é uma linha)</label><textarea id="cf-cab" style="min-height:70px" placeholder="Ex.: MAIKON DA ROCHA CALDEIRA · ADVOGADO · OAB/MG ___"></textarea>' +
      '<label class="campo" for="cf-rod">📄 Rodapé do Word</label><textarea id="cf-rod" style="min-height:60px" placeholder="Ex.: Telefone/WhatsApp ___ · e-mail ___ · endereço ___"></textarea>' +
      '<p class="peq mut">Saem em toda página do Word (⬇ .docx), centralizados, em letra menor. Em branco = sem timbrado.</p>' +
      '<div class="cartao" style="margin:10px 0"><h3>📄 Meu modelo do Word (igual à Replit)</h3><p class="peq mut">Importe o SEU Word com cabeçalho, rodapé e logotipo já prontos. Ao baixar uma peça (⬇ .docx), o texto entra no meio dele. Dica: escreva <b>{{TEXTO}}</b> numa linha do modelo para escolher onde o texto entra (o que estiver depois, como a assinatura, continua).</p>' +
      '<div id="cf-timbrados"></div><button class="bt" id="cf-tb-importar">📥 Importar meu .docx</button><input type="file" id="cf-tb-arq" accept=".docx" hidden></div>' +
      '<button class="bt forte" id="cf-perfil" style="margin-top:8px">💾 Salvar meus dados</button></div>' +

      '<div class="cartao" id="cf-nuvem"></div>' +
      '<div class="cartao"><h2>📲 Instalar e levar para outro aparelho</h2><ul class="peq">' +
      '<li><b>Celular (Chrome):</b> abra o endereço do site → menu ⋮ → <b>Instalar app</b>.</li>' +
      '<li><b>APK:</b> no Mini SK, importe o zip deste app → 📦 APK.</li>' +
      '<li><b>Passar tudo para outro aparelho:</b> 📁 Documentos → 💾 Backup de tudo → no outro aparelho, 📥 Restaurar.</li></ul>' +
      '<p class="peq mut">Versão ' + J.versao + '</p><button class="bt mini perigo" id="cf-zerar">🗑 Apagar tudo deste aparelho</button></div>';

    // ── qual IA ──
    const CAT = [['phi4-mini', '2,5 GB', 'Da Microsoft. Fala português bem. O melhor para começar.'], ['qwen2.5:3b', '1,9 GB', 'Muito bom em português e rápido.'], ['gemma3:4b', '3,3 GB', 'Do Google. Bom em português; precisa de 8 GB de memória.'], ['gemma3:1b', '0,8 GB', 'Bem leve, para PC fraco. Respostas simples.']];
    $('#cf-provedor').value = c.provedor || 'gemini';
    // ── as outras IAs: um quadrinho com chave + modelo para a escolhida ──
    const OUTRAS = {
      openrouter: { chave: 'orChave', modelo: 'orModelo', ph: 'sk-or-…', link: 'https://openrouter.ai/keys', site: 'openrouter.ai/keys', dica: 'Uma chave só dá acesso a centenas de IAs (Claude, GPT, Llama, DeepSeek…). Os modelos que terminam em <b>:free</b> são grátis. "openrouter/auto" escolhe sozinho.', lista: true },
      claude: { chave: 'clChave', modelo: 'clModelo', ph: 'sk-ant-…', link: 'https://console.anthropic.com/settings/keys', site: 'console.anthropic.com', dica: 'Pago (precisa pôr crédito). Modelos: claude-haiku-4-5-20251001 (rápido e barato), claude-sonnet-4-5 (mais caprichado).' },
      openai: { chave: 'oaChave', modelo: 'oaModelo', ph: 'sk-…', link: 'https://platform.openai.com/api-keys', site: 'platform.openai.com/api-keys', dica: 'Pago. Modelo bom e barato: gpt-4o-mini.' },
      groq: { chave: 'groqChave', modelo: 'groqModelo', ph: 'gsk_…', link: 'https://console.groq.com/keys', site: 'console.groq.com/keys', dica: 'Grátis e muito rápida. Modelo: llama-3.3-70b-versatile.' },
      monica: { chave: 'moChave', modelo: 'moModelo', ph: 'a chave da Monica', link: 'https://platform.monica.im', site: 'platform.monica.im', dica: 'A chave de API da Monica (o saldo de API é separado da assinatura do app). Toque em 📚 para ver os modelos que a sua chave tem (Claude, GPT, Gemini, Grok…). Se não listar, use <b>gpt-4o</b>.', listaGen: 'https://openapi.monica.im/v1' },
      perplexity: { chave: 'ppChave', modelo: 'ppModelo', ph: 'pplx-…', link: 'https://www.perplexity.ai/settings/api', site: 'perplexity.ai/settings/api', dica: 'Pago (crédito de API, separado da assinatura). Pesquisa na internet e devolve as <b>fontes</b> (links) para você conferir. Modelos: sonar (barato), sonar-pro (melhor). No navegador pode ser bloqueado: no APK e no programa do PC vai direto; para testar aqui, marque o 🔀 proxy grátis.' },
      compat: { chave: 'cpChave', modelo: 'cpModelo', ph: '(se precisar)', dica: 'Qualquer IA que fale "do jeito OpenAI" (LM Studio, DeepSeek, Mistral, Together…). Cole o endereço que termina em <b>/v1</b>.', url: true },
    };
    function pintarOutra() {
      const prov = $('#cf-provedor').value, o = OUTRAS[prov], box = $('#cf-outra'), n = J.ia.cfg();
      box.hidden = !o; if (!o) return;
      box.innerHTML = '<p class="peq mut">' + o.dica + (o.link ? ' Chave em <a href="' + o.link + '" target="_blank" rel="noopener">' + o.site + '</a>.' : '') + '</p>' +
        (o.url ? '<label class="campo" for="cf-o-url">Endereço (termina em /v1)</label><input type="text" id="cf-o-url" spellcheck="false" placeholder="http://127.0.0.1:1234/v1" value="' + J.esc(n.cpUrl || '') + '">' : '') +
        '<label class="campo" for="cf-o-chave">Chave</label><div class="linha"><input type="password" id="cf-o-chave" class="cresce" autocomplete="off" spellcheck="false" placeholder="' + o.ph + '" value="' + J.esc(n[o.chave] || '') + '"><button class="bt mini" id="cf-o-ver">👁</button></div>' +
        '<label class="campo" for="cf-o-modelo">Modelo</label><div class="linha"><input type="text" id="cf-o-modelo" class="cresce" spellcheck="false" list="cf-o-lista" value="' + J.esc(n[o.modelo] || '') + '">' + ((o.lista || o.listaGen) ? '<button class="bt mini" id="cf-o-buscar">' + (o.listaGen ? '📚 Ver os modelos' : '📚 Ver os grátis') + '</button>' : '') + '</div><datalist id="cf-o-lista"></datalist>' +
        '<div class="linha" style="margin-top:8px"><button class="bt forte" id="cf-o-salvar">💾 Salvar</button><button class="bt" id="cf-o-testar">🧪 Testar</button><span id="cf-o-msg" class="peq"></span></div>' +
        (/^(monica|openai|compat|perplexity)$/.test(prov) ? '<label class="peq" style="display:block;margin-top:8px"><input type="checkbox" id="cf-o-proxy"' + (J.pref.get('proxyGratis', false) ? ' checked' : '') + '> 🔀 <b>Proxy grátis</b> se o navegador bloquear (CORS). ⚠️ A chave passa pelo corsproxy.io, de terceiros: use para testar e depois troque a chave. No APK e no programa do PC não precisa.</label>' : '');
      const px = $('#cf-o-proxy'); if (px) px.onchange = () => { J.pref.set('proxyGratis', px.checked); J.aviso(px.checked ? '🔀 Proxy ligado. Depois de testar, troque a chave no painel da IA.' : 'Proxy desligado.', 'ok'); };
      const salvarO = () => { const c2 = J.ia.cfg(); c2[o.chave] = $('#cf-o-chave').value.trim(); c2[o.modelo] = $('#cf-o-modelo').value.trim(); if (o.url) c2.cpUrl = $('#cf-o-url').value.trim(); J.ia.salvar(c2); };
      $('#cf-o-ver').onclick = () => { const i = $('#cf-o-chave'); i.type = i.type === 'password' ? 'text' : 'password'; };
      $('#cf-o-salvar').onclick = () => { salvarO(); J.aviso('💾 Salvo.', 'ok'); };
      $('#cf-o-testar').onclick = async () => { salvarO(); const m = $('#cf-o-msg'); m.textContent = 'Testando…'; try { const r = await J.ia.testar(); m.textContent = '✅ Respondeu: ' + r.slice(0, 60); } catch (e) { m.textContent = '❌ ' + e.message; } };
      if (o.listaGen) $('#cf-o-buscar').onclick = async () => { const m = $('#cf-o-msg'); salvarO(); m.textContent = 'Buscando…'; try { const r = await fetch(o.listaGen + '/models', { headers: { Authorization: 'Bearer ' + $('#cf-o-chave').value.trim() } }); const d = await r.json().catch(() => ({})); if (!r.ok) throw new Error((d.error && (d.error.message || d.error)) || 'erro ' + r.status); const l = (d.data || d.models || []).map((x) => x.id || x.name).filter(Boolean).sort(); $('#cf-o-lista').innerHTML = l.map((x) => '<option value="' + J.esc(x) + '">').join(''); m.textContent = '✅ ' + l.length + ' modelo(s). Toque no campo Modelo para escolher.'; } catch (e) { m.textContent = '⚠ Não listou (' + e.message + '). Use gpt-4o e toque em 🧪 Testar.'; } };
      if (o.lista) $('#cf-o-buscar').onclick = async () => { const m = $('#cf-o-msg'); m.textContent = 'Buscando…'; try { const l = await J.ia.modelosOpenRouter(true); $('#cf-o-lista').innerHTML = l.map((x) => '<option value="' + J.esc(x.id) + '">' + J.esc(x.nome) + '</option>').join(''); m.textContent = '✅ ' + l.length + ' modelos grátis. Toque no campo "Modelo" para escolher.'; $('#cf-o-modelo').focus(); } catch (e) { m.textContent = '❌ ' + e.message; } };
    }
    $('#cf-reserva2').checked = c.reserva !== false;
    $('#cf-reserva2').onchange = (e) => { const n = J.ia.cfg(); n.reserva = e.target.checked; J.ia.salvar(n); };
    $('#cf-revezar').checked = c.revezar !== false;
    $('#cf-revezar').onchange = (e) => { const n = J.ia.cfg(); n.revezar = e.target.checked; J.ia.salvar(n); };
    $('#cf-ordem').value = (Array.isArray(c.ordem) && c.ordem.length ? c.ordem : ['gemini', 'groq', 'claude', 'openrouter', 'openai', 'monica']).join(', ');
    $('#cf-ordem').onchange = (e) => { const n = J.ia.cfg(); n.ordem = e.target.value.split(/[,;\s]+/).map((x) => x.trim().toLowerCase()).filter(Boolean); J.ia.salvar(n); J.aviso('🔁 Ordem guardada.', 'ok'); };
    const pintarProv = () => { const ol = $('#cf-provedor').value === 'ollama'; $('#cf-ollama').hidden = !ol; pintarOutra(); };
    $('#cf-provedor').onchange = () => { const n = J.ia.cfg(); n.provedor = $('#cf-provedor').value; J.ia.salvar(n); pintarProv(); J.aviso('Agora a IA é: ' + (J.ia.NOMES[n.provedor] || n.provedor), 'ok'); };
    pintarProv();
    // ── Drive ──
    const dr = J.drive.cfg();
    $('#cf-dr-id').value = dr.clientId || ''; $('#cf-dr-usar').checked = dr.usar !== false;
    $('#cf-dr-origem').textContent = /^https?:/.test(location.protocol) ? location.origin : 'http://127.0.0.1:7720';
    $('#cf-dr-cp').onclick = () => J.copiar($('#cf-dr-origem').textContent);
    const salvarDr = () => { const d = J.drive.cfg(); const novo = $('#cf-dr-id').value.trim(); if (novo !== d.clientId) d.pastaId = ''; d.clientId = novo; d.usar = $('#cf-dr-usar').checked; J.drive.salvar(d); };
    $('#cf-dr-salvar').onclick = () => { salvarDr(); J.aviso('💾 Drive salvo.', 'ok'); };
    $('#cf-dr-usar').onchange = salvarDr;
    $('#cf-dr-testar').onclick = async () => { salvarDr(); const m = $('#cf-dr-msg'); m.textContent = 'Abrindo o Google…'; try { await J.drive.conectar(); const l = await J.drive.listar(); m.textContent = '✅ Conectado. Pasta "' + J.drive.PASTA + '" com ' + l.length + ' arquivo(s).'; } catch (e) { m.textContent = '❌ ' + e.message; } };
    $('#cf-ol-cp').onclick = () => J.copiar('OLLAMA_ORIGINS="*" ollama serve');
    const selOl = $('#cf-ol-modelo');
    const preencherOl = (lista) => { const atual = J.ia.cfg().ollamaModelo || 'phi4-mini'; const nomes = Array.from(new Set([atual].concat(lista || []))); selOl.innerHTML = nomes.map((m) => '<option>' + J.esc(m) + '</option>').join(''); selOl.value = atual; };
    preencherOl([]);
    selOl.onchange = () => { const n = J.ia.cfg(); n.ollamaModelo = selOl.value; J.ia.salvar(n); };
    const olMsg = (t) => ($('#cf-ol-msg').innerHTML = t);
    $('#cf-ol-ver').onclick = async () => { try { const i = await J.ia.ollamaInfo(); preencherOl(i.modelos); olMsg('✅ Ollama ligado. ' + i.modelos.length + ' modelo(s) no computador.'); pintarCat(i.modelos); } catch { olMsg('❌ O Ollama está desligado. Abra <b>Ollama</b> no menu Iniciar do Windows e tente de novo.'); } };
    // 🩺 diagnóstico do Ollama: versão, modelos, o que está carregado e um teste mínimo mostrando o erro de verdade
    $('#cf-ol-diag').onclick = async () => {
      const O = J.ia.OLLAMA, l = []; const mostra = () => olMsg(l.join('<br>'));
      const pega = async (u, op) => { const r = await fetch(O + u, Object.assign({ signal: AbortSignal.timeout(op && op.method ? 180000 : 5000) }, op || {})); const t = await r.text(); let j = null; try { j = JSON.parse(t); } catch (e) {} return { ok: r.ok, status: r.status, j, t }; };
      try { const v = await pega('/api/version'); l.push('✅ Ollama ligado — versão <b>' + J.esc((v.j && v.j.version) || '?') + '</b>'); }
      catch (e) { l.push('❌ Ollama desligado ou bloqueado (' + J.esc(e.message) + '). PC: abra o Ollama. Celular: rode o conserto do Termux.'); return mostra(); }
      mostra();
      const tg = await pega('/api/tags'); const mods = ((tg.j && tg.j.models) || []).map((m) => m.name + ' (' + ((m.size || 0) / 1e9).toFixed(1) + ' GB)');
      l.push('📦 Modelos: ' + (mods.length ? J.esc(mods.join(', ')) : 'nenhum')); mostra();
      const ps = await pega('/api/ps'); const car = ((ps.j && ps.j.models) || []).map((m) => m.name); l.push('🧠 Carregados agora: ' + (car.length ? J.esc(car.join(', ')) : 'nenhum')); mostra();
      const esc = J.ia.cfg().ollamaModelo || ''; l.push('⚙️ Modelo escolhido no jurídico: <b>' + J.esc(esc || '(nenhum)') + '</b>');
      const lista = ((tg.j && tg.j.models) || []).slice().sort((a, b) => (a.size || 0) - (b.size || 0)).map((m) => m.name);
      if (!lista.length) { l.push('⚠️ Sem modelo para testar.'); return mostra(); }
      l.push('🧪 Testando cada modelo do jeito da versão antiga (1 por vez):'); mostra();
      let bom = '';
      for (const m of lista) {
        l.push('⏳ ' + J.esc(m) + '…'); mostra();
        const g = await pega('/v1/chat/completions', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ model: m, messages: [{ role: 'user', content: 'Responda só: ok' }] }) }).catch((e) => ({ ok: false, t: e.message }));
        l.pop();
        if (g.ok) { if (!bom) bom = m; l.push('✅ ' + J.esc(m) + ' FUNCIONA <button class="bt mini" data-olusar="' + J.esc(m) + '">usar este</button>'); }
        else l.push('❌ ' + J.esc(m) + ': <code>' + J.esc(String((g.j && g.j.error && (g.j.error.message || g.j.error)) || g.t || '').slice(0, 160)) + '</code>');
        mostra();
      }
      l.push(bom ? '👉 Resultado: o Ollama está bom. O que falha é só o modelo com ❌. Aperte <b>usar este</b> num modelo com ✅.' : '👉 Nenhum modelo carregou: aí é o próprio Ollama (atualização ou memória). Use o 🔧 Consertar abaixo e mande o relatório.');
      mostra();
      document.querySelectorAll('[data-olusar]').forEach((b) => { b.onclick = () => { const n = J.ia.cfg(); n.ollamaModelo = b.dataset.olusar; J.ia.salvar(n); const s = $('#cf-ol-modelo'); if (s) { if (![...s.options].some((o) => o.value === n.ollamaModelo)) s.add(new Option(n.ollamaModelo, n.ollamaModelo)); s.value = n.ollamaModelo; } J.aviso('🦙 Agora o jurídico usa o ' + n.ollamaModelo + '.', 'ok'); }; });
    };
    // ▶ 27/11-U: Executar agora — PC: o programa abre a janela preta e roda; celular: manda para o Termux (ttyd) e mostra a saída aqui
    async function rodarProg(arqSh, qual, alvo) {
      const $m = (q) => $(q.replace('cf-at', alvo));
      const msg = (t) => ($m('#cf-at-msg').innerHTML = t), saida = $m('#cf-at-saida');
      const PCx = window.miniskPC || null;
      if (PCx && PCx.arrumarTudo) { const r = await PCx.arrumarTudo(qual); return msg(r === 'ok' ? '✅ Abriu uma janela preta fazendo o serviço. Leia o que ela mostra e espere aparecer PRONTO.' : J.esc(r)); }
      if (!/Android/i.test(navigator.userAgent)) return msg('💻 No computador, o ▶ Executar só funciona dentro do <b>programa do SK para PC</b>. Aqui no navegador, baixe o programinha do PC (logo abaixo) e dê dois cliques.');
      const L1 = 'pkg install -y ttyd', L2 = 'ttyd -W -i 127.0.0.1 -p 7681 bash';
      const ensina = (porque) => msg('❌ ' + porque + '<br>Faça <b>uma vez</b> no Termux e volte aqui para apertar ▶ de novo:<br>1) <code>' + L1 + '</code> <button class="bt mini" data-cp="1">📋</button><br>2) <code>' + L2 + '</code> <button class="bt mini" data-cp="2">📋</button><br>(deixe o Termux aberto por trás)');
      let texto; try { texto = await fetch('ollama/' + arqSh).then((r) => r.text()); } catch (e) { return msg('❌ Não achei o programinha dentro do app.'); }
      const b64 = btoa(unescape(encodeURIComponent(texto)));
      msg('⏳ Chamando o Termux…'); saida.hidden = false; saida.textContent = '';
      let ws, abriu = false; const enc = new TextEncoder(), dec = new TextDecoder();
      try { ws = new WebSocket('ws://127.0.0.1:7681/ws', ['tty']); } catch (e) { ensina('O Termux não respondeu.'); bindCp(); return; }
      ws.binaryType = 'arraybuffer';
      const manda = (t) => ws.send(enc.encode('0' + t));
      ws.onopen = async () => {
        abriu = true; ws.send(enc.encode(JSON.stringify({ AuthToken: '', columns: 90, rows: 40 })));
        msg('✅ Ligado no Termux. Rodando… (pode demorar uns minutos; não feche o Termux). Se ele pedir para digitar algo, use a caixinha abaixo.');
        const espera = (ms) => new Promise((ok) => setTimeout(ok, ms));
        manda('stty -echo; : > ~/.arrumar.b64\r'); await espera(300);
        for (let i = 0; i < b64.length; i += 1500) { manda("echo '" + b64.slice(i, i + 1500) + "' >> ~/.arrumar.b64\r"); await espera(40); }
        manda('base64 -d ~/.arrumar.b64 > ~/' + arqSh + '; stty echo; clear; bash ~/' + arqSh + '\r');
      };
      const ent = $m('#cf-at-ent'), env = $m('#cf-at-env'); if (ent) { ent.parentNode.hidden = false; env.onclick = () => { if (ws && ws.readyState === 1) { manda(ent.value + '\r'); ent.value = ''; } }; ent.onkeydown = (e) => { if (e.key === 'Enter') env.click(); }; }
      ws.onmessage = (ev) => {
        const u = new Uint8Array(ev.data); if (!u.length || u[0] !== 48) return;
        saida.textContent += dec.decode(u.subarray(1), { stream: true }).replace(/\x1b\[[0-9;?]*[A-Za-z]/g, '').replace(/\r/g, '');
        if (saida.textContent.length > 60000) saida.textContent = saida.textContent.slice(-50000);
        saida.scrollTop = saida.scrollHeight;
        if (/PRONTO\./.test(saida.textContent)) msg('✅ Terminou! O relatório ficou na pasta Downloads.');
      };
      ws.onerror = () => { if (!abriu) { saida.hidden = true; ensina('O Termux não respondeu (o ttyd não está ligado).'); bindCp(); } };
      ws.onclose = () => { if (abriu && !/PRONTO/.test(saida.textContent)) msg('⚠️ A ligação com o Termux caiu. Veja o que apareceu abaixo.'); };
      function bindCp() { document.querySelectorAll('#' + alvo + '-msg [data-cp]').forEach((b) => { b.onclick = () => { navigator.clipboard.writeText(b.dataset.cp === '1' ? L1 : L2).then(() => J.aviso('📋 Copiado.', 'ok')).catch(() => {}); }; }); }
    }
    // 💻 27/11-X: Faxina do computador (Node, dentro do programa do PC) — e pelo celular, no painel do Wi-Fi
    (() => {
      const PCx = window.miniskPC || null, out = $('#cf-pc-out');
      const mostra = (v) => { out.hidden = false; out.textContent = typeof v === 'string' ? v : v.lista ? 'Achei ' + v.n + ' arquivo(s), ' + v.total + ':\n' + v.lista.map((x) => '• ' + x.arquivo + ' (' + x.tamanho + ') — ' + x.motivo).join('\n') + (v.n ? '\n\n👉 Aperte 📦 Mandar p/ quarentena (nada é apagado).' : '') : v.pastas ? 'Livre no disco: ' + v.livre + '\nNa quarentena: ' + v.quarentena + '\n' + v.pastas.map((x) => '• ' + x.nome + ': ' + x.tamanho + ' (' + x.arquivos + ' arquivos)').join('\n') : JSON.stringify(v, null, 1); };
      if (!(PCx && PCx.faxina)) { $('#cf-pc-local').hidden = true; $('#cf-pc-remoto').hidden = false; try { $('#cf-pc-ip').value = localStorage.getItem('sk-pc-ip') || ''; } catch (e) {}
        $('#cf-pc-abrir').onclick = () => { const ip = $('#cf-pc-ip').value.trim().replace(/^https?:\/\//, '').replace(/:\d+.*$/, ''); if (!ip) return J.aviso('Escreva o endereço do PC.', 'erro'); try { localStorage.setItem('sk-pc-ip', ip); } catch (e) {} window.open('http://' + ip + ':7799/', '_blank'); };
        return; }
      document.querySelectorAll('[data-fx]').forEach((b) => { b.onclick = async () => { out.hidden = false; out.textContent = '⏳ Trabalhando… (achar repetidos pode demorar uns minutos)'; const a = b.dataset.fx; mostra(await PCx.faxina(a, a === 'esvaziar' ? $('#cf-pc-conf').value.trim() : '')); }; });
      $('#cf-pc-bk').onclick = async () => { out.hidden = false; out.textContent = '⏳ Escolha a pasta do backup…'; mostra(await PCx.faxinaBackup()); };
      let lig = false;
      $('#cf-pc-cel').onclick = async () => { lig = !lig; const r = await PCx.faxinaCelular(lig); $('#cf-pc-cel').textContent = r.ligado ? '⏹ Parar o controle pelo celular' : '📱 Controlar pelo celular'; mostra(r.ligado ? '📱 No celular (mesmo Wi-Fi), abra no navegador:\n' + (r.ips || []).map((i) => '   http://' + i + ':7799').join('\n') + '\n\nCódigo: ' + r.codigo + '\n\n(no jurídico do celular: ⚙️ Config → Ollama → 💻 Faxina do computador → escreva o endereço)\nSe o Windows perguntar sobre o firewall, clique em Permitir.' : 'Controle pelo celular desligado.'); };
    })();
    $('#cf-at-rodar').onclick = () => rodarProg('arrumar-tudo-termux.sh', 'arrumar', 'cf-at');
    $('#cf-fx-rodar').onclick = () => rodarProg('faxina-termux.sh', 'faxina', 'cf-fx');
    $('#cf-fx-sh').onclick = () => fetch('ollama/faxina-termux.sh').then((r) => r.blob()).then((b) => J.baixar('faxina-termux.sh', b));
    $('#cf-fx-bat').onclick = () => fetch('ollama/faxina-pc.bat').then((r) => r.blob()).then((b) => J.baixar('faxina-pc.bat', b));
    $('#cf-fx-app').onclick = async () => { try { const e = await navigator.storage.estimate(); $('#cf-fx-msg').innerHTML = '📦 Este app ocupa <b>' + Math.round((e.usage || 0) / 1048576) + ' MB</b> no aparelho (banco, rascunhos, áudios e imagens).'; } catch (x) { $('#cf-fx-msg').textContent = 'Este navegador não mostra.'; } };
    $('#cf-at-sh').onclick = () => fetch('ollama/arrumar-tudo-termux.sh').then((r) => r.blob()).then((b) => J.baixar('arrumar-tudo-termux.sh', b)).catch(() => J.aviso('Não achei o arquivo.', 'erro'));
    $('#cf-at-bat').onclick = () => fetch('ollama/arrumar-tudo-pc.bat').then((r) => r.blob()).then((b) => J.baixar('arrumar-tudo-pc.bat', b)).catch(() => J.aviso('Não achei o arquivo.', 'erro'));
    $('#cf-ol-sh').onclick = () => fetch('ollama/consertar-ollama-termux.sh').then((r) => r.blob()).then((b) => J.baixar('consertar-ollama-termux.sh', b)).catch(() => J.aviso('Não achei o arquivo.', 'erro'));
    $('#cf-ol-bat').onclick = () => fetch('ollama/consertar-ollama-pc.bat').then((r) => r.blob()).then((b) => J.baixar('consertar-ollama-pc.bat', b)).catch(() => J.aviso('Não achei o arquivo.', 'erro'));
    $('#cf-ol-testar').onclick = async () => {
      let i; try { i = await J.ia.ollamaInfo(); } catch { return olMsg('❌ 1/2 · O Ollama está desligado (ou não instalado). Abra <b>Ollama</b> no menu Iniciar (a lhama 🦙 aparece perto do relógio) e teste de novo.'); }
      preencherOl(i.modelos); pintarCat(i.modelos);
      if (!i.modelos.length) return olMsg('✅ Ollama ligado, mas sem nenhum modelo. Abra 📚 Baixar um modelo, logo abaixo.');
      let m = J.ia.cfg().ollamaModelo; if (!i.modelos.some((x) => x === m || x === m + ':latest')) { m = i.modelos.find((x) => /phi4|qwen|gemma/.test(x)) || i.modelos[0]; const n = J.ia.cfg(); n.ollamaModelo = m; J.ia.salvar(n); preencherOl(i.modelos); }
      const t0 = Date.now(); const rel = setInterval(() => olMsg('✅ 1/2 · Ollama ligado. ⏳ 2/2 · Perguntando ao ' + J.esc(m) + '… ' + Math.round((Date.now() - t0) / 1000) + ' s (a 1ª vez demora: ele carrega na memória)'), 1000);
      try { const n0 = J.ia.cfg(); const prov = n0.provedor; n0.provedor = 'ollama'; J.pref.set('ia', n0); const r = await J.ia.gerar({ mensagens: [{ role: 'user', content: 'Em uma frase curta, em português: você está funcionando?' }], sistema: 'Responda em português do Brasil, curto.' }); n0.provedor = prov; J.pref.set('ia', n0); clearInterval(rel); olMsg('✅ Respondeu em ' + Math.round((Date.now() - t0) / 1000) + ' s: <i>"' + J.esc(r.trim().slice(0, 160)) + '"</i>' + (prov !== 'ollama' ? '<br>Para usar sempre: em "Qual IA usar", escolha <b>Ollama</b>.' : '')); }
      catch (e) { clearInterval(rel); const n0 = J.ia.cfg(); olMsg('❌ ' + J.esc(e.message)); }
    };
    function pintarCat(tem) {
      tem = tem || [];
      $('#cf-ol-cat').innerHTML = CAT.map(([n, t, d]) => { const ok = tem.some((x) => x === n || x === n + ':latest'); return '<div class="item"><div class="info"><b>' + n + '</b><small>' + t + ' · ' + d + '</small></div><div class="bts">' + (ok ? '<button class="bt mini forte" data-ol-usar="' + n + '">Usar</button>' : '<button class="bt mini" data-ol-baixar="' + n + '">⬇ Baixar</button>') + '</div></div>'; }).join('');
    }
    pintarCat([]);
    $('#cf-ol-cat').onclick = async (e) => {
      const u = e.target.closest('[data-ol-usar]'); if (u) { const n = J.ia.cfg(); n.ollamaModelo = u.dataset.olUsar; J.ia.salvar(n); preencherOl([]); J.aviso('Agora o Ollama usa ' + u.dataset.olUsar + '.', 'ok'); return; }
      const b = e.target.closest('[data-ol-baixar]'); if (!b) return; const m = b.dataset.olBaixar; b.disabled = true;
      try {
        const r = await fetch(J.ia.OLLAMA + '/api/pull', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ model: m, stream: true }) });
        const leitor = r.body.getReader(); const dec = new TextDecoder(); let resto = '';
        for (;;) { const { value, done } = await leitor.read(); if (done) break; resto += dec.decode(value, { stream: true }); const ls = resto.split('\n'); resto = ls.pop(); for (const l of ls) { let j = {}; try { j = JSON.parse(l); } catch { continue; } if (j.error) throw new Error(j.error); b.textContent = j.total ? Math.round((j.completed || 0) * 100 / j.total) + '%' : '…'; } }
        const n = J.ia.cfg(); n.ollamaModelo = m; J.ia.salvar(n); J.aviso('✅ ' + m + ' baixado e escolhido.', 'ok'); $('#cf-ol-ver').click();
      } catch (er) { J.aviso('Não baixou: ' + er.message + ' (o Ollama está ligado? tem espaço no disco?)', 'erro'); b.disabled = false; b.textContent = '⬇ Baixar'; }
    };
    $('#cf-chave').value = c.chave; $('#cf-groq').value = c.groqChave; $('#cf-reserva').checked = c.reserva !== false;
    if (c.modelo) $('#cf-modelo').innerHTML += '<option value="' + J.esc(c.modelo) + '">' + J.esc(c.modelo) + '</option>';
    $('#cf-modelo').value = c.modelo || '';
    $('#cf-ver').onclick = () => { const i = $('#cf-chave'); i.type = i.type === 'password' ? 'text' : 'password'; };
    const guardarChave = () => { const n = J.ia.cfg(); const nova = $('#cf-chave').value.trim(); if (nova !== n.chave) n.gAuth = ''; n.chave = nova; n.groqChave = $('#cf-groq').value.trim(); n.reserva = $('#cf-reserva').checked; n.modelo = $('#cf-modelo').value; J.ia.salvar(n); };
    $('#cf-salvar').onclick = () => { guardarChave(); J.aviso('💾 Chave salva neste aparelho.', 'ok'); };
    $('#cf-modelo').onchange = guardarChave;
    $('#cf-testar').onclick = async () => { guardarChave(); $('#cf-teste').innerHTML = '<span class="carregando"></span>'; try { const r = await J.ia.testar(); $('#cf-teste').textContent = '✅ Funcionando (' + (J.ia.cfg().modelo || 'ok') + '): ' + r.slice(0, 20); } catch (e) { $('#cf-teste').textContent = '❌ ' + e.message; } };
    $('#cf-buscar').onclick = async () => {
      guardarChave();
      try { const ms = await J.ia.modelos(); const atual = $('#cf-modelo').value; $('#cf-modelo').innerHTML = '<option value="">Automático (o melhor que estiver ligado)</option>' + ms.map((m) => '<option>' + J.esc(m) + '</option>').join(''); $('#cf-modelo').value = ms.includes(atual) ? atual : ''; J.aviso(ms.length + ' modelos encontrados.', 'ok'); }
      catch (e) { J.aviso(e.message, 'erro'); }
    };
    // 🌐 busca
    const bs = J.internet.cfg(); $('#cf-bs-tipo').value = bs.tipo; $('#cf-bs-chave').value = bs.chave;
    const linkBusca = () => { const b = J.internet.BUSCAS[$('#cf-bs-tipo').value]; $('#cf-bs-link').textContent = b ? '(criar em ' + b.site.replace(/^https:\/\//, '').split('/')[0] + ')' : ''; $('#cf-bs-link').href = b ? b.site : '#'; };
    $('#cf-bs-tipo').onchange = linkBusca; linkBusca();
    $('#cf-bs-salvar').onclick = () => { J.pref.set('busca', { tipo: $('#cf-bs-tipo').value, chave: $('#cf-bs-chave').value.trim() }); J.aviso('💾 Pesquisa salva.', 'ok'); };
    $('#cf-bs-testar').onclick = async () => { $('#cf-bs-msg').textContent = '⏳'; J.pref.set('busca', { tipo: $('#cf-bs-tipo').value, chave: $('#cf-bs-chave').value.trim() }); try { const it = await J.internet.buscar('Súmula 14 STJ honorários valor da causa'); $('#cf-bs-msg').textContent = it ? '✅ Funcionou: ' + it.length + ' resultados.' : 'Escolha o serviço e cole a chave.'; } catch (e) { $('#cf-bs-msg').textContent = '⚠ ' + e.message; } };
    // voz
    $('#cf-motor').value = v.motor; $('#cf-voz').value = v.voz;
    const pintarVoz = () => {
      const nav = $('#cf-motor').value === 'navegador', fr = $('#cf-motor').value === 'francisco';
      $('#cf-vz-gemini').hidden = nav || fr; $('#cf-vz-nav').hidden = !nav; $('#cf-vz-fr').hidden = !fr;
      const nat = J.voz.vozesNaturais();
      $('#cf-voz-nav').innerHTML = nat.map((x) => '<option value="' + J.esc(x.name) + '">' + (/natural|online|neural/i.test(x.name) ? '⭐ ' : '') + J.esc(x.name) + '</option>').join('');
      $('#cf-voz-nav').value = J.voz.cfg().vozNavegador || (nat[0] && nat[0].name) || '';
      $('#cf-sem-nat').textContent = !nat.length ? 'Este aparelho não tem voz em português instalada. Use a do Gemini.' : nat.some((x) => /natural|online|neural/i.test(x.name)) ? '⭐ = voz natural.' : 'Aqui não tem voz ⭐ natural. No PC, abra no navegador Edge para ter o Francisco.';
    };
    const guardarVoz = () => { J.pref.set('voz', { motor: $('#cf-motor').value, voz: $('#cf-voz').value, vozNavegador: $('#cf-voz-nav').value, vozFrancisco: $('#cf-fr-voz').value }); pintarVoz(); };
    { const vf = J.voz.cfg().vozFrancisco; if (![...$('#cf-fr-voz').options].some((o) => o.value === vf)) $('#cf-fr-voz').insertAdjacentHTML('beforeend', '<option>' + J.esc(vf) + '</option>'); $('#cf-fr-voz').value = vf; }
    ['#cf-motor', '#cf-voz', '#cf-voz-nav', '#cf-fr-voz'].forEach((s) => ($(s).onchange = guardarVoz));
    $('#cf-fr-baixar').onclick = async () => { try { const r = await fetch('kits/voz-francisco.py'); if (!r.ok) throw new Error(); J.baixar('voz-francisco.py', await r.blob()); } catch { J.aviso('Não achei o arquivo aqui. Abra o app pelo endereço (não direto do arquivo) e tente de novo.', 'erro'); } };
    $('#cf-fr-ver').onclick = async () => { const m = $('#cf-fr-msg'); m.textContent = '⏳'; try { const j = await J.voz.francisco('/vozes'); const atual = $('#cf-fr-voz').value; $('#cf-fr-voz').innerHTML = j.vozes.map((v) => '<option>' + J.esc(v) + '</option>').join(''); $('#cf-fr-voz').value = j.vozes.includes(atual) ? atual : j.vozes[0]; m.textContent = '✅ O servidor de voz está ligado. ' + j.vozes.length + ' vozes em português.'; guardarVoz(); } catch (e) { m.textContent = '⚠ O servidor de voz não respondeu. Ele está ligado? (python voz-francisco.py)'; } };
    J.on('vozes-navegador', pintarVoz); pintarVoz();
    $('#cf-ouvir').onclick = () => { if (J.voz.falando) return J.voz.parar(); J.voz.falar('Olá! Esta é a voz do seu assistente jurídico. Posso ler resumos, decisões e as respostas da conversa para você.'); };
    J.on('voz', (f) => { $('#cf-ouvir').textContent = f ? '⏹ Parar' : '▶ Ouvir um exemplo'; });
    // perfil
    const pintarTb = () => { const l = J.docx.timbrados(), at = J.pref.get('timbradoAtivo', ''); $('#cf-timbrados').innerHTML = l.length ? l.map((x) => '<div class="linha"><label style="flex:1"><input type="radio" name="cf-tb" value="' + J.esc(x.id) + '"' + (x.id === at ? ' checked' : '') + '> 📄 ' + J.esc(x.nome) + '</label><button class="bt mini" data-tb-teste="' + J.esc(x.id) + '">🧪 Testar</button><button class="bt mini perigo" data-tb-tirar="' + J.esc(x.id) + '">🗑</button></div>').join('') + '<label class="peq"><input type="radio" name="cf-tb" value=""' + (!at ? ' checked' : '') + '> Sem modelo (usar o cabeçalho de texto acima)</label>' : '<p class="peq mut">Nenhum modelo ainda.</p>'; };
    pintarTb();
    $('#cf-tb-importar').onclick = () => $('#cf-tb-arq').click();
    $('#cf-tb-arq').onchange = async (e) => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; try { const t = await J.docx.importarModelo(f); J.aviso('📄 Modelo "' + t.nome + '" guardado. Toque em 🧪 Testar para ver.', 'ok'); pintarTb(); } catch (er) { J.aviso('Não consegui: ' + er.message, 'erro'); } };
    $('#cf-timbrados').onchange = (e) => { if (e.target.name === 'cf-tb') { J.pref.set('timbradoAtivo', e.target.value); J.aviso(e.target.value ? '📄 Esse modelo vai ser usado no Word.' : 'Sem modelo: usa o cabeçalho de texto.', 'ok'); } };
    $('#cf-timbrados').onclick = async (e) => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.tbTirar) { const x = J.docx.timbrados().find((y) => y.id === b.dataset.tbTirar); if (x && confirm('Tirar o modelo "' + x.nome + '"? (o seu arquivo .docx original continua no celular)')) { J.pref.set('timbrados', J.docx.timbrados().filter((y) => y.id !== x.id)); if (J.pref.get('timbradoAtivo', '') === x.id) J.pref.set('timbradoAtivo', ''); pintarTb(); } }
      if (b.dataset.tbTeste) J.docx.baixar('Teste do modelo', '<h1>EXCELENTÍSSIMO SENHOR DOUTOR JUIZ FEDERAL</h1><p>Este é um teste do seu modelo. O texto da peça entra aqui, com o cabeçalho e o rodapé do seu Word.</p><p>Nestes termos, pede deferimento.</p>', { timbrado: b.dataset.tbTeste });
    };
    $('#cf-nome').value = p.nome || ''; $('#cf-oab').value = p.oab || ''; $('#cf-uf').value = p.uf || ''; $('#cf-regras').value = p.regras || ''; $('#cf-cab').value = p.cabecalho || ''; $('#cf-rod').value = p.rodape || '';
    $('#cf-perfil').onclick = () => { J.pref.set('perfil', { nome: $('#cf-nome').value.trim(), oab: $('#cf-oab').value.trim(), uf: $('#cf-uf').value.trim().toUpperCase(), regras: $('#cf-regras').value.trim(), cabecalho: $('#cf-cab').value.trim(), rodape: $('#cf-rod').value.trim() }); J.aviso('💾 Seus dados foram salvos.', 'ok'); };
    if (J.nuvem) J.nuvem.pintar();
    $('#cf-zerar').onclick = async () => {
      if (!confirm('Apagar TODOS os documentos, modelos, ementas, conversas e chaves deste aparelho? Faça um backup antes.')) return;
      for (const l of J.db.LOJAS) await J.db.limpar(l);
      Object.keys(localStorage).filter((k) => k.startsWith('jur:')).forEach((k) => localStorage.removeItem(k));
      location.reload();
    };
  }
  J.registrar({ aba: 'config', montar });
})(window.J);
