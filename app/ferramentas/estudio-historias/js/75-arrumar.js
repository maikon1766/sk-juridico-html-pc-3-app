/* Estúdio de Histórias — 75-arrumar.js: 🧰 Arrumar tudo / 🧹 Faxina.
   PC (programa do Estúdio): abre uma janela preta que roda tudo.
   Celular: manda o programinha para o Termux (ttyd, porta 7681) e mostra a saída aqui. */
(function (H) {
  const L1 = 'pkg install -y ttyd', L2 = 'ttyd -W -i 127.0.0.1 -p 7681 bash';
  const msg = (t) => (H.$('#at-msg').innerHTML = t);
  async function rodar(sh, qual) {
    const PC = window.miniskPC || null, saida = H.$('#at-saida');
    if (PC && PC.arrumarTudo) { const r = await PC.arrumarTudo(qual); return msg(r === 'ok' ? '✅ Abriu uma janela preta fazendo o serviço. Espere aparecer PRONTO e depois aperte 🩺 Verificar agora.' : H.esc(r)); }
    if (!/Android/i.test(navigator.userAgent)) return msg('💻 No computador, use o <b>programa do Estúdio para PC</b> (aí o ▶ funciona) ou baixe o programinha do PC logo abaixo e dê dois cliques.');
    const ensina = (porque) => { msg('❌ ' + porque + '<br>Faça <b>uma vez</b> no Termux e volte aqui para apertar ▶ de novo:<br>1) <code>' + L1 + '</code> <button class="bt" data-cp="1">📋</button><br>2) <code>' + L2 + '</code> <button class="bt" data-cp="2">📋</button><br>(deixe o Termux aberto por trás)'); H.$$('#at-msg [data-cp]').forEach((b) => { b.onclick = () => navigator.clipboard.writeText(b.dataset.cp === '1' ? L1 : L2).then(() => H.aviso('📋 Copiado.', 'ok')).catch(() => {}); }); };
    let texto; try { texto = await fetch('kits/' + sh).then((r) => { if (!r.ok) throw 0; return r.text(); }); } catch (e) { return msg('❌ Não achei o programinha dentro do app.'); }
    const b64 = btoa(unescape(encodeURIComponent(texto))), enc = new TextEncoder(), dec = new TextDecoder();
    msg('⏳ Chamando o Termux…'); saida.hidden = false; saida.textContent = '';
    let ws, abriu = false;
    try { ws = new WebSocket('ws://127.0.0.1:7681/ws', ['tty']); } catch (e) { saida.hidden = true; return ensina('O Termux não respondeu.'); }
    ws.binaryType = 'arraybuffer';
    const manda = (t) => ws.send(enc.encode('0' + t));
    const ent = H.$('#at-ent'), env = H.$('#at-env');
    H.$('#at-entrada').hidden = false;
    env.onclick = () => { if (ws.readyState === 1) { manda(ent.value + '\r'); ent.value = ''; } };
    ent.onkeydown = (e) => { if (e.key === 'Enter') env.click(); };
    ws.onopen = async () => {
      abriu = true; ws.send(enc.encode(JSON.stringify({ AuthToken: '', columns: 90, rows: 40 })));
      msg('✅ Ligado no Termux. Rodando… (pode demorar uns minutos; não feche o Termux). Se pedir para digitar, use a caixinha abaixo.');
      const espera = (ms) => new Promise((ok) => setTimeout(ok, ms));
      manda('stty -echo; : > ~/.arrumar.b64\r'); await espera(300);
      for (let i = 0; i < b64.length; i += 1500) { manda("echo '" + b64.slice(i, i + 1500) + "' >> ~/.arrumar.b64\r"); await espera(40); }
      manda('base64 -d ~/.arrumar.b64 > ~/' + sh + '; stty echo; clear; bash ~/' + sh + '\r');
    };
    ws.onmessage = (ev) => {
      const u = new Uint8Array(ev.data); if (!u.length || u[0] !== 48) return;
      saida.textContent += dec.decode(u.subarray(1), { stream: true }).replace(/\x1b\[[0-9;?]*[A-Za-z]/g, '').replace(/\r/g, '');
      if (saida.textContent.length > 60000) saida.textContent = saida.textContent.slice(-50000);
      saida.scrollTop = saida.scrollHeight;
      if (/PRONTO\./.test(saida.textContent)) msg('✅ Terminou! Agora aperte 🩺 Verificar agora. O relatório ficou na pasta Downloads.');
    };
    ws.onerror = () => { if (!abriu) { saida.hidden = true; H.$('#at-entrada').hidden = true; ensina('O Termux não respondeu (o ttyd não está ligado).'); } };
    ws.onclose = () => { if (abriu && !/PRONTO/.test(saida.textContent)) msg('⚠️ A ligação com o Termux caiu. Veja o que apareceu abaixo.'); };
  }
  H.$('#at-rodar').onclick = () => rodar('arrumar-tudo-termux.sh', 'arrumar');
  H.$('#fx-rodar').onclick = () => rodar('faxina-termux.sh', 'faxina');
  H.$$('[data-kit]').forEach((b) => { b.onclick = () => fetch('kits/' + b.dataset.kit).then((r) => r.blob()).then((x) => H.baixar(x, b.dataset.kit)); });
})(window.H);
