/* 🧹 Faxina do computador — SK Jurídico para PC (27/11-X)
   Tudo em Node, dentro do programa (sem .bat e sem PowerShell).
   - analisar: espaço livre e o que mais ocupa nas pastas do usuário
   - repetidos: acha arquivos com o MESMO conteúdo (fica sempre 1 cópia, a mais antiga) e instaladores velhos
   - quarentena: MOVE os repetidos para C:\Users\<você>\Faxina-Quarentena (nada é apagado)
   - devolver: põe tudo de volta no lugar
   - esvaziar: só com a palavra CONFIRMO apaga de vez o que está na quarentena
   - temporarios: limpa a pasta temporária do Windows
   - backup: copia Documentos, Área de Trabalho, Imagens e Downloads para outra pasta (ex.: HD externo)
   - celular: liga um painel no Wi-Fi (com código de 6 números) para controlar tudo pelo celular */
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), crypto = require('crypto');
const H = os.homedir();
const NOMES = { Downloads: 'Downloads', Documents: 'Documentos', Desktop: 'Área de Trabalho', Pictures: 'Imagens', Videos: 'Vídeos', Music: 'Músicas' };
const PASTAS = () => Object.keys(NOMES).map((p) => path.join(H, p)).filter((p) => fs.existsSync(p));
const QUAR = path.join(H, 'Faxina-Quarentena'), INDICE = path.join(QUAR, 'indice.json'), REG = path.join(QUAR, 'registro.txt');
const PULAR = /^(node_modules|\.git|AppData|Faxina-Quarentena|\$RECYCLE\.BIN|System Volume Information)$/i;
const MB = (b) => (b / 1048576).toFixed(b > 1e9 ? 0 : 1).replace('.', ',') + ' MB';
let ultimo = [];
const log = (t) => { try { fs.mkdirSync(QUAR, { recursive: true }); fs.appendFileSync(REG, new Date().toLocaleString('pt-BR') + ' — ' + t + '\n'); } catch {} };

async function livre() { try { const s = await fs.promises.statfs(process.platform === 'win32' ? 'C:\\' : H); return s.bavail * s.bsize; } catch { return 0; } }
async function andar(d, out, prof = 0) {
  if (prof > 14) return; let it; try { it = await fs.promises.readdir(d, { withFileTypes: true }); } catch { return; }
  for (const e of it) {
    const f = path.join(d, e.name);
    if (e.isDirectory()) { if (!PULAR.test(e.name)) await andar(f, out, prof + 1); }
    else if (e.isFile()) { try { const st = await fs.promises.stat(f); out.push({ f, s: st.size, m: st.mtimeMs }); } catch {} }
  }
}
function hash(f) { return new Promise((ok) => { const h = crypto.createHash('md5'); fs.createReadStream(f).on('data', (d) => h.update(d)).on('end', () => ok(h.digest('hex'))).on('error', () => ok(null)); }); }

async function analisar() {
  const pastas = [];
  for (const p of PASTAS()) { const t = []; await andar(p, t); pastas.push({ nome: NOMES[path.basename(p)] || path.basename(p), pasta: p, tamanho: MB(t.reduce((a, x) => a + x.s, 0)), arquivos: t.length }); }
  let quar = 0; try { const t = []; await andar(QUAR, t); quar = t.reduce((a, x) => a + x.s, 0); } catch {}
  return { livre: MB(await livre()), pastas, quarentena: MB(quar) };
}

async function repetidos() {
  const todos = []; for (const p of PASTAS()) await andar(p, todos);
  const grandes = todos.filter((x) => x.s > 100 * 1024), porTam = {};
  grandes.forEach((x) => (porTam[x.s] = porTam[x.s] || []).push(x));
  const lista = [], ja = new Set();
  for (const g of Object.values(porTam)) {
    if (g.length < 2) continue; const porH = {};
    for (const x of g) { const h = await hash(x.f); if (h) (porH[h] = porH[h] || []).push(x); }
    for (const gg of Object.values(porH)) { if (gg.length < 2) continue; gg.sort((a, b) => a.m - b.m); gg.slice(1).forEach((x) => { ja.add(x.f); lista.push({ arquivo: x.f, tamanho: x.s, motivo: 'repetido de ' + gg[0].f }); }); }
  }
  // instaladores velhos em Downloads: fica só o mais novo de cada app
  const dl = path.join(H, 'Downloads'), vistos = new Set();
  todos.filter((x) => path.dirname(x.f) === dl && /^Instalador-.*\.html$/i.test(path.basename(x.f))).sort((a, b) => b.m - a.m).forEach((x) => {
    const b = path.basename(x.f).replace(/( ?\(\d+\))?\.html$/i, '').replace(/-\d+(-\d+)*(-[A-Za-z])?$/, '').replace(/-[\d.]+$/, '');
    if (vistos.has(b)) { if (!ja.has(x.f)) lista.push({ arquivo: x.f, tamanho: x.s, motivo: 'instalador velho (tem um mais novo)' }); } else vistos.add(b);
  });
  ultimo = lista;
  return { lista: lista.map((x) => ({ arquivo: x.arquivo, tamanho: MB(x.tamanho), motivo: x.motivo })), total: MB(lista.reduce((a, x) => a + x.tamanho, 0)), n: lista.length };
}

function lerIndice() { try { return JSON.parse(fs.readFileSync(INDICE, 'utf8')); } catch { return []; } }
async function mover(de, para) { await fs.promises.mkdir(path.dirname(para), { recursive: true }); try { await fs.promises.rename(de, para); } catch { await fs.promises.copyFile(de, para); await fs.promises.unlink(de); } }
async function quarentena() {
  if (!ultimo.length) return '⚠️ Primeiro aperte "Achar repetidos".';
  const ind = lerIndice(), lote = path.join(QUAR, new Date().toISOString().slice(0, 19).replace(/[:T]/g, '-'));
  let n = 0;
  for (const x of ultimo) {
    if (!fs.existsSync(x.arquivo)) continue;
    const dest = path.join(lote, path.relative(H, x.arquivo).replace(/^(\.\.[\\/])+/, ''));
    try { await mover(x.arquivo, dest); ind.push({ de: x.arquivo, para: dest }); n++; log('quarentena: ' + x.arquivo); } catch (e) { log('não movi ' + x.arquivo + ': ' + e.message); }
  }
  fs.writeFileSync(INDICE, JSON.stringify(ind, null, 1)); ultimo = [];
  return '📦 Mandei ' + n + ' arquivo(s) para a quarentena (' + QUAR + '). Nada foi apagado. Se faltar algo, aperte "Devolver tudo".';
}
async function devolver() {
  const ind = lerIndice(); let n = 0; const resto = [];
  for (const x of ind) { try { if (fs.existsSync(x.para) && !fs.existsSync(x.de)) { await mover(x.para, x.de); n++; log('devolvido: ' + x.de); } else resto.push(x); } catch { resto.push(x); } }
  fs.writeFileSync(INDICE, JSON.stringify(resto, null, 1));
  return '↩ Devolvi ' + n + ' arquivo(s) para o lugar de antes.';
}
async function esvaziar(palavra) {
  if (palavra !== 'CONFIRMO') return '✋ Não apaguei nada. Para apagar de vez, digite CONFIRMO.';
  const antes = await livre(); let n = 0;
  for (const e of (fs.existsSync(QUAR) ? fs.readdirSync(QUAR, { withFileTypes: true }) : [])) { if (e.isDirectory()) { fs.rmSync(path.join(QUAR, e.name), { recursive: true, force: true }); n++; } }
  fs.writeFileSync(INDICE, '[]'); log('quarentena esvaziada (CONFIRMO)');
  return '🗑 Quarentena esvaziada. Espaço ganho: ' + MB(Math.max(0, (await livre()) - antes)) + '.';
}
async function temporarios() {
  const antes = await livre(), t = os.tmpdir(), dia = Date.now() - 24 * 3600 * 1000; let presos = 0;
  for (const e of fs.readdirSync(t)) { const f = path.join(t, e); try { if (fs.statSync(f).mtimeMs < dia) fs.rmSync(f, { recursive: true, force: true }); } catch { presos++; } }
  return '🧹 Temporários limpos: ganhei ' + MB(Math.max(0, (await livre()) - antes)) + (presos ? ' (' + presos + ' estavam em uso — normal)' : '') + '.';
}
async function backup(destino) {
  destino = String(destino || '').trim(); if (!destino) return '⚠️ Diga a pasta do backup (ex.: E:\\Backup).';
  if (!fs.existsSync(destino)) return '❌ Não achei a pasta ' + destino + '. O HD está ligado?';
  const alvo = path.join(destino, 'Backup-PC-' + new Date().toISOString().slice(0, 10)); let arquivos = 0;
  for (const p of PASTAS().filter((x) => !/Videos|Music/i.test(x))) {
    await fs.promises.cp(p, path.join(alvo, path.basename(p)), { recursive: true, force: false, errorOnExist: false, filter: (src) => { const b = path.basename(src); if (PULAR.test(b)) return false; try { if (fs.statSync(src).isFile()) arquivos++; } catch {} return true; } }).catch((e) => log('backup: ' + e.message));
  }
  log('backup em ' + alvo + ' (' + arquivos + ' arquivos)');
  return '💾 Backup pronto em ' + alvo + ' (' + arquivos + ' arquivos).';
}

async function fazer(acao, arg) {
  if (acao === 'analisar') return analisar();
  if (acao === 'repetidos') return repetidos();
  if (acao === 'quarentena') return quarentena();
  if (acao === 'devolver') return devolver();
  if (acao === 'esvaziar') return esvaziar(arg);
  if (acao === 'temporarios') return temporarios();
  if (acao === 'backup') return backup(arg);
  return 'ação desconhecida';
}

// 📱 painel no Wi-Fi para o celular (só liga quando você aperta; pede o código de 6 números)
let srv = null, codigo = '';
function ips() { return Object.values(os.networkInterfaces()).flat().filter((i) => i && i.family === 'IPv4' && !i.internal).map((i) => i.address); }
function celular(ligar) {
  if (!ligar) { if (srv) { srv.close(); srv = null; } return { ligado: false }; }
  if (srv) return { ligado: true, porta: 7799, codigo, ips: ips() };
  codigo = String(crypto.randomInt(100000, 999999));
  srv = http.createServer(async (req, res) => {
    const u = new URL(req.url, 'http://x');
    if (u.pathname === '/') { res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }); return res.end(PAGINA); }
    if (!u.pathname.startsWith('/api/')) { res.writeHead(404); return res.end(); }
    if (req.headers['x-codigo'] !== codigo) { res.writeHead(403, { 'Content-Type': 'application/json' }); return res.end('{"erro":"Código errado. Veja o código no programa do PC."}'); }
    let corpo = ''; req.on('data', (d) => { corpo += d; if (corpo.length > 1e4) req.destroy(); });
    req.on('end', async () => {
      let arg = ''; try { arg = JSON.parse(corpo || '{}').arg || ''; } catch {}
      try { const r = await fazer(u.pathname.slice(5), arg); res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' }); res.end(JSON.stringify({ r })); }
      catch (e) { res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' }); res.end(JSON.stringify({ erro: e.message })); }
    });
  });
  srv.on('error', () => { srv = null; });
  srv.listen(7799, '0.0.0.0');
  return { ligado: true, porta: 7799, codigo, ips: ips() };
}

const PAGINA = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Faxina do PC</title>
<style>body{font:16px system-ui;margin:0;padding:16px;background:#0f1420;color:#e5e7eb;overscroll-behavior:none}button{font:inherit;padding:12px;margin:4px 0;width:100%;border:0;border-radius:10px;background:#1f2937;color:#fff}button.f{background:#2563eb}input{font:inherit;padding:10px;width:100%;box-sizing:border-box;border-radius:8px;border:1px solid #374151;background:#111827;color:#fff;margin:4px 0}pre{white-space:pre-wrap;background:#000;padding:10px;border-radius:8px;font-size:13px;max-height:55vh;overflow:auto}</style></head><body>
<h2>💻 Faxina do computador</h2><p>Controle o PC por aqui. Nada é apagado sem a palavra CONFIRMO.</p>
<input id="c" inputmode="numeric" placeholder="Código de 6 números (aparece no PC)">
<button class="f" onclick="f('analisar')">📊 Ver o espaço</button><button onclick="f('repetidos')">🔁 Achar repetidos</button>
<button onclick="f('quarentena')">📦 Mandar repetidos para a quarentena</button><button onclick="f('devolver')">↩ Devolver tudo da quarentena</button>
<button onclick="f('temporarios')">🧹 Limpar temporários</button>
<input id="d" placeholder="Pasta do backup (ex.: E:\\\\Backup)"><button onclick="f('backup',d.value)">💾 Fazer backup</button>
<input id="p" placeholder="Digite CONFIRMO para apagar de vez"><button onclick="f('esvaziar',p.value)">🗑 Esvaziar a quarentena</button>
<pre id="o">Pronto.</pre>
<script>try{c.value=localStorage.fxc||''}catch(e){}
async function f(a,arg){try{localStorage.fxc=c.value}catch(e){}o.textContent='⏳ Trabalhando… (achar repetidos pode demorar uns minutos)';
try{const r=await fetch('/api/'+a,{method:'POST',headers:{'X-Codigo':c.value.trim(),'Content-Type':'application/json'},body:JSON.stringify({arg:arg||''})});const j=await r.json();
const v=j.erro?'❌ '+j.erro:j.r;o.textContent=typeof v==='string'?v:v.lista?('Achei '+v.n+' arquivo(s), '+v.total+':\\n'+v.lista.map(x=>'• '+x.arquivo+' ('+x.tamanho+') — '+x.motivo).join('\\n')):v.pastas?('Livre: '+v.livre+'\\nNa quarentena: '+v.quarentena+'\\n'+v.pastas.map(x=>'• '+x.nome+': '+x.tamanho).join('\\n')):JSON.stringify(v,null,1)}catch(e){o.textContent='❌ '+e.message}}</script></body></html>`;

module.exports = { fazer, celular };
