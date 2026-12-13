/* 💳 SALDO E PREÇO — comum ao AI Studio e ao Meu Chat (05/12)
   - Você coloca QUANTO DE CRÉDITO pôs em cada IA (ex.: US$ 5 no Claude).
   - A cada resposta: quanto custou (pelos tokens que a própria IA informa) e QUANTO AINDA RESTA.
   - 🔄 "Buscar preços de hoje": pega a tabela pública do OpenRouter (sem chave). Se não der, usa a tabela daqui.
   - É uma CONTA APROXIMADA feita aqui no aparelho: o valor certo é sempre o do site da IA.
   - Guarda só neste aparelho, numa gaveta só (sk_saldo) que os dois chats usam juntos. */
(function () {
  'use strict';
  if (window.SK_SALDO) return;
  const CH = 'sk_saldo';
  const ler = () => { try { return JSON.parse(localStorage.getItem(CH) || '{}') || {}; } catch (e) { return {}; } };
  const gravar = (d) => { try { localStorage.setItem(CH, JSON.stringify(d)); } catch (e) {} };
  // US$ por 1 milhão de tokens [entrada, saída] — aproximado (05/12/2026). A primeira regra que bater vale.
  const TABELA = {
    anthropic: [['haiku-5', 0.10, 0.50], ['sonnet-5', 2, 10], ['opus-5', 4, 20], ['opus-4', 5, 25], ['haiku', 1, 5], ['', 3, 15]],
    gemini: [['flash-lite', 0.10, 0.40], ['flash', 0.30, 2.50], ['pro', 1.25, 10], ['', 0.30, 2.50]],
    openai: [['gpt-5-nano', 0.05, 0.40], ['gpt-5-mini', 0.25, 2], ['gpt-5', 1.25, 10], ['4\\.1-mini', 0.40, 1.60], ['4\\.1', 2, 8], ['4o-mini', 0.15, 0.60], ['4o', 2.5, 10], ['', 1.25, 10]],
    deepseek: [['', 0.28, 0.42]], mistral: [['small', 0.10, 0.30], ['codestral', 0.30, 0.90], ['', 2, 6]], xai: [['mini', 0.30, 0.50], ['', 3, 15]],
    perplexity: [['pro', 3, 15], ['reasoning', 1, 5], ['', 1, 1]], monica: [['', 2.5, 10]], openrouter: [[':free', 0, 0], ['', 1, 4]],
    groq: [['', 0, 0]], ollama: [['', 0, 0]], custom: [['', 1, 4]],
  };
  const NOME = { anthropic: 'Claude', gemini: 'Gemini', openai: 'OpenAI', deepseek: 'DeepSeek', mistral: 'Mistral', xai: 'Grok', perplexity: 'Perplexity', monica: 'Monica', openrouter: 'OpenRouter', groq: 'Groq', ollama: 'Ollama', custom: 'Personalizado' };
  const GRATIS = { groq: 'grátis (limite por minuto)', ollama: 'grátis (roda no aparelho)' };
  const prov = (p) => ({ claude: 'anthropic' }[p] || p || 'custom');
  const norm = (m) => String(m || '').toLowerCase().split('/').pop().replace(/:.*$/, '').replace(/\./g, '-').replace(/-\d{8}$/, '').replace(/-latest$/, '');
  const dolar = () => +ler().dolar || 5.5;
  const geminiPago = () => !!ler().geminiPago;

  function preco(p, modelo) {
    p = prov(p);
    if (p === 'gemini' && !geminiPago()) return { a: 0, b: 0, gratis: 'grátis (cota do Gemini)' };
    if (GRATIS[p]) return { a: 0, b: 0, gratis: GRATIS[p] };
    if (/:free$/.test(modelo || '')) return { a: 0, b: 0, gratis: 'grátis' };
    const d = ler(), n = norm(modelo), auto = d.auto || {};
    if (n && auto[n]) return { a: auto[n][0], b: auto[n][1], fonte: 'hoje' };
    if (n) { const k = Object.keys(auto).filter((x) => x.length > 5 && (n.startsWith(x) || x.startsWith(n))).sort((x, y) => y.length - x.length)[0]; if (k) return { a: auto[k][0], b: auto[k][1], fonte: 'hoje' }; }
    for (const [re, a, b] of (TABELA[p] || TABELA.custom)) if (!re || new RegExp(re, 'i').test(modelo || '')) return { a, b, fonte: 'tabela' };
    return { a: 1, b: 4, fonte: 'tabela' };
  }
  // registra uma resposta; devolve o texto da linha "💳 ..."
  function registrar(p, modelo, ent, sai, estimado) {
    p = prov(p); const pr = preco(p, modelo);
    const usd = ((ent || 0) * pr.a + (sai || 0) * pr.b) / 1e6;
    const d = ler(); d.s = d.s || {}; const s = d.s[p];
    if (s && usd) { s.gasto = (s.gasto || 0) + usd; gravar(d); }
    return linha(p, usd, pr, estimado, ent, sai);
  }
  const fmt = (v) => 'US$ ' + (v > 0 && v < 0.0001 ? '0,0001' : v.toLocaleString('pt-BR', { minimumFractionDigits: v < 1 ? 4 : 2, maximumFractionDigits: v < 1 ? 4 : 2 }));
  const reais = (v) => 'R$ ' + (v * dolar()).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: v * dolar() < 0.1 ? 4 : 2 });
  const fmtR = (v) => 'US$ ' + v.toLocaleString('pt-BR', { minimumFractionDigits: 4, maximumFractionDigits: 4 });
  function restante(p) { const s = (ler().s || {})[prov(p)]; return s ? Math.max(0, (s.inicial || 0) - (s.gasto || 0)) : null; }
  function linha(p, usd, pr, estimado, ent, sai) {
    const tok = (estimado ? '≈' : '') + (ent || 0).toLocaleString('pt-BR') + '+' + (sai || 0).toLocaleString('pt-BR') + ' tokens';
    if (pr.gratis) return '💳 ' + pr.gratis + ' · ' + tok;
    const r = restante(p);
    return '💳 ' + fmt(usd) + ' (' + reais(usd) + ')' + (r != null ? ' · restam ' + fmtR(r) : ' · ponha o seu crédito no 💳') + ' · ' + tok;
  }
  async function atualizarPrecos() {
    const r = await fetch('https://openrouter.ai/api/v1/models'); if (!r.ok) throw new Error('o OpenRouter respondeu ' + r.status);
    const j = await r.json(), auto = {};
    for (const m of j.data || []) { const pp = m.pricing || {}; const a = +pp.prompt * 1e6, b = +pp.completion * 1e6; if (isFinite(a) && isFinite(b) && (a || b)) auto[norm(m.id)] = [+a.toFixed(4), +b.toFixed(4)]; }
    const d = ler(); d.auto = auto; d.autoEm = Date.now(); gravar(d); return Object.keys(auto).length;
  }
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  // painel (abre por cima de tudo)
  function painel(provAtual, modeloAtual) {
    const w = document.createElement('div');
    w.style.cssText = 'position:fixed;inset:0;z-index:9950;background:rgba(0,0,0,.6);display:flex;align-items:flex-end;justify-content:center;overscroll-behavior:none';
    const pintar = () => {
      const d = ler(), s = d.s || {}, pa = prov(provAtual), pr = preco(pa, modeloAtual);
      const lista = [...new Set([pa, ...Object.keys(s), 'anthropic', 'gemini', 'openai', 'monica', 'openrouter', 'perplexity', 'deepseek'])].filter((p) => NOME[p] && !GRATIS[p]);
      w.innerHTML = '<div style="background:var(--bg2,#1d2024);color:var(--text,#eee);width:100%;max-width:640px;max-height:90vh;overflow:auto;border-radius:14px 14px 0 0;padding:14px 14px calc(14px + env(safe-area-inset-bottom));overscroll-behavior:contain;font-size:15px">' +
        '<div style="display:flex;gap:8px;align-items:center"><b style="flex:1;font-size:18px">💳 Crédito e preço</b><button data-f="1" class="btn sm bt">Fechar</button></div>' +
        '<p style="opacity:.8;margin:6px 0">Coloque quanto de crédito você pôs em cada IA. A cada resposta eu desconto o que ela gastou e mostro quanto resta. <b>É conta aproximada</b>: o valor certo é o do site da IA.</p>' +
        '<p style="margin:6px 0">Agora: <b>' + esc(NOME[pa] || pa) + '</b> · ' + esc(modeloAtual || '') + ' → ' + (pr.gratis ? esc(pr.gratis) : 'US$ ' + pr.a + ' entrada / US$ ' + pr.b + ' saída por 1 milhão de tokens <span style="opacity:.7">(' + (pr.fonte === 'hoje' ? 'preço buscado' : 'tabela daqui') + ')</span>') + '</p>' +
        lista.map((p) => { const x = s[p]; const r = restante(p);
          return '<div style="border:1px solid rgba(127,127,127,.35);border-radius:10px;padding:8px 10px;margin:8px 0"><b>' + esc(NOME[p]) + '</b>' + (x ? ' · gasto ' + fmt(x.gasto || 0) + ' desde ' + new Date(x.desde).toLocaleDateString('pt-BR') + ' · <b>restam ' + fmtR(r) + '</b>' : ' · <span style="opacity:.7">sem crédito cadastrado</span>') +
            '<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-top:6px">Coloquei US$ <input data-ini="' + p + '" type="number" step="0.01" min="0" value="' + (x ? x.inicial : '') + '" placeholder="5.00" style="width:90px;font-size:16px">' +
            '<button class="btn sm bt" data-salva="' + p + '">💾 ' + (x ? 'Crédito novo (zera)' : 'Guardar') + '</button>' + (x ? '<button class="btn sm bt" data-tira="' + p + '">✕ Tirar</button>' : '') + '</div></div>'; }).join('') +
        '<div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:10px 0">Dólar hoje: R$ <input id="sk-dolar" type="number" step="0.01" value="' + dolar() + '" style="width:80px;font-size:16px">' +
        '<label><input type="checkbox" id="sk-gem"' + (geminiPago() ? ' checked' : '') + '> Meu Gemini é pago</label></div>' +
        '<button class="btn sm bt" id="sk-buscar">🔄 Buscar preços de hoje</button> <span id="sk-res" style="opacity:.8">' + (d.autoEm ? 'Última busca: ' + new Date(d.autoEm).toLocaleString('pt-BR') : 'Ainda usando a tabela daqui.') + '</span>' +
        '<p style="opacity:.7;font-size:13px;margin:10px 0 0">A busca usa a lista pública de preços do OpenRouter (sem chave). O crédito que sobra na conta de cada IA só o site dela sabe de verdade — confira de vez em quando e ajuste aqui.</p></div>';
    };
    pintar(); document.body.appendChild(w);
    w.addEventListener('click', async (e) => {
      if (e.target === w || e.target.closest('[data-f]')) return w.remove();
      const sv = e.target.closest('[data-salva]'), tr = e.target.closest('[data-tira]');
      if (sv) { const p = sv.dataset.salva, v = +(w.querySelector('[data-ini="' + p + '"]').value || 0); if (!(v > 0)) return; const d = ler(); d.s = d.s || {}; d.s[p] = { inicial: v, gasto: 0, desde: Date.now() }; gravar(d); pintar(); }
      if (tr) { const d = ler(); delete (d.s || {})[tr.dataset.tira]; gravar(d); pintar(); }
      if (e.target.id === 'sk-buscar') { const r = w.querySelector('#sk-res'); r.textContent = 'Buscando…'; try { const n = await atualizarPrecos(); pintar(); w.querySelector('#sk-res').textContent = '✅ ' + n + ' preços de hoje guardados.'; } catch (er) { r.textContent = '⚠ Não consegui buscar (' + er.message + '). Continua a tabela daqui.'; } }
    });
    w.addEventListener('change', (e) => { const d = ler(); if (e.target.id === 'sk-dolar') { d.dolar = +e.target.value || 5.5; gravar(d); } if (e.target.id === 'sk-gem') { d.geminiPago = e.target.checked; gravar(d); pintar(); } });
    return w;
  }
  window.SK_SALDO = { preco, registrar, restante, painel, atualizarPrecos, fmt: fmtR, prov };
})();
