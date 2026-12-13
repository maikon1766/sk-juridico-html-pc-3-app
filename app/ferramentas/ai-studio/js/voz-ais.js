/* AI Studio — voz-ais.js (05/12): liga o 🎙 Conversar por voz (SK_VOZ) neste chat.
   Usa a IA escolhida aqui, o SEU System prompt, a voz do ⏱ (Francisco/Francisca) e mede o 💳 gasto. */
(function () {
  'use strict';
  if (!window.SK_VOZ || typeof MODULE_AI === 'undefined') return;
  SK_VOZ.instalar({
    nome: '⚡ Econômico', ondeVoz: '⏱ → Voz que lê as respostas',
    sistemaBase: () => (S().systemPrompt || ''),
    async perguntar(hist, sistema, sinal) {
      const { provider, model } = MODULE_Provider.current();
      const t = await MODULE_AI.call(provider, model, sistema, hist, { signal: sinal });
      return { texto: t, gasto: window.__gastoUltimo || '' };
    },
    falar: (t, cb) => MODULE_Voice.speak(t, cb),
    pararFala: () => MODULE_Voice.stopSpeaking(),
    chaves: () => ({ groq: (S().keys || {}).groq || '', gemini: (S().keys || {}).gemini || '' }),
    botaoAntes: () => document.getElementById('aisPacotes'),
    classeBotao: 'btn icon',
  });
})();
