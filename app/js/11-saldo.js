/* =========================================================================
   Assistente Jurídico — 11-saldo.js (05/12)
   💳 QUANTO CUSTOU E QUANTO RESTA: toda vez que a IA responde (peça, resumo, conversa…),
   desconta do crédito que você pôs (💳 lá em cima). O mesmo cofrinho do 💬 Chat (AI Studio).
   Conta aproximada: o valor certo é sempre o do site da IA.
   ========================================================================= */
(function (J) {
  'use strict';
  if (!J.ia || !window.SK_SALDO || J.ia.__saldo) return;
  const modeloDe = (p, c) => ({ gemini: c.modelo || 'gemini-2.5-flash', claude: c.clModelo, groq: c.groqModelo, openrouter: c.orModelo, openai: c.oaModelo, monica: c.moModelo, perplexity: c.ppModelo, compat: c.cpModelo, ollama: c.ollamaModelo }[p] || '');
  const tok = (t) => Math.ceil(String(t || '').length / 4);
  const orig = J.ia.gerar;
  J.ia.gerar = async function (args) {
    window.__jUso = null; J.ia.ultimoProvedor = null;
    const r = await orig.apply(this, arguments);
    try {
      const c = J.ia.cfg(), p = J.ia.ultimoProvedor || c.provedor, u = window.__jUso, est = !u;
      const ent = u ? u.ent : tok(args && args.sistema) + ((args && args.mensagens) || []).reduce((a, m) => a + tok(m.content), 0);
      const sai = u ? u.sai : tok(r);
      const prov = { claude: 'anthropic', compat: 'custom' }[p] || p;
      J.ia.ultimoGasto = SK_SALDO.registrar(prov, (u && u.modelo) || modeloDe(p, c), ent, sai, est);
      J.emit('gasto', J.ia.ultimoGasto); chip();
    } catch (e) {}
    return r;
  };
  J.ia.__saldo = true;
  // quanto resta, em palavras (a 🎙 conversa usa para responder "quanto de crédito eu tenho?")
  J.ia.saldoTexto = () => {
    const ps = ['anthropic', 'openai', 'monica', 'openrouter', 'perplexity', 'gemini', 'deepseek'];
    const l = ps.map((p) => [p, SK_SALDO.restante(p)]).filter((x) => x[1] != null);
    const nomes = { anthropic: 'Claude', openai: 'OpenAI', monica: 'Monica', openrouter: 'OpenRouter', perplexity: 'Perplexity', gemini: 'Gemini', deepseek: 'DeepSeek' };
    return l.length ? 'Crédito que sobra (conta aproximada): ' + l.map(([p, v]) => nomes[p] + ' ' + SK_SALDO.fmt(v).replace('US$ ', '') + ' dólares').join('; ') + '.' + (J.ia.ultimoGasto ? ' Última resposta: ' + J.ia.ultimoGasto.replace(/💳\s*/, '') + '.' : '') : 'Ainda não tem crédito cadastrado no 💳.';
  };
  function chip() {
    const b = document.getElementById('bt-saldo'); if (!b) return;
    const p = { claude: 'anthropic', compat: 'custom' }[J.ia.cfg().provedor] || J.ia.cfg().provedor, r = SK_SALDO.restante(p);
    b.textContent = r != null ? '💳 ' + SK_SALDO.fmt(r).replace('US$ ', '') : '💳';
  }
  J.on('gasto', (t) => { const r = document.getElementById('pr-resultado'); if (!r) return; let g = document.getElementById('pr-gasto'); if (!g) { g = document.createElement('div'); g.id = 'pr-gasto'; g.className = 'peq mut'; g.style.marginTop = '6px'; r.after(g); } g.textContent = t; });
  document.addEventListener('DOMContentLoaded', () => {
    const nav = document.getElementById('abas'); if (!nav) return;
    const b = document.createElement('button'); b.id = 'bt-saldo'; b.title = 'Crédito: quanto custou e quanto resta'; b.textContent = '💳';
    b.onclick = () => { const c = J.ia.cfg(); const p = { claude: 'anthropic', compat: 'custom' }[c.provedor] || c.provedor; SK_SALDO.painel(p, modeloDe(c.provedor, c)).addEventListener('click', () => setTimeout(chip, 50)); };
    nav.appendChild(b); chip();
  });
})(window.J);
