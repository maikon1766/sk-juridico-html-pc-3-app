/* =========================================================================
   Assistente Jurídico — 45-clientes.js  (02/12)
   👥 Cadastro de clientes + documentos prontos (procuração, declaração de
   hipossuficiência, contrato de honorários). Cadastrou uma vez → gera o
   documento com os dados preenchidos, abre no ✏️ Editor ou baixa em Word.
   Os dados dos clientes ficam SÓ neste aparelho (banco próprio), com
   exportar/importar para levar a outro aparelho. Os modelos podem ser mudados.
   ========================================================================= */
(function (J) {
  'use strict';
  const $ = (s) => document.querySelector(s);

  // ── banco próprio (não mexe no banco das outras partes nem na nuvem) ──
  let dbp = null;
  function abrirDB() {
    if (dbp) return dbp;
    dbp = new Promise((ok, erro) => { const r = indexedDB.open('sk-juridico-clientes', 1); r.onupgradeneeded = () => { if (!r.result.objectStoreNames.contains('clientes')) r.result.createObjectStore('clientes', { keyPath: 'id' }); }; r.onsuccess = () => ok(r.result); r.onerror = () => erro(r.error); });
    return dbp;
  }
  async function req(modo, fn) { const db = await abrirDB(); return new Promise((ok, erro) => { const t = db.transaction('clientes', modo); const r = fn(t.objectStore('clientes')); t.oncomplete = () => ok(r && r.result); t.onerror = () => erro(t.error); }); }
  const todos = async () => ((await req('readonly', (s) => s.getAll())) || []).sort((a, b) => String(a.nome || '').localeCompare(String(b.nome || ''), 'pt-BR'));
  const guardar = (c) => { c.id = c.id || J.uid(); c.atualizado = Date.now(); return req('readwrite', (s) => s.put(c)).then(() => { try { J.emit('cliente', c); } catch (e) {} return c; }); };
  const apagar = (id) => req('readwrite', (s) => s.delete(id));

  const CAMPOS = [
    ['nome', 'Nome completo', 'cheio'], ['nacionalidade', 'Nacionalidade', '', 'brasileiro(a)'], ['estado_civil', 'Estado civil', ''], ['profissao', 'Profissão', ''],
    ['cpf', 'CPF', ''], ['rg', 'RG (com órgão)', ''], ['nascimento', 'Nascimento', ''], ['nit', 'NIT/PIS (INSS)', ''],
    ['endereco', 'Endereço (rua, nº, bairro)', 'cheio'], ['cidade', 'Cidade/UF', ''], ['cep', 'CEP', ''],
    ['telefone', 'Telefone/WhatsApp', ''], ['email', 'E-mail', ''],
    ['processos', 'Processos (um por linha)', 'texto'], ['obs', 'Observações', 'texto'],
  ];
  const ADV = [['adv_nome', 'Seu nome completo'], ['adv_oab', 'Nº da OAB'], ['adv_uf', 'UF da OAB', 'MG'], ['adv_endereco', 'Endereço do escritório'], ['adv_cidade', 'Cidade (para a data)'], ['adv_email', 'E-mail'], ['adv_telefone', 'Telefone']];

  // ── modelos (podem ser mudados; {{campo}} é trocado pelo dado) ──
  const MODELOS_FABRICA = {
    procuracao: { nome: '📜 Procuração', titulo: 'PROCURAÇÃO AD JUDICIA ET EXTRA', texto:
`OUTORGANTE: {{nome}}, {{nacionalidade}}, {{estado_civil}}, {{profissao}}, inscrito(a) no CPF sob o nº {{cpf}}, portador(a) do RG nº {{rg}}, residente e domiciliado(a) na {{endereco}}, {{cidade}}, CEP {{cep}}.

OUTORGADO: {{adv_nome}}, advogado(a), inscrito(a) na OAB/{{adv_uf}} sob o nº {{adv_oab}}, com escritório na {{adv_endereco}}, e-mail {{adv_email}}.

PODERES: pelo presente instrumento, o(a) outorgante nomeia e constitui seu(sua) bastante procurador(a) o(a) outorgado(a), a quem confere os poderes da cláusula ad judicia et extra, para o foro em geral, em qualquer juízo, instância ou tribunal, podendo propor as ações competentes e defendê-lo(a) nas contrárias, seguindo umas e outras até final decisão, usando os recursos legais e acompanhando-os, e ainda os poderes especiais para receber citação, confessar, reconhecer a procedência do pedido, transigir, desistir, renunciar ao direito sobre o qual se funda a ação, receber, dar quitação, firmar compromisso e assinar declaração de hipossuficiência econômica (art. 105 do CPC), podendo também representá-lo(a) perante o INSS e demais órgãos da administração pública, requerer, juntar e retirar documentos, e substabelecer com ou sem reserva de poderes{{finalidade}}.

{{local_data}}.


______________________________________
{{nome}}` },
    hipossuficiencia: { nome: '🧾 Declaração de hipossuficiência', titulo: 'DECLARAÇÃO DE HIPOSSUFICIÊNCIA ECONÔMICA', texto:
`Eu, {{nome}}, {{nacionalidade}}, {{estado_civil}}, {{profissao}}, inscrito(a) no CPF sob o nº {{cpf}}, residente e domiciliado(a) na {{endereco}}, {{cidade}}, CEP {{cep}}, DECLARO, para os fins dos arts. 98 e 99 do Código de Processo Civil, que não possuo condições de arcar com as custas e despesas processuais e com os honorários advocatícios sem prejuízo do meu próprio sustento e do sustento de minha família, razão pela qual requeiro os benefícios da gratuidade da justiça.

Declaro, ainda, estar ciente de que a falsidade desta declaração pode sujeitar o(a) declarante às sanções civis, administrativas e penais cabíveis.

{{local_data}}.


______________________________________
{{nome}}` },
    contrato: { nome: '🤝 Contrato de honorários', titulo: 'CONTRATO DE PRESTAÇÃO DE SERVIÇOS ADVOCATÍCIOS', texto:
`CONTRATANTE: {{nome}}, {{nacionalidade}}, {{estado_civil}}, {{profissao}}, inscrito(a) no CPF sob o nº {{cpf}}, residente e domiciliado(a) na {{endereco}}, {{cidade}}, CEP {{cep}}, telefone {{telefone}}.

CONTRATADO: {{adv_nome}}, advogado(a), inscrito(a) na OAB/{{adv_uf}} sob o nº {{adv_oab}}, com escritório na {{adv_endereco}}.

CLÁUSULA 1ª – DO OBJETO. O CONTRATADO prestará ao CONTRATANTE os serviços advocatícios relativos a: {{objeto}}.

CLÁUSULA 2ª – DOS HONORÁRIOS. Pelos serviços, o CONTRATANTE pagará ao CONTRATADO: {{honorarios}}. Os honorários de sucumbência pertencem ao CONTRATADO, sem compensação com os aqui contratados (art. 23 da Lei nº 8.906/1994).

CLÁUSULA 3ª – DAS DESPESAS. Custas, taxas e demais despesas do processo correm por conta do CONTRATANTE, salvo concessão da gratuidade da justiça.

CLÁUSULA 4ª – DAS OBRIGAÇÕES DO CONTRATANTE. O CONTRATANTE se obriga a fornecer as informações e os documentos necessários e a manter atualizados o seu endereço e telefone.

CLÁUSULA 5ª – DA RESCISÃO. A revogação do mandato não desobriga o CONTRATANTE do pagamento dos honorários proporcionais ao trabalho realizado.

CLÁUSULA 6ª – DO FORO. Fica eleito o foro da comarca de {{adv_cidade}} para dirimir as questões deste contrato.

{{local_data}}.


______________________________________
{{nome}} — CONTRATANTE


______________________________________
{{adv_nome}} — OAB/{{adv_uf}} {{adv_oab}}` },
  };
  const modelos = () => { const m = J.pref.get('cli:modelos', {}); const out = {}; for (const k of Object.keys(MODELOS_FABRICA)) out[k] = Object.assign({}, MODELOS_FABRICA[k], m[k] || {}); return out; };
  const adv = () => J.pref.get('cli:advogado', { adv_uf: 'MG' });

  function dataExtenso(d) { const m = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro']; return d.getDate() + ' de ' + m[d.getMonth()] + ' de ' + d.getFullYear(); }
  function preencher(texto, c, extra) {
    const a = adv(); const cid = (a.adv_cidade || '').trim();
    const dados = Object.assign({}, a, c, extra, { local_data: (cid ? cid + ', ' : '') + dataExtenso(new Date()) });
    const faltam = new Set();
    const t = texto.replace(/\{\{(\w+)\}\}/g, (_, k) => { const v = dados[k]; if (k === 'finalidade') return v ? ', especialmente para ' + String(v).trim() : ''; if (v == null || String(v).trim() === '') { faltam.add(k); return '__________'; } return String(v).trim(); });
    return { texto: t, faltam: [...faltam] };
  }
  const NOME_CAMPO = Object.fromEntries([...CAMPOS.map((x) => [x[0], x[1]]), ...ADV.map((x) => [x[0], x[1]]), ['objeto', 'Objeto do contrato'], ['honorarios', 'Honorários']]);
  function emHtml(titulo, texto) {
    return '<h1>' + J.esc(titulo) + '</h1>' + texto.split(/\n{2,}/).map((p) => '<p>' + J.esc(p).replace(/\n/g, '<br>') + '</p>').join('');
  }

  // ── tela ──
  let painel, atual = null, lista = [];
  function montar(el) {
    painel = el;
    el.innerHTML =
      '<div class="cartao"><h2>👥 Clientes</h2><p class="peq mut">Cadastre uma vez e gere a procuração, a declaração e o contrato já preenchidos. Os dados ficam só neste aparelho.</p>' +
      '<div class="linha"><input type="search" id="cl-busca" class="cresce" placeholder="🔎 Procurar por nome, CPF ou processo"><button class="bt forte" id="cl-novo">＋ Novo cliente</button></div>' +
      '<div id="cl-lista" style="margin-top:8px"></div></div>' +
      '<div class="cartao" id="cl-ficha" hidden></div>' +
      '<details class="cartao"><summary><b>⚖️ Seus dados de advogado</b> (vão nos documentos)</summary><div id="cl-adv" style="margin-top:8px"></div><button class="bt forte" id="cl-adv-salvar" style="margin-top:8px">💾 Guardar meus dados</button></details>' +
      '<details class="cartao"><summary><b>📐 Mudar os modelos</b></summary><p class="peq mut">Use {{nome}}, {{cpf}}, {{endereco}}… onde entra o dado do cliente. “Voltar ao original” desfaz.</p><select id="cl-mod-qual" style="width:100%"></select><textarea id="cl-mod-txt" style="min-height:260px;margin-top:6px"></textarea><div class="linha" style="margin-top:6px"><button class="bt forte" id="cl-mod-salvar">💾 Guardar modelo</button><button class="bt" id="cl-mod-orig">↩ Voltar ao original</button></div></details>' +
      '<div class="cartao"><h2>💾 Levar para outro aparelho</h2><div class="linha"><button class="bt" id="cl-exportar">⬇ Exportar clientes</button><label class="bt">📥 Importar<input type="file" id="cl-importar" accept=".json,application/json" hidden></label></div><p class="peq mut">O arquivo tem CPF e endereço dos clientes: guarde em lugar seguro.</p></div>';
    $('#cl-adv').innerHTML = ADV.map(([k, n, ph]) => '<label class="peq" style="display:block;margin-top:6px">' + n + '<input type="text" id="cl-' + k + '" placeholder="' + (ph || '') + '"></label>').join('');
    const a = adv(); ADV.forEach(([k]) => { $('#cl-' + k).value = a[k] || ''; });
    $('#cl-adv-salvar').onclick = () => { const o = {}; ADV.forEach(([k]) => { o[k] = $('#cl-' + k).value.trim(); }); J.pref.set('cli:advogado', o); J.aviso('💾 Seus dados foram guardados.', 'ok'); };
    $('#cl-busca').oninput = pintarLista;
    $('#cl-novo').onclick = () => abrirFicha({});
    $('#cl-lista').onclick = async (e) => { const b = e.target.closest('[data-id]'); if (!b) return; const c = lista.find((x) => x.id === b.dataset.id); if (c) abrirFicha(c); };
    ligarModelos();
    $('#cl-exportar').onclick = async () => { const l = await todos(); if (!l.length) return J.aviso('Nenhum cliente para exportar.'); J.baixar('clientes-' + J.data().replace(/\//g, '-') + '.json', JSON.stringify({ app: 'sk-clientes', versao: 1, clientes: l }, null, 1), 'application/json'); };
    $('#cl-importar').onchange = async (e) => {
      const f = e.target.files[0]; e.target.value = ''; if (!f) return;
      try { const d = JSON.parse(await f.text()); const l = Array.isArray(d) ? d : d.clientes || []; let n = 0; for (const c of l) { if (c && c.nome) { await guardar(c); n++; } } J.aviso('📥 ' + n + ' cliente(s) importado(s).', 'ok'); carregar(); }
      catch (err) { J.aviso('Não consegui ler o arquivo: ' + err.message, 'erro'); }
    };
    carregar();
  }
  async function carregar() { try { lista = await todos(); } catch (e) { lista = []; J.aviso('Não consegui abrir o cadastro: ' + e.message, 'erro'); } pintarLista(); }
  function pintarLista() {
    const q = ($('#cl-busca').value || '').toLowerCase().trim();
    const l = lista.filter((c) => !q || [c.nome, c.cpf, c.processos, c.telefone].join(' ').toLowerCase().includes(q));
    $('#cl-lista').innerHTML = l.length ? l.map((c) => '<button class="item" data-id="' + J.esc(c.id) + '" style="width:100%;text-align:left;display:block;margin:4px 0;padding:10px;border:1px solid var(--linha);border-radius:10px;background:var(--papel);color:inherit;font:inherit"><b>' + J.esc(c.nome || '(sem nome)') + (c.confirmar ? ' <span style="color:#b45309;font-weight:400">⚠ conferir (criado pelo robô)</span>' : '') + '</b><span class="peq mut" style="display:block">' + J.esc([c.cpf, c.telefone, (c.processos || '').split('\n')[0]].filter(Boolean).join(' · ')) + '</span></button>').join('')
      : '<p class="peq mut">' + (lista.length ? 'Nenhum cliente com essa busca.' : 'Nenhum cliente ainda. Toque em ＋ Novo cliente.') + '</p>';
  }
  function abrirFicha(c) {
    atual = Object.assign({}, c);
    const f = $('#cl-ficha'); f.hidden = false;
    const M = modelos();
    f.innerHTML = '<h2>' + (c.id ? '✏️ ' + J.esc(c.nome || 'Cliente') : '＋ Novo cliente') + '</h2>' +
      CAMPOS.map(([k, n, tipo, ph]) => '<label class="peq" style="display:block;margin-top:6px">' + n + (tipo === 'texto' ? '<textarea id="cf-' + k + '" style="min-height:70px"></textarea>' : '<input type="text" id="cf-' + k + '" placeholder="' + (ph || '') + '">') + '</label>').join('') +
      '<div class="linha" style="margin-top:10px"><button class="bt forte" id="cf-salvar">💾 Salvar</button><button class="bt" id="cf-fechar">Fechar</button>' + (c.id ? '<button class="bt" id="cf-apagar">🗑 Apagar</button>' : '') + '</div>' +
      '<h3 style="margin-top:16px">📄 Documentos deste cliente</h3>' +
      '<label class="peq" style="display:block">Para quê (opcional, vai na procuração)<input type="text" id="cf-finalidade" placeholder="ex.: propor ação previdenciária contra o INSS"></label>' +
      '<label class="peq" style="display:block;margin-top:6px">Objeto do contrato<input type="text" id="cf-objeto" placeholder="ex.: ação de concessão de aposentadoria por incapacidade permanente"></label>' +
      '<label class="peq" style="display:block;margin-top:6px">Honorários<input type="text" id="cf-honorarios" placeholder="ex.: 30% do proveito econômico, pagos ao final"></label>' +
      Object.keys(M).map((k) => '<div class="linha" style="margin-top:8px"><b class="cresce">' + M[k].nome + '</b><button class="bt" data-doc="' + k + '" data-modo="editor">✍️ Abrir no Editor</button><button class="bt ouro" data-doc="' + k + '" data-modo="word">⬇ Word</button></div>').join('') +
      '<p class="peq mut" id="cf-falta"></p>';
    CAMPOS.forEach(([k]) => { $('#cf-' + k).value = atual[k] || ''; });
    ['finalidade', 'objeto', 'honorarios'].forEach((k) => { $('#cf-' + k).value = atual['doc_' + k] || ''; });
    $('#cf-salvar').onclick = salvarFicha;
    $('#cf-fechar').onclick = () => { f.hidden = true; atual = null; };
    if (c.id) $('#cf-apagar').onclick = async (e) => { const b = e.target; if (!b.dataset.certeza) { b.dataset.certeza = '1'; b.textContent = 'Certeza? Toque de novo'; setTimeout(() => { if (b.isConnected) { delete b.dataset.certeza; b.textContent = '🗑 Apagar'; } }, 3000); return; } await apagar(c.id); try { J.emit('cliente-apagado', c); } catch (e) {} f.hidden = true; J.aviso('Cliente apagado.'); carregar(); };
    f.onclick = (e) => { const b = e.target.closest('[data-doc]'); if (b) gerarDoc(b.dataset.doc, b.dataset.modo); };
    f.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function lerFicha() { CAMPOS.forEach(([k]) => { atual[k] = $('#cf-' + k).value.trim(); }); ['finalidade', 'objeto', 'honorarios'].forEach((k) => { atual['doc_' + k] = $('#cf-' + k).value.trim(); }); return atual; }
  async function salvarFicha() {
    lerFicha(); if (!atual.nome) return J.aviso('Escreva pelo menos o nome.', 'erro');
    if (!atual.nacionalidade) atual.nacionalidade = 'brasileiro(a)'; atual.confirmar = false;
    atual = await guardar(atual); J.aviso('💾 Cliente salvo.', 'ok'); await carregar(); abrirFicha(atual);
  }
  async function gerarDoc(k, modo) {
    lerFicha(); if (!atual.nome) return J.aviso('Escreva o nome do cliente primeiro.', 'erro');
    if (atual.id) { try { await guardar(atual); } catch (e) {} }
    const m = modelos()[k];
    const r = preencher(m.texto, atual, { finalidade: atual.doc_finalidade, objeto: atual.doc_objeto, honorarios: atual.doc_honorarios });
    $('#cf-falta').textContent = r.faltam.length ? '⚠️ Ficou em branco (__________): ' + r.faltam.map((x) => NOME_CAMPO[x] || x).join(', ') + '.' : '✔ Tudo preenchido.';
    const titulo = m.titulo + ' — ' + atual.nome;
    const html = emHtml(m.titulo, r.texto);
    if (modo === 'word') return J.docx.baixar(titulo, html, { recuo: false });
    J.editor.abrir({ titulo, html }); J.abrirAba('editor'); J.aviso('✍️ Aberto no Editor: confira e salve ou baixe em Word.', 'ok');
  }
  function ligarModelos() {
    const sel = $('#cl-mod-qual'), ta = $('#cl-mod-txt');
    const pintar = () => { const M = modelos(); const v = sel.value || 'procuracao'; const mud = J.pref.get('cli:modelos', {}); sel.innerHTML = Object.keys(M).map((k) => '<option value="' + k + '">' + M[k].nome + (mud[k] ? '  ✏️ mudado' : '') + '</option>').join(''); sel.value = v; ta.value = M[v].texto; };
    sel.onchange = pintar; pintar();
    $('#cl-mod-salvar').onclick = () => { const m = J.pref.get('cli:modelos', {}); const k = sel.value; if (ta.value.trim() === MODELOS_FABRICA[k].texto.trim()) delete m[k]; else m[k] = { texto: ta.value }; J.pref.set('cli:modelos', m); pintar(); J.aviso('💾 Modelo guardado.', 'ok'); };
    $('#cl-mod-orig').onclick = () => { const m = J.pref.get('cli:modelos', {}); delete m[sel.value]; J.pref.set('cli:modelos', m); pintar(); J.aviso('↩ Voltou ao original.', 'ok'); };
  }
  J.clientes = { todos, guardar, apagar, abrir: () => J.abrirAba('clientes') };
  J.registrar({ aba: 'clientes', montar });
})(window.J);
