/* ☁️ REPOSITÓRIO COMO BANCO — comum aos apps (05/12)
   Igual ao da Replit: você põe o token do GitHub UMA vez, e:
   • ⬆ Mandar: guarda uma cópia (backup ou projeto) num repositório PRIVADO seu (sk-dados), numa pasta por app;
   • 📋 A lista: aparece só o NOME, o tamanho — nada é baixado, nada fica guardado no aparelho;
   • ⬇ Trazer: só quando você toca, aquele item vem e entra no app.
   O token fica só neste aparelho. Nunca cole token em chat.
   Cada app liga com SK_REPO.instalar({ pasta, nome, pacote(), receber(nome, blob), botaoAntes(), classeBotao }). */
(function () {
  'use strict';
  if (window.SK_REPO) return;
  const CH = 'sk_repo', API = 'https://api.github.com';
  const ler = () => { try { return Object.assign({ token: '', repo: 'sk-dados' }, JSON.parse(localStorage.getItem(CH) || '{}')); } catch (e) { return { token: '', repo: 'sk-dados' }; } };
  const gravar = (d) => { try { localStorage.setItem(CH, JSON.stringify(d)); } catch (e) {} };
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const tam = (n) => n < 1024 ? n + ' B' : n < 1048576 ? (n / 1024).toFixed(0) + ' KB' : (n / 1048576).toFixed(1).replace('.', ',') + ' MB';
  let login = '';
  async function gh(metodo, caminho, corpo, aceitar) {
    const c = ler(); if (!c.token) throw new Error('Cole o token do GitHub primeiro.');
    const r = await fetch(API + caminho, { method: metodo, headers: Object.assign({ Authorization: 'Bearer ' + c.token, Accept: aceitar || 'application/vnd.github+json' }, corpo ? { 'Content-Type': 'application/json' } : {}), body: corpo ? JSON.stringify(corpo) : undefined });
    if (!r.ok) { const e = new Error(r.status === 401 ? 'O GitHub não aceitou o token (vencido ou errado).' : r.status === 403 ? 'O token não tem permissão (precisa de "repo" / Contents: Read and write).' : r.status === 404 ? 'Não achei.' : 'GitHub respondeu ' + r.status); e.status = r.status; throw e; }
    return aceitar ? r.blob() : r.status === 204 ? null : r.json();
  }
  async function eu() { if (!login) login = (await gh('GET', '/user')).login; return login; }
  async function repoPronto() {
    const c = ler(), u = await eu();
    try { await gh('GET', '/repos/' + u + '/' + c.repo); }
    catch (e) { if (e.status !== 404) throw e; await gh('POST', '/user/repos', { name: c.repo, private: true, auto_init: true, description: 'Backups e projetos dos apps SK (privado)' }); await new Promise((ok) => setTimeout(ok, 1500)); }
    return u;
  }
  const b64 = (u8) => { let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return btoa(s); };
  async function mandar(pasta, nome, blob) {
    const u = await repoPronto(), c = ler(), cam = pasta + '/' + nome.replace(/[^\w.\- ()]+/g, '_');
    let sha; try { sha = (await gh('GET', '/repos/' + u + '/' + c.repo + '/contents/' + encodeURI(cam))).sha; } catch (e) {}
    const u8 = new Uint8Array(await blob.arrayBuffer());
    if (u8.length > 90 * 1048576) throw new Error('Grande demais para o GitHub (máx. ~90 MB).');
    await gh('PUT', '/repos/' + u + '/' + c.repo + '/contents/' + encodeURI(cam), Object.assign({ message: 'SK: ' + cam, content: b64(u8) }, sha ? { sha } : {}));
    return cam;
  }
  async function listar(pasta) {
    const u = await eu(), c = ler();
    try { const l = await gh('GET', '/repos/' + u + '/' + c.repo + '/contents/' + encodeURI(pasta)); return (Array.isArray(l) ? l : []).filter((x) => x.type === 'file').sort((a, b) => b.name.localeCompare(a.name)); }
    catch (e) { if (e.status === 404) return []; throw e; }
  }
  async function trazer(pasta, nome) { const u = await eu(), c = ler(); return gh('GET', '/repos/' + u + '/' + c.repo + '/contents/' + encodeURI(pasta + '/' + nome), null, 'application/vnd.github.raw'); }
  async function apagar(pasta, x) { const u = await eu(), c = ler(); await gh('DELETE', '/repos/' + u + '/' + c.repo + '/contents/' + encodeURI(pasta + '/' + x.name), { message: 'SK: apagar ' + x.name, sha: x.sha }); }

  function instalar(A) {
    function painel() {
      const w = document.createElement('div');
      w.style.cssText = 'position:fixed;inset:0;z-index:9950;background:rgba(0,0,0,.6);display:flex;align-items:flex-end;justify-content:center;overscroll-behavior:none;font-family:system-ui,sans-serif';
      const caixa = 'background:var(--bg2,var(--papel,#1d2024));color:var(--text,var(--fg,#eee));width:100%;max-width:680px;max-height:90vh;overflow:auto;border-radius:14px 14px 0 0;padding:14px 14px calc(14px + env(safe-area-inset-bottom));overscroll-behavior:contain;font-size:15px';
      const bt = 'min-height:42px;padding:6px 12px;border-radius:10px;border:1px solid rgba(127,127,127,.45);background:transparent;color:inherit;font:inherit;cursor:pointer';
      const pintar = async (msg) => {
        const c = ler();
        w.innerHTML = '<div style="' + caixa + '"><div style="display:flex;gap:8px;align-items:center"><b style="flex:1;font-size:18px">☁️ Repositório — ' + esc(A.nome) + '</b><button style="' + bt + '" data-f="1">Fechar</button></div>' +
          '<p style="opacity:.8;margin:6px 0">Como o banco da Replit: aqui aparece só a <b>lista</b>. Nada baixa sozinho. Toque em ⬇ para trazer o que quiser.</p>' +
          (c.token ? '<p style="margin:6px 0">🔑 Token guardado neste aparelho · repositório <b>' + esc(c.repo) + '</b> (privado) <button style="' + bt + '" id="rp-troca">Trocar</button></p>'
            : '<div style="display:grid;gap:6px;margin:8px 0"><label>Token do GitHub (fica só neste aparelho — não cole em chat):<input id="rp-tk" type="password" autocomplete="off" style="width:100%;font-size:16px;padding:8px"></label><label>Repositório: <input id="rp-rp" value="' + esc(c.repo) + '" style="font-size:16px;padding:6px"></label><button style="' + bt + '" id="rp-salva">💾 Guardar o token</button><span style="opacity:.75;font-size:13px">Crie em github.com → Settings → Developer settings → Tokens, com acesso a repositórios (repo).</span></div>') +
          (c.token ? '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:8px 0"><button style="' + bt + ';background:#1d4ed8;color:#fff;border-color:#1d4ed8" id="rp-mandar">⬆ Mandar ' + esc(A.oQue || 'agora') + '</button><button style="' + bt + '" id="rp-lista">🔄 Ver a lista</button></div>' : '') +
          '<div id="rp-msg" style="margin:6px 0;opacity:.85">' + (msg || '') + '</div><div id="rp-itens"></div></div>';
      };
      const msg = (t) => { const m = w.querySelector('#rp-msg'); if (m) m.innerHTML = t; };
      async function lista() {
        msg('⏳ Buscando a lista…');
        try {
          const l = await listar(A.pasta);
          w.querySelector('#rp-itens').innerHTML = l.length ? l.map((x, i) => '<div style="display:flex;gap:8px;align-items:center;padding:8px 0;border-bottom:1px solid rgba(127,127,127,.3)"><span style="flex:1;overflow-wrap:anywhere">' + esc(x.name) + '<br><small style="opacity:.7">' + tam(x.size) + '</small></span><button style="' + bt + '" data-tr="' + i + '">⬇ Trazer</button><button style="' + bt + '" data-ap="' + i + '" title="Apagar do GitHub">🗑</button></div>').join('') : '<p style="opacity:.75">Ainda não tem nada de ' + esc(A.nome) + ' lá.</p>';
          w._lista = l; msg(l.length + ' item(ns) no GitHub · nada foi baixado');
        } catch (e) { msg('⚠ ' + esc(e.message)); }
      }
      w.addEventListener('click', async (e) => {
        if (e.target === w || e.target.closest('[data-f]')) return w.remove();
        const id = e.target.id;
        if (id === 'rp-salva') { const tk = w.querySelector('#rp-tk').value.trim(), rp = w.querySelector('#rp-rp').value.trim() || 'sk-dados'; if (!tk) return; gravar({ token: tk, repo: rp }); login = ''; await pintar('✅ Token guardado.'); lista(); }
        if (id === 'rp-troca') { gravar({ token: '', repo: ler().repo }); login = ''; pintar(); }
        if (id === 'rp-lista') lista();
        if (id === 'rp-mandar') { try { msg('⏳ Preparando…'); const p = await A.pacote(); if (!p) return msg('Nada para mandar.'); msg('⏳ Mandando ' + esc(p.nome) + ' (' + tam(p.blob.size) + ')…'); const cam = await mandar(A.pasta, p.nome, p.blob); msg('✅ Guardado no GitHub: ' + esc(cam)); lista(); } catch (er) { msg('⚠ ' + esc(er.message)); } }
        const tr = e.target.closest('[data-tr]'), ap = e.target.closest('[data-ap]');
        if (tr) { const x = w._lista[+tr.dataset.tr]; try { msg('⏳ Trazendo ' + esc(x.name) + '…'); const blob = await trazer(A.pasta, x.name); const r = await A.receber(x.name, blob); msg('✅ ' + esc(r || (x.name + ' entrou no app.'))); } catch (er) { msg('⚠ ' + esc(er.message)); } }
        if (ap) { const x = w._lista[+ap.dataset.ap]; const p = prompt('Apagar ' + x.name + ' do GitHub? Escreva APAGAR:'); if (String(p || '').trim().toUpperCase() !== 'APAGAR') return; try { await apagar(A.pasta, x); msg('🗑 Apagado do GitHub.'); lista(); } catch (er) { msg('⚠ ' + esc(er.message)); } }
      });
      document.body.appendChild(w); pintar().then(() => { if (ler().token) lista(); });
    }
    const pôr = () => { const ref = A.botaoAntes && A.botaoAntes(); if (!ref || !ref.parentElement) return setTimeout(pôr, 500); if (document.getElementById('skrepo-' + A.pasta)) return; const b = document.createElement('button'); b.id = 'skrepo-' + A.pasta; b.className = A.classeBotao || ''; b.innerHTML = A.rotulo || '☁️'; b.title = 'Repositório (GitHub) como banco: mandar, ver a lista, trazer só o que quiser'; b.onclick = painel; b.style.flexShrink = '0'; b.style.minWidth = 'max-content'; ref.parentElement.insertBefore(b, ref); };
    if (document.readyState === 'complete') pôr(); else window.addEventListener('load', pôr);
    return { painel };
  }
  window.SK_REPO = { instalar, mandar, listar, trazer };
})();
