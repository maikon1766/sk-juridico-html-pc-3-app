/* AI Studio — baixar-seguro.js (11/12-A): todo "baixar" do app passa por aqui.
   No celular aparece: ⬇ Baixar  ou  📤 Enviar/Salvar (Drive, WhatsApp, Arquivos) — o que funcionar no seu aparelho. */
(function () {
  'use strict';
  if (window.__baixarSeguro) return; window.__baixarSeguro = true;
  const orig = HTMLAnchorElement.prototype.click;
  HTMLAnchorElement.prototype.click = function () {
    const a = this;
    if (!a.download || !/^(blob:|data:)/.test(a.href || '') || !(navigator.canShare && navigator.share) || a.dataset.direto) return orig.call(a);
    const nome = a.download, href = a.href;
    document.getElementById('bsFundo') && document.getElementById('bsFundo').remove();
    const f = document.createElement('div'); f.id = 'bsFundo';
    f.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.55);display:flex;align-items:flex-end;justify-content:center';
    f.innerHTML = '<div style="background:var(--bg2,#161b22);color:var(--text,#e6edf3);width:100%;max-width:560px;border-radius:14px 14px 0 0;padding:14px;display:flex;flex-direction:column;gap:8px;font:15px system-ui">' +
      '<b style="overflow-wrap:anywhere">📄 ' + nome.replace(/[<>&]/g, '') + '</b><button id="bsB" style="padding:13px;border-radius:10px;border:0;background:#2f81f7;color:#fff;font-size:16px">⬇ Baixar</button>' +
      '<button id="bsS" style="padding:13px;border-radius:10px;border:1px solid #30363d;background:transparent;color:inherit;font-size:16px">📤 Enviar / Salvar (Drive, WhatsApp, Arquivos)</button>' +
      '<button id="bsX" style="padding:10px;border:0;background:transparent;color:inherit;opacity:.7">Cancelar</button></div>';
    document.body.appendChild(f);
    const fim = () => f.remove();
    f.onclick = (e) => { if (e.target === f) fim(); };
    f.querySelector('#bsX').onclick = fim;
    f.querySelector('#bsB').onclick = () => { const c = document.createElement('a'); c.href = href; c.download = nome; c.dataset.direto = '1'; document.body.appendChild(c); orig.call(c); c.remove(); fim(); };
    f.querySelector('#bsS').onclick = async () => {
      try { const bl = await (await fetch(href)).blob(); const file = new File([bl], nome, { type: bl.type || 'application/octet-stream' }); if (!navigator.canShare({ files: [file] })) throw new Error('este tipo de arquivo não dá para enviar'); await navigator.share({ files: [file], title: nome }); fim(); }
      catch (x) { if (x && x.name === 'AbortError') return; alert('Não deu para enviar (' + (x.message || x) + '). Use ⬇ Baixar.'); }
    };
  };
})();
