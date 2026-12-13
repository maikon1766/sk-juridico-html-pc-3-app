/* Meu Chat — 38-voz-conversa.js (05/12): liga o 🎙 Conversar por voz (SK_VOZ) no 💬 Chat oficial.
   Usa as chaves daqui (com revezamento), as suas ⚙️ Instruções, a voz escolhida em ⚙️ → Voz, e mede o 💳 gasto. */
(function (MC) {
  'use strict';
  if (!window.SK_VOZ) return;
  let chavesCache = [];
  const atualizar = async () => { try { chavesCache = await MC.ia.chaves(); } catch (e) {} };
  document.addEventListener('DOMContentLoaded', atualizar); MC.on && MC.on('chaves', atualizar);
  SK_VOZ.instalar({
    nome: '💬 Chat oficial', ondeVoz: '⚙️ → Voz',
    sistemaBase: () => MC.pref.get('instrucoes', '') || 'Responda em português do Brasil, direto e simples.',
    async perguntar(hist, sistema, sinal) {
      const msgs = hist.map((m) => ({ papel: m.role === 'user' ? 'eu' : 'ia', texto: m.content }));
      const r = await MC.ia.conversar(sistema, msgs, { sinal }, null, null);
      const m = { uso: r.uso, prov: r.provedor, modelo: r.modelo, quando: Date.now() };
      try { if (MC.gasto) await MC.gasto.registrar(m); } catch (e) {}
      return { texto: r.texto || '', gasto: m.saldo || '' };
    },
    falar: (t, cb) => MC.voz.falar(t, cb),
    pararFala: () => { try { MC.voz.pararFala(); } catch (e) {} },
    chaves: () => ({ groq: (chavesCache.find((c) => c.provedor === 'groq') || {}).chave || '', gemini: (chavesCache.find((c) => c.provedor === 'gemini') || {}).chave || '' }),
    botaoAntes: () => document.getElementById('bt-limpo'),
    classeBotao: 'ic',
  });
})(window.MC);
