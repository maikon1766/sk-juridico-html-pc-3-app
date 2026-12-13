/* AI Studio — juridico-motor.js (gerado da Oficina SK; + regras regex): o motor do processo da Oficina SK (ler PDF/Word + separar peças, limpar, datar, ordenar).
   Mesmo código da Oficina, com um "OF" mínimo. */
window.OF = window.OF || {};
(function (OF) {
  OF.esc = OF.esc || ((s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])));
  OF.pausa = OF.pausa || (() => new Promise((r) => setTimeout(r, 0)));
  const carregados = {};
  OF.script = OF.script || ((url) => carregados[url] || (carregados[url] = new Promise((ok, erro) => { const s = document.createElement('script'); s.src = url; s.onload = ok; s.onerror = () => { delete carregados[url]; erro(new Error('Sem internet para baixar uma peça')); }; document.head.appendChild(s); })));
})(window.OF);
/* =========================================================================
   Oficina SK — 10-ler-arquivos.js
   Lê PDF, Word (.docx), .txt/.md/.html e devolve as PÁGINAS com o texto.
   OF.lerArquivos(files) -> [{ arq, n, texto }]
   ========================================================================= */
(function () {
  'use strict';
  const PDFJS = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/';
  const JSZIP = 'https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js';
  let pdfjs = null;
  async function lerPdf(f, aviso) {
    if (!pdfjs) { pdfjs = await import(PDFJS + 'pdf.min.mjs'); pdfjs.GlobalWorkerOptions.workerSrc = PDFJS + 'pdf.worker.min.mjs'; }
    const doc = await pdfjs.getDocument({ data: new Uint8Array(await f.arrayBuffer()) }).promise;
    const pags = [];
    for (let i = 1; i <= doc.numPages; i++) {
      const pg = await doc.getPage(i); const tc = await pg.getTextContent();
      let t = ''; for (const it of tc.items) { t += it.str; if (it.hasEOL) t += '\n'; }
      pags.push({ arq: f.name, n: i, texto: t });
      if (i % 10 === 0) { aviso && aviso('📄 ' + f.name + ': página ' + i + ' de ' + doc.numPages); await OF.pausa(); }
    }
    return pags;
  }
  async function lerDocx(f) {
    await OF.script(JSZIP);
    const z = await JSZip.loadAsync(f); let x = await z.file('word/document.xml').async('string');
    x = x.replace(/<\/w:p>/g, '\n').replace(/<w:tab\/>/g, '\t').replace(/<[^>]+>/g, '');
    const d = document.createElement('textarea'); d.innerHTML = x;
    return [{ arq: f.name, n: 1, texto: d.value }];
  }
  OF.lerArquivos = async (files, aviso) => {
    const out = [];
    for (const f of files) {
      if (/\.pdf$/i.test(f.name)) out.push(...await lerPdf(f, aviso));
      else if (/\.docx$/i.test(f.name)) out.push(...await lerDocx(f));
      else if (/\.html?$/i.test(f.name)) { const d = new DOMParser().parseFromString(await f.text(), 'text/html'); out.push({ arq: f.name, n: 1, texto: d.body ? d.body.innerText || d.body.textContent : '' }); }
      else out.push({ arq: f.name, n: 1, texto: await f.text() });
      aviso && aviso('✅ lido: ' + f.name);
    }
    return out;
  };
})();
/* =========================================================================
   Oficina SK — 20-processo-motor.js   (o "montar.py" do processo, em JS)
   Só lógica, sem tela. Roda igual no celular e no PC.
   OF.processo.organizar(paginas, filtros) -> { pecas, cnj, saiu, semTexto }
   OF.processo.paraIA / textoLimpo / paginaHtml -> textos para baixar
   Regra de ouro: só tira o que é do SISTEMA (rodapé, assinatura, link…).
   O texto do processo nunca é cortado. Tudo o que sai vai para "saiu".
   ========================================================================= */
(function () {
  'use strict';
  const RE_NUM = /Num\.\s*(\d{3,})\s*-\s*P[áa]g\.\s*(\d+)/;
  const RE_EVT = /Evento\s+(\d+),\s*([A-Z0-9_]+),\s*P[áa]gina\s*(\d+)/i;
  const RE_ASS = /[Aa]ssinado eletronicamente por:?\s*([^\n\r]{3,80}?)\s*[-–,]\s*(?:em\s*)?(\d{2}\/\d{2}\/\d{4})/;
  const RE_ASS2 = /[Dd]ocumento assinado eletronicamente por\s+([^,\n]{3,80}),[^\n]{0,120}?(\d{2}\/\d{2}\/\d{4})/;
  const RE_NDOC = /N[úu]mero do documento:\s*(\d{12,})/;
  const INICIO = /^\s*(EXCELENT|SENTEN|DECIS|DESPACHO|CERTID|AC[ÓO]RD|ATO ORDINAT)/i;

  // Cada filtro tem nome — dá para ligar/desligar na tela
  const LIXO = {
    rodape: [/^\s*Num\.\s*\d{3,}\s*-\s*P[áa]g\.\s*\d+\s*$/i, /^\s*N[úu]mero do documento:\s*\d+\s*$/i, /^\s*Evento\s+\d+,\s*[A-Z0-9_]+,\s*P[áa]gina\s*\d+\s*$/i, /^\s*Este documento foi gerado pelo usu[áa]rio.{0,120}$/i, /^\s*Identificador:? ?\w{0,40}$/i],
    assinatura: [/^\s*Assinado eletronicamente por:.{0,120}$/i, /^\s*Documento assinado eletronicamente por .{0,300}$/i, /^\s*A autenticidade (do|deste) documento pode ser conferida.{0,200}$/i],
    links: [/^\s*https?:\/\/\S+\s*$/i],
    paginas: [/^\s*P[áa]gina\s+\d+\s+de\s+\d+\s*$/i, /^\s*\d{1,4}\s*$/, /^\s*[- _.]{3,}\s*$/]
  };
  const TIPOS = [
    ['Sentença', /\bSENTEN[ÇC]A\b/i], ['Acórdão', /\bAC[ÓO]RD[ÃA]O\b|\bEMENTA\b/i], ['Decisão', /\bDECIS[ÃA]O\b/i], ['Despacho', /\bDESPACHO\b/i],
    ['Ato ordinatório', /ATO ORDINAT/i], ['Certidão', /\bCERTID[ÃA]O\b|\bCERTIFICO\b/i], ['Laudo pericial', /\bLAUDO\b|\bPER[IÍ]CIA\b|\bQUESITOS\b/i],
    ['Embargos de declaração', /EMBARGOS DE DECLARA/i], ['Recurso', /RECURSO INOMINADO|\bAPELA[ÇC][ÃA]O\b|AGRAVO|RECURSO ESPECIAL/i],
    ['Contrarrazões', /CONTRARRAZ/i], ['Contestação', /\bCONTESTA[ÇC][ÃA]O\b/i], ['Réplica/Impugnação', /\bR[ÉE]PLICA\b|IMPUGNA[ÇC][ÃA]O [ÀA] CONTESTA/i],
    ['Petição inicial', /EXCELENT[ÍI]SSIM[OA][\s\S]{0,400}(prop(or|õe)|ajuiza|ingressar com|vem[\s\S]{0,40}presen[çc]a)/i], ['Petição', /EXCELENT[ÍI]SSIM[OA]|\bvem\b[\s\S]{0,60}\brequerer\b/i],
    ['Mandado/Intimação', /\bMANDADO\b|\bINTIMA[ÇC][ÃA]O\b|\bCITA[ÇC][ÃA]O\b/i], ['Procuração', /\bPROCURA[ÇC][ÃA]O\b|\bOUTORGANTE\b/i],
    ['CNIS/INSS', /\bCNIS\b|CADASTRO NACIONAL DE INFORMA|\bPPP\b|PERFIL PROFISSIOGR/i], ['Documento pessoal/comprovante', /\bCPF\b[\s\S]{0,30}\bRG\b|COMPROVANTE/i]];
  const FIM = /(Ante o exposto|Diante do exposto|Pelo exposto|Isto posto|Isso posto|Posto isso|DISPOSITIVO|Por todo o exposto|Ante o acima|Em face do exposto|ACORDA[MN]?\b)/gi;
  const MESES = 'janeiro fevereiro março abril maio junho julho agosto setembro outubro novembro dezembro'.split(' ');

  const dataBr = (s) => { const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(s || ''); if (!m) return null; const d = new Date(+m[3], +m[2] - 1, +m[1]); return isNaN(d) ? null : d; };
  const fd = (d) => d ? String(d.getDate()).padStart(2, '0') + '/' + String(d.getMonth() + 1).padStart(2, '0') + '/' + d.getFullYear() : 'sem data';
  const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  function trecho(tipo, t) {
    if (['Sentença', 'Decisão', 'Acórdão', 'Despacho', 'Ato ordinatório'].includes(tipo)) {
      const ms = [...t.matchAll(FIM)]; if (ms.length) { const i = ms[ms.length - 1].index; return t.slice(i, i + 900); }
      if (tipo === 'Despacho' || tipo === 'Ato ordinatório') return t.slice(0, 600);
      const m = /\b(JULGO|DEFIRO|INDEFIRO|DETERMINO|HOMOLOGO|CONDENO|NEGO PROVIMENTO|DOU PROVIMENTO)\b/.exec(t);
      return m ? t.slice(m.index, m.index + 700) : t.slice(-700);
    }
    if (tipo === 'Laudo pericial') { const m = /CONCLUS[ÃA]O|RESPOSTAS? AOS QUESITOS/i.exec(t); return m ? t.slice(m.index, m.index + 900) : ''; }
    if (['Petição inicial', 'Petição', 'Contestação', 'Recurso', 'Embargos de declaração', 'Contrarrazões', 'Réplica/Impugnação'].includes(tipo)) {
      const ms = [...t.matchAll(/(DOS PEDIDOS|DO PEDIDO|DOS REQUERIMENTOS|Ante o exposto|Diante do exposto|requer\b)/gi)];
      if (ms.length) { const i = ms[ms.length - 1].index; return t.slice(i, i + 700); }
    }
    return '';
  }

  function organizar(paginas, f) {
    f = Object.assign({ rodape: true, assinatura: true, links: true, paginas: true, repetidos: true, juntar: true, frases: [] }, f || {});
    const semTexto = paginas.filter((p) => (p.texto || '').trim().length < 20);
    // 1) separar as peças
    const docs = [];
    for (const p of paginas) {
      const t = p.texto || '', m = RE_NUM.exec(t), e = RE_EVT.exec(t);
      const chave = m ? p.arq + '|num|' + m[1] : e ? p.arq + '|evt|' + e[1] + e[2] : null;
      const ult = docs[docs.length - 1];
      if (ult && chave && ult.chave === chave) ult.pags.push(p);
      else if (ult && !chave && ult.chave === null && ult.pags[ult.pags.length - 1].arq === p.arq && !INICIO.test(t)) ult.pags.push(p);
      else docs.push({ chave, pags: [p] });
    }
    // 2) cabeçalhos/rodapés que se repetem em muitas páginas
    const conta = new Map();
    for (const p of paginas) new Set((p.texto || '').split('\n').map((x) => x.trim()).filter((x) => x.length > 5 && x.length <= 120)).forEach((l) => conta.set(l, (conta.get(l) || 0) + 1));
    const repet = new Set(); if (f.repetidos && paginas.length >= 5) conta.forEach((n, l) => { if (n >= Math.max(3, paginas.length * 0.4)) repet.add(l); });
    const regras = [].concat(f.rodape ? LIXO.rodape : [], f.assinatura ? LIXO.assinatura : [], f.links ? LIXO.links : [], f.paginas ? LIXO.paginas : []);
    const saiu = [];
    const frases = (f.frases || []).map((x) => x.trim()).filter((x) => x.length >= 3).map((x) => new RegExp(escRe(x), 'gi'));
    (f.regex || []).forEach((x) => { try { if (x && x.trim()) frases.push(new RegExp(x.trim(), 'gim')); } catch (e) { saiu.push('[regex inválido] ' + x); } });
    function limpar(t) {
      const linhas = [];
      for (let l of t.split('\n')) {
        const s = l.trim();
        if (regras.some((r) => r.test(s)) || repet.has(s)) { if (s) saiu.push(s); continue; }
        for (const r of frases) l = l.replace(r, (x) => { saiu.push('[frase] ' + x); return ''; });   // tira SÓ a frase, nunca a linha toda
        if (frases.length && !l.trim() && s) continue;
        linhas.push(l.replace(/\s+$/, ''));
      }
      t = linhas.join('\n');
      if (f.juntar) { t = t.replace(/(\w)-\n(\w)/g, '$1$2').replace(/([^.:;!?)\]\n])\n(?=[a-zà-ú(])/g, '$1 '); }
      return t.replace(/[ \t]{2,}/g, ' ').replace(/\n{3,}/g, '\n\n').trim();
    }
    // 3) tipo, data, quem assinou, trecho
    let cnj = null;
    const pecas = docs.map((d, i) => {
      const bruto = d.pags.map((p) => p.texto || '').join('\n');
      if (!cnj) { const m = /\b\d{7}-\d{2}\.\d{4}\.\d\.\d{2}\.\d{4}\b/.exec(bruto); if (m) cnj = m[0]; }
      const texto = limpar(bruto), cab = texto.slice(0, 1500);
      const achou = TIPOS.map(([n, r], k) => { const m = r.exec(cab); return m ? [m.index, k, n] : null; }).filter(Boolean).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
      const tipo = achou.length ? achou[0][2] : 'Outro';
      const a = RE_ASS.exec(bruto) || RE_ASS2.exec(bruto);
      let quem = a ? a[1].trim() : '', data = a ? dataBr(a[2]) : null;
      if (!data) { const n = RE_NDOC.exec(bruto); if (n) { const s = n[1]; const dd = new Date(2000 + +s.slice(0, 2), +s.slice(2, 4) - 1, +s.slice(4, 6)); if (!isNaN(dd) && +s.slice(2, 4) >= 1 && +s.slice(2, 4) <= 12) data = dd; } }
      if (!data) { const m = /Data d[oa] (?:julgamento|sess[ãa]o|publica[çc][ãa]o)[^\d]{0,20}(\d{2}\/\d{2}\/\d{4})/i.exec(texto); if (m) data = dataBr(m[1]); }
      if (!data) { const m = /(\d{1,2}) de (janeiro|fevereiro|março|abril|maio|junho|julho|agosto|setembro|outubro|novembro|dezembro) de (\d{4})/i.exec(texto.slice(-1500)); if (m) data = new Date(+m[3], MESES.indexOf(m[2].toLowerCase()), +m[1]); }
      const p0 = d.pags[0], p1 = d.pags[d.pags.length - 1];
      return { i, tipo, data, quem, onde: p0.arq + ' p.' + p0.n + (d.pags.length > 1 ? '–' + p1.n : ''), texto, trecho: trecho(tipo, texto).trim() };
    });
    pecas.sort((x, y) => ((x.data ? x.data.getTime() : 9e15) - (y.data ? y.data.getTime() : 9e15)) || x.i - y.i);
    return { pecas, cnj, saiu: [...new Set(saiu)], semTexto, paginas: paginas.length };
  }

  const titulo = (r, nome) => 'Processo ' + (r.cnj || nome || '');
  function paraIA(r, nome, tipos) {
    const ps = r.pecas.filter((p) => !tipos || tipos.includes(p.tipo));
    const L = ['# ' + titulo(r, nome) + ' — índice cronológico', '', 'Feito sem IA na Oficina SK. Os trechos são COPIADOS do processo (não são resumo). Para a IA: resuma usando só este material e cite a página entre colchetes.', '', '| Data | Peça | Onde |', '|---|---|---|'];
    ps.forEach((p) => L.push('| ' + fd(p.data) + ' | ' + p.tipo + ' | ' + p.onde + ' |'));
    L.push('');
    ps.forEach((p) => { if (p.trecho) L.push('## ' + fd(p.data) + ' — ' + p.tipo + ' [' + p.onde + ']', p.trecho, ''); });
    return L.join('\n');
  }
  const textoLimpo = (r, tipos) => r.pecas.filter((p) => !tipos || tipos.includes(p.tipo)).map((p) => '==== ' + fd(p.data) + ' — ' + p.tipo + ' — ' + p.onde + ' ====\n' + p.texto).join('\n\n');
  function paginaHtml(r, nome, tipos) {
    const e = OF.esc, ps = r.pecas.filter((p) => !tipos || tipos.includes(p.tipo));
    return '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + e(titulo(r, nome)) + '</title>' +
      '<style>html,body{overscroll-behavior-y:none}body{font:15px/1.5 system-ui;max-width:820px;margin:0 auto;padding:12px 16px 40px;background:#f6f7f9;color:#1d2330}@media(prefers-color-scheme:dark){body{background:#0f141b;color:#e6edf3}details{background:#18202b!important}.tr{background:#1f2a1f!important}}details{background:#fff;border:1px solid #ccd;border-radius:10px;margin:8px 0;padding:8px 10px}pre{white-space:pre-wrap;overflow-wrap:anywhere;font:13px/1.5 system-ui}.tr{background:#eef8ee;border-radius:8px;padding:8px;white-space:pre-wrap}input{width:100%;padding:9px;border-radius:8px;border:1px solid #ccd;font-size:15px}</style>' +
      '<h1 style="font-size:19px">📂 ' + e(titulo(r, nome)) + '</h1><p>' + ps.length + ' peça(s) em ordem cronológica</p><input id="q" placeholder="🔍 Procurar no processo">' +
      ps.map((p) => '<details><summary><b>' + fd(p.data) + '</b> · ' + e(p.tipo) + ' <small>' + e(p.onde) + '</small></summary>' + (p.trecho ? '<div class="tr"><b>Trecho decisivo (copiado):</b>\n' + e(p.trecho) + '</div>' : '') + '<pre>' + e(p.texto) + '</pre></details>').join('') +
      '<script>q.oninput=function(){var v=q.value.toLowerCase();document.querySelectorAll("details").forEach(function(d){var t=d.textContent.toLowerCase();d.style.display=!v||t.indexOf(v)>=0?"":"none";if(v&&t.indexOf(v)>=0)d.open=true})}<\/script>';
  }
  OF.processo = { organizar, paraIA, textoLimpo, paginaHtml, fd, TIPOS: TIPOS.map((t) => t[0]).concat('Outro') };
})();
