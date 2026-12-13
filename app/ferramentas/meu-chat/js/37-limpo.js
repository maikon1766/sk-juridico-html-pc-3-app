/* Meu Chat — 37-limpo.js (05/12)
   🧹 SEM COMANDO INTERNO: um toque desliga tudo que o app colava sozinho na mensagem
      (regras, jeito, data, memória, guia, contextos e o resumo automático que gastava uma chamada a mais).
      Ligado = vai só o que VOCÊ escreveu em ⚙️ → Instruções, a conversa e o que você pediu (internet, anexo).
   🖥 PACOTE TERMINAL: liga quando for usar o computador/Termux — a IA já sabe escrever os comandos.
   👁 VER O QUE VAI: mostra o texto inteiro que sai daqui, com o tamanho.
   💳 CRÉDITO: quanto custou cada resposta e quanto ainda resta (o mesmo do AI Studio). */
(function (MC) {
  'use strict';
  const limpo = () => MC.pref.get('limpo', true);
  const terminal = () => MC.pref.get('pacTerminal', false);
  const tok = (t) => Math.ceil(String(t || '').length / 4);
  const noPC = () => /Windows/i.test(navigator.userAgent) || !!(window.parent !== window && window.parent.miniskPC);
  const PAC = () => noPC()
    ? 'MODO TERMINAL (computador Windows). O usuário não entende de comandos: ele copia e roda o que você mandar.\n- Comandos num bloco ```cmd, um bloco por etapa, prontos para rodar, sem nada para trocar à mão. Antes do bloco, uma linha simples dizendo o que faz.\n- Arquivos: o arquivo INTEIRO num bloco, com o nome na 1ª linha como comentário (// arquivo: index.html).\n- Nunca apague nada sem perguntar antes.'
    : 'MODO TERMINAL (celular, Termux). O usuário não entende de comandos: ele copia e roda o que você mandar.\n- Comandos num bloco ```bash, um bloco por etapa, prontos para rodar, sem nada para trocar à mão. Antes do bloco, uma linha simples dizendo o que faz.\n- Instalar: pkg install -y NOME. Pasta do celular: ~/storage/shared.\n- Arquivos: o arquivo INTEIRO num bloco, com o nome na 1ª linha como comentário (// arquivo: index.html).\n- Nunca apague nada (rm) sem perguntar antes.';
  MC.limpo = limpo;
  MC.pacoteTerminal = () => (terminal() ? PAC() : '');

  function embrulhar() {
    if (!MC.memoria || MC.memoria.__limpo) return;
    const orig = MC.memoria.sistema;
    MC.memoria.sistema = async function (extra, prov, pergunta) {
      if (!limpo()) { const s = await orig.apply(this, arguments); return [s, MC.pacoteTerminal()].filter(Boolean).join('\n\n'); }
      const instr = MC.pref.get('instrucoes', '');
      return [instr || 'Responda em português do Brasil, direto e simples.', MC.pacoteTerminal(), extra || ''].filter((t) => String(t).trim()).join('\n\n');
    };
    MC.memoria.__limpo = true;
  }

  function folha() {
    const w = document.createElement('div');
    w.style.cssText = 'position:fixed;inset:0;z-index:9900;background:rgba(0,0,0,.6);display:flex;align-items:flex-end;justify-content:center;overscroll-behavior:none';
    const pintar = async () => {
      const s = await MC.memoria.sistema('', '', '');
      const n = MC.pref.get('contexto', 16);
      w.innerHTML = '<div style="background:var(--bg2);color:var(--tx,inherit);width:100%;max-width:640px;max-height:88vh;overflow:auto;border-radius:14px 14px 0 0;padding:14px 14px calc(14px + env(safe-area-inset-bottom));overscroll-behavior:contain">' +
        '<div style="display:flex;gap:8px;align-items:center"><b style="flex:1;font-size:18px">🧹 O que vai junto</b><button class="bt" data-f="1">Fechar</button></div>' +
        '<label style="display:flex;gap:10px;align-items:center;border:1px solid var(--li);border-radius:10px;padding:10px;margin:10px 0"><input type="checkbox" id="lp-limpo"' + (limpo() ? ' checked' : '') + ' style="width:22px;height:22px"><span><b>Sem comando interno</b><br><span class="mudo pequeno">Marcado = vai só o que você escreveu em ⚙️ → Instruções. Desmarcado = vão as regras, a memória 🧠, o jeito e o resumo automático (gasta mais).</span></span></label>' +
        '<label style="display:flex;gap:10px;align-items:center;border:1px solid var(--li);border-radius:10px;padding:10px;margin:10px 0"><input type="checkbox" id="lp-term"' + (terminal() ? ' checked' : '') + ' style="width:22px;height:22px"><span><b>🖥 Pacote Terminal</b> <span class="mudo pequeno">(~' + tok(PAC()) + ' tokens)</span><br><span class="mudo pequeno">Ligue quando for usar o computador ou o Termux: a IA já manda os comandos prontos.</span></span></label>' +
        '<b>👁 O que vai para a IA agora (~' + tok(s) + ' tokens' + ' + as últimas ' + n + ' mensagens da conversa)</b>' +
        '<pre style="white-space:pre-wrap;font-size:13px;background:var(--bg);border:1px solid var(--li);padding:8px;border-radius:8px;margin:6px 0 0;max-height:40vh;overflow:auto">' + (MC.esc(s) || '(nada — só a conversa)') + '</pre></div>';
    };
    pintar(); document.body.appendChild(w);
    w.addEventListener('click', (e) => { if (e.target === w || e.target.closest('[data-f]')) { w.remove(); chip(); } });
    w.addEventListener('change', (e) => {
      if (e.target.id === 'lp-limpo') { MC.pref.set('limpo', e.target.checked); MC.aviso(e.target.checked ? '🧹 Sem comando interno: vai só o que você escreve.' : '🧠 Completo: vão as regras e a memória (gasta mais).', 'ok'); }
      if (e.target.id === 'lp-term') MC.pref.set('pacTerminal', e.target.checked);
      pintar(); chip();
    });
  }
  function chip() {
    const b = MC.$('#bt-limpo'); if (b) { b.textContent = limpo() ? '🧹' : '🧠'; b.title = limpo() ? 'Sem comando interno (toque para ver)' : 'Completo: regras e memória vão junto'; b.style.outline = terminal() ? '2px solid #f2c14e' : ''; }
    const s = MC.$('#bt-saldo'); if (s && window.SK_SALDO) { let p = ''; try { p = (MC.$('#tit-ia').textContent || '').toLowerCase(); } catch (e) {} const r = ['anthropic', 'openai', 'gemini', 'monica', 'openrouter', 'perplexity', 'deepseek'].map((x) => SK_SALDO.restante(x)).find((x) => x != null); s.textContent = r != null ? '💳' + r.toFixed(r < 10 ? 4 : 2).replace('.', ',') : '💳'; }
  }
  document.addEventListener('DOMContentLoaded', () => {
    embrulhar();
    const g = MC.$('#bt-guia'); if (g) g.hidden = true; // o guia não aparece mais aqui (era lixo)
    const ref = MC.$('#bt-gasto'); if (!ref) return;
    const mk = (id, t, f) => { const b = document.createElement('button'); b.className = 'ic'; b.id = id; b.textContent = t; b.onclick = f; ref.parentElement.insertBefore(b, ref); return b; };
    mk('bt-limpo', '🧹', folha);
    mk('bt-saldo', '💳', () => { let prov = '', mod = ''; try { const t = MC.$('#tit-ia').textContent || ''; mod = t.split(' · ').pop(); } catch (e) {} const ult = MC.chat && MC.chat.conversa && [...(MC.chat.conversa.msgs || [])].reverse().find((m) => m.prov); if (ult) { prov = ult.prov; mod = ult.modelo || mod; } SK_SALDO.painel(prov || 'claude', mod).addEventListener('click', () => setTimeout(chip, 50)); });
    chip();
  });
  MC.on && MC.on('painel', () => setTimeout(chip, 50));
})(window.MC);
