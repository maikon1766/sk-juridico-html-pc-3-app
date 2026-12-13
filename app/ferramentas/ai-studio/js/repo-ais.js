/* AI Studio — repo-ais.js (05/12): ☁️ o repositório do GitHub como banco (SK_REPO).
   ⬆ manda o backup (conversas, memória, abas de código, ajustes — SEM as chaves);
   📋 mostra só a lista; ⬇ traz o que você escolher e junta aqui. */
(function () {
  'use strict';
  if (!window.SK_REPO || typeof MODULE_Storage === 'undefined') return;
  const dia = () => { const d = new Date(), z = (n) => String(n).padStart(2, '0'); return d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()) + '_' + z(d.getHours()) + z(d.getMinutes()); };
  SK_REPO.instalar({
    pasta: 'ai-studio', nome: 'AI Studio', oQue: 'o backup',
    async pacote() {
      try { MODULE_Code.sync(); } catch (e) {}
      const settings = JSON.parse(JSON.stringify(S())); settings.keys = {}; settings.serperKey = ''; // nunca manda as chaves
      const d = { app: 'ai-code-studio', _version: STATE._version, exportedAt: new Date().toISOString(), conversations: STATE.conversations, codeTabs: STATE.codeTabs, memories: STATE.memories, settings };
      return { nome: 'ai-studio-backup-' + dia() + '.json', blob: new Blob([JSON.stringify(d)], { type: 'application/json' }) };
    },
    async receber(nome, blob) {
      const d = JSON.parse(await blob.text());
      let n = 0; if (d.conversations) { n = Object.keys(d.conversations).length; Object.assign(STATE.conversations, d.conversations); }
      if (Array.isArray(d.memories)) MODULE_Brain.mergeMemories(d.memories);
      MODULE_Storage.save(); try { refreshAll(); } catch (e) {}
      return nome + ': ' + n + ' conversa(s) juntadas aqui (as chaves daqui ficaram como estavam).';
    },
    botaoAntes: () => document.getElementById('aisSaldo'), classeBotao: 'btn icon',
  });
})();
