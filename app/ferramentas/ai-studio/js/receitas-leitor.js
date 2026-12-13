/* =========================================================================
   receitas-leitor.js (13/12-A) · 📜 lê receita de QUALQUER jeito que a IA mandar
   Aceita: o .json do AI Studio · JSON "torto" da Monica/Claude (com ```json,
   comentários, vírgula sobrando, aspas curvas, {"receitas":[…]}, "script"/
   "codigo"/"content" no lugar de "code") · texto com vários ```python ··· ```
   · arquivo .py / .sh / .js / .bat / .ps1 / .txt / .md solto.
   SKReceitasLer(texto, nomeDoArquivo) → [{ nome, tipo, code, desc }]
   SKReceitasJuntar(listaVelha, novas) → { lista, novas: n, repetidas: n }
   ========================================================================= */
(function (G) {
  'use strict';
  const EXT = { py: 'py', sh: 'sh', bash: 'sh', js: 'js', mjs: 'js', cjs: 'js', bat: 'bat', cmd: 'bat', ps1: 'ps1' };
  const LANG = [[/^(python|py|python3)$/i, 'py'], [/^(bash|sh|shell|zsh|termux)$/i, 'sh'], [/^(js|javascript|node|nodejs|mjs|cjs)$/i, 'js'], [/^(bat|batch|cmd)$/i, 'bat'], [/^(powershell|ps1|ps|pwsh)$/i, 'ps1']];
  function tipo(lang, code, nome) {
    const e = (/\.([a-z0-9]+)$/i.exec(nome || '') || [])[1]; if (e && EXT[e.toLowerCase()]) return EXT[e.toLowerCase()];
    for (const [r, t] of LANG) if (r.test(String(lang || '').trim())) return t;
    const c = String(code || '');
    if (/^\s*#!.*python/.test(c) || /^\s*(import |from \w+ import |def \w+\(|print\()/m.test(c)) return 'py';
    if (/^\s*#!.*(ba)?sh/.test(c) || /^\s*(pkg |apt |cd |echo |ls |mkdir )/m.test(c)) return 'sh';
    if (/^\s*@echo off/im.test(c)) return 'bat';
    if (/\brequire\(|console\.log|const \w+ =/.test(c)) return 'js';
    return 'py';
  }
  function nomeDe(code, sug) {
    const m = /^\s*(?:\/\/|#|::|rem|<!--|\/\*|--)\s*(?:arquivo|file|nome)\s*:\s*([^\s*>]+)/im.exec(code || '');
    if (m) return m[1].split(/[\\/]/).pop().replace(/\.[a-z0-9]{1,4}$/i, '').replace(/_/g, ' ');
    const d = /^\s*(?:"""|''')\s*([^\n"']{3,70})/.exec(code || '') || /^\s*#(?!!)\s*([^\n=\-#][^\n]{2,70})/m.exec(code || '');
    if (d) return d[1].trim();
    return sug || 'Receita';
  }
  // JSON "torto" → JSON certo
  function consertaJSON(t) {
    let s = String(t).replace(/^﻿/, '').replace(/[“”„]/g, '"').replace(/[‘’]/g, "'");
    const f = /```(?:json|javascript|js)?\s*\n([\s\S]*?)```/i.exec(s); if (f) s = f[1];
    const a = s.search(/[\[{]/); if (a > 0) s = s.slice(a);
    const fim = Math.max(s.lastIndexOf(']'), s.lastIndexOf('}')); if (fim > 0) s = s.slice(0, fim + 1);
    try { return JSON.parse(s); } catch (e) {}
    // tira comentários fora de strings e vírgula sobrando
    let o = '', q = false, i = 0;
    while (i < s.length) {
      const c = s[i];
      if (q) { o += c; if (c === '\\') { o += s[i + 1] || ''; i += 2; continue; } if (c === '"') q = false; if (c === '\n') o = o.slice(0, -1) + '\\n'; i++; continue; }
      if (c === '"') { q = true; o += c; i++; continue; }
      if (c === '/' && s[i + 1] === '/') { while (i < s.length && s[i] !== '\n') i++; continue; }
      if (c === '/' && s[i + 1] === '*') { const e = s.indexOf('*/', i + 2); i = e < 0 ? s.length : e + 2; continue; }
      o += c; i++;
    }
    o = o.replace(/,\s*([\]}])/g, '$1');
    return JSON.parse(o);
  }
  const CAMPOS_CODE = ['code', 'codigo', 'código', 'script', 'conteudo', 'conteúdo', 'content', 'source', 'fonte', 'py', 'python', 'texto'];
  const CAMPOS_NOME = ['nome', 'name', 'titulo', 'título', 'title', 'id', 'arquivo', 'file', 'filename'];
  function deObjeto(o) {
    if (!o || typeof o !== 'object') return null;
    let code = null; for (const k of CAMPOS_CODE) if (typeof o[k] === 'string' && o[k].trim()) { code = o[k]; break; }
    if (code == null && Array.isArray(o.linhas)) code = o.linhas.join('\n');
    if (code == null) return null;
    let nome = ''; for (const k of CAMPOS_NOME) if (typeof o[k] === 'string' && o[k].trim()) { nome = o[k]; break; }
    const arq = o.arquivo || o.file || o.filename || '';
    nome = String(nome).replace(/^pr-/, '').replace(/\.[a-z0-9]{1,4}$/i, '').replace(/_/g, ' ').trim() || nomeDe(code);
    return { nome, tipo: (o.tipo && /^(py|sh|js|bat|ps1)$/.test(o.tipo)) ? o.tipo : tipo(o.linguagem || o.lang || o.language, code, arq), code: String(code).replace(/\r\n?/g, '\n'), desc: String(o.desc || o.descricao || o.descrição || o.description || '').slice(0, 300) };
  }
  function deJSON(j) {
    const out = [];
    const anda = (x) => {
      if (Array.isArray(x)) return x.forEach(anda);
      if (!x || typeof x !== 'object') return;
      const r = deObjeto(x); if (r) return out.push(r);
      // {"receitas":[…]} ou {"nome.py":"código", …}
      let achou = false;
      for (const [k, v] of Object.entries(x)) {
        if (v && typeof v === 'object') { achou = true; anda(v); }
        else if (typeof v === 'string' && /\.(py|sh|js|bat|ps1)$/i.test(k) && v.includes('\n')) { achou = true; out.push({ nome: k.replace(/\.[a-z0-9]+$/i, '').replace(/_/g, ' '), tipo: tipo('', v, k), code: v, desc: '' }); }
      }
      return achou;
    };
    anda(j);
    return out;
  }
  function deBlocos(t) {
    const out = []; const re = /```([\w+\-]*)[^\n]*\n([\s\S]*?)```/g; let m;
    while ((m = re.exec(t))) {
      const lang = m[1] || '', code = m[2].replace(/\s+$/, '');
      if (!code.trim() || /^(json|html|css|md|markdown|text|txt)$/i.test(lang)) continue;
      // nome: "# arquivo:" ou o título logo antes do bloco (## Nome / **Nome**)
      const antes = t.slice(Math.max(0, m.index - 300), m.index).split('\n').map((l) => l.trim()).filter(Boolean).pop() || '';
      const titulo = (/^(?:#{1,4}\s*|\*\*|\d+[.)]\s*)(.{3,70}?)(?:\*\*|:)?$/.exec(antes) || [])[1];
      out.push({ nome: nomeDe(code, titulo ? titulo.replace(/[*`#]/g, '').trim() : ''), tipo: tipo(lang, code), code, desc: '' });
    }
    return out;
  }
  function ler(texto, nomeArq) {
    const t = String(texto || ''), n = String(nomeArq || '');
    const e = (/\.([a-z0-9]+)$/i.exec(n) || [])[1] || '';
    if (EXT[e.toLowerCase()]) return [{ nome: nomeDe(t, n.replace(/\.[^.]+$/, '').replace(/_/g, ' ')), tipo: EXT[e.toLowerCase()], code: t.replace(/\r\n?/g, '\n'), desc: '' }];
    if (/^\s*[\[{]/.test(t) || /\.json$/i.test(n) || /```json/i.test(t)) { try { const r = deJSON(consertaJSON(t)); if (r.length) return r; } catch (er) { if (/\.json$/i.test(n) && !/```/.test(t)) throw new Error('o JSON está quebrado (' + er.message + ')'); } }
    const b = deBlocos(t); if (b.length) return b;
    if (/^\s*(import |from \w+ import |#!|def |@echo off)/m.test(t)) return [{ nome: nomeDe(t, n.replace(/\.[^.]+$/, '') || 'Receita'), tipo: tipo('', t, n), code: t, desc: '' }];
    return [];
  }
  const limpo = (c) => String(c).replace(/\r\n?/g, '\n').replace(/[ \t]+$/gm, '').trim();
  function juntar(velha, novas) {
    const lista = (velha || []).slice(); let n = 0, rep = 0;
    for (const r of novas) {
      if (lista.some((x) => limpo(x.code) === limpo(r.code))) { rep++; continue; }
      let nome = r.nome, k = 2; while (lista.some((x) => x.nome === nome)) nome = r.nome + ' (' + (k++) + ')';
      lista.push({ id: 'r' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), nome, tipo: r.tipo, code: r.code, desc: r.desc || '', quando: new Date().toISOString() }); n++;
    }
    return { lista, novas: n, repetidas: rep };
  }
  G.SKReceitasLer = ler; G.SKReceitasJuntar = juntar;
})(typeof window !== 'undefined' ? window : self);
