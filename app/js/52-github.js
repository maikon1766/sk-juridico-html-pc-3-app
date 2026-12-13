/* =========================================================================
   Assistente Jurídico — 52-github.js  (04/12)
   ☁️ GITHUB COMO "NUVEM" — sem banco de dados, sem conta nova:
   • Mandar: faz o backup de tudo (documentos, modelos, ementas, conversas,
     clientes, regras) e guarda num repositório SEU e PRIVADO, com data e hora
     (backups/juridico-AAAA-MM-DD-HHMM.json). Também guarda "ultimo.json".
   • Puxar: mostra a lista dos backups de lá e traz SÓ o que você escolher.
   Nada sincroniza sozinho e nada fica enchendo o celular.
   O token fica só neste aparelho. As chaves das IAs NÃO vão (a não ser que
   você marque). Os clientes (que têm CPF) vão junto, num repositório privado.
   ========================================================================= */
(function (J) {
  'use strict';
  const API = 'https://api.github.com';
  const b64 = (txt) => { const u8 = new TextEncoder().encode(txt); let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return btoa(s); };
  async function gh(token, metodo, caminho, corpo, raw) {
    const r = await fetch(API + caminho, { method: metodo, headers: { Authorization: 'Bearer ' + token, Accept: raw ? 'application/vnd.github.raw' : 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', ...(corpo ? { 'Content-Type': 'application/json' } : {}) }, body: corpo ? JSON.stringify(corpo) : undefined });
    if (raw && r.ok) return r.text();
    const t = await r.text(); let j = null; try { j = t ? JSON.parse(t) : null; } catch (e) {}
    if (!r.ok) { const e = new Error((j && j.message) || ('HTTP ' + r.status)); e.status = r.status; throw e; }
    return j;
  }
  const explicar = (e) => e.status === 401 ? 'o GitHub não aceitou o token (vencido ou errado). Crie outro com "repo" marcado.' : (e.status === 403 || e.status === 404) ? 'o token não tem permissão "repo" para este repositório.' : e.message;

  // ── tela pequena (token, repositório) ──
  function pedir(titulo, extra) {
    return new Promise((ok) => {
      const o = document.createElement('div');
      o.style.cssText = 'position:fixed;inset:0;z-index:9000;background:rgba(0,0,0,.55);display:flex;align-items:flex-end;justify-content:center';
      o.innerHTML = '<div class="cartao" style="width:100%;max-width:620px;max-height:90vh;overflow:auto;margin:0;border-radius:14px 14px 0 0;padding-bottom:calc(16px + env(safe-area-inset-bottom))">' +
        '<h2>' + titulo + '</h2>' +
        '<label class="peq" style="display:block">Token do GitHub (fica só neste aparelho)<input type="password" id="gh-tok" autocomplete="off" style="width:100%" placeholder="ghp_… ou github_pat_…"></label>' +
        '<p class="peq mut">Crie em github.com → foto → Settings → Developer settings → Personal access tokens → Tokens (classic), marcando <b>repo</b>. Não cole o token em chat nenhum.</p>' +
        '<label class="peq" style="display:block">Repositório (é criado privado se não existir)<input id="gh-repo" style="width:100%"></label>' + (extra || '') +
        '<div class="linha" style="margin-top:10px"><button class="bt forte" id="gh-ok">Continuar</button><button class="bt" id="gh-nao">Cancelar</button><button class="bt" id="gh-esq">Esquecer o token</button></div></div>';
      document.body.appendChild(o);
      o.querySelector('#gh-tok').value = J.pref.get('gh:token', '');
      o.querySelector('#gh-repo').value = J.pref.get('gh:repo', 'sk-juridico-dados');
      const fim = (v) => { o.remove(); ok(v); };
      o.querySelector('#gh-nao').onclick = () => fim(null);
      o.querySelector('#gh-esq').onclick = () => { J.pref.set('gh:token', ''); o.querySelector('#gh-tok').value = ''; J.aviso('Token apagado deste aparelho.'); };
      o.querySelector('#gh-ok').onclick = () => {
        const token = o.querySelector('#gh-tok').value.trim(), repo = (o.querySelector('#gh-repo').value.trim() || 'sk-juridico-dados').replace(/[^\w.-]+/g, '-');
        if (!token) return J.aviso('Cole o token do GitHub.', 'erro');
        J.pref.set('gh:token', token); J.pref.set('gh:repo', repo);
        const comChaves = !!(o.querySelector('#gh-chaves') && o.querySelector('#gh-chaves').checked);
        fim({ token, repo, comChaves });
      };
    });
  }
  async function repoPronto(token, repo, criar) {
    const eu = await gh(token, 'GET', '/user');
    try { await gh(token, 'GET', '/repos/' + eu.login + '/' + repo); }
    catch (e) {
      if (e.status !== 404 || !criar) throw e;
      await gh(token, 'POST', '/user/repos', { name: repo, private: true, auto_init: true, description: 'Backups do SK Jurídico (privado)' });
      await new Promise((r) => setTimeout(r, 1500));
    }
    return eu.login;
  }
  async function guardarArquivo(token, dono, repo, caminho, texto, msg) {
    let sha; try { sha = (await gh(token, 'GET', '/repos/' + dono + '/' + repo + '/contents/' + caminho)).sha; } catch (e) { if (e.status !== 404) throw e; }
    await gh(token, 'PUT', '/repos/' + dono + '/' + repo + '/contents/' + caminho, { message: msg, content: b64(texto), ...(sha ? { sha } : {}) });
  }

  async function enviar() {
    if (!J.dados) return J.aviso('Abra a aba 📁 Documentos uma vez e tente de novo.', 'erro');
    const op = await pedir('☁️ Mandar backup para o GitHub', '<label class="peq" style="display:block;margin-top:8px"><input type="checkbox" id="gh-chaves"> incluir as chaves das IAs (só se o repositório for privado e só seu)</label>');
    if (!op) return;
    try {
      J.aviso('☁️ Preparando o backup…');
      const dono = await repoPronto(op.token, op.repo, true);
      let txt = await J.dados.backup(op.comChaves);
      // clientes (banco próprio da aba 👥) vão junto
      try { if (J.clientes && J.clientes.todos) { const d = JSON.parse(txt); d.clientes = await J.clientes.todos(); txt = JSON.stringify(d); } } catch (e) {}
      const agora = new Date(), p2 = (n) => String(n).padStart(2, '0');
      const nome = 'juridico-' + agora.getFullYear() + '-' + p2(agora.getMonth() + 1) + '-' + p2(agora.getDate()) + '-' + p2(agora.getHours()) + p2(agora.getMinutes()) + '.json';
      J.aviso('☁️ Enviando ' + Math.round(txt.length / 1024) + ' KB…');
      await guardarArquivo(op.token, dono, op.repo, 'backups/' + nome, txt, 'Backup do SK Jurídico — ' + agora.toLocaleString('pt-BR'));
      await guardarArquivo(op.token, dono, op.repo, 'ultimo.json', txt, 'Último backup — ' + agora.toLocaleString('pt-BR'));
      J.pref.set('gh:ultimo', { quando: agora.toISOString(), nome, url: 'https://github.com/' + dono + '/' + op.repo });
      J.aviso('✅ Guardado no GitHub (privado): ' + dono + '/' + op.repo + '/backups/' + nome, 'ok');
    } catch (e) { J.aviso('GitHub: ' + explicar(e), 'erro'); }
  }

  async function puxar() {
    if (!J.dados) return J.aviso('Abra a aba 📁 Documentos uma vez e tente de novo.', 'erro');
    const op = await pedir('⬇ Puxar backup do GitHub'); if (!op) return;
    try {
      const dono = await repoPronto(op.token, op.repo, false);
      let lista = []; try { lista = (await gh(op.token, 'GET', '/repos/' + dono + '/' + op.repo + '/contents/backups')).filter((x) => /\.json$/.test(x.name)).sort((a, b) => b.name.localeCompare(a.name)); } catch (e) { if (e.status !== 404) throw e; }
      if (!lista.length) return J.aviso('Ainda não tem backup lá. Use ☁️ Mandar primeiro.', 'erro');
      const escolha = await new Promise((ok) => {
        const o = document.createElement('div');
        o.style.cssText = 'position:fixed;inset:0;z-index:9000;background:rgba(0,0,0,.55);display:flex;align-items:flex-end;justify-content:center';
        o.innerHTML = '<div class="cartao" style="width:100%;max-width:620px;max-height:85vh;overflow:auto;margin:0;border-radius:14px 14px 0 0;padding-bottom:calc(16px + env(safe-area-inset-bottom))"><h2>⬇ Qual backup trazer?</h2><p class="peq mut">O que vier é JUNTADO com o que já está aqui (nada some daqui).</p>' +
          lista.slice(0, 40).map((x, i) => '<button class="bt" data-i="' + i + '" style="display:block;width:100%;text-align:left;margin:4px 0">' + J.esc(x.name.replace('juridico-', '').replace('.json', '')) + ' · ' + Math.round(x.size / 1024) + ' KB</button>').join('') +
          '<button class="bt" data-i="-1" style="margin-top:8px">Cancelar</button></div>';
        document.body.appendChild(o);
        o.onclick = (e) => { const b = e.target.closest('[data-i]'); if (!b) return; o.remove(); ok(+b.dataset.i); };
      });
      if (escolha < 0) return;
      J.aviso('⬇ Trazendo…');
      const txt = await gh(op.token, 'GET', '/repos/' + dono + '/' + op.repo + '/contents/backups/' + encodeURIComponent(lista[escolha].name), null, true);
      const d = JSON.parse(txt);
      if (Array.isArray(d.clientes) && J.clientes && J.clientes.guardar) { for (const c of d.clientes) { try { await J.clientes.guardar(c); } catch (e) {} } }
      await J.dados.restaurar({ text: async () => txt });
    } catch (e) { J.aviso('GitHub: ' + explicar(e), 'erro'); }
  }

  J.github = { enviar, puxar };
})(window.J);
