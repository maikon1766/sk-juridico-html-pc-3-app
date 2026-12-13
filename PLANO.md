# 📋 Plano do projeto: sk-juridico-html-pc (3)

_Gerado em 13/12/2026, 20:55:43 — sem IA, lendo os arquivos._

## 📊 Visão geral
| Item | Valor |
|---|---|
| Arquivos | 296 |
| Linhas | 34.425 |
| Telas/páginas | 24 |
| Rotas do backend | 0 |
| Chamadas do app | 5 |
| Tabelas do banco | 0 |
| Variáveis de ambiente | 7 |

**Linguagens:** JavaScript (180), Imagem (35), HTML (24), Markdown (12), Batch (Windows) (8), Python (8), Shell (6), Imagem SVG (6), JSON (6), Outros (4), CSS (4), Ícone (2), YAML (1)

## 💡 O que fazer (em ordem)
1. 🧹 Tirar a Replit de 44 arquivo(s) (🏗️ Preparar → Fazer tudo)
2. 🔌 O app chama 1 endereço(s) que o backend deste projeto NÃO tem — veja "O que falta no backend"
3. 🔐 Criar um .env.example com: DADOS_EM, DATAJUD_KEY, LOCALAPPDATA, PONTE_BASE, PONTE_CODIGO, PONTE_PORTA, TESTE_SAIR (os valores você coloca no servidor, nunca no código)

## 🚀 Por onde começa
- `app/ferramentas/ai-studio/index.html`
- `app/ferramentas/estudio-historias/index.html`
- `app/ferramentas/meu-chat/index.html`
- `app/ferramentas/navegador-sk/index.html`
- `app/index.html`
- `index.html`

## ⌨️ Comandos (package.json)
| Pasta | Comando | O que roda |
|---|---|---|
| . | `npm run programa` | `electron .` |
| . | `npm run exe` | `electron-builder --win nsis portable --x64 --publish never` |

## 📱 Telas e páginas
| Endereço | Arquivo |
|---|---|
| `app/ferramentas/ai-studio/index.html` | app/ferramentas/ai-studio/index.html |
| `app/ferramentas/banco-neon.html` | app/ferramentas/banco-neon.html |
| `app/ferramentas/calculadora-sentenca.html` | app/ferramentas/calculadora-sentenca.html |
| `app/ferramentas/colador.html` | app/ferramentas/colador.html |
| `app/ferramentas/comunicacoes.html` | app/ferramentas/comunicacoes.html |
| `app/ferramentas/conversor-indices.html` | app/ferramentas/conversor-indices.html |
| `app/ferramentas/datajud.html` | app/ferramentas/datajud.html |
| `app/ferramentas/estudio-historias/index.html` | app/ferramentas/estudio-historias/index.html |
| `app/ferramentas/extrator-juridico.html` | app/ferramentas/extrator-juridico.html |
| `app/ferramentas/extrator-regras.html` | app/ferramentas/extrator-regras.html |
| `app/ferramentas/extrator.html` | app/ferramentas/extrator.html |
| `app/ferramentas/gerenciador-chaves.html` | app/ferramentas/gerenciador-chaves.html |
| `app/ferramentas/limpador.html` | app/ferramentas/limpador.html |
| `app/ferramentas/meu-chat/index.html` | app/ferramentas/meu-chat/index.html |
| `app/ferramentas/montador-padroes.html` | app/ferramentas/montador-padroes.html |
| `app/ferramentas/montador.html` | app/ferramentas/montador.html |
| `app/ferramentas/navegador-sk/index.html` | app/ferramentas/navegador-sk/index.html |
| `app/ferramentas/perito.html` | app/ferramentas/perito.html |
| `app/ferramentas/testar-ia.html` | app/ferramentas/testar-ia.html |
| `app/ferramentas/token-pdpj.html` | app/ferramentas/token-pdpj.html |
| `app/ferramentas/transcrever.html` | app/ferramentas/transcrever.html |
| `app/index.html` | app/index.html |
| `electron/navegador.html` | electron/navegador.html |
| `index.html` | index.html |

## 🖥️ Rotas do backend
_Nenhum encontrado._

## 📡 O que o app pede ao servidor
| Método | Endereço | Onde |
|---|---|---|
| GET | `/proxy/ia` | app/ferramentas/estudio-historias/js/10-ia.js |
| POST | `/proxy/ia` | app/js/10-ia.js |
| POST | `/chat/completions` | app/js/lib/ferr/extrator-juridico_html.js |
| POST | `/proxy/pdpj` | app/js/lib/ferr/token-pdpj_html.js |
| GET | `/api/` | electron/faxina.cjs |

## 🔌 O que falta no backend
O app chama estes endereços, mas **nenhuma rota deste projeto responde**. Ou o backend ficou na Replit, ou está em outro projeto. Para recriar, cada linha vira uma rota:

| Método | Endereço | Quem chama |
|---|---|---|
| GET | `/api/` | electron/faxina.cjs |

## 🗄️ Banco de dados
_Nenhuma tabela encontrada._

## 🔐 Variáveis de ambiente (configurar no servidor)
- `DADOS_EM`
- `DATAJUD_KEY`
- `LOCALAPPDATA`
- `PONTE_BASE`
- `PONTE_CODIGO`
- `PONTE_PORTA`
- `TESTE_SAIR`

_Só os nomes. Os valores (chaves, senhas) nunca vão no código nem no GitHub._

## 🤖 IA usada
- generativelanguage.googleapis.com
- api.groq.com
- openrouter.ai
- api.openai.com
- console.groq.com
- platform.openai.com
- api.anthropic.com
- console.anthropic.com

## 🌐 Serviços de fora que ele acessa
- abcdxyz.supabase.co
- accounts.google.com
- aistudio.google.com
- api-dashboard.search.brave.com
- api-publica.datajud.cnj.jus.br
- api.allorigins.win
- api.anthropic.com
- api.bcb.gov.br
- api.codetabs.com
- api.cors.lol
- api.deepseek.com
- api.exemplo.com
- api.exemplo.com.br
- api.github.com
- api.groq.com
- api.mistral.ai
- api.openai.com
- api.perplexity.ai
- api.search.brave.com
- api.tavily.com
- api.x.ai
- app.tavily.com
- assistente-juridico.local
- bejewelled-bienenstitch-3f78dd.netlify.app
- bucolic-babka-4c12ea.netlify.app
- calculadorajuridica.com.br
- cdn.jsdelivr.net
- cdn.tailwindcss.com
- cdnjs.cloudflare.com
- claude.ai
- comunicaapi.pje.jus.br
- console.anthropic.com
- console.groq.com
- console.neon.tech
- corsproxy.io
- dadosabertos.bcb.gov.br
- dev.to
- discuss.ai.google.dev
- domicilio-eletronico.pdpj.jus.br
- esaj.tjsp.jus.br
- esm.sh
- extrator-juridico.app
- fonts.googleapis.com
- fonts.gstatic.com
- gateway.cloud.pje.jus.br
- gateway.stg.cloud.pje.jus.br
- generativelanguage.googleapis.com
- git-scm.com
- github.com
- google.serper.dev
- hilarious-profiterole-c0c785.netlify.app
- html.duckduckgo.com
- image.pollinations.ai
- iridescent-speculoos-1db22c.netlify.app
- jorgecaldeira62-gif.github.io
- jurisprudencia.stf.jus.br
- maikonadvogadomg-alt.github.io
- meu.inss.gov.br
- meuchat.local
- monica.im
- nodejs.org
- nominatim.openstreetmap.org
- ns.adobe.com
- ollama.com
- openapi.monica.im
- openrouter.ai
- pangeabnp.pdpj.jus.br
- phenomenal-caramel-18cdfe.netlify.app
- pixabay.com
- pje.tjmg.jus.br
- platform.deepseek.com
- platform.monica.im
- platform.openai.com
- portal.stf.jus.br
- portal.tcu.gov.br
- portal.trt3.jus.br
- previdenciario.com.br
- pt.wikipedia.org
- purl.org
- r.jina.ai

## 📦 Peças principais (dependências)
`msedge-tts` · `pg` · `ws`

## 🧹 Arquivos com coisa da Replit
- app/ferramentas/ai-studio/js/ferramentas-extras.js
- app/ferramentas/ai-studio/js/kits-terminal.js
- app/ferramentas/ai-studio/js/receitas-prontas.js
- app/ferramentas/ai-studio/js/rodar-projeto.js
- app/ferramentas/ai-studio/js/sk-repo.js
- app/ferramentas/ai-studio/kits/organizar.py
- app/ferramentas/ai-studio/kits/servir.py
- app/ferramentas/meu-chat/js/11-online.js
- app/ferramentas/meu-chat/js/12-nuvem.js
- app/ferramentas/meu-chat/js/13-aovivo.js
- app/ferramentas/meu-chat/js/14-entrada.js
- app/ferramentas/meu-chat/js/33-contextos.js
- app/ferramentas/meu-chat/js/38-codigos.js
- app/ferramentas/meu-chat/js/45-mesa.js
- app/ferramentas/meu-chat/js/lib/ferramentas-lista.js
- app/ferramentas/meu-chat/js/lib/ferramentas-montadas.js
- app/ferramentas/meu-chat/js/lib/guia-maikon.js
- app/ferramentas/meu-chat/js/lib/guia-versoes.js
- app/ferramentas/meu-chat/js/lib/kits-terminal.js
- app/ferramentas/meu-chat/js/lib/playground-replit.js
- app/ferramentas/meu-chat/js/lib/reconhecer.js
- app/ferramentas/meu-chat/sw.js
- app/js/12-online.js
- app/js/13-nuvem.js
- app/js/14-entrada.js
- app/js/40-conversa.js
- app/js/50-documentos.js
- app/js/56-restaurar.js
- app/js/60-codigos.js
- app/js/70-ferramentas.js
- app/js/80-config.js
- app/js/conta-neon-embutida.js
- app/js/lib/conta-neon.js
- app/js/lib/ferr/ai-studio.js
- app/js/lib/ferr/banco-neon_html.js
- app/js/lib/ferr/calculadora-sentenca_html.js
- app/js/lib/ferr/meu-chat.js
- app/js/lib/ferr/token-pdpj_html.js
- app/js/lib/playground-replit.js
- app/js/lib/reconhecer.js
- app/service-worker.js
- app/sw.js
- electron/main.cjs
- service-worker.js

## 🔁 Roteiro para recriar fora da Replit
1. Importar o projeto no Mini SK e tocar em 🏗️ Preparar → ✅ Fazer tudo (tira a Replit, cria os arquivos que faltam).
2. Backend: escolher onde ele vai ficar ligado (Render/Railway grátis) — ou pedir à IA para transformar as rotas em funções do Netlify/Vercel, usando a tabela "O que falta no backend".
3. Variáveis: cadastrar 7 variável(is) no servidor (lista acima).
4. Testar a prévia; se der erro, 🤖 Mandar os erros para a IA.
5. App: 📲 Instalável (PWA), 📦 APK ou 🖥️ Desktop (.exe) pelo 🏗️ Preparar.

## 🌳 Árvore de arquivos
```
├─ 📁 .github/
│  └─ 📁 workflows/
│     └─ programa-exe.yml
├─ 📁 app/
│  ├─ 📁 css/
│  │  └─ app.css
│  ├─ 📁 ferramentas/
│  │  ├─ 📁 ai-studio/
│  │  │  ├─ 📁 icons/
│  │  │  │  ├─ icon-192.png
│  │  │  │  └─ icon-512.png
│  │  │  ├─ 📁 js/
│  │  │  │  ├─ ais-tudo.js
│  │  │  │  ├─ baixar-seguro.js
│  │  │  │  ├─ celular-firme.js
│  │  │  │  ├─ conversa-celular.js
│  │  │  │  ├─ economico.js
│  │  │  │  ├─ editor-projeto.js
│  │  │  │  ├─ ferramentas-extras.js
│  │  │  │  ├─ github-projeto.js
│  │  │  │  ├─ juridico-motor.js
│  │  │  │  ├─ kits-terminal.js
│  │  │  │  ├─ modo-juridico.js
│  │  │  │  ├─ pacotes.js
│  │  │  │  ├─ partes-juntar.js
│  │  │  │  ├─ pc-acoes.js
│  │  │  │  ├─ pc-extras.js
│  │  │  │  ├─ ponte-pai.js
│  │  │  │  ├─ previa-viva.js
│  │  │  │  ├─ receitas-leitor.js
│  │  │  │  ├─ receitas-prontas.js
│  │  │  │  ├─ receitas.js
│  │  │  │  ├─ repo-ais.js
│  │  │  │  ├─ rodar-projeto.js
│  │  │  │  ├─ saldo-comum.js
│  │  │  │  ├─ sk-repo.js
│  │  │  │  ├─ tela-compacta.js
│  │  │  │  ├─ terminal-chat.js
│  │  │  │  ├─ voz-ais.js
│  │  │  │  ├─ voz-conversa.js
│  │  │  │  └─ zip-indice.js
│  │  │  ├─ 📁 kits/
│  │  │  │  ├─ juntar.py
│  │  │  │  ├─ organizar.py
│  │  │  │  ├─ servir.py
│  │  │  │  ├─ verificar.bat
│  │  │  │  ├─ verificar.sh
│  │  │  │  └─ voz-francisco.py
│  │  │  ├─ 📁 lib/
│  │  │  │  ├─ jszip.min.js
│  │  │  │  └─ segredos.js
│  │  │  └─ index.html
│  │  ├─ 📁 estudio-historias/
│  │  │  ├─ 📁 css/
│  │  │  │  └─ estilo.css
│  │  │  ├─ 📁 icones/
│  │  │  │  └─ icone.svg
│  │  │  ├─ 📁 js/
│  │  │  │  ├─ 00-base.js
│  │  │  │  ├─ 10-ia.js
│  │  │  │  ├─ 20-caso.js
│  │  │  │  ├─ 30-roteiro.js
│  │  │  │  ├─ 40-voz.js
│  │  │  │  ├─ 42-som.js
│  │  │  │  ├─ 44-voz-ia.js
│  │  │  │  ├─ 46-musica.js
│  │  │  │  ├─ 47-voz-clonada.js
│  │  │  │  ├─ 50-imagens.js
│  │  │  │  ├─ 52-imagens-ia.js
│  │  │  │  ├─ 60-video.js
│  │  │  │  ├─ 70-config.js
│  │  │  │  ├─ 75-arrumar.js
│  │  │  │  └─ 90-inicio.js
│  │  │  ├─ 📁 kits/
│  │  │  │  ├─ arrumar-tudo-pc.bat
│  │  │  │  ├─ arrumar-tudo-termux.sh
│  │  │  │  ├─ faxina-pc.bat
│  │  │  │  └─ faxina-termux.sh
│  │  │  ├─ index.html
│  │  │  ├─ instalar-voz-clonada.bat
│  │  │  ├─ LEIA-ME.md
│  │  │  ├─ manifest.json
│  │  │  ├─ voz-clonada.py
│  │  │  └─ voz-francisco.py
│  │  ├─ 📁 lib/
│  │  │  └─ jszip.min.js
│  │  ├─ 📁 meu-chat/
│  │  │  ├─ 📁 css/
│  │  │  │  └─ app.css
│  │  │  ├─ 📁 docs/
│  │  │  │  ├─ cacabug.md
│  │  │  │  ├─ laboratorio.md
│  │  │  │  ├─ meuchat.md
│  │  │  │  ├─ minisk.md
│  │  │  │  └─ sk-juridico-html.md
│  │  │  ├─ 📁 icons/
│  │  │  │  ├─ icon-192.png
│  │  │  │  └─ icon-512.png
│  │  │  ├─ 📁 js/
│  │  │  │  ├─ 📁 lib/
│  │  │  │  │  ├─ cofre-arquivo.js
│  │  │  │  │  ├─ ferramentas-lista.js
│  │  │  │  │  ├─ ferramentas-montadas.js
│  │  │  │  │  ├─ guia-maikon.js
│  │  │  │  │  ├─ guia-versoes.js
│  │  │  │  │  ├─ jszip.min.js
│  │  │  │  │  ├─ kits-terminal.js
│  │  │  │  │  ├─ nuvem-neon.js
│  │  │  │  │  ├─ playground-replit.js
│  │  │  │  │  ├─ reconhecer.js
│  │  │  │  │  ├─ saldo-comum.js
│  │  │  │  │  ├─ segredos.js
│  │  │  │  │  └─ voz-conversa.js
│  │  │  │  ├─ 00-base.js
│  │  │  │  ├─ 10-banco.js
│  │  │  │  ├─ 11-online.js
│  │  │  │  ├─ 12-nuvem.js
│  │  │  │  ├─ 13-aovivo.js
│  │  │  │  ├─ 14-entrada.js
│  │  │  │  ├─ 16-ver-nuvem.js
│  │  │  │  ├─ 20-provedores.js
│  │  │  │  ├─ 30-memoria.js
│  │  │  │  ├─ 33-contextos.js
│  │  │  │  ├─ 34-guia.js
│  │  │  │  ├─ 35-jeito.js
│  │  │  │  ├─ 36-gasto.js
│  │  │  │  ├─ 37-arquivos.js
│  │  │  │  ├─ 37-limpo.js
│  │  │  │  ├─ 38-codigos.js
│  │  │  │  ├─ 38-voz-conversa.js
│  │  │  │  ├─ 39-qr.js
│  │  │  │  ├─ 40-voz.js
│  │  │  │  ├─ 41-pronto.js
│  │  │  │  ├─ 42-testar.js
│  │  │  │  ├─ 43-links.js
│  │  │  │  ├─ 44-docs.js
│  │  │  │  ├─ 45-mesa.js
│  │  │  │  ├─ 46-mesa-kits.js
│  │  │  │  ├─ 50-internet.js
│  │  │  │  ├─ 60-previa.js
│  │  │  │  ├─ 70-texto.js
│  │  │  │  ├─ 80-chat.js
│  │  │  │  ├─ 85-config.js
│  │  │  │  ├─ 87-cofre.js
│  │  │  │  ├─ 88-repo-terminal.js
│  │  │  │  ├─ 89-kits.js
│  │  │  │  ├─ 90-backup.js
│  │  │  │  ├─ 91-restaurar.js
│  │  │  │  ├─ 95-ponte-lab.js
│  │  │  │  ├─ 99-app.js
│  │  │  │  ├─ janela-pc.js
│  │  │  │  └─ nuvem-embutida.js
│  │  │  ├─ index.html
│  │  │  ├─ LEIA-ME.txt
│  │  │  ├─ manifest.json
│  │  │  ├─ README.md
│  │  │  ├─ sw.js
│  │  │  └─ voz-francisco.py
│  │  ├─ 📁 navegador-sk/
│  │  │  ├─ 📁 css/
│  │  │  │  └─ estilo.css
│  │  │  ├─ 📁 icones/
│  │  │  │  └─ icone.svg
│  │  │  ├─ 📁 js/
│  │  │  │  ├─ 00-base.js
│  │  │  │  ├─ 10-busca.js
│  │  │  │  ├─ 20-traducao.js
│  │  │  │  ├─ 30-leitura.js
│  │  │  │  ├─ 40-pagina.js
│  │  │  │  ├─ 50-guardar.js
│  │  │  │  └─ 90-inicio.js
│  │  │  ├─ index.html
│  │  │  ├─ LEIA-ME.md
│  │  │  └─ manifest.json
│  │  ├─ banco-neon.html
│  │  ├─ calculadora-sentenca.html
│  │  ├─ colador.html
│  │  ├─ comunicacoes.html
│  │  ├─ conversor-indices.html
│  │  ├─ datajud.html
│  │  ├─ extrator-juridico.html
│  │  ├─ extrator-regras.html
│  │  ├─ extrator.html
│  │  ├─ gerenciador-chaves.html
│  │  ├─ limpador.html
│  │  ├─ montador-padroes.html
│  │  ├─ montador.html
│  │  ├─ perito.html
│  │  ├─ testar-ia.html
│  │  ├─ token-pdpj.html
│  │  └─ transcrever.html
│  ├─ 📁 icons/
│  │  ├─ apple-touch-icon.png
│  │  ├─ icon-128.png
│  │  ├─ icon-144.png
│  │  ├─ icon-152.png
│  │  ├─ icon-16.png
│  │  ├─ icon-180.png
│  │  ├─ icon-192.png
│  │  ├─ icon-32.png
│  │  ├─ icon-384.png
│  │  ├─ icon-48.png
│  │  ├─ icon-512.png
│  │  ├─ icon-72.png
│  │  ├─ icon-96.png
│  │  ├─ icon.svg
│  │  ├─ maskable-192.png
│  │  ├─ maskable-512.png
│  │  └─ maskable.svg
│  ├─ 📁 js/
│  │  ├─ 📁 lib/
│  │  │  ├─ 📁 ferr/
│  │  │  │  ├─ ai-studio.js
│  │  │  │  ├─ banco-neon_html.js
│  │  │  │  ├─ calculadora-sentenca_html.js
│  │  │  │  ├─ colador_html.js
│  │  │  │  ├─ comunicacoes_html.js
│  │  │  │  ├─ conversor-indices_html.js
│  │  │  │  ├─ datajud_html.js
│  │  │  │  ├─ estudio-historias.js
│  │  │  │  ├─ extrator_html.js
│  │  │  │  ├─ extrator-juridico_html.js
│  │  │  │  ├─ extrator-regras_html.js
│  │  │  │  ├─ gerenciador-chaves_html.js
│  │  │  │  ├─ limpador_html.js
│  │  │  │  ├─ meu-chat.js
│  │  │  │  ├─ montador_html.js
│  │  │  │  ├─ montador-padroes_html.js
│  │  │  │  ├─ navegador-sk.js
│  │  │  │  ├─ perito_html.js
│  │  │  │  ├─ testar-ia_html.js
│  │  │  │  ├─ token-pdpj_html.js
│  │  │  │  └─ transcrever_html.js
│  │  │  ├─ conta-neon.js
│  │  │  ├─ nuvem-neon.js
│  │  │  ├─ playground-replit.js
│  │  │  ├─ reconhecer.js
│  │  │  ├─ saldo-comum.js
│  │  │  └─ segredos.js
│  │  ├─ 00-core.js
│  │  ├─ 10-ia.js
│  │  ├─ 11-saldo.js
│  │  ├─ 12-online.js
│  │  ├─ 12-voz.js
│  │  ├─ 13-nuvem.js
│  │  ├─ 14-entrada.js
│  │  ├─ 15-importar.js
│  │  ├─ 16-internet.js
│  │  ├─ 17-banco.js
│  │  ├─ 18-texto.js
│  │  ├─ 19-bd.js
│  │  ├─ 20-processar.js
│  │  ├─ 21-motor.js
│  │  ├─ 22-drive.js
│  │  ├─ 25-regras.js
│  │  ├─ 30-editor.js
│  │  ├─ 35-docx.js
│  │  ├─ 40-conversa.js
│  │  ├─ 42-voz-conversa.js
│  │  ├─ 45-clientes.js
│  │  ├─ 50-documentos.js
│  │  ├─ 52-github.js
│  │  ├─ 55-biblioteca.js
│  │  ├─ 56-restaurar.js
│  │  ├─ 60-codigos.js
│  │  ├─ 70-ferramentas.js
│  │  ├─ 80-config.js
│  │  ├─ 99-app.js
│  │  ├─ conta-neon-embutida.js
│  │  ├─ janela-pc.js
│  │  ├─ nuvem-embutida.js
│  │  └─ tema.js
│  ├─ 📁 kits/
│  │  └─ voz-francisco.py
│  ├─ 📁 lib/
│  │  ├─ jszip-LICENSE.md
│  │  └─ jszip.min.js
│  ├─ 📁 netlify/
│  │  └─ 📁 functions/
│  │     └─ datajud.js
│  ├─ 📁 ollama/
│  │  ├─ arrumar-tudo-pc.bat
│  │  ├─ arrumar-tudo-termux.sh
│  │  ├─ consertar-ollama-pc.bat
│  │  ├─ consertar-ollama-termux.sh
│  │  ├─ faxina-pc.bat
│  │  └─ faxina-termux.sh
│  ├─ favicon.ico
│  ├─ index.html
│  ├─ LEIA-ME.md
│  ├─ manifest.json
│  ├─ netlify.toml
│  ├─ per1.png
│  ├─ README.md
│  ├─ service-worker.js
│  └─ sw.js
├─ 📁 electron/
│  ├─ faxina.cjs
│  ├─ instalar.nsh
│  ├─ main.cjs
│  ├─ navegador.html
│  ├─ ponte.cjs
│  ├─ preload-nav.cjs
│  ├─ preload.cjs
│  ├─ saude.cjs
│  ├─ terminal.cjs
│  └─ voz.cjs
├─ 📁 icons/
│  ├─ apple-touch-icon.png
│  ├─ icon-128.png
│  ├─ icon-144.png
│  ├─ icon-152.png
│  ├─ icon-16.png
│  ├─ icon-180.png
│  ├─ icon-192.png
│  ├─ icon-32.png
│  ├─ icon-384.png
│  ├─ icon-48.png
│  ├─ icon-512.png
│  ├─ icon-72.png
│  ├─ icon-96.png
│  ├─ icon.svg
│  ├─ maskable-192.png
│  ├─ maskable-512.png
│  └─ maskable.svg
├─ .gitignore
├─ ABRIR-JURIDICO.bat
├─ favicon.ico
├─ index.html
├─ LEIA-ME.md
├─ manifest.json
├─ package.json
└─ service-worker.js
```
