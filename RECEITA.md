# 🧬 Receita para recriar: AI Studio PC

_Gerada sem IA, lendo 297 arquivo(s). Serve para remontar este app como HTML modular — com qualquer IA, um arquivo por vez._

## 1. O que é

- **Nome:** AI Studio PC
- **Partes de código:** 208 (24 tela, 180 logica, 0 servidor, 0 dados, 4 estilo)
- **Tem servidor (rotas /api):** não — dá para ser só HTML
- **Peças de fora (bibliotecas):** child_process, crypto, electron, fs, http, msedge-tts, net, os, path, pg, ws

## 2. Estrutura modular proposta

```
index.html            ← a página; chama os módulos NA ORDEM
css/app.css           ← o visual
js/00-core.js         ← a "locomotiva": cria window.APP (registrar, guardar, avisar)
js/10-ais-tudo.js     ← AI Studio — ais-tudo.js (08/12-L) 🌓 Claro/escuro com um toque (só os  (era app/ferramentas/ai-studio/js/ais-tudo.js)
js/15-baixar-seguro.js← AI Studio — baixar-seguro.js (11/12-A): todo "baixar" do app passa por (era app/ferramentas/ai-studio/js/baixar-seguro.js)
js/20-celular-firme.js← AI Studio — celular-firme.js (06/12-G) 1) CABEÇALHO NO CELULAR: antes, (era app/ferramentas/ai-studio/js/celular-firme.js)
js/25-conversa-celular.js← AI Studio — conversa-celular.js · 🗨 CONVERSA MAIS FÁCIL NO CELULAR (0 (era app/ferramentas/ai-studio/js/conversa-celular.js)
js/30-economico.js    ← 💰 Modo econômico — AI Studio (04/12) O que mais gastava crédito: mand (era app/ferramentas/ai-studio/js/economico.js)
js/35-editor-projeto.js← 💻 Editor ↔ Projeto ↔ Terminal — AI Studio (04/12) O 💻 Editor agora t (era app/ferramentas/ai-studio/js/editor-projeto.js)
js/40-ferramentas-extras.js← AI Studio — ferramentas-extras.js (10/12-G): as ferramentas soltas ago (era app/ferramentas/ai-studio/js/ferramentas-extras.js)
js/45-github-projeto.js← AI Studio — github-projeto.js (10/12): 🐙 PROJETO DO GITHUB, igual ao  (era app/ferramentas/ai-studio/js/github-projeto.js)
js/50-juridico-motor.js← AI Studio — juridico-motor.js (gerado da Oficina SK; + regras regex):  (era app/ferramentas/ai-studio/js/juridico-motor.js)
js/55-kits-terminal.js← Kits do terminal (Meu Chat): voz, servir, juntar, dividir, faxina — em (era app/ferramentas/ai-studio/js/kits-terminal.js)
js/60-modo-juridico.js← AI Studio — modo-juridico.js (13/12-A) · ⚖️ MODO JURÍDICO O mesmo jeit (era app/ferramentas/ai-studio/js/modo-juridico.js)
js/65-pacotes.js      ← AI Studio — pacotes.js (05/12) 📚 PACOTES DE INSTRUÇÃO que você LIGA q (era app/ferramentas/ai-studio/js/pacotes.js)
js/70-partes-juntar.js← AI Studio — partes-juntar.js · ✂️ DIVIDIR e 🧩 JUNTAR, DENTRO do chat  (era app/ferramentas/ai-studio/js/partes-juntar.js)
js/75-pc-acoes.js     ← AI Studio — pc-acoes.js (01/12) ⚡ AÇÕES NO TERMINAL, num toque — o "te (era app/ferramentas/ai-studio/js/pc-acoes.js)
js/80-pc-extras.js    ← logica (era app/ferramentas/ai-studio/js/pc-extras.js)
js/85-ponte-pai.js    ← 🔗 Ponte com quem abriu o AI Studio (Caça-Bug, jurídico…) — 04/12 Fala (era app/ferramentas/ai-studio/js/ponte-pai.js)
js/90-previa-viva.js  ← AI Studio — previa-viva.js (11/12-A) · 👁 PRÉVIA QUE RODA PROJETO MODU (era app/ferramentas/ai-studio/js/previa-viva.js)
js/91-receitas-leitor.js← receitas-leitor.js (13/12-A) · 📜 lê receita de QUALQUER jeito que a I (era app/ferramentas/ai-studio/js/receitas-leitor.js)
js/92-receitas-prontas.js← AI Studio — receitas-prontas.js (13/12): as receitas que já vêm dentro (era app/ferramentas/ai-studio/js/receitas-prontas.js)
js/93-receitas.js     ← logica (era app/ferramentas/ai-studio/js/receitas.js)
js/94-repo-ais.js     ← AI Studio — repo-ais.js (05/12): ☁️ o repositório do GitHub como banco (era app/ferramentas/ai-studio/js/repo-ais.js)
js/95-rodar-projeto.js← ▶ Rodar meu projeto · 🧩 Juntar num HTML — AI Studio (04/12) Um lugar  (era app/ferramentas/ai-studio/js/rodar-projeto.js)
js/96-saldo-comum.js  ← 💳 SALDO E PREÇO — comum ao AI Studio e ao Meu Chat (05/12) - Você col (era app/ferramentas/ai-studio/js/saldo-comum.js)
js/97-sk-repo.js      ← ☁️ REPOSITÓRIO COMO BANCO — comum aos apps (05/12) Igual ao da Replit: (era app/ferramentas/ai-studio/js/sk-repo.js)
js/98-tela-compacta.js← AI Studio — tela-compacta.js (06/12-J) Mais espaço para ver a conversa (era app/ferramentas/ai-studio/js/tela-compacta.js)
js/98-terminal-chat.js← AI Studio — terminal-chat.js (06/12-I) · ⌨️ TERMINAL NO CHAT (liga e d (era app/ferramentas/ai-studio/js/terminal-chat.js)
js/98-voz-ais.js      ← AI Studio — voz-ais.js (05/12): liga o 🎙 Conversar por voz (SK_VOZ) n (era app/ferramentas/ai-studio/js/voz-ais.js)
js/98-voz-conversa.js ← 🎙 CONVERSAR POR VOZ — comum ao ⚡ AI Studio e ao 💬 Chat oficial (05/1 (era app/ferramentas/ai-studio/js/voz-conversa.js)
js/98-zip-indice.js   ← 📑 Índice do zip — AI Studio (04/12) Antes de mandar um projeto .zip p (era app/ferramentas/ai-studio/js/zip-indice.js)
js/98-juntar.js       ← -*- coding: utf-8 -*- (era app/ferramentas/ai-studio/kits/juntar.py)
js/98-organizar.js    ← -*- coding: utf-8 -*- (era app/ferramentas/ai-studio/kits/organizar.py)
js/98-servir.js       ← -*- coding: utf-8 -*- (era app/ferramentas/ai-studio/kits/servir.py)
js/98-voz-francisco.js← !/usr/bin/env python3 -*- coding: utf-8 -*- (era app/ferramentas/ai-studio/kits/voz-francisco.py)
js/98-segredos.js     ← 🛡 SEGREDOS (20/11) — reconhece CHAVES SECRETAS para elas não irem par (era app/ferramentas/ai-studio/lib/segredos.js)
js/98-base.js         ← Estúdio de Histórias — 00-base.js: peças comuns (banco no aparelho, av (era app/ferramentas/estudio-historias/js/00-base.js)
js/98-ia.js           ← Estúdio de Histórias — 10-ia.js: chama a IA (Gemini, Groq, OpenRouter  (era app/ferramentas/estudio-historias/js/10-ia.js)
js/98-caso.js         ← Estúdio de Histórias — 20-caso.js: contar o caso (falando ou escrevend (era app/ferramentas/estudio-historias/js/20-caso.js)
js/98-roteiro.js      ← Estúdio de Histórias — 30-roteiro.js: ver e mudar as cenas do roteiro (era app/ferramentas/estudio-historias/js/30-roteiro.js)
js/98-voz.js          ← Estúdio de Histórias — 40-voz.js: quem narra cada cena. 🎙️ a sua voz  (era app/ferramentas/estudio-historias/js/40-voz.js)
js/98-som.js          ← Estúdio de Histórias — 42-som.js: deixar a voz gravada limpa e "de loc (era app/ferramentas/estudio-historias/js/42-som.js)
js/98-voz-ia.js       ← Estúdio de Histórias — 44-voz-ia.js: outras vozes para narrar. 🤖 Voz  (era app/ferramentas/estudio-historias/js/44-voz-ia.js)
js/98-musica.js       ← Estúdio de Histórias — 46-musica.js: música de fundo criada pelo própr (era app/ferramentas/estudio-historias/js/46-musica.js)
js/98-voz-clonada.js  ← Estúdio de Histórias — 47-voz-clonada.js: 🧬 a SUA voz falando qualque (era app/ferramentas/estudio-historias/js/47-voz-clonada.js)
js/98-imagens.js      ← Estúdio de Histórias — 50-imagens.js: uma imagem para cada cena (criad (era app/ferramentas/estudio-historias/js/50-imagens.js)
js/98-imagens-ia.js   ← Estúdio de Histórias — 52-imagens-ia.js: criar imagens com IA, adaptad (era app/ferramentas/estudio-historias/js/52-imagens-ia.js)
js/98-video.js        ← Estúdio de Histórias — 60-video.js: junta voz + imagens + legenda e gr (era app/ferramentas/estudio-historias/js/60-video.js)
js/98-config.js       ← Estúdio de Histórias — 70-config.js: chave da IA e projeto (era app/ferramentas/estudio-historias/js/70-config.js)
js/98-arrumar.js      ← Estúdio de Histórias — 75-arrumar.js: 🧰 Arrumar tudo / 🧹 Faxina. PC  (era app/ferramentas/estudio-historias/js/75-arrumar.js)
js/98-inicio.js       ← Estúdio de Histórias — 90-inicio.js: abre o último projeto e liga as a (era app/ferramentas/estudio-historias/js/90-inicio.js)
js/98-voz-clonada.js  ← -*- coding: utf-8 -*- (era app/ferramentas/estudio-historias/voz-clonada.py)
js/98-voz-francisco.js← !/usr/bin/env python3 -*- coding: utf-8 -*- (era app/ferramentas/estudio-historias/voz-francisco.py)
js/98-base.js         ← Meu Chat — 00-base.js: peças comuns (MC) (era app/ferramentas/meu-chat/js/00-base.js)
js/98-banco.js        ← Meu Chat — 10-banco.js: onde tudo fica guardado (IndexedDB do aparelho (era app/ferramentas/meu-chat/js/10-banco.js)
js/98-online.js       ← Meu Chat — 11-online.js · ☁️ MODO ONLINE (IGUAL À REPLIT) (19/11) Ante (era app/ferramentas/meu-chat/js/11-online.js)
js/98-nuvem.js        ← Meu Chat — 12-nuvem.js · ☁️ NUVEM (Supabase) — 17/11 - O chat continua (era app/ferramentas/meu-chat/js/12-nuvem.js)
js/98-aovivo.js       ← Meu Chat — 13-aovivo.js · ⚡ AO VIVO (20/11) O que você escreve num apa (era app/ferramentas/meu-chat/js/13-aovivo.js)
js/98-entrada.js      ← Meu Chat — 14-entrada.js · 🔑 TELA DE LOGIN NA ENTRADA (17/11) Igual à (era app/ferramentas/meu-chat/js/14-entrada.js)
js/98-ver-nuvem.js    ← Meu Chat — 16-ver-nuvem.js · 📊 VER A NUVEM (20/11) Uma janela para CO (era app/ferramentas/meu-chat/js/16-ver-nuvem.js)
js/98-provedores.js   ← Meu Chat — 20-provedores.js: conversar com as IAs (Gemini, Groq, OpenR (era app/ferramentas/meu-chat/js/20-provedores.js)
js/98-memoria.js      ← Meu Chat — 30-memoria.js: 🧠 a memória que vai junto em TODA conversa. (era app/ferramentas/meu-chat/js/30-memoria.js)
js/98-contextos.js    ← Meu Chat — 33-contextos.js: 📌 CONTEXTOS — "cartões" de assunto que vo (era app/ferramentas/meu-chat/js/33-contextos.js)
js/98-guia.js         ← 🧭 Painel do Guia (16/11): o que é cada app do Maikon, a versão atual  (era app/ferramentas/meu-chat/js/34-guia.js)
js/98-jeito.js        ← Meu Chat — 35-jeito.js: 🎭 O JEITO DE CADA IA. Para não ter "mudança d (era app/ferramentas/meu-chat/js/35-jeito.js)
js/98-gasto.js        ← Meu Chat — 36-gasto.js · 💰 QUANTO GASTOU (17/11) Igual ao da Monica:  (era app/ferramentas/meu-chat/js/36-gasto.js)
js/98-arquivos.js     ← Meu Chat — 37-arquivos.js · 📎 ARQUIVOS, 📦 ZIP e 🔤 ACENTOS (17/11) - (era app/ferramentas/meu-chat/js/37-arquivos.js)
js/98-limpo.js        ← Meu Chat — 37-limpo.js (05/12) 🧹 SEM COMANDO INTERNO: um toque deslig (era app/ferramentas/meu-chat/js/37-limpo.js)
js/98-codigos.js      ← Meu Chat — 38-codigos.js · 🧪 MEUS CÓDIGOS (17/11) Igual ao playground (era app/ferramentas/meu-chat/js/38-codigos.js)
js/98-voz-conversa.js ← Meu Chat — 38-voz-conversa.js (05/12): liga o 🎙 Conversar por voz (SK (era app/ferramentas/meu-chat/js/38-voz-conversa.js)
js/98-qr.js           ← Meu Chat — 39-qr.js · 🔳 LER QR CODE (17/11) Aponta a câmera (ou escol (era app/ferramentas/meu-chat/js/39-qr.js)
js/98-voz.js          ← Meu Chat — 40-voz.js: 🎤 falar (ditado) e 🔊 ouvir a resposta. 🔊 DOIS (era app/ferramentas/meu-chat/js/40-voz.js)
js/98-pronto.js       ← Meu Chat — 41-pronto.js · 🔔 AVISO DE "RESPOSTA PRONTA" (18/11) Para o (era app/ferramentas/meu-chat/js/41-pronto.js)
js/98-testar.js       ← Meu Chat — 42-testar.js · 🧪 TESTAR O CÓDIGO AQUI DENTRO (a "sandbox") (era app/ferramentas/meu-chat/js/42-testar.js)
js/98-links.js        ← Meu Chat — 43-links.js · 🔗 LINKS E NAVEGADOR INTERNO (18/11) Um "cola (era app/ferramentas/meu-chat/js/43-links.js)
js/98-docs.js         ← Meu Chat — 44-docs.js · 📄 DOCUMENTAÇÃO DOS PROJETOS (18/11) Cada proj (era app/ferramentas/meu-chat/js/44-docs.js)
js/98-mesa.js         ← Meu Chat — 45-mesa.js · 🧰 MESA DO LADO (18/11) — para tela grande (co (era app/ferramentas/meu-chat/js/45-mesa.js)
js/98-mesa-kits.js    ← Meu Chat — 46-mesa-kits.js (10/12): 🧰 os KITS dentro da mesa (a "caix (era app/ferramentas/meu-chat/js/46-mesa-kits.js)
js/98-internet.js     ← Meu Chat — 50-internet.js: 🌐 pesquisar e 🔗 ler links. - Gemini e Cla (era app/ferramentas/meu-chat/js/50-internet.js)
js/98-previa.js       ← Meu Chat — 60-previa.js: 👁 ver o código funcionando, na hora. - HTML: (era app/ferramentas/meu-chat/js/60-previa.js)
js/98-texto.js        ← Meu Chat — 70-texto.js: mostra a resposta da IA bonitinha (negrito, li (era app/ferramentas/meu-chat/js/70-texto.js)
js/98-chat.js         ← Meu Chat — 80-chat.js: a conversa (mensagens, fotos, mandar, parar, li (era app/ferramentas/meu-chat/js/80-chat.js)
js/98-config.js       ← Meu Chat — 85-config.js: ⚙️ chaves das IAs, modelo, busca, voz, instru (era app/ferramentas/meu-chat/js/85-config.js)
js/98-cofre.js        ← Meu Chat — 87-cofre.js: 🔐 Cofre de chaves. Mostra cada chave guardada (era app/ferramentas/meu-chat/js/87-cofre.js)
js/98-repo-terminal.js← logica (era app/ferramentas/meu-chat/js/88-repo-terminal.js)
js/98-kits.js         ← Meu Chat — 89-kits.js (08/12-B) · 🧰 KITS NO TERMINAL + ✂️ DIVIDIR / ? (era app/ferramentas/meu-chat/js/89-kits.js)
js/98-backup.js       ← Meu Chat — 90-backup.js: 💾 backup de tudo (conversas + memória + ajus (era app/ferramentas/meu-chat/js/90-backup.js)
js/98-restaurar.js    ← Meu Chat — 91-restaurar.js · ♻️ RESTAURAR QUALQUER BACKUP (18/11) O ⤒  (era app/ferramentas/meu-chat/js/91-restaurar.js)
js/98-ponte-lab.js    ← 🔬 Ponte com o Laboratório: quando o Meu Chat está DENTRO do Laboratór (era app/ferramentas/meu-chat/js/95-ponte-lab.js)
js/98-janela-pc.js    ← 🖥 JANELA DO PC (18/11) — igual ao Mini SK para PC: um botão para a ja (era app/ferramentas/meu-chat/js/janela-pc.js)
js/98-cofre-arquivo.js← 🔐 Arquivo de chaves do Maikon — o MESMO formato no Mini SK, no Meu Ch (era app/ferramentas/meu-chat/js/lib/cofre-arquivo.js)
js/98-ferramentas-lista.js← lista das ferramentas sem IA (20/11) — usada pela 🧰 Mesa (era app/ferramentas/meu-chat/js/lib/ferramentas-lista.js)
js/98-ferramentas-montadas.js← Meu Chat — ferramentas MONTADAS (04/12, Caça-Bug 2.9) Antes cada ferra (era app/ferramentas/meu-chat/js/lib/ferramentas-montadas.js)
js/98-guia-maikon.js  ← 🧭 Guia das ferramentas do Maikon — o MESMO texto em todos os apps (Mi (era app/ferramentas/meu-chat/js/lib/guia-maikon.js)
js/98-guia-versoes.js ← 🧭 Guia das VERSÕES — o que é cada app do Maikon, qual a versão atual, (era app/ferramentas/meu-chat/js/lib/guia-versoes.js)
js/98-kits-terminal.js← Kits do terminal (Meu Chat): voz, servir, juntar, dividir, faxina — em (era app/ferramentas/meu-chat/js/lib/kits-terminal.js)
js/98-nuvem-neon.js   ← 🐘 Nuvem pelo NEON (17/11) — usada pelo Meu Chat e pelo SK Jurídico HT (era app/ferramentas/meu-chat/js/lib/nuvem-neon.js)
js/98-playground-replit.js← logica (era app/ferramentas/meu-chat/js/lib/playground-replit.js)
js/98-reconhecer.js   ← ♻️ RECONHECER (18/11) — a mesma peça no Meu Chat, no SK Jurídico HTML  (era app/ferramentas/meu-chat/js/lib/reconhecer.js)
js/98-saldo-comum.js  ← 💳 SALDO E PREÇO — comum ao AI Studio e ao Meu Chat (05/12) - Você col (era app/ferramentas/meu-chat/js/lib/saldo-comum.js)
js/98-segredos.js     ← 🛡 SEGREDOS (20/11) — reconhece CHAVES SECRETAS para elas não irem par (era app/ferramentas/meu-chat/js/lib/segredos.js)
js/98-voz-conversa.js ← 🎙 CONVERSAR POR VOZ — comum ao ⚡ AI Studio e ao 💬 Chat oficial (05/1 (era app/ferramentas/meu-chat/js/lib/voz-conversa.js)
js/98-nuvem-embutida.js← ☁️ SUPABASE EMBUTIDO (17/11 · 20/11: projeto do Maikon, conta maikonmg (era app/ferramentas/meu-chat/js/nuvem-embutida.js)
js/98-voz-francisco.js← !/usr/bin/env python3 -*- coding: utf-8 -*- (era app/ferramentas/meu-chat/voz-francisco.py)
js/98-base.js         ← Navegador SK — 00-base.js: peças comuns (era app/ferramentas/navegador-sk/js/00-base.js)
js/98-busca.js        ← Navegador SK — 10-busca.js: busca o site. No APK: direto (o Android nã (era app/ferramentas/navegador-sk/js/10-busca.js)
js/98-traducao.js     ← Navegador SK — 20-traducao.js: traduz para o português, de graça (trad (era app/ferramentas/navegador-sk/js/20-traducao.js)
js/98-leitura.js      ← Navegador SK — 30-leitura.js: tira só o texto principal da página (mod (era app/ferramentas/navegador-sk/js/30-leitura.js)
js/98-pagina.js       ← Navegador SK — 40-pagina.js: mostra o site aqui dentro (🌐 Página) ou  (era app/ferramentas/navegador-sk/js/40-pagina.js)
js/98-guardar.js      ← Navegador SK — 50-guardar.js: favoritos, histórico, páginas guardadas  (era app/ferramentas/navegador-sk/js/50-guardar.js)
js/98-inicio.js       ← Navegador SK — 90-inicio.js: liga os botões e reabre a última página ( (era app/ferramentas/navegador-sk/js/90-inicio.js)
js/98-ia.js           ← Assistente Jurídico — 10-ia.js Fala com a IA. Principal: Google Gemini (era app/js/10-ia.js)
js/98-saldo.js        ← Assistente Jurídico — 11-saldo.js (05/12) 💳 QUANTO CUSTOU E QUANTO RE (era app/js/11-saldo.js)
js/98-online.js       ← SK Jurídico HTML — 12-online.js · ☁️ MODO ONLINE (IGUAL À REPLIT) (19/ (era app/js/12-online.js)
js/98-voz.js          ← Assistente Jurídico — 12-voz.js 🎤 Ditado (falar e virar texto) e 🔊 l (era app/js/12-voz.js)
js/98-nuvem.js        ← SK Jurídico HTML — 13-nuvem.js · ☁️ NUVEM (Supabase) — 17/11 - O MESMO (era app/js/13-nuvem.js)
js/98-entrada.js      ← SK Jurídico HTML — 14-entrada.js · 🔑 TELA DE LOGIN NA ENTRADA (17/11) (era app/js/14-entrada.js)
js/98-importar.js     ← Assistente Jurídico — 15-importar.js Lê arquivos: PDF, Word (.docx), T (era app/js/15-importar.js)
js/98-internet.js     ← Assistente Jurídico — 16-internet.js 🌐 Pesquisa na internet para QUAL (era app/js/16-internet.js)
js/98-banco.js        ← SK Jurídico HTML — 17-banco.js · 🗄 BANCO (23/11) — igual ao painel do (era app/js/17-banco.js)
js/98-texto.js        ← Assistente Jurídico — 18-texto.js Transforma o texto que a IA devolve  (era app/js/18-texto.js)
js/98-bd.js           ← logica (era app/js/19-bd.js)
js/98-processar.js    ← Assistente Jurídico — 20-processar.js ⚡ Processar: cole/abra o texto d (era app/js/20-processar.js)
js/98-motor.js        ← SK Jurídico HTML — 21-motor.js · ⚙️ O MOTOR DO SEU JURÍDICO (17/11) Os (era app/js/21-motor.js)
js/98-drive.js        ← Assistente Jurídico — 22-drive.js ☁️ GOOGLE DRIVE DIRETO: manda e busc (era app/js/22-drive.js)
js/98-regras.js       ← Assistente Jurídico — 25-regras.js 📜 O "cérebro" do seu escritório, q (era app/js/25-regras.js)
js/98-editor.js       ← Assistente Jurídico — 30-editor.js ✏️ Editor com formatação de verdade (era app/js/30-editor.js)
js/98-docx.js         ← Assistente Jurídico — 35-docx.js ⬇ Word de VERDADE (.docx), feito aqui (era app/js/35-docx.js)
js/98-conversa.js     ← Assistente Jurídico — 40-conversa.js 💬 Conversa com a IA sobre o caso (era app/js/40-conversa.js)
js/98-voz-conversa.js ← logica (era app/js/42-voz-conversa.js)
js/98-clientes.js     ← Assistente Jurídico — 45-clientes.js  (02/12) 👥 Cadastro de clientes  (era app/js/45-clientes.js)
js/98-documentos.js   ← Assistente Jurídico — 50-documentos.js 📁 Documentos salvos no aparelh (era app/js/50-documentos.js)
js/98-github.js       ← Assistente Jurídico — 52-github.js  (04/12) ☁️ GITHUB COMO "NUVEM" — s (era app/js/52-github.js)
js/98-biblioteca.js   ← Assistente Jurídico — 55-biblioteca.js 📐 Modelos (peças prontas com [ (era app/js/55-biblioteca.js)
js/98-restaurar.js    ← SK Jurídico HTML — 56-restaurar.js · ♻️ RESTAURAR QUALQUER BACKUP (18/ (era app/js/56-restaurar.js)
js/98-codigos.js      ← Assistente Jurídico — 60-codigos.js 🧪 MEUS CÓDIGOS: playground que GU (era app/js/60-codigos.js)
js/98-ferramentas.js  ← Assistente Jurídico — 70-ferramentas.js 🧰 As ferramentas que já funci (era app/js/70-ferramentas.js)
js/98-config.js       ← Assistente Jurídico — 80-config.js ⚙️ Chave da IA (Gemini grátis + Gro (era app/js/80-config.js)
js/98-conta-neon-embutida.js← 🐘 CONTA NO NEON EMBUTIDA (26/11) — igual à Replit: abriu em qualquer  (era app/js/conta-neon-embutida.js)
js/98-janela-pc.js    ← 🖥 JANELA DO PC (18/11) — igual ao Mini SK para PC: um botão para a ja (era app/js/janela-pc.js)
js/98-conta-neon.js   ← logica (era app/js/lib/conta-neon.js)
js/98-ai-studio.js    ← logica (era app/js/lib/ferr/ai-studio.js)
js/98-banco-neon-html.js← logica (era app/js/lib/ferr/banco-neon_html.js)
js/98-calculadora-sentenca-html.js← logica (era app/js/lib/ferr/calculadora-sentenca_html.js)
js/98-colador-html.js ← logica (era app/js/lib/ferr/colador_html.js)
js/98-comunicacoes-html.js← logica (era app/js/lib/ferr/comunicacoes_html.js)
js/98-conversor-indices-html.js← logica (era app/js/lib/ferr/conversor-indices_html.js)
js/98-datajud-html.js ← logica (era app/js/lib/ferr/datajud_html.js)
js/98-estudio-historias.js← logica (era app/js/lib/ferr/estudio-historias.js)
js/98-extrator-html.js← logica (era app/js/lib/ferr/extrator_html.js)
js/98-extrator-juridico-html.js← logica (era app/js/lib/ferr/extrator-juridico_html.js)
js/98-extrator-regras-html.js← logica (era app/js/lib/ferr/extrator-regras_html.js)
js/98-gerenciador-chaves-html.js← logica (era app/js/lib/ferr/gerenciador-chaves_html.js)
js/98-limpador-html.js← logica (era app/js/lib/ferr/limpador_html.js)
js/98-meu-chat.js     ← logica (era app/js/lib/ferr/meu-chat.js)
js/98-montador-html.js← logica (era app/js/lib/ferr/montador_html.js)
js/98-montador-padroes-html.js← logica (era app/js/lib/ferr/montador-padroes_html.js)
js/98-navegador-sk.js ← logica (era app/js/lib/ferr/navegador-sk.js)
js/98-perito-html.js  ← logica (era app/js/lib/ferr/perito_html.js)
js/98-testar-ia-html.js← logica (era app/js/lib/ferr/testar-ia_html.js)
js/98-token-pdpj-html.js← logica (era app/js/lib/ferr/token-pdpj_html.js)
js/98-transcrever-html.js← logica (era app/js/lib/ferr/transcrever_html.js)
js/98-nuvem-neon.js   ← 🐘 Nuvem pelo NEON (17/11) — usada pelo Meu Chat e pelo SK Jurídico HT (era app/js/lib/nuvem-neon.js)
js/98-playground-replit.js← logica (era app/js/lib/playground-replit.js)
js/98-reconhecer.js   ← ♻️ RECONHECER (18/11) — a mesma peça no Meu Chat, no SK Jurídico HTML  (era app/js/lib/reconhecer.js)
js/98-saldo-comum.js  ← 💳 SALDO E PREÇO — comum ao AI Studio e ao Meu Chat (05/12) - Você col (era app/js/lib/saldo-comum.js)
js/98-segredos.js     ← 🛡 SEGREDOS (20/11) — reconhece CHAVES SECRETAS para elas não irem par (era app/js/lib/segredos.js)
js/98-nuvem-embutida.js← ☁️ SUPABASE EMBUTIDO (17/11 · 20/11: projeto do Maikon, conta maikonmg (era app/js/nuvem-embutida.js)
js/98-tema.js         ← 🎨 TEMA — trocar as cores do app (18/11). O mesmo arquivo em todos os  (era app/js/tema.js)
js/98-voz-francisco.js← !/usr/bin/env python3 -*- coding: utf-8 -*- (era app/kits/voz-francisco.py)
js/98-datajud.js      ← 📡 Ponte do DataJud (CNJ) — a API pública não deixa ser chamada direto (era app/netlify/functions/datajud.js)
js/98-faxina.js       ← 🧹 Faxina do computador — SK Jurídico para PC (27/11-X) Tudo em Node,  (era electron/faxina.cjs)
js/98-ponte.js        ← Ponte de arquivos do Mini SK — no PC, o próprio programa liga (no celu (era electron/ponte.cjs)
js/98-terminal.js     ← Terminal do computador para o Mini SK — fala o mesmo "idioma" do ttyd  (era electron/terminal.cjs)
js/98-saude.js        ← 🩺 Saúde do computador — para o Mini SK para PC. Mostra, em português  (era electron/saude.cjs)
js/98-voz.js          ← 🗣 voz.cjs — a voz Francisco GRÁTIS, já DENTRO do programa do PC (não  (era electron/voz.cjs)
js/98-preload-nav.js  ← 🌐 o Navegador do Mini SK só pode pedir uma coisa ao programa: abrir a (era electron/preload-nav.cjs)
js/98-preload.js      ← Conta para o Mini SK que ele está no PC (terminal e ponte já ligados p (era electron/preload.cjs)
js/98-ai-studio.js    ← AI Studio PC — Título (era app/ferramentas/ai-studio/index.html)
js/98-banco-neon.js   ← Banco de Dados (Neon) — 🗄 Banco de Dados (Neon) v27/11 (era app/ferramentas/banco-neon.html)
js/98-calculadora-sentenca.js← Calculadora de Sentença — Modelo Geral (v25/11-A) — Auditoria Financei (era app/ferramentas/calculadora-sentenca.html)
js/98-colador.js      ← Colador de Links — 🔗 Colador de Links (era app/ferramentas/colador.html)
js/98-comunicacoes.js ← Comunicações Processuais — ⚖️ Comunicações Processuais (era app/ferramentas/comunicacoes.html)
js/98-conversor-indices.js← Conversor de Índices — Conversor de índices (era app/ferramentas/conversor-indices.html)
js/98-datajud.js      ← Processos e Jurisprudência (CNJ) — Processos e jurisprudência (era app/ferramentas/datajud.html)
js/98-estudio-historias.js← Estúdio de Histórias (era app/ferramentas/estudio-historias/index.html)
js/98-extrator-juridico.js← Extrator Jurídico — Maikon Caldeira OAB/MG 183712 (era app/ferramentas/extrator-juridico.html)
js/98-extrator-regras.js← Extrator de Regras — 🧩 Extrator de Regras (era app/ferramentas/extrator-regras.html)
js/98-extrator.js     ← Extrator de Sites — 🛠️ Extrator de Sites (era app/ferramentas/extrator.html)
js/98-gerenciador-chaves.js← Gerenciador de Chaves — 🔑 Gerenciador de Chaves 27/11 (era app/ferramentas/gerenciador-chaves.html)
js/98-limpador.js     ← Limpador de Processos — Limpador de Processos (era app/ferramentas/limpador.html)
js/98-meu-chat.js     ← Meu Chat (era app/ferramentas/meu-chat/index.html)
js/98-montador-padroes.js← Montador de Padrões — 🧩 Montador de Padrões (era app/ferramentas/montador-padroes.html)
js/98-montador.js     ← Montador Universal — 🧩 Montador Universal (era app/ferramentas/montador.html)
js/98-navegador-sk.js ← Navegador SK (era app/ferramentas/navegador-sk/index.html)
js/98-perito.js       ← Perito de Metadados — Perito de Metadados (era app/ferramentas/perito.html)
js/98-testar-ia.js    ← Testar chave de IA — 🔌 Testar chave de IA (era app/ferramentas/testar-ia.html)
js/98-token-pdpj.js   ← Consulta PDPJ — chave PEM e token — 🔐 Consulta PDPJ — chave PEM (era app/ferramentas/token-pdpj.html)
js/98-transcrever.js  ← Transcrever Áudio — 🎙 Transcrever Áudio (era app/ferramentas/transcrever.html)
js/98-app.js          ← SK Jurídico HTML (era app/index.html)
js/98-navegador.js    ← 🌐 Navegador — Mini SK (era electron/navegador.html)
js/98-inicio.js       ← sk-juridico-html-pc (3) — sk-juridico-html-pc (3) (era index.html)
js/99-app.js          ← o último: monta a tela com o que embarcou
```

## 3. As partes, uma por uma

| # | Era | Vira | Tipo | O que faz | Usa |
|---|---|---|---|---|---|
| 1 | `app/ferramentas/ai-studio/js/ais-tudo.js` | `js/10-ais-tudo.js` | logica | AI Studio — ais-tudo.js (08/12-L) 🌓 Claro/escuro com um toque (só os temas simples). 🧰 K | — |
| 2 | `app/ferramentas/ai-studio/js/baixar-seguro.js` | `js/15-baixar-seguro.js` | logica | AI Studio — baixar-seguro.js (11/12-A): todo "baixar" do app passa por aqui. No celular ap | — |
| 3 | `app/ferramentas/ai-studio/js/celular-firme.js` | `js/20-celular-firme.js` | logica | AI Studio — celular-firme.js (06/12-G) 1) CABEÇALHO NO CELULAR: antes, os botões extras (? | — |
| 4 | `app/ferramentas/ai-studio/js/conversa-celular.js` | `js/25-conversa-celular.js` | logica | AI Studio — conversa-celular.js · 🗨 CONVERSA MAIS FÁCIL NO CELULAR (05/12) 1) Código/arqu | — |
| 5 | `app/ferramentas/ai-studio/js/economico.js` | `js/30-economico.js` | logica | 💰 Modo econômico — AI Studio (04/12) O que mais gastava crédito: mandar até 32 mil tokens | — |
| 6 | `app/ferramentas/ai-studio/js/editor-projeto.js` | `js/35-editor-projeto.js` | logica | 💻 Editor ↔ Projeto ↔ Terminal — AI Studio (04/12) O 💻 Editor agora trabalha com PROJETO, | — |
| 7 | `app/ferramentas/ai-studio/js/ferramentas-extras.js` | `js/40-ferramentas-extras.js` | logica | AI Studio — ferramentas-extras.js (10/12-G): as ferramentas soltas agora vêm DENTRO do app | — |
| 8 | `app/ferramentas/ai-studio/js/github-projeto.js` | `js/45-github-projeto.js` | logica | AI Studio — github-projeto.js (10/12): 🐙 PROJETO DO GITHUB, igual ao ☁️ do Meu Chat. • 📦 | — |
| 9 | `app/ferramentas/ai-studio/js/juridico-motor.js` | `js/50-juridico-motor.js` | logica | AI Studio — juridico-motor.js (gerado da Oficina SK; + regras regex): o motor do processo  | — |
| 10 | `app/ferramentas/ai-studio/js/kits-terminal.js` | `js/55-kits-terminal.js` | logica | Kits do terminal (Meu Chat): voz, servir, juntar, dividir, faxina — embutidos | — |
| 11 | `app/ferramentas/ai-studio/js/modo-juridico.js` | `js/60-modo-juridico.js` | logica | AI Studio — modo-juridico.js (13/12-A) · ⚖️ MODO JURÍDICO O mesmo jeito do AI Studio (impo | — |
| 12 | `app/ferramentas/ai-studio/js/pacotes.js` | `js/65-pacotes.js` | logica | AI Studio — pacotes.js (05/12) 📚 PACOTES DE INSTRUÇÃO que você LIGA quando quer (desligad | — |
| 13 | `app/ferramentas/ai-studio/js/partes-juntar.js` | `js/70-partes-juntar.js` | logica | AI Studio — partes-juntar.js · ✂️ DIVIDIR e 🧩 JUNTAR, DENTRO do chat (06/12) Substitui a  | — |
| 14 | `app/ferramentas/ai-studio/js/pc-acoes.js` | `js/75-pc-acoes.js` | logica | AI Studio — pc-acoes.js (01/12) ⚡ AÇÕES NO TERMINAL, num toque — o "terminal completo" do  | — |
| 15 | `app/ferramentas/ai-studio/js/pc-extras.js` | `js/80-pc-extras.js` | logica | $id, esc, lerPref, gravarPref | — |
| 16 | `app/ferramentas/ai-studio/js/ponte-pai.js` | `js/85-ponte-pai.js` | logica | 🔗 Ponte com quem abriu o AI Studio (Caça-Bug, jurídico…) — 04/12 Fala a mesma "língua" do | — |
| 17 | `app/ferramentas/ai-studio/js/previa-viva.js` | `js/90-previa-viva.js` | logica | AI Studio — previa-viva.js (11/12-A) · 👁 PRÉVIA QUE RODA PROJETO MODULAR Pega TODOS os ar | — |
| 18 | `app/ferramentas/ai-studio/js/receitas-leitor.js` | `js/91-receitas-leitor.js` | logica | receitas-leitor.js (13/12-A) · 📜 lê receita de QUALQUER jeito que a IA mandar Aceita: o . | — |
| 19 | `app/ferramentas/ai-studio/js/receitas-prontas.js` | `js/92-receitas-prontas.js` | logica | AI Studio — receitas-prontas.js (13/12): as receitas que já vêm dentro | — |
| 20 | `app/ferramentas/ai-studio/js/receitas.js` | `js/93-receitas.js` | logica | $id, toast, esc, pausa | — |
| 21 | `app/ferramentas/ai-studio/js/repo-ais.js` | `js/94-repo-ais.js` | logica | AI Studio — repo-ais.js (05/12): ☁️ o repositório do GitHub como banco (SK_REPO). ⬆ manda  | — |
| 22 | `app/ferramentas/ai-studio/js/rodar-projeto.js` | `js/95-rodar-projeto.js` | logica | ▶ Rodar meu projeto · 🧩 Juntar num HTML — AI Studio (04/12) Um lugar só para jogar o códi | — |
| 23 | `app/ferramentas/ai-studio/js/saldo-comum.js` | `js/96-saldo-comum.js` | logica | 💳 SALDO E PREÇO — comum ao AI Studio e ao Meu Chat (05/12) - Você coloca QUANTO DE CRÉDIT | — |
| 24 | `app/ferramentas/ai-studio/js/sk-repo.js` | `js/97-sk-repo.js` | logica | ☁️ REPOSITÓRIO COMO BANCO — comum aos apps (05/12) Igual ao da Replit: você põe o token do | — |
| 25 | `app/ferramentas/ai-studio/js/tela-compacta.js` | `js/98-tela-compacta.js` | logica | AI Studio — tela-compacta.js (06/12-J) Mais espaço para ver a conversa no celular: - a lin | — |
| 26 | `app/ferramentas/ai-studio/js/terminal-chat.js` | `js/98-terminal-chat.js` | logica | AI Studio — terminal-chat.js (06/12-I) · ⌨️ TERMINAL NO CHAT (liga e desliga) Ligado: o te | — |
| 27 | `app/ferramentas/ai-studio/js/voz-ais.js` | `js/98-voz-ais.js` | logica | AI Studio — voz-ais.js (05/12): liga o 🎙 Conversar por voz (SK_VOZ) neste chat. Usa a IA  | — |
| 28 | `app/ferramentas/ai-studio/js/voz-conversa.js` | `js/98-voz-conversa.js` | logica | 🎙 CONVERSAR POR VOZ — comum ao ⚡ AI Studio e ao 💬 Chat oficial (05/12) Igual ao do juríd | — |
| 29 | `app/ferramentas/ai-studio/js/zip-indice.js` | `js/98-zip-indice.js` | logica | 📑 Índice do zip — AI Studio (04/12) Antes de mandar um projeto .zip para a IA, mostra a l | — |
| 30 | `app/ferramentas/ai-studio/kits/juntar.py` | `js/98-juntar.js` | logica | -*- coding: utf-8 -*- | x.css, x.js |
| 31 | `app/ferramentas/ai-studio/kits/organizar.py` | `js/98-organizar.js` | logica | -*- coding: utf-8 -*- | — |
| 32 | `app/ferramentas/ai-studio/kits/servir.py` | `js/98-servir.js` | logica | -*- coding: utf-8 -*- | — |
| 33 | `app/ferramentas/ai-studio/kits/voz-francisco.py` | `js/98-voz-francisco.js` | logica | !/usr/bin/env python3 -*- coding: utf-8 -*- | — |
| 34 | `app/ferramentas/ai-studio/lib/segredos.js` | `js/98-segredos.js` | logica | 🛡 SEGREDOS (20/11) — reconhece CHAVES SECRETAS para elas não irem parar no chat, na IA ne | — |
| 35 | `app/ferramentas/estudio-historias/js/00-base.js` | `js/98-base.js` | logica | Estúdio de Histórias — 00-base.js: peças comuns (banco no aparelho, avisos, abas) | — |
| 36 | `app/ferramentas/estudio-historias/js/10-ia.js` | `js/98-ia.js` | logica | Estúdio de Histórias — 10-ia.js: chama a IA (Gemini, Groq, OpenRouter ou compatível) | — |
| 37 | `app/ferramentas/estudio-historias/js/20-caso.js` | `js/98-caso.js` | logica | Estúdio de Histórias — 20-caso.js: contar o caso (falando ou escrevendo) e pedir o roteiro | — |
| 38 | `app/ferramentas/estudio-historias/js/30-roteiro.js` | `js/98-roteiro.js` | logica | Estúdio de Histórias — 30-roteiro.js: ver e mudar as cenas do roteiro | — |
| 39 | `app/ferramentas/estudio-historias/js/40-voz.js` | `js/98-voz.js` | logica | Estúdio de Histórias — 40-voz.js: quem narra cada cena. 🎙️ a sua voz (gravada no teleprom | — |
| 40 | `app/ferramentas/estudio-historias/js/42-som.js` | `js/98-som.js` | logica | Estúdio de Histórias — 42-som.js: deixar a voz gravada limpa e "de locutor" (tudo no apare | — |
| 41 | `app/ferramentas/estudio-historias/js/44-voz-ia.js` | `js/98-voz-ia.js` | logica | Estúdio de Histórias — 44-voz-ia.js: outras vozes para narrar. 🤖 Voz da IA do Google (Gem | — |
| 42 | `app/ferramentas/estudio-historias/js/46-musica.js` | `js/98-musica.js` | logica | Estúdio de Histórias — 46-musica.js: música de fundo criada pelo próprio app, conforme o c | — |
| 43 | `app/ferramentas/estudio-historias/js/47-voz-clonada.js` | `js/98-voz-clonada.js` | logica | Estúdio de Histórias — 47-voz-clonada.js: 🧬 a SUA voz falando qualquer texto (no PC, com  | — |
| 44 | `app/ferramentas/estudio-historias/js/50-imagens.js` | `js/98-imagens.js` | logica | Estúdio de Histórias — 50-imagens.js: uma imagem para cada cena (criada com IA ou escolhid | — |
| 45 | `app/ferramentas/estudio-historias/js/52-imagens-ia.js` | `js/98-imagens-ia.js` | logica | Estúdio de Histórias — 52-imagens-ia.js: criar imagens com IA, adaptadas ao caso de cada c | — |
| 46 | `app/ferramentas/estudio-historias/js/60-video.js` | `js/98-video.js` | logica | Estúdio de Histórias — 60-video.js: junta voz + imagens + legenda e grava o vídeo (no próp | — |
| 47 | `app/ferramentas/estudio-historias/js/70-config.js` | `js/98-config.js` | logica | Estúdio de Histórias — 70-config.js: chave da IA e projeto | — |
| 48 | `app/ferramentas/estudio-historias/js/75-arrumar.js` | `js/98-arrumar.js` | logica | Estúdio de Histórias — 75-arrumar.js: 🧰 Arrumar tudo / 🧹 Faxina. PC (programa do Estúdio | — |
| 49 | `app/ferramentas/estudio-historias/js/90-inicio.js` | `js/98-inicio.js` | logica | Estúdio de Histórias — 90-inicio.js: abre o último projeto e liga as abas | — |
| 50 | `app/ferramentas/estudio-historias/voz-clonada.py` | `js/98-voz-clonada.js` | logica | -*- coding: utf-8 -*- | — |
| 51 | `app/ferramentas/estudio-historias/voz-francisco.py` | `js/98-voz-francisco.js` | logica | !/usr/bin/env python3 -*- coding: utf-8 -*- | — |
| 52 | `app/ferramentas/meu-chat/js/00-base.js` | `js/98-base.js` | logica | Meu Chat — 00-base.js: peças comuns (MC) | — |
| 53 | `app/ferramentas/meu-chat/js/10-banco.js` | `js/98-banco.js` | logica | Meu Chat — 10-banco.js: onde tudo fica guardado (IndexedDB do aparelho — não some ao fecha | — |
| 54 | `app/ferramentas/meu-chat/js/11-online.js` | `js/98-online.js` | logica | Meu Chat — 11-online.js · ☁️ MODO ONLINE (IGUAL À REPLIT) (19/11) Antes: cada aparelho gua | — |
| 55 | `app/ferramentas/meu-chat/js/12-nuvem.js` | `js/98-nuvem.js` | logica | Meu Chat — 12-nuvem.js · ☁️ NUVEM (Supabase) — 17/11 - O chat continua funcionando SEM int | — |
| 56 | `app/ferramentas/meu-chat/js/13-aovivo.js` | `js/98-aovivo.js` | logica | Meu Chat — 13-aovivo.js · ⚡ AO VIVO (20/11) O que você escreve num aparelho aparece no out | — |
| 57 | `app/ferramentas/meu-chat/js/14-entrada.js` | `js/98-entrada.js` | logica | Meu Chat — 14-entrada.js · 🔑 TELA DE LOGIN NA ENTRADA (17/11) Igual à Replit: abriu o Meu | — |
| 58 | `app/ferramentas/meu-chat/js/16-ver-nuvem.js` | `js/98-ver-nuvem.js` | logica | Meu Chat — 16-ver-nuvem.js · 📊 VER A NUVEM (20/11) Uma janela para CONFERIR o que está gu | — |
| 59 | `app/ferramentas/meu-chat/js/20-provedores.js` | `js/98-provedores.js` | logica | Meu Chat — 20-provedores.js: conversar com as IAs (Gemini, Groq, OpenRouter, OpenAI, DeepS | — |
| 60 | `app/ferramentas/meu-chat/js/30-memoria.js` | `js/98-memoria.js` | logica | Meu Chat — 30-memoria.js: 🧠 a memória que vai junto em TODA conversa. A IA guarda sozinha | — |
| 61 | `app/ferramentas/meu-chat/js/33-contextos.js` | `js/98-contextos.js` | logica | Meu Chat — 33-contextos.js: 📌 CONTEXTOS — "cartões" de assunto que você LIGA e DESLIGA. D | — |
| 62 | `app/ferramentas/meu-chat/js/34-guia.js` | `js/98-guia.js` | logica | 🧭 Painel do Guia (16/11): o que é cada app do Maikon, a versão atual e COMO USAR, passo a | — |
| 63 | `app/ferramentas/meu-chat/js/35-jeito.js` | `js/98-jeito.js` | logica | Meu Chat — 35-jeito.js: 🎭 O JEITO DE CADA IA. Para não ter "mudança drástica" quando troc | — |
| 64 | `app/ferramentas/meu-chat/js/36-gasto.js` | `js/98-gasto.js` | logica | Meu Chat — 36-gasto.js · 💰 QUANTO GASTOU (17/11) Igual ao da Monica: embaixo de cada resp | — |
| 65 | `app/ferramentas/meu-chat/js/37-arquivos.js` | `js/98-arquivos.js` | logica | Meu Chat — 37-arquivos.js · 📎 ARQUIVOS, 📦 ZIP e 🔤 ACENTOS (17/11) - 🔤 Lê qualquer text | — |
| 66 | `app/ferramentas/meu-chat/js/37-limpo.js` | `js/98-limpo.js` | logica | Meu Chat — 37-limpo.js (05/12) 🧹 SEM COMANDO INTERNO: um toque desliga tudo que o app col | — |
| 67 | `app/ferramentas/meu-chat/js/38-codigos.js` | `js/98-codigos.js` | logica | Meu Chat — 38-codigos.js · 🧪 MEUS CÓDIGOS (17/11) Igual ao playground do jurídico origina | — |
| 68 | `app/ferramentas/meu-chat/js/38-voz-conversa.js` | `js/98-voz-conversa.js` | logica | Meu Chat — 38-voz-conversa.js (05/12): liga o 🎙 Conversar por voz (SK_VOZ) no 💬 Chat ofi | — |
| 69 | `app/ferramentas/meu-chat/js/39-qr.js` | `js/98-qr.js` | logica | Meu Chat — 39-qr.js · 🔳 LER QR CODE (17/11) Aponta a câmera (ou escolhe um print) e o tex | — |
| 70 | `app/ferramentas/meu-chat/js/40-voz.js` | `js/98-voz.js` | logica | Meu Chat — 40-voz.js: 🎤 falar (ditado) e 🔊 ouvir a resposta. 🔊 DOIS "motores" de voz (⚙ | — |
| 71 | `app/ferramentas/meu-chat/js/41-pronto.js` | `js/98-pronto.js` | logica | Meu Chat — 41-pronto.js · 🔔 AVISO DE "RESPOSTA PRONTA" (18/11) Para o Ollama (ou qualquer | — |
| 72 | `app/ferramentas/meu-chat/js/42-testar.js` | `js/98-testar.js` | logica | Meu Chat — 42-testar.js · 🧪 TESTAR O CÓDIGO AQUI DENTRO (a "sandbox") (18/11) Sandbox = u | — |
| 73 | `app/ferramentas/meu-chat/js/43-links.js` | `js/98-links.js` | logica | Meu Chat — 43-links.js · 🔗 LINKS E NAVEGADOR INTERNO (18/11) Um "colador de links" aqui d | — |
| 74 | `app/ferramentas/meu-chat/js/44-docs.js` | `js/98-docs.js` | logica | Meu Chat — 44-docs.js · 📄 DOCUMENTAÇÃO DOS PROJETOS (18/11) Cada projeto tem um README.md | — |
| 75 | `app/ferramentas/meu-chat/js/45-mesa.js` | `js/98-mesa.js` | logica | Meu Chat — 45-mesa.js · 🧰 MESA DO LADO (18/11) — para tela grande (computador, .exe, tabl | — |
| 76 | `app/ferramentas/meu-chat/js/46-mesa-kits.js` | `js/98-mesa-kits.js` | logica | Meu Chat — 46-mesa-kits.js (10/12): 🧰 os KITS dentro da mesa (a "caixinha"). No celular a | — |
| 77 | `app/ferramentas/meu-chat/js/50-internet.js` | `js/98-internet.js` | logica | Meu Chat — 50-internet.js: 🌐 pesquisar e 🔗 ler links. - Gemini e Claude pesquisam sozinh | — |
| 78 | `app/ferramentas/meu-chat/js/60-previa.js` | `js/98-previa.js` | logica | Meu Chat — 60-previa.js: 👁 ver o código funcionando, na hora. - HTML: abre a página como  | — |
| 79 | `app/ferramentas/meu-chat/js/70-texto.js` | `js/98-texto.js` | logica | Meu Chat — 70-texto.js: mostra a resposta da IA bonitinha (negrito, listas, links, blocos  | — |
| 80 | `app/ferramentas/meu-chat/js/80-chat.js` | `js/98-chat.js` | logica | Meu Chat — 80-chat.js: a conversa (mensagens, fotos, mandar, parar, lista de conversas). C | — |
| 81 | `app/ferramentas/meu-chat/js/85-config.js` | `js/98-config.js` | logica | Meu Chat — 85-config.js: ⚙️ chaves das IAs, modelo, busca, voz, instruções, tema | — |
| 82 | `app/ferramentas/meu-chat/js/87-cofre.js` | `js/98-cofre.js` | logica | Meu Chat — 87-cofre.js: 🔐 Cofre de chaves. Mostra cada chave guardada (👁 ver, 📋 copiar) | — |
| 83 | `app/ferramentas/meu-chat/js/88-repo-terminal.js` | `js/98-repo-terminal.js` | logica | pausa, pCaixa, b64, deB64 | — |
| 84 | `app/ferramentas/meu-chat/js/89-kits.js` | `js/98-kits.js` | logica | Meu Chat — 89-kits.js (08/12-B) · 🧰 KITS NO TERMINAL + ✂️ DIVIDIR / 🔗 JUNTAR Na barra do | — |
| 85 | `app/ferramentas/meu-chat/js/90-backup.js` | `js/98-backup.js` | logica | Meu Chat — 90-backup.js: 💾 backup de tudo (conversas + memória + ajustes) e restaurar SEM | — |
| 86 | `app/ferramentas/meu-chat/js/91-restaurar.js` | `js/98-restaurar.js` | logica | Meu Chat — 91-restaurar.js · ♻️ RESTAURAR QUALQUER BACKUP (18/11) O ⤒ Restaurar agora ente | — |
| 87 | `app/ferramentas/meu-chat/js/95-ponte-lab.js` | `js/98-ponte-lab.js` | logica | 🔬 Ponte com o Laboratório: quando o Meu Chat está DENTRO do Laboratório (aba 🤖 IA), o La | — |
| 88 | `app/ferramentas/meu-chat/js/99-app.js` | css/app.css | logica | Meu Chat — 99-app.js: liga tudo quando abre | — |
| 89 | `app/ferramentas/meu-chat/js/janela-pc.js` | `js/98-janela-pc.js` | logica | 🖥 JANELA DO PC (18/11) — igual ao Mini SK para PC: um botão para a janela ir de 📱 cara d | — |
| 90 | `app/ferramentas/meu-chat/js/lib/cofre-arquivo.js` | `js/98-cofre-arquivo.js` | logica | 🔐 Arquivo de chaves do Maikon — o MESMO formato no Mini SK, no Meu Chat e no que vier dep | — |
| 91 | `app/ferramentas/meu-chat/js/lib/ferramentas-lista.js` | `js/98-ferramentas-lista.js` | logica | lista das ferramentas sem IA (20/11) — usada pela 🧰 Mesa | — |
| 92 | `app/ferramentas/meu-chat/js/lib/ferramentas-montadas.js` | `js/98-ferramentas-montadas.js` | logica | Meu Chat — ferramentas MONTADAS (04/12, Caça-Bug 2.9) Antes cada ferramenta era um .html s | — |
| 93 | `app/ferramentas/meu-chat/js/lib/guia-maikon.js` | `js/98-guia-maikon.js` | logica | 🧭 Guia das ferramentas do Maikon — o MESMO texto em todos os apps (Mini SK, Meu Chat…). A | — |
| 94 | `app/ferramentas/meu-chat/js/lib/guia-versoes.js` | `js/98-guia-versoes.js` | logica | 🧭 Guia das VERSÕES — o que é cada app do Maikon, qual a versão atual, e COMO USAR (passo  | — |
| 95 | `app/ferramentas/meu-chat/js/lib/kits-terminal.js` | `js/98-kits-terminal.js` | logica | Kits do terminal (Meu Chat): voz, servir, juntar, dividir, faxina — embutidos | — |
| 96 | `app/ferramentas/meu-chat/js/lib/nuvem-neon.js` | `js/98-nuvem-neon.js` | logica | 🐘 Nuvem pelo NEON (17/11) — usada pelo Meu Chat e pelo SK Jurídico HTML. Você cola o ende | — |
| 97 | `app/ferramentas/meu-chat/js/lib/playground-replit.js` | `js/98-playground-replit.js` | logica | ESC, App, completo, limparDoc | — |
| 98 | `app/ferramentas/meu-chat/js/lib/reconhecer.js` | `js/98-reconhecer.js` | logica | ♻️ RECONHECER (18/11) — a mesma peça no Meu Chat, no SK Jurídico HTML e no 🗄 Banco. Receb | — |
| 99 | `app/ferramentas/meu-chat/js/lib/saldo-comum.js` | `js/98-saldo-comum.js` | logica | 💳 SALDO E PREÇO — comum ao AI Studio e ao Meu Chat (05/12) - Você coloca QUANTO DE CRÉDIT | — |
| 100 | `app/ferramentas/meu-chat/js/lib/segredos.js` | `js/98-segredos.js` | logica | 🛡 SEGREDOS (20/11) — reconhece CHAVES SECRETAS para elas não irem parar no chat, na IA ne | — |
| 101 | `app/ferramentas/meu-chat/js/lib/voz-conversa.js` | `js/98-voz-conversa.js` | logica | 🎙 CONVERSAR POR VOZ — comum ao ⚡ AI Studio e ao 💬 Chat oficial (05/12) Igual ao do juríd | — |
| 102 | `app/ferramentas/meu-chat/js/nuvem-embutida.js` | `js/98-nuvem-embutida.js` | logica | ☁️ SUPABASE EMBUTIDO (17/11 · 20/11: projeto do Maikon, conta maikonmg1@hotmail.com, chave | — |
| 103 | `app/ferramentas/meu-chat/voz-francisco.py` | `js/98-voz-francisco.js` | logica | !/usr/bin/env python3 -*- coding: utf-8 -*- | — |
| 104 | `app/ferramentas/navegador-sk/js/00-base.js` | `js/98-base.js` | logica | Navegador SK — 00-base.js: peças comuns | — |
| 105 | `app/ferramentas/navegador-sk/js/10-busca.js` | `js/98-busca.js` | logica | Navegador SK — 10-busca.js: busca o site. No APK: direto (o Android não tem o bloqueio do  | — |
| 106 | `app/ferramentas/navegador-sk/js/20-traducao.js` | `js/98-traducao.js` | logica | Navegador SK — 20-traducao.js: traduz para o português, de graça (tradutor do Google), man | — |
| 107 | `app/ferramentas/navegador-sk/js/30-leitura.js` | `js/98-leitura.js` | logica | Navegador SK — 30-leitura.js: tira só o texto principal da página (modo leitura) | — |
| 108 | `app/ferramentas/navegador-sk/js/40-pagina.js` | `js/98-pagina.js` | logica | Navegador SK — 40-pagina.js: mostra o site aqui dentro (🌐 Página) ou só o texto (📖 Leitu | — |
| 109 | `app/ferramentas/navegador-sk/js/50-guardar.js` | `js/98-guardar.js` | logica | Navegador SK — 50-guardar.js: favoritos, histórico, páginas guardadas e o menu ⋮ | — |
| 110 | `app/ferramentas/navegador-sk/js/90-inicio.js` | `js/98-inicio.js` | logica | Navegador SK — 90-inicio.js: liga os botões e reabre a última página (sem sumir nada) | — |
| 111 | `app/js/00-core.js` | css/app.css | logica | Assistente Jurídico — 00-core.js  (A LOCOMOTIVA: vem primeiro) Cria o "caixa comum" J que  | — |
| 112 | `app/js/10-ia.js` | `js/98-ia.js` | logica | Assistente Jurídico — 10-ia.js Fala com a IA. Principal: Google Gemini (chave grátis, AIza | — |
| 113 | `app/js/11-saldo.js` | `js/98-saldo.js` | logica | Assistente Jurídico — 11-saldo.js (05/12) 💳 QUANTO CUSTOU E QUANTO RESTA: toda vez que a  | — |
| 114 | `app/js/12-online.js` | `js/98-online.js` | logica | SK Jurídico HTML — 12-online.js · ☁️ MODO ONLINE (IGUAL À REPLIT) (19/11) Com a nuvem liga | — |
| 115 | `app/js/12-voz.js` | `js/98-voz.js` | logica | Assistente Jurídico — 12-voz.js 🎤 Ditado (falar e virar texto) e 🔊 leitura em voz NATURA | — |
| 116 | `app/js/13-nuvem.js` | `js/98-nuvem.js` | logica | SK Jurídico HTML — 13-nuvem.js · ☁️ NUVEM (Supabase) — 17/11 - O MESMO LOGIN e o MESMO Sup | — |
| 117 | `app/js/14-entrada.js` | `js/98-entrada.js` | logica | SK Jurídico HTML — 14-entrada.js · 🔑 TELA DE LOGIN NA ENTRADA (17/11) Igual à Replit: abr | — |
| 118 | `app/js/15-importar.js` | `js/98-importar.js` | logica | Assistente Jurídico — 15-importar.js Lê arquivos: PDF, Word (.docx), TXT, MD, RTF, HTML. P | — |
| 119 | `app/js/16-internet.js` | `js/98-internet.js` | logica | Assistente Jurídico — 16-internet.js 🌐 Pesquisa na internet para QUALQUER IA (Ollama, Gro | — |
| 120 | `app/js/17-banco.js` | `js/98-banco.js` | logica | SK Jurídico HTML — 17-banco.js · 🗄 BANCO (23/11) — igual ao painel do Neon Abre por ⚙️ Co | — |
| 121 | `app/js/18-texto.js` | `js/98-texto.js` | logica | Assistente Jurídico — 18-texto.js Transforma o texto que a IA devolve (com ##, **negrito** | — |
| 122 | `app/js/19-bd.js` | `js/98-bd.js` | logica | masc, conn, ligado, criarTabelas | — |
| 123 | `app/js/20-processar.js` | `js/98-processar.js` | logica | Assistente Jurídico — 20-processar.js ⚡ Processar: cole/abra o texto do processo → escolha | — |
| 124 | `app/js/21-motor.js` | `js/98-motor.js` | logica | SK Jurídico HTML — 21-motor.js · ⚙️ O MOTOR DO SEU JURÍDICO (17/11) Os textos abaixo viera | — |
| 125 | `app/js/22-drive.js` | `js/98-drive.js` | logica | Assistente Jurídico — 22-drive.js ☁️ GOOGLE DRIVE DIRETO: manda e busca arquivos na SUA co | — |
| 126 | `app/js/25-regras.js` | `js/98-regras.js` | logica | Assistente Jurídico — 25-regras.js 📜 O "cérebro" do seu escritório, que cresce com o temp | — |
| 127 | `app/js/30-editor.js` | `js/98-editor.js` | logica | Assistente Jurídico — 30-editor.js ✏️ Editor com formatação de verdade (folha A4, padrão A | — |
| 128 | `app/js/35-docx.js` | `js/98-docx.js` | logica | Assistente Jurídico — 35-docx.js ⬇ Word de VERDADE (.docx), feito aqui no aparelho, sem in | — |
| 129 | `app/js/40-conversa.js` | `js/98-conversa.js` | logica | Assistente Jurídico — 40-conversa.js 💬 Conversa com a IA sobre o caso — por texto ou por  | — |
| 130 | `app/js/42-voz-conversa.js` | `js/98-voz-conversa.js` | logica | ACOES_MOTOR, regrasAcoes, cfgConv, salvarCfg | — |
| 131 | `app/js/45-clientes.js` | `js/98-clientes.js` | logica | Assistente Jurídico — 45-clientes.js  (02/12) 👥 Cadastro de clientes + documentos prontos | — |
| 132 | `app/js/50-documentos.js` | `js/98-documentos.js` | logica | Assistente Jurídico — 50-documentos.js 📁 Documentos salvos no aparelho + 🕐 histórico do  | — |
| 133 | `app/js/52-github.js` | `js/98-github.js` | logica | Assistente Jurídico — 52-github.js  (04/12) ☁️ GITHUB COMO "NUVEM" — sem banco de dados, s | — |
| 134 | `app/js/55-biblioteca.js` | `js/98-biblioteca.js` | logica | Assistente Jurídico — 55-biblioteca.js 📐 Modelos (peças prontas com [CAMPOS]) e 📚 Ementa | — |
| 135 | `app/js/56-restaurar.js` | `js/98-restaurar.js` | logica | SK Jurídico HTML — 56-restaurar.js · ♻️ RESTAURAR QUALQUER BACKUP (18/11) Escolha QUALQUER | — |
| 136 | `app/js/60-codigos.js` | `js/98-codigos.js` | logica | Assistente Jurídico — 60-codigos.js 🧪 MEUS CÓDIGOS: playground que GUARDA. Para os seus c | — |
| 137 | `app/js/70-ferramentas.js` | `js/98-ferramentas.js` | logica | Assistente Jurídico — 70-ferramentas.js 🧰 As ferramentas que já funcionam, cada uma no se | — |
| 138 | `app/js/80-config.js` | `js/98-config.js` | logica | Assistente Jurídico — 80-config.js ⚙️ Chave da IA (Gemini grátis + Groq de reserva), voz,  | — |
| 139 | `app/js/99-app.js` | css/app.css | logica | Assistente Jurídico — 99-app.js  (O ÚLTIMO VAGÃO: vem por último) Monta cada módulo na sua | — |
| 140 | `app/js/conta-neon-embutida.js` | `js/98-conta-neon-embutida.js` | logica | 🐘 CONTA NO NEON EMBUTIDA (26/11) — igual à Replit: abriu em qualquer aparelho → e-mail +  | — |
| 141 | `app/js/janela-pc.js` | `js/98-janela-pc.js` | logica | 🖥 JANELA DO PC (18/11) — igual ao Mini SK para PC: um botão para a janela ir de 📱 cara d | — |
| 142 | `app/js/lib/conta-neon.js` | `js/98-conta-neon.js` | logica | ativa, conn, sessao, guardarSessao | — |
| 143 | `app/js/lib/ferr/ai-studio.js` | `js/98-ai-studio.js` | logica | — | — |
| 144 | `app/js/lib/ferr/banco-neon_html.js` | `js/98-banco-neon-html.js` | logica | vazio, quando, txtHtml, colunas | — |
| 145 | `app/js/lib/ferr/calculadora-sentenca_html.js` | `js/98-calculadora-sentenca-html.js` | logica | setClock, log, avisar, fmtBRL | — |
| 146 | `app/js/lib/ferr/colador_html.js` | `js/98-colador-html.js` | logica | uid, ler, gravar, nomeLista | — |
| 147 | `app/js/lib/ferr/comunicacoes_html.js` | `js/98-comunicacoes-html.js` | logica | esc, PAI, carregarDados, iso | — |
| 148 | `app/js/lib/ferr/conversor-indices_html.js` | `js/98-conversor-indices-html.js` | logica | num, ano, mesDe, chave | — |
| 149 | `app/js/lib/ferr/datajud_html.js` | `js/98-datajud-html.js` | logica | esc, ler, gravar, mascara | — |
| 150 | `app/js/lib/ferr/estudio-historias.js` | `js/98-estudio-historias.js` | logica | buscar, parar, sistema, roteiroModelo | — |
| 151 | `app/js/lib/ferr/extrator_html.js` | `js/98-extrator-html.js` | logica | esc, LEITOR, hist, salvarHist | — |
| 152 | `app/js/lib/ferr/extrator-juridico_html.js` | `js/98-extrator-juridico-html.js` | logica | qsa, esc, copyText, dlBlob | — |
| 153 | `app/js/lib/ferr/extrator-regras_html.js` | `js/98-extrator-regras-html.js` | logica | nota, tipoSugerido, deCodigo, deJSON | — |
| 154 | `app/js/lib/ferr/gerenciador-chaves_html.js` | `js/98-gerenciador-chaves-html.js` | logica | aviso, b64, de64, chaveDe | — |
| 155 | `app/js/lib/ferr/limpador_html.js` | `js/98-limpador-html.js` | logica | esc, fmt, linhasDaPagina, lerPdf | — |
| 156 | `app/js/lib/ferr/meu-chat.js` | `js/98-meu-chat.js` | logica | abrir, req, loja, temFotos | — |
| 157 | `app/js/lib/ferr/montador_html.js` | `js/98-montador-html.js` | logica | — | — |
| 158 | `app/js/lib/ferr/montador-padroes_html.js` | `js/98-montador-padroes-html.js` | logica | esc, tipo, pedacos, forma | — |
| 159 | `app/js/lib/ferr/navegador-sk.js` | `js/98-navegador-sk.js` | logica | comTempo, pareceHtml, lerTexto, tradTexto | — |
| 160 | `app/js/lib/ferr/perito_html.js` | `js/98-perito-html.js` | logica | EMBUTIDO, esc, latin1, deLatin1 | — |
| 161 | `app/js/lib/ferr/testar-ia_html.js` | `js/98-testar-ia-html.js` | logica | prov, pintarProv, passo, motivo | — |
| 162 | `app/js/lib/ferr/token-pdpj_html.js` | `js/98-token-pdpj-html.js` | logica | ler, gravar, noPC, formatarPem | — |
| 163 | `app/js/lib/ferr/transcrever_html.js` | `js/98-transcrever-html.js` | logica | chavesDoApp, lerLocal, gravarLocal, chave | — |
| 164 | `app/js/lib/nuvem-neon.js` | `js/98-nuvem-neon.js` | logica | 🐘 Nuvem pelo NEON (17/11) — usada pelo Meu Chat e pelo SK Jurídico HTML. Você cola o ende | — |
| 165 | `app/js/lib/playground-replit.js` | `js/98-playground-replit.js` | logica | ESC, App, completo, limparDoc | — |
| 166 | `app/js/lib/reconhecer.js` | `js/98-reconhecer.js` | logica | ♻️ RECONHECER (18/11) — a mesma peça no Meu Chat, no SK Jurídico HTML e no 🗄 Banco. Receb | — |
| 167 | `app/js/lib/saldo-comum.js` | `js/98-saldo-comum.js` | logica | 💳 SALDO E PREÇO — comum ao AI Studio e ao Meu Chat (05/12) - Você coloca QUANTO DE CRÉDIT | — |
| 168 | `app/js/lib/segredos.js` | `js/98-segredos.js` | logica | 🛡 SEGREDOS (20/11) — reconhece CHAVES SECRETAS para elas não irem parar no chat, na IA ne | — |
| 169 | `app/js/nuvem-embutida.js` | `js/98-nuvem-embutida.js` | logica | ☁️ SUPABASE EMBUTIDO (17/11 · 20/11: projeto do Maikon, conta maikonmg1@hotmail.com, chave | — |
| 170 | `app/js/tema.js` | `js/98-tema.js` | logica | 🎨 TEMA — trocar as cores do app (18/11). O mesmo arquivo em todos os apps do Maikon. Escu | — |
| 171 | `app/kits/voz-francisco.py` | `js/98-voz-francisco.js` | logica | !/usr/bin/env python3 -*- coding: utf-8 -*- | — |
| 172 | `app/netlify/functions/datajud.js` | `js/98-datajud.js` | logica | 📡 Ponte do DataJud (CNJ) — a API pública não deixa ser chamada direto do navegador (CORS) | — |
| 173 | `electron/faxina.cjs` | `js/98-faxina.js` | logica | 🧹 Faxina do computador — SK Jurídico para PC (27/11-X) Tudo em Node, dentro do programa ( | — |
| 174 | `electron/ponte.cjs` | `js/98-ponte.js` | logica | Ponte de arquivos do Mini SK — no PC, o próprio programa liga (no celular, roda no Termux) | — |
| 175 | `electron/terminal.cjs` | `js/98-terminal.js` | logica | Terminal do computador para o Mini SK — fala o mesmo "idioma" do ttyd (o do Termux), então | — |
| 176 | `electron/saude.cjs` | `js/98-saude.js` | logica | 🩺 Saúde do computador — para o Mini SK para PC. Mostra, em português simples: espaço nos  | — |
| 177 | `electron/voz.cjs` | `js/98-voz.js` | logica | 🗣 voz.cjs — a voz Francisco GRÁTIS, já DENTRO do programa do PC (não precisa de Python).  | — |
| 178 | `electron/main.cjs` | css/app.css | logica | Mini SK para PC — abre o Mini SK numa janela própria e liga, por dentro: - o 💻 Terminal d | ponte.cjs, terminal.cjs, faxina.cjs, saude.cjs |
| 179 | `electron/preload-nav.cjs` | `js/98-preload-nav.js` | logica | 🌐 o Navegador do Mini SK só pode pedir uma coisa ao programa: abrir a página no navegador | — |
| 180 | `electron/preload.cjs` | `js/98-preload.js` | logica | Conta para o Mini SK que ele está no PC (terminal e ponte já ligados pelo programa) | — |
| 181 | `app/ferramentas/ai-studio/index.html` | `js/98-ai-studio.js` | tela | AI Studio PC — Título | jszip.min.js, segredos.js, pc-extras.js, pc-acoes.js |
| 182 | `app/ferramentas/banco-neon.html` | `js/98-banco-neon.js` | tela | Banco de Dados (Neon) — 🗄 Banco de Dados (Neon) v27/11 | — |
| 183 | `app/ferramentas/calculadora-sentenca.html` | `js/98-calculadora-sentenca.js` | tela | Calculadora de Sentença — Modelo Geral (v25/11-A) — Auditoria Financeira — Calculadora de  | — |
| 184 | `app/ferramentas/colador.html` | `js/98-colador.js` | tela | Colador de Links — 🔗 Colador de Links | manifest.json |
| 185 | `app/ferramentas/comunicacoes.html` | `js/98-comunicacoes.js` | tela | Comunicações Processuais — ⚖️ Comunicações Processuais | — |
| 186 | `app/ferramentas/conversor-indices.html` | `js/98-conversor-indices.js` | tela | Conversor de Índices — Conversor de índices | — |
| 187 | `app/ferramentas/datajud.html` | `js/98-datajud.js` | tela | Processos e Jurisprudência (CNJ) — Processos e jurisprudência | — |
| 188 | `app/ferramentas/estudio-historias/css/estilo.css` | css/app.css | estilo | — | — |
| 189 | `app/ferramentas/estudio-historias/index.html` | `js/98-estudio-historias.js` | tela | Estúdio de Histórias | manifest.json, icone.svg, estilo.css, 00-base.js |
| 190 | `app/ferramentas/extrator-juridico.html` | `js/98-extrator-juridico.js` | tela | Extrator Jurídico — Maikon Caldeira OAB/MG 183712 | — |
| 191 | `app/ferramentas/extrator-regras.html` | `js/98-extrator-regras.js` | tela | Extrator de Regras — 🧩 Extrator de Regras | jszip.min.js |
| 192 | `app/ferramentas/extrator.html` | `js/98-extrator.js` | tela | Extrator de Sites — 🛠️ Extrator de Sites | — |
| 193 | `app/ferramentas/gerenciador-chaves.html` | `js/98-gerenciador-chaves.js` | tela | Gerenciador de Chaves — 🔑 Gerenciador de Chaves 27/11 | — |
| 194 | `app/ferramentas/limpador.html` | `js/98-limpador.js` | tela | Limpador de Processos — Limpador de Processos | — |
| 195 | `app/ferramentas/meu-chat/css/app.css` | css/app.css | estilo | 23/11: SEM "ESTICAR IGUAL CHICLETE" — o Android estica a tela quando passa da ponta (e às  | — |
| 196 | `app/ferramentas/meu-chat/index.html` | `js/98-meu-chat.js` | tela | Meu Chat | manifest.json, icon-192.png, app.css, 00-base.js |
| 197 | `app/ferramentas/montador-padroes.html` | `js/98-montador-padroes.js` | tela | Montador de Padrões — 🧩 Montador de Padrões | — |
| 198 | `app/ferramentas/montador.html` | `js/98-montador.js` | tela | Montador Universal — 🧩 Montador Universal | — |
| 199 | `app/ferramentas/navegador-sk/css/estilo.css` | css/app.css | estilo | — | — |
| 200 | `app/ferramentas/navegador-sk/index.html` | `js/98-navegador-sk.js` | tela | Navegador SK | manifest.json, icone.svg, estilo.css, 00-base.js |
| 201 | `app/ferramentas/perito.html` | `js/98-perito.js` | tela | Perito de Metadados — Perito de Metadados | — |
| 202 | `app/ferramentas/testar-ia.html` | `js/98-testar-ia.js` | tela | Testar chave de IA — 🔌 Testar chave de IA | — |
| 203 | `app/ferramentas/token-pdpj.html` | `js/98-token-pdpj.js` | tela | Consulta PDPJ — chave PEM e token — 🔐 Consulta PDPJ — chave PEM | — |
| 204 | `app/ferramentas/transcrever.html` | `js/98-transcrever.js` | tela | Transcrever Áudio — 🎙 Transcrever Áudio | — |
| 205 | `app/css/app.css` | css/app.css | estilo | 23/11: SEM "ESTICAR IGUAL CHICLETE" — o Android estica a tela quando passa da ponta (e às  | — |
| 206 | `app/index.html` | `js/98-app.js` | tela | SK Jurídico HTML | app.css, manifest.json, favicon.ico, icon.svg |
| 207 | `electron/navegador.html` | `js/98-navegador.js` | tela | 🌐 Navegador — Mini SK | — |
| 208 | `index.html` | `js/98-inicio.js` | tela | sk-juridico-html-pc (3) — sk-juridico-html-pc (3) | manifest.json, favicon.ico, icon.svg, apple-touch-icon.png |

## 4. Montar passo a passo (cada bloco é um pedido pronto: 📋 Copiar → colar na IA)

### Passo 0 — combinar as regras com a IA

```text
Vamos recriar o app "AI Studio PC" como HTML MODULAR, que abre pelo index.html, sem servidor e sem nada da Replit.
Regras: (1) index.html chama os arquivos js/ na ordem, antes do </body>; (2) js/00-core.js cria window.APP com APP.registrar(modulo), APP.guardar(chave, valor) em IndexedDB/localStorage e APP.avisar(texto); (3) cada arquivo js/NN-nome.js cuida de UM assunto, começa com (function (APP) { e termina com })(window.APP); (4) js/99-app.js vem por último e monta a tela com os módulos registrados; (5) textos em português do Brasil.
Vou pedir UM arquivo por vez. Responda só com o arquivo completo, sem cortar nada. Primeiro: crie index.html, css/app.css e js/00-core.js.
```

### Passo 1 — `js/10-ais-tudo.js` (era `app/ferramentas/ai-studio/js/ais-tudo.js`, 119 linhas)

```text
Crie js/10-ais-tudo.js. Ele faz: AI Studio — ais-tudo.js (08/12-L) 🌓 Claro/escuro com um toque (só os temas simples). 🧰 Kits na barra do ⌨️ terminal: 🌐 Servir · 🔗 Juntar · ✂️ Dividir · 🗣 Voz · 🦙 Ollama · 🧹 Faxina · 🚀 Forçar abrir · 👁 portas (celular: Termux; computador: o terminal do programa).
No app original ele tinha estas funções/partes: $id, toast, pausa, PCX, NO_PC, lerTema, aplicarTema, botaoTema, escolher, projeto, b64, ponte, mandar, garantir, arquivo, mandarProjeto, ver, kitsNoTerminal.
Ele chamava estes endereços: http://127.0.0.1:. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 2 — `js/15-baixar-seguro.js` (era `app/ferramentas/ai-studio/js/baixar-seguro.js`, 29 linhas)

```text
Crie js/15-baixar-seguro.js. Ele faz: AI Studio — baixar-seguro.js (11/12-A): todo "baixar" do app passa por aqui. No celular aparece: ⬇ Baixar  ou  📤 Enviar/Salvar (Drive, WhatsApp, Arquivos) — o que funcionar no seu aparelho.
No app original ele tinha estas funções/partes: fim.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 3 — `js/20-celular-firme.js` (era `app/ferramentas/ai-studio/js/celular-firme.js`, 61 linhas)

```text
Crie js/20-celular-firme.js. Ele faz: AI Studio — celular-firme.js (06/12-G) 1) CABEÇALHO NO CELULAR: antes, os botões extras (👁 🎙 📚 ☁️ 💳) espremiam a faixa de rolar até ela ficar com largura ZERO — sumiam a IA, o modelo, o 💻 Projeto, o ⌨️ Terminal e o ⚙️. Agora, em tela estreita, o cabeçalho.
No app original ele tinha estas funções/partes: estreito, arrumar, iniciar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 4 — `js/25-conversa-celular.js` (era `app/ferramentas/ai-studio/js/conversa-celular.js`, 86 linhas)

```text
Crie js/25-conversa-celular.js. Ele faz: AI Studio — conversa-celular.js · 🗨 CONVERSA MAIS FÁCIL NO CELULAR (05/12) 1) Código/arquivo GRANDE na resposta chega FECHADO (um "módulo"): 📄 nome · N linhas · ▸ Abrir · 📋 Copiar · 💾 Baixar · ↗ Editor. 2) Mensagem sua muito comprida (arquivo colado) aparece encurtada: ▾ Ver tudo.
No app original ele tinha estas funções/partes: nomeDo, embrulhar, encurtar, botao, comecar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 5 — `js/30-economico.js` (era `app/ferramentas/ai-studio/js/economico.js`, 76 linhas)

```text
Crie js/30-economico.js. Ele faz: 💰 Modo econômico — AI Studio (04/12) O que mais gastava crédito: mandar até 32 mil tokens de conversa antiga em CADA mensagem, 6 lembranças do cérebro e um resumo automático (que é mais uma chamada paga). Agora (uma vez só, sem mexer nas suas chaves): até 12 mil tokens por mensagem, 3 lembranças,.
No app original ele tinha estas funções/partes: limpo, aplicar, esc, tok, mostrar, botao.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 6 — `js/35-editor-projeto.js` (era `app/ferramentas/ai-studio/js/editor-projeto.js`, 183 linhas)

```text
Crie js/35-editor-projeto.js. Ele faz: 💻 Editor ↔ Projeto ↔ Terminal — AI Studio (04/12) O 💻 Editor agora trabalha com PROJETO, não só com um arquivo: • 📦 Projeto: traz um zip, vários arquivos, uma pasta ou o projeto do Caça-Bug — CADA ARQUIVO VIRA UMA ABA com o caminho certo (css/estilo.css, js/app.js…), sem embolar. Projeto grande abre o 📑 índice para escolher.
No app original ele tinha estas funções/partes: toast, _pausa, _aviso, _grande, langDe, tirarPastaDeFora, lerArquivos, doCacaBug, carregarNoEditor, projetoDasAbas, rodar, baixarZip, noTerminal, trazerDoPC, indice, escolherFonte, temCB, lidar.
Ele chamava estes endereços: http://127.0.0.1:. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 7 — `js/40-ferramentas-extras.js` (era `app/ferramentas/ai-studio/js/ferramentas-extras.js`, 30 linhas)

```text
Crie js/40-ferramentas-extras.js. Ele faz: AI Studio — ferramentas-extras.js (10/12-G): as ferramentas soltas agora vêm DENTRO do app. Abrem numa aba própria (tela cheia), sem janelinha.
No app original ele tinha estas funções/partes: esc, norm, achar, resolver, ehPacote, pacoteDe, carregarBabel, b64, visita, useSk, createRoot, fazerMapa, usadas, montar, aviso, desc, pulo, fmt.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 8 — `js/45-github-projeto.js` (era `app/ferramentas/ai-studio/js/github-projeto.js`, 132 linhas)

```text
Crie js/45-github-projeto.js. Ele faz: AI Studio — github-projeto.js (10/12): 🐙 PROJETO DO GITHUB, igual ao ☁️ do Meu Chat. • 📦 Projeto → 🐙 Do GitHub: aparece a lista dos seus repositórios (os 100 mais recentes); toca num → cada arquivo vira uma ABA (o projeto fica separado em partes, do jeito que está no repositório). Nada fica guardado no aparelho além das abas. • ▶ Rodar (já existe) abre na tela ou manda para o PC/Termux.
No app original ele tinha estas funções/partes: esc, token, janela, pedirToken, abrir, pintar, arvoreDe, blob, baixarArq, tam, menuRepo, trazer, mandar, b64, botao, titulo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 9 — `js/50-juridico-motor.js` (era `app/ferramentas/ai-studio/js/juridico-motor.js`, 179 linhas)

```text
Crie js/50-juridico-motor.js. Ele faz: AI Studio — juridico-motor.js (gerado da Oficina SK; + regras regex): o motor do processo da Oficina SK (ler PDF/Word + separar peças, limpar, datar, ordenar). Mesmo código da Oficina, com um "OF" mínimo.
No app original ele tinha estas funções/partes: lerPdf, lerDocx, dataBr, escRe, trecho, organizar, limpar, titulo, paraIA, textoLimpo, paginaHtml.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 10 — `js/55-kits-terminal.js` (era `app/ferramentas/ai-studio/js/kits-terminal.js`, 3 linhas)

```text
Crie js/55-kits-terminal.js. Ele faz: Kits do terminal (Meu Chat): voz, servir, juntar, dividir, faxina — embutidos.
No app original ele tinha estas funções/partes: _listar, _falar, Voz, _cabecalhos, do_OPTIONS, _json, _pedido, do_GET, do_POST, _tratar, log_message, achar_site, porta_da_pasta, abrir_janela, main, Pagina, __init__, send_head.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 11 — `js/60-modo-juridico.js` (era `app/ferramentas/ai-studio/js/modo-juridico.js`, 189 linhas)

```text
Crie js/60-modo-juridico.js. Ele faz: AI Studio — modo-juridico.js (13/12-A) · ⚖️ MODO JURÍDICO O mesmo jeito do AI Studio (importar → rodar → IA), só que para PROCESSO: 📥 Entrada  — PDF (um ou vários), Word, .txt, imagens, .zip, ou do 🐙 repositório. Páginas que são FOTO: 📷 OCR (lê a imagem) aqui mesmo.
No app original ele tinha estas funções/partes: $id, toast, pausa, pdf, lerArquivo, semTexto, ocrPaginas, tokenGH, doRepositorio, card, abrir, depoisDeLer, filtros, organizar, escolhidos, mostrarPecas, saida, baixar.
Ele chamava estes endereços: https://api.github.com. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 12 — `js/65-pacotes.js` (era `app/ferramentas/ai-studio/js/pacotes.js`, 110 linhas)

```text
Crie js/65-pacotes.js. Ele faz: AI Studio — pacotes.js (05/12) 📚 PACOTES DE INSTRUÇÃO que você LIGA quando quer (desligados = não vai nada, não gasta): 🖥 Terminal — a IA já sabe escrever os comandos do jeito que o app roda (Windows no PC, Termux no celular). 📦 Montar projeto — a IA separa o projeto em arquivos, cada um com o nome, pronto para 🧩 Juntar e ▶ Rodar.
No app original ele tinha estas funções/partes: ler, gravar, noPC, tok, toast, textoLigado, painel, pintar, chip, chipSaldo, pausa, garantirTerminal, rodar, salvar, botoes.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 13 — `js/70-partes-juntar.js` (era `app/ferramentas/ai-studio/js/partes-juntar.js`, 108 linhas)

```text
Crie js/70-partes-juntar.js. Ele faz: AI Studio — partes-juntar.js · ✂️ DIVIDIR e 🧩 JUNTAR, DENTRO do chat (06/12) Substitui a 🧰 Ferramentas (que abria páginas HTML separadas e ficava branca). Tudo aqui é JS do próprio AI Studio — abre em qualquer lugar. ✂️ Dividir: texto/arquivo grande → partes do tamanho que você escolhe →.
No app original ele tinha estas funções/partes: toast, esc, lerTam, gravarTam, dividir, pCaixa, baixar, copiar, abrir, pintar, digitou, mudou, clique, botao.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 14 — `js/75-pc-acoes.js` (era `app/ferramentas/ai-studio/js/pc-acoes.js`, 106 linhas)

```text
Crie js/75-pc-acoes.js. Ele faz: AI Studio — pc-acoes.js (01/12) ⚡ AÇÕES NO TERMINAL, num toque — o "terminal completo" do Laboratório, dentro do AI Studio: 📱 Celular (Termux): 🧰 Verificar e instalar · 🦙 Ligar Ollama · 🦙 Modelos · 🗣 Voz Francisco · 🧹 Faxina do celular · 📦 Kits 💻 PC: 🧰 Verificar e instalar · 🦙 Ligar Ollama · 🦙 Modelos · 🩺 Saúde do PC · 🧹 Limpar temporários / cache do npm · 📦 Kits.
No app original ele tinha estas funções/partes: $id, toast, pausa, ligado, mandar, escrever, b64, kit, escreverArquivo, precisaLigado, barra.
Ele chamava estes endereços: kits/. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 15 — `js/80-pc-extras.js` (era `app/ferramentas/ai-studio/js/pc-extras.js`, 331 linhas)

```text
Crie js/80-pc-extras.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: $id, esc, lerPref, gravarPref, toast, decodificar, fotoEmTexto, carregarTesseract, ocr, registrar, tabelaDesempenho, vozNatural, limparTexto, pedacos, falarNatural, botaoCalar, vozBoaDoAparelho, ligarVoz.
Ele chamava estes endereços: http://127.0.0.1:7790/falar. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 16 — `js/85-ponte-pai.js` (era `app/ferramentas/ai-studio/js/ponte-pai.js`, 22 linhas)

```text
Crie js/85-ponte-pai.js. Ele faz: 🔗 Ponte com quem abriu o AI Studio (Caça-Bug, jurídico…) — 04/12 Fala a mesma "língua" do Meu Chat: avisa {labChatPronto:true} quando abre e recebe {labMsg:{texto, juntar}} para pôr o texto na caixa. Também recebe {aisTexto:'...'}.
No app original ele tinha estas funções/partes: colar, avisar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 17 — `js/90-previa-viva.js` (era `app/ferramentas/ai-studio/js/previa-viva.js`, 128 linhas)

```text
Crie js/90-previa-viva.js. Ele faz: AI Studio — previa-viva.js (11/12-A) · 👁 PRÉVIA QUE RODA PROJETO MODULAR Pega TODOS os arquivos do projeto e monta UMA página que roda sozinha: - CSS (com imagens/fontes de dentro), scripts normais, na ordem do index; - módulos (import/export) que chamam outros módulos — inclusive .ts/.tsx/.jsx;.
No app original ele tinha estas funções/partes: ext, b64, carregarBabel, montar, dirDe, norm, achar, resolver, dataUri, cssCom, modulo, visita, aviso, bin.
Ele chamava estes endereços: dados/x.json. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 18 — `js/91-receitas-leitor.js` (era `app/ferramentas/ai-studio/js/receitas-leitor.js`, 113 linhas)

```text
Crie js/91-receitas-leitor.js. Ele faz: receitas-leitor.js (13/12-A) · 📜 lê receita de QUALQUER jeito que a IA mandar Aceita: o .json do AI Studio · JSON "torto" da Monica/Claude (com ```json, comentários, vírgula sobrando, aspas curvas, {"receitas":[…]}, "script"/ "codigo"/"content" no lugar de "code") · texto com vários ```python ··· ```.
No app original ele tinha estas funções/partes: tipo, nomeDe, consertaJSON, deObjeto, deJSON, anda, deBlocos, ler, limpo, juntar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 19 — `js/92-receitas-prontas.js` (era `app/ferramentas/ai-studio/js/receitas-prontas.js`, 3 linhas)

```text
Crie js/92-receitas-prontas.js. Ele faz: AI Studio — receitas-prontas.js (13/12): as receitas que já vêm dentro.
No app original ele tinha estas funções/partes: escolher, abrir_pasta, garantir, limpar, trecho, data_br, pedir_chave, http, escolher_modelo, perguntar_ia, pegar_projeto, linha_de, padrao, existe, sec, roda.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 20 — `js/93-receitas.js` (era `app/ferramentas/ai-studio/js/receitas.js`, 404 linhas)

```text
Crie js/93-receitas.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: $id, toast, esc, pausa, ler, gravar, tipoDe, ehJsDePagina, nomeDe, noPC, temTerminal, ligado, ligarTerminal, comandoDe, caixaSaida, parar, pythonAqui, iniciar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 21 — `js/94-repo-ais.js` (era `app/ferramentas/ai-studio/js/repo-ais.js`, 26 linhas)

```text
Crie js/94-repo-ais.js. Ele faz: AI Studio — repo-ais.js (05/12): ☁️ o repositório do GitHub como banco (SK_REPO). ⬆ manda o backup (conversas, memória, abas de código, ajustes — SEM as chaves); 📋 mostra só a lista; ⬇ traz o que você escolher e junta aqui.
No app original ele tinha estas funções/partes: dia.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 22 — `js/95-rodar-projeto.js` (era `app/ferramentas/ai-studio/js/rodar-projeto.js`, 241 linhas)

```text
Crie js/95-rodar-projeto.js. Ele faz: ▶ Rodar meu projeto · 🧩 Juntar num HTML — AI Studio (04/12) Um lugar só para jogar o código MODULAR (um .zip, vários arquivos ou uma pasta) e: • ▶ SERVIR (abrir rodando, como na Replit): - no PC: os arquivos vão para C:\Mini-SK\NOME e abrem pelo próprio programa (não precisa de Python);.
No app original ele tinha estas funções/partes: toast, pausa, termuxLigado, _pausa, _aviso, _grande, nomeProj, esc, b64u8, ler, cacaBug, doCacaBug, juntar, achar, dataUri, cssCom, servirPC, servirTermux.
Ele chamava estes endereços: kits/servir.py. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 23 — `js/96-saldo-comum.js` (era `app/ferramentas/ai-studio/js/saldo-comum.js`, 98 linhas)

```text
Crie js/96-saldo-comum.js. Ele faz: 💳 SALDO E PREÇO — comum ao AI Studio e ao Meu Chat (05/12) - Você coloca QUANTO DE CRÉDITO pôs em cada IA (ex.: US$ 5 no Claude). - A cada resposta: quanto custou (pelos tokens que a própria IA informa) e QUANTO AINDA RESTA. - 🔄 "Buscar preços de hoje": pega a tabela pública do OpenRouter (sem chave). Se não der, usa a tabela daqui.
No app original ele tinha estas funções/partes: ler, gravar, prov, norm, dolar, geminiPago, preco, registrar, fmt, reais, fmtR, restante, linha, atualizarPrecos, esc, painel, pintar.
Ele chamava estes endereços: https://openrouter.ai/api/v1/models. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 24 — `js/97-sk-repo.js` (era `app/ferramentas/ai-studio/js/sk-repo.js`, 90 linhas)

```text
Crie js/97-sk-repo.js. Ele faz: ☁️ REPOSITÓRIO COMO BANCO — comum aos apps (05/12) Igual ao da Replit: você põe o token do GitHub UMA vez, e: • ⬆ Mandar: guarda uma cópia (backup ou projeto) num repositório PRIVADO seu (sk-dados), numa pasta por app; • 📋 A lista: aparece só o NOME, o tamanho — nada é baixado, nada fica guardado no aparelho;.
No app original ele tinha estas funções/partes: ler, gravar, esc, tam, repoPronto, b64, mandar, listar, trazer, apagar, instalar, painel, pintar, msg, lista.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 25 — `js/98-tela-compacta.js` (era `app/ferramentas/ai-studio/js/tela-compacta.js`, 26 linhas)

```text
Crie js/98-tela-compacta.js. Ele faz: AI Studio — tela-compacta.js (06/12-J) Mais espaço para ver a conversa no celular: - a linha de opções (🌐 Web · 🔊 Ler · 🔀 Proxy · 🌡 criatividade · 📏 tamanho) fica escondida atrás do botão ⚙️ ao lado do ✂️ (toca e aparece; toca de novo e some). Lembra a escolha.
No app original ele tinha estas funções/partes: aberto, aplicar, botao.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 26 — `js/98-terminal-chat.js` (era `app/ferramentas/ai-studio/js/terminal-chat.js`, 72 linhas)

```text
Crie js/98-terminal-chat.js. Ele faz: AI Studio — terminal-chat.js (06/12-I) · ⌨️ TERMINAL NO CHAT (liga e desliga) Ligado: o terminal (Termux no celular / cmd no PC) abre embaixo do chat e cada código de comando que a IA mandar ganha o botão ▶ Rodar no terminal. Depois, ↩ Saída manda o que apareceu no terminal de volta para a caixa do chat.
No app original ele tinha estas funções/partes: $id, toast, ligadoModo, comandos, rodar, enfeitar, aplicar, trocar, botao.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 27 — `js/98-voz-ais.js` (era `app/ferramentas/ai-studio/js/voz-ais.js`, 21 linhas)

```text
Crie js/98-voz-ais.js. Ele faz: AI Studio — voz-ais.js (05/12): liga o 🎙 Conversar por voz (SK_VOZ) neste chat. Usa a IA escolhida aqui, o SEU System prompt, a voz do ⏱ (Francisco/Francisca) e mede o 💳 gasto.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 28 — `js/98-voz-conversa.js` (era `app/ferramentas/ai-studio/js/voz-conversa.js`, 202 linhas)

```text
Crie js/98-voz-conversa.js. Ele faz: 🎙 CONVERSAR POR VOZ — comum ao ⚡ AI Studio e ao 💬 Chat oficial (05/12) Igual ao do jurídico: botão grandão com as ondas; você fala, ela responde FALANDO (a voz natural do app: Francisco/Francisca ou a melhor do aparelho) e volta a escutar sozinha. Só para quando você diz "pode parar", "chega", "tchau" — ou toca em ⏹.
No app original ele tinha estas funções/partes: cfg, gravar, usarGravador, esc, ehCaca, PCx, ACOES, saldoTexto, transcrever, escutar, fim, nivel, mandar, instalar, sistema, mudar, bolha, mini.
Ele chamava estes endereços: https://api.groq.com/openai/v1/audio/transcriptions, https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 29 — `js/98-zip-indice.js` (era `app/ferramentas/ai-studio/js/zip-indice.js`, 50 linhas)

```text
Crie js/98-zip-indice.js. Ele faz: 📑 Índice do zip — AI Studio (04/12) Antes de mandar um projeto .zip para a IA, mostra a lista dos arquivos com o tamanho (em tokens) e você marca só o que precisa. Mandar menos = gastar menos. Também dá para mandar só o índice (a árvore) e pedir os arquivos depois.
No app original ele tinha estas funções/partes: tok, visiveis, total, pintar, fim.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 30 — `js/98-juntar.js` (era `app/ferramentas/ai-studio/kits/juntar.py`, 67 linhas)

```text
Crie js/98-juntar.js. Ele faz: -*- coding: utf-8 -*-.
No app original ele tinha estas funções/partes: juntar, ler, css, img.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 31 — `js/98-organizar.js` (era `app/ferramentas/ai-studio/kits/organizar.py`, 466 linhas)

```text
Crie js/98-organizar.js. Ele faz: -*- coding: utf-8 -*-.
No app original ele tinha estas funções/partes: tipo_de, humano, onde, prioridade, ler_log, gravar_log, dentro, mover, resumo_hash, examinar, separar, arrumar_download, desfazer, revisar_info, apagar_copias, Pagina, log_message, responder.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 32 — `js/98-servir.js` (era `app/ferramentas/ai-studio/kits/servir.py`, 119 linhas)

```text
Crie js/98-servir.js. Ele faz: -*- coding: utf-8 -*-.
No app original ele tinha estas funções/partes: achar_site, porta_da_pasta, abrir_janela, main, Pagina, __init__, send_head, end_headers, log_message.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 33 — `js/98-voz-francisco.js` (era `app/ferramentas/ai-studio/kits/voz-francisco.py`, 134 linhas)

```text
Crie js/98-voz-francisco.js. Ele faz: !/usr/bin/env python3 -*- coding: utf-8 -*-.
No app original ele tinha estas funções/partes: _listar, _falar, Voz, _cabecalhos, do_OPTIONS, _json, _pedido, do_GET, do_POST, _tratar, log_message.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 34 — `js/98-segredos.js` (era `app/ferramentas/ai-studio/lib/segredos.js`, 47 linhas)

```text
Crie js/98-segredos.js. Ele faz: 🛡 SEGREDOS (20/11) — reconhece CHAVES SECRETAS para elas não irem parar no chat, na IA nem na nuvem. Usado pelo Meu Chat e pelo SK Jurídico HTML. - ehSecreta(chave): true se for a chave "service_role", "sb_secret_…", token "sbp_…" etc. (A palavra "service_role" fica ESCONDIDA dentro da chave eyJ…: é preciso abrir a chave para ver.).
No app original ele tinha estas funções/partes: papelJwt, achar, tampar, ehSecreta.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 35 — `js/98-base.js` (era `app/ferramentas/estudio-historias/js/00-base.js`, 95 linhas)

```text
Crie js/98-base.js. Ele faz: Estúdio de Histórias — 00-base.js: peças comuns (banco no aparelho, avisos, abas).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 36 — `js/98-ia.js` (era `app/ferramentas/estudio-historias/js/10-ia.js`, 73 linhas)

```text
Crie js/98-ia.js. Ele faz: Estúdio de Histórias — 10-ia.js: chama a IA (Gemini, Groq, OpenRouter ou compatível).
No app original ele tinha estas funções/partes: buscar.
Ele chamava estes endereços: /proxy/ia, https://corsproxy.io/?, https://generativelanguage.googleapis.com/v1beta/models/. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 37 — `js/98-caso.js` (era `app/ferramentas/estudio-historias/js/20-caso.js`, 181 linhas)

```text
Crie js/98-caso.js. Ele faz: Estúdio de Histórias — 20-caso.js: contar o caso (falando ou escrevendo) e pedir o roteiro à IA.
No app original ele tinha estas funções/partes: parar, sistema, roteiroModelo, passo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 38 — `js/98-roteiro.js` (era `app/ferramentas/estudio-historias/js/30-roteiro.js`, 57 linhas)

```text
Crie js/98-roteiro.js. Ele faz: Estúdio de Histórias — 30-roteiro.js: ver e mudar as cenas do roteiro.
No app original ele tinha estas funções/partes: pintar, textoRoteiro.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 39 — `js/98-voz.js` (era `app/ferramentas/estudio-historias/js/40-voz.js`, 386 linhas)

```text
Crie js/98-voz.js. Ele faz: Estúdio de Histórias — 40-voz.js: quem narra cada cena. 🎙️ a sua voz (gravada no teleprompter e melhorada sozinha) · 🤖 voz da IA (Gemini) · 💻 vozes da Microsoft · 📂 áudio pronto.
No app original ele tinha estas funções/partes: limparUrls, modo, receita, autoMelhorar, porAudio, melhorarCena, voltarOriginal, painel, statusFrancisco, pintar, pararFluxo, tipoAudio, gravar, escolherArquivos, vozBoa, previa, lerGemini, gerarCena.
Ele chamava estes endereços: voz-francisco.py. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 40 — `js/98-som.js` (era `app/ferramentas/estudio-historias/js/42-som.js`, 146 linhas)

```text
Crie js/98-som.js. Ele faz: Estúdio de Histórias — 42-som.js: deixar a voz gravada limpa e "de locutor" (tudo no aparelho, sem internet). Passos: tira o ruído de fundo (aprende o chiado nos trechos mais baixos), corta os silêncios das pontas, equaliza (corpo, tira o "abafado", dá presença e brilho), comprime, iguala o volume e, se quiser, põe uma sala leve.
No app original ele tinha estas funções/partes: fft, tirarRuido, aparar, salaImpulso.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 41 — `js/98-voz-ia.js` (era `app/ferramentas/estudio-historias/js/44-voz-ia.js`, 203 linhas)

```text
Crie js/98-voz-ia.js. Ele faz: Estúdio de Histórias — 44-voz-ia.js: outras vozes para narrar. 🤖 Voz da IA do Google (Gemini TTS, direto no app, com a sua chave do Gemini) 💻 Vozes da Microsoft (Antonio, Francisca, Thalita) por um programinha no PC ou no Termux (edge-tts, grátis).
No app original ele tinha estas funções/partes: cfg, gerar, Ponte, cabecalhos, do_OPTIONS, do_GET, do_POST, log_message, pasta_saida, main.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 42 — `js/98-musica.js` (era `app/ferramentas/estudio-historias/js/46-musica.js`, 96 linhas)

```text
Crie js/98-musica.js. Ele faz: Estúdio de Histórias — 46-musica.js: música de fundo criada pelo próprio app, conforme o clima da história. É gerada na hora (sintetizador): não tem direitos autorais, pode usar no YouTube sem problema.
No app original ele tinha estas funções/partes: nota, sala, tom, piano.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 43 — `js/98-voz-clonada.js` (era `app/ferramentas/estudio-historias/js/47-voz-clonada.js`, 102 linhas)

```text
Crie js/98-voz-clonada.js. Ele faz: Estúdio de Histórias — 47-voz-clonada.js: 🧬 a SUA voz falando qualquer texto (no PC, com o voz-clonada.py). 1) grava uma amostra de ~40 s lendo o texto da tela; 2) o app limpa o ruído; 3) manda para o programa do PC; 4) qualquer cena sai com a sua voz, em português.
No app original ele tinha estas funções/partes: status.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 44 — `js/98-imagens.js` (era `app/ferramentas/estudio-historias/js/50-imagens.js`, 104 linhas)

```text
Crie js/98-imagens.js. Ele faz: Estúdio de Histórias — 50-imagens.js: uma imagem para cada cena (criada com IA ou escolhida por você).
No app original ele tinha estas funções/partes: painel, pintar, reduzir, porImagem.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 45 — `js/98-imagens-ia.js` (era `app/ferramentas/estudio-historias/js/52-imagens-ia.js`, 64 linhas)

```text
Crie js/98-imagens-ia.js. Ele faz: Estúdio de Histórias — 52-imagens-ia.js: criar imagens com IA, adaptadas ao caso de cada cena. 🎨 Pollinations (grátis, sem chave) ou 🍌 Gemini (com a sua chave do Gemini).
No app original ele tinha estas funções/partes: cfg, promptDaCena.
Ele chamava estes endereços: https://generativelanguage.googleapis.com/v1beta/models/. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 46 — `js/98-video.js` (era `app/ferramentas/estudio-historias/js/60-video.js`, 255 linhas)

```text
Crie js/98-video.js. Ele faz: Estúdio de Histórias — 60-video.js: junta voz + imagens + legenda e grava o vídeo (no próprio aparelho).
No app original ele tinha estas funções/partes: palavras, durSemVoz, resumo, opcoesMusica, climaEscolhido, pedacosLegenda, tokensEnfase, desenharLegenda, desenharImagem, escurecerBaixo, desenharTitulo, tipoVideo, aviso, quadro.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 47 — `js/98-config.js` (era `app/ferramentas/estudio-historias/js/70-config.js`, 92 linhas)

```text
Crie js/98-config.js. Ele faz: Estúdio de Histórias — 70-config.js: chave da IA e projeto.
No app original ele tinha estas funções/partes: mostrar, baseOllama, mostrarOllama, gravar, pinta, add, ping.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 48 — `js/98-arrumar.js` (era `app/ferramentas/estudio-historias/js/75-arrumar.js`, 45 linhas)

```text
Crie js/98-arrumar.js. Ele faz: Estúdio de Histórias — 75-arrumar.js: 🧰 Arrumar tudo / 🧹 Faxina. PC (programa do Estúdio): abre uma janela preta que roda tudo. Celular: manda o programinha para o Termux (ttyd, porta 7681) e mostra a saída aqui.
No app original ele tinha estas funções/partes: msg, rodar, ensina, manda, espera.
Ele chamava estes endereços: kits/. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 49 — `js/98-inicio.js` (era `app/ferramentas/estudio-historias/js/90-inicio.js`, 37 linhas)

```text
Crie js/98-inicio.js. Ele faz: Estúdio de Histórias — 90-inicio.js: abre o último projeto e liga as abas.
No app original ele tinha estas funções/partes: lista, abrir, novo, iniciar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 50 — `js/98-voz-clonada.js` (era `app/ferramentas/estudio-historias/voz-clonada.py`, 140 linhas)

```text
Crie js/98-voz-clonada.js. Ele faz: -*- coding: utf-8 -*-.
No app original ele tinha estas funções/partes: carregar, partes, falar, Voz, cab, json, do_OPTIONS, do_GET, do_POST, log_message.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 51 — `js/98-voz-francisco.js` (era `app/ferramentas/estudio-historias/voz-francisco.py`, 134 linhas)

```text
Crie js/98-voz-francisco.js. Ele faz: !/usr/bin/env python3 -*- coding: utf-8 -*-.
No app original ele tinha estas funções/partes: _listar, _falar, Voz, _cabecalhos, do_OPTIONS, _json, _pedido, do_GET, do_POST, _tratar, log_message.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 52 — `js/98-base.js` (era `app/ferramentas/meu-chat/js/00-base.js`, 43 linhas)

```text
Crie js/98-base.js. Ele faz: Meu Chat — 00-base.js: peças comuns (MC).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 53 — `js/98-banco.js` (era `app/ferramentas/meu-chat/js/10-banco.js`, 26 linhas)

```text
Crie js/98-banco.js. Ele faz: Meu Chat — 10-banco.js: onde tudo fica guardado (IndexedDB do aparelho — não some ao fechar).
No app original ele tinha estas funções/partes: abrir, req, loja.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 54 — `js/98-online.js` (era `app/ferramentas/meu-chat/js/11-online.js`, 156 linhas)

```text
Crie js/98-online.js. Ele faz: Meu Chat — 11-online.js · ☁️ MODO ONLINE (IGUAL À REPLIT) (19/11) Antes: cada aparelho guardava uma CÓPIA de todas as conversas (o app crescia e a nuvem gastava baixando tudo). AGORA, com a conta do Supabase ligada: • a lista de conversas vem da nuvem só com o NOME (leve);.
No app original ele tinha estas funções/partes: temFotos, semFotos, ligado, guardarSemInternet, subirPendentes, liberar, ocupa, codsDaNuvem, enxugar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 55 — `js/98-nuvem.js` (era `app/ferramentas/meu-chat/js/12-nuvem.js`, 440 linhas)

```text
Crie js/98-nuvem.js. Ele faz: Meu Chat — 12-nuvem.js · ☁️ NUVEM (Supabase) — 17/11 - O chat continua funcionando SEM internet: tudo fica no aparelho (IndexedDB). - Com a nuvem ligada, ele COPIA para o Supabase e traz de volta em qualquer aparelho (celular, PC, outro celular) entrando com o mesmo e-mail e senha.
No app original ele tinha estas funções/partes: temEmb, secreta, cfg, salvarConfig, sessao, ehNeon, neonConn, logado, ligada, auth, traduzir, guardarSessao, token, tabDe, tipoDe, tituloDe, modoTabelas, restTabelas.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 56 — `js/98-aovivo.js` (era `app/ferramentas/meu-chat/js/13-aovivo.js`, 50 linhas)

```text
Crie js/98-aovivo.js. Ele faz: Meu Chat — 13-aovivo.js · ⚡ AO VIVO (20/11) O que você escreve num aparelho aparece no outro NA HORA (igual à Replit / WhatsApp), sem recarregar. Usa o "Realtime" do Supabase: o app fica com um fio ligado na nuvem e ela avisa quando algo muda. Não baixa nada a mais e não guarda nada no aparelho.
No app original ele tinha estas funções/partes: pode, mandar, ligar, chegou, parar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 57 — `js/98-entrada.js` (era `app/ferramentas/meu-chat/js/14-entrada.js`, 108 linhas)

```text
Crie js/98-entrada.js. Ele faz: Meu Chat — 14-entrada.js · 🔑 TELA DE LOGIN NA ENTRADA (17/11) Igual à Replit: abriu o Meu Chat em qualquer lugar (celular, PC, PWA, APK) → e-mail + senha → as conversas, a memória, os códigos guardados E as chaves de IA aparecem. Ninguém cola endereço. 19/11: aparece sempre que você ainda não entrou (sem precisar embutir): na 1ª vez, ⚙ cola a URL e a chave anon do Supabase ali mesmo e 📋 copia o comando que cria a tabela.
No app original ele tinha estas funções/partes: conferirEmail, dentro, dentroDeOutroApp, precisa, mostrar, msg, recuperacao.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 58 — `js/98-ver-nuvem.js` (era `app/ferramentas/meu-chat/js/16-ver-nuvem.js`, 76 linhas)

```text
Crie js/98-ver-nuvem.js. Ele faz: Meu Chat — 16-ver-nuvem.js · 📊 VER A NUVEM (20/11) Uma janela para CONFERIR o que está guardado no Supabase, sem ir no site: • o esquema (as colunas da tabela mc_itens); • quantas coisas tem de cada tipo (conversa, código, memória, configurações, cofre, jurídico);.
No app original ele tinha estas funções/partes: nomeTipo, data, abrir, resumo, linhas, clique.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 59 — `js/98-provedores.js` (era `app/ferramentas/meu-chat/js/20-provedores.js`, 297 linhas)

```text
Crie js/98-provedores.js. Ele faz: Meu Chat — 20-provedores.js: conversar com as IAs (Gemini, Groq, OpenRouter, OpenAI, DeepSeek, Claude). - Várias chaves; quando uma acaba (limite/cota), passa sozinho para a próxima ("revezar"). - Busca a lista de modelos de verdade na hora de testar a chave (nada de nome velho chumbado). - As chaves ficam SÓ neste aparelho.
No app original ele tinha estas funções/partes: detectar, procurarOllama, chaves, salvarChaves, pontoGemini, listarModelos, pontoLivre, geracao, modeloDe, modelosMonica, testarChave, erroLegivel, buscarIA, corsAviso, ehLimite, cabAnthropic, lerSSE, estimar.
Ele chamava estes endereços: http://127.0.0.1:11434/api/tags, /proxy/ia, https://corsproxy.io/?. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 60 — `js/98-memoria.js` (era `app/ferramentas/meu-chat/js/30-memoria.js`, 77 linhas)

```text
Crie js/98-memoria.js. Ele faz: Meu Chat — 30-memoria.js: 🧠 a memória que vai junto em TODA conversa. A IA guarda sozinha o que for importante escrevendo [[lembrar: …]] no fim da resposta (o app tira isso do texto, guarda e mostra "🧠 guardei"). [[esquecer: …]] apaga.
No app original ele tinha estas funções/partes: texto, salvar, lembrar, esquecer, aplicarMarcas, guiaParaPergunta, tamanhoTexto, sistema, abrir.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 61 — `js/98-contextos.js` (era `app/ferramentas/meu-chat/js/33-contextos.js`, 178 linhas)

```text
Crie js/98-contextos.js. Ele faz: Meu Chat — 33-contextos.js: 📌 CONTEXTOS — "cartões" de assunto que você LIGA e DESLIGA. Diferente da 🧠 memória (que vale para sempre e vai em tudo): um contexto é o resumo de um assunto ou de uma conversa (por exemplo, o que você vinha fazendo com o Claude), para a IA não começar do zero. Ligado = vai junto em toda conversa. Desligado = fica guardado, sem gastar.
No app original ele tinha estas funções/partes: lista, gravar, semear, esconder, tokens, ligados, texto, pintarChip, pintar, novo, clique.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 62 — `js/98-guia.js` (era `app/ferramentas/meu-chat/js/34-guia.js`, 39 linhas)

```text
Crie js/98-guia.js. Ele faz: 🧭 Painel do Guia (16/11): o que é cada app do Maikon, a versão atual e COMO USAR, passo a passo. 🔊 lê em voz alta (voz Francisco ou a do aparelho) · 🤖 Perguntar: o chat explica aquele app.
No app original ele tinha estas funções/partes: textoDe, pintar, iniciar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 63 — `js/98-jeito.js` (era `app/ferramentas/meu-chat/js/35-jeito.js`, 56 linhas)

```text
Crie js/98-jeito.js. Ele faz: Meu Chat — 35-jeito.js: 🎭 O JEITO DE CADA IA. Para não ter "mudança drástica" quando troca de IA: um jeito de conversar que vale para TODAS (parceiro, calmo, honesto) e, se quiser, um jeito só de uma (ex.: o Perplexity como pesquisador jurídico que sempre traz as fontes). Tudo editável em ⚙️ → 🎭 Jeito de cada IA.
No app original ele tinha estas funções/partes: geral, deUma, texto, pintar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 64 — `js/98-gasto.js` (era `app/ferramentas/meu-chat/js/36-gasto.js`, 107 linhas)

```text
Crie js/98-gasto.js. Ele faz: Meu Chat — 36-gasto.js · 💰 QUANTO GASTOU (17/11) Igual ao da Monica: embaixo de cada resposta aparece quantos "tokens" foram e quanto custou, e o painel 💰 mostra o gasto de hoje, da semana e do mês, por IA. - "Entrada" = tudo que vai junto na pergunta: regras, memória, guia, contextos e o HISTÓRICO da conversa.
No app original ele tinha estas funções/partes: tabela, dolar, geminiPago, preco, custo, mil, reais, texto, dia, registrar, somar, pintar, linhaT, abrir.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 65 — `js/98-arquivos.js` (era `app/ferramentas/meu-chat/js/37-arquivos.js`, 100 linhas)

```text
Crie js/98-arquivos.js. Ele faz: Meu Chat — 37-arquivos.js · 📎 ARQUIVOS, 📦 ZIP e 🔤 ACENTOS (17/11) - 🔤 Lê qualquer texto com os acentos certos: tenta UTF-8 e, se não for, Windows-1252/Latin-1 (era o "negócio de UTF-8" que fazia outros sites não lerem o arquivo). - 📦 Projeto .zip: abre AQUI DENTRO, mostra a árvore, deixa ver cada arquivo e você marca.
No app original ele tinha estas funções/partes: lerTexto, textoDoArquivo, tokens, mil, item, abrirZip, abrirRepo, api, raw, janela, conta, pintar.
Ele chamava estes endereços: https://api.github.com/repos/. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 66 — `js/98-limpo.js` (era `app/ferramentas/meu-chat/js/37-limpo.js`, 67 linhas)

```text
Crie js/98-limpo.js. Ele faz: Meu Chat — 37-limpo.js (05/12) 🧹 SEM COMANDO INTERNO: um toque desliga tudo que o app colava sozinho na mensagem (regras, jeito, data, memória, guia, contextos e o resumo automático que gastava uma chamada a mais). Ligado = vai só o que VOCÊ escreveu em ⚙️ → Instruções, a conversa e o que você pediu (internet, anexo).
No app original ele tinha estas funções/partes: limpo, terminal, tok, noPC, PAC, embrulhar, folha, pintar, chip.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 67 — `js/98-codigos.js` (era `app/ferramentas/meu-chat/js/38-codigos.js`, 71 linhas)

```text
Crie js/98-codigos.js. Ele faz: Meu Chat — 38-codigos.js · 🧪 MEUS CÓDIGOS (17/11) Igual ao playground do jurídico original: cada código que a IA fizer tem o botão 💾 Guardar. Ficam aqui, com nome, e vão para a nuvem (com o login, aparecem em qualquer aparelho). Abrir = abre no ▶ playground (ver funcionando e mexer). Nada some sem você confirmar.
No app original ele tinha estas funções/partes: todos, gravar, tituloDe, igual, guardar, pintar, clique, atualizar, abrir, playground.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 68 — `js/98-voz-conversa.js` (era `app/ferramentas/meu-chat/js/38-voz-conversa.js`, 26 linhas)

```text
Crie js/98-voz-conversa.js. Ele faz: Meu Chat — 38-voz-conversa.js (05/12): liga o 🎙 Conversar por voz (SK_VOZ) no 💬 Chat oficial. Usa as chaves daqui (com revezamento), as suas ⚙️ Instruções, a voz escolhida em ⚙️ → Voz, e mede o 💳 gasto.
No app original ele tinha estas funções/partes: atualizar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 69 — `js/98-qr.js` (era `app/ferramentas/meu-chat/js/39-qr.js`, 69 linhas)

```text
Crie js/98-qr.js. Ele faz: Meu Chat — 39-qr.js · 🔳 LER QR CODE (17/11) Aponta a câmera (ou escolhe um print) e o texto do QR vai para a caixa de mensagem. Entende os QR em sequência do Colecionador ("1 de 5, 2 de 5…"): junta sozinho, em qualquer ordem.
No app original ele tinha estas funções/partes: carregar, descompactar, detector, parar, entregar, juntar, abrir, laco.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 70 — `js/98-voz.js` (era `app/ferramentas/meu-chat/js/40-voz.js`, 227 linhas)

```text
Crie js/98-voz.js. Ele faz: Meu Chat — 40-voz.js: 🎤 falar (ditado) e 🔊 ouvir a resposta. 🔊 DOIS "motores" de voz (⚙️ → Voz): - 📱 "Voz do aparelho" (o padrão): funciona com QUALQUER IA (Gemini, Groq, Claude, Ollama…), grátis e sem limite. Você escolhe a voz (as ⭐ são as naturais), a velocidade e o tom.
No app original ele tinha estas funções/partes: podeOuvir, ouvir, parar, marcar, paraFala, pedacos, noPC, motor, temAndroid, temNavegador, natural, vozesAparelho, cfgVoz, falarFrase, enfileirar, verificarFim, pararAparelho, fluxo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 71 — `js/98-pronto.js` (era `app/ferramentas/meu-chat/js/41-pronto.js`, 57 linhas)

```text
Crie js/98-pronto.js. Ele faz: Meu Chat — 41-pronto.js · 🔔 AVISO DE "RESPOSTA PRONTA" (18/11) Para o Ollama (ou qualquer IA lenta): você manda a pergunta, vai mexer em outra coisa, e quando a resposta termina o celular/PC APITA, VIBRA e mostra uma NOTIFICAÇÃO. 🔆 "Tela acesa": enquanto ela escreve, o aparelho não apaga a tela (assim o Android.
No app original ele tinha estas funções/partes: ligado, telaAcesa, pedirPermissao, apito, comecou, terminou.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 72 — `js/98-testar.js` (era `app/ferramentas/meu-chat/js/42-testar.js`, 75 linhas)

```text
Crie js/98-testar.js. Ele faz: Meu Chat — 42-testar.js · 🧪 TESTAR O CÓDIGO AQUI DENTRO (a "sandbox") (18/11) Sandbox = uma caixa FECHADA onde o código roda sem mexer em nada seu. - JavaScript: roda num "trabalhador" separado, com tempo máximo de 10 segundos (se travar num laço infinito, ele é desligado). Mostra o console.log e os erros.
No app original ele tinha estas funções/partes: ehJS, ehPy, podeTestar, trabalhadorJS, fmt, trabalhadorPy, rodar, testar, vai.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 73 — `js/98-links.js` (era `app/ferramentas/meu-chat/js/43-links.js`, 75 linhas)

```text
Crie js/98-links.js. Ele faz: Meu Chat — 43-links.js · 🔗 LINKS E NAVEGADOR INTERNO (18/11) Um "colador de links" aqui dentro, que NÃO gasta nada da IA: - guarde os seus links (versões dos apps, repositórios, sites de tribunal…); - 🌐 Abrir aqui: abre o site numa janela dentro do Meu Chat (alguns sites não deixam: aí use ↗ Abrir fora);.
No app original ele tinha estas funções/partes: todos, salvar, normal, pintar, navegador, atual, trazer, guardar, clique, abrir.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 74 — `js/98-docs.js` (era `app/ferramentas/meu-chat/js/44-docs.js`, 35 linhas)

```text
Crie js/98-docs.js. Ele faz: Meu Chat — 44-docs.js · 📄 DOCUMENTAÇÃO DOS PROJETOS (18/11) Cada projeto tem um README.md completo (o que é, recursos, onde ficam os dados, regras e o MAPA dos arquivos). Aqui você escolhe um e ele entra na conversa SÓ AGORA — não vai em toda mensagem. Serve para a IA (qualquer uma, inclusive o Claude) entender o projeto sem ler o código inteiro.
No app original ele tinha estas funções/partes: ler, abrir.
Ele chamava estes endereços: docs/. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 75 — `js/98-mesa.js` (era `app/ferramentas/meu-chat/js/45-mesa.js`, 135 linhas)

```text
Crie js/98-mesa.js. Ele faz: Meu Chat — 45-mesa.js · 🧰 MESA DO LADO (18/11) — para tela grande (computador, .exe, tablet deitado) No celular (20/11) a mesa abre por cima, na tela toda; o playground fica guardado; aba 🧰 com as ferramentas sem IA. O chat fica à esquerda, igual. À direita, uma MESA separada que NÃO gasta nada da IA: ▶ Playground  — o código que a IA fez vai para cá (botão ➡ Mesa nos blocos de código): mexa e veja funcionando.
No app original ele tinha estas funções/partes: LARGA, ligada, montar, guardarAtual, trocarAba, aplicar, cheia, alternar, carregarMontadas, abrirMontada, pintarFerr, rodar, receber, pintarLinks, urlBoa, pintarCodigos, clique.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 76 — `js/98-mesa-kits.js` (era `app/ferramentas/meu-chat/js/46-mesa-kits.js`, 31 linhas)

```text
Crie js/98-mesa-kits.js. Ele faz: Meu Chat — 46-mesa-kits.js (10/12): 🧰 os KITS dentro da mesa (a "caixinha"). No celular a mesa abre por cima, só ela (toque no 🧰 do topo); no PC fica do lado. Lá dentro: Servir, Juntar, Dividir, Voz, Ollama, Faxina/organizar, Forçar abrir, 💾 Backup e ♻️ Restaurar — e, quando o chat está dentro do SK Jurídico, os atalhos do jurídico (🔐 Token PEM, 🧹 Limpador, 🧩 Montador, 🔍 Extrator).
No app original ele tinha estas funções/partes: juridico, encaixar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 77 — `js/98-internet.js` (era `app/ferramentas/meu-chat/js/50-internet.js`, 58 linhas)

```text
Crie js/98-internet.js. Ele faz: Meu Chat — 50-internet.js: 🌐 pesquisar e 🔗 ler links. - Gemini e Claude pesquisam sozinhos (a busca vem embutida neles). - As outras IAs: usa a SUA chave de busca (Serper, Tavily ou Brave), se tiver, e manda os resultados junto. - Link na mensagem: o app lê a página (pelo leitor r.jina.ai, grátis) e manda o texto para a IA.
No app original ele tinha estas funções/partes: buscar, lerLink, preparar.
Ele chamava estes endereços: https://google.serper.dev/search, https://api.tavily.com/search, https://api.search.brave.com/res/v1/web/search?count=8&country=BR&search_lang=pt-br&q=, https://r.jina.ai/. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 78 — `js/98-previa.js` (era `app/ferramentas/meu-chat/js/60-previa.js`, 88 linhas)

```text
Crie js/98-previa.js. Ele faz: Meu Chat — 60-previa.js: 👁 ver o código funcionando, na hora. - HTML: abre a página como ela é. - TSX / JSX (React): monta com React + Babel + Tailwind (pela internet) e mostra o componente. Os erros aparecem embaixo, em vermelho.
No app original ele tinha estas funções/partes: paginaHTML, paginaReact, falha, req, App, tipoDe, abrir.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 79 — `js/98-texto.js` (era `app/ferramentas/meu-chat/js/70-texto.js`, 48 linhas)

```text
Crie js/98-texto.js. Ele faz: Meu Chat — 70-texto.js: mostra a resposta da IA bonitinha (negrito, listas, links, blocos de código com 📋 copiar, ⤓ baixar e 👁 ver funcionando).
No app original ele tinha estas funções/partes: inline, render, ligar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 80 — `js/98-chat.js` (era `app/ferramentas/meu-chat/js/80-chat.js`, 330 linhas)

```text
Crie js/98-chat.js. Ele faz: Meu Chat — 80-chat.js: a conversa (mensagens, fotos, mandar, parar, lista de conversas). Cada conversa fica guardada no aparelho. Vai para a IA: a memória + as últimas mensagens.
No app original ele tinha estas funções/partes: nova, abrirConversa, guardar, reduzir, tokFoto, anexar, pintarAnexos, carregar, juntarFotos, ocrFotos, htmlMsg, dedup, hora, pintar, mandar, responder, depois, comparar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 81 — `js/98-config.js` (era `app/ferramentas/meu-chat/js/85-config.js`, 117 linhas)

```text
Crie js/98-config.js. Ele faz: Meu Chat — 85-config.js: ⚙️ chaves das IAs, modelo, busca, voz, instruções, tema.
No app original ele tinha estas funções/partes: opcoesVoz, pintar, clique, mudou, aplicarTema, abrir.
Ele chamava estes endereços: voz-francisco.py. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 82 — `js/98-cofre.js` (era `app/ferramentas/meu-chat/js/87-cofre.js`, 115 linhas)

```text
Crie js/98-cofre.js. Ele faz: Meu Chat — 87-cofre.js: 🔐 Cofre de chaves. Mostra cada chave guardada (👁 ver, 📋 copiar) e leva SÓ as chaves para outro app/aparelho num arquivo trancado com senha — o mesmo arquivo do Mini SK (js/lib/cofre-arquivo.js).
No app original ele tinha estas funções/partes: todas, pintar, guardar, mandarNuvem, status, conteudo, baixar, trazer, selarTexto, trazerTexto.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 83 — `js/98-repo-terminal.js` (era `app/ferramentas/meu-chat/js/88-repo-terminal.js`, 218 linhas)

```text
Crie js/98-repo-terminal.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: pausa, pCaixa, b64, deB64, enc, mandarArq, carregarArvore, painelRepo, mostrar, listar, mandarCodigo, ligado, termOn, escrever, conectar, mandar, estado, barra.
Ele chamava estes endereços: https://api.github.com, http://127.0.0.1:. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 84 — `js/98-kits.js` (era `app/ferramentas/meu-chat/js/89-kits.js`, 167 linhas)

```text
Crie js/98-kits.js. Ele faz: Meu Chat — 89-kits.js (08/12-B) · 🧰 KITS NO TERMINAL + ✂️ DIVIDIR / 🔗 JUNTAR Na barra do ⌨️ terminal (toca e já faz, sem digitar): 🗣 Ligar a voz Francisco (instala o edge-tts se faltar e liga o servidorzinho, sem prender o terminal) 🌐 Abrir projeto como site: escolhe o ZIP (ou HTML) → manda para o terminal → liga na porta 8080 → abre.
No app original ele tinha estas funções/partes: pausa, zipLib, escolher, arquivosDoProjeto, mandarProjetoPC, mandarProjeto, ver, pintar, partes, pCaixa, painel, botao.
Ele chamava estes endereços: http://127.0.0.1:. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 85 — `js/98-backup.js` (era `app/ferramentas/meu-chat/js/90-backup.js`, 44 linhas)

```text
Crie js/98-backup.js. Ele faz: Meu Chat — 90-backup.js: 💾 backup de tudo (conversas + memória + ajustes) e restaurar SEM APAGAR NADA.
No app original ele tinha estas funções/partes: gerar, baixar, restaurar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 86 — `js/98-restaurar.js` (era `app/ferramentas/meu-chat/js/91-restaurar.js`, 53 linhas)

```text
Crie js/98-restaurar.js. Ele faz: Meu Chat — 91-restaurar.js · ♻️ RESTAURAR QUALQUER BACKUP (18/11) O ⤒ Restaurar agora entende QUALQUER arquivo dos seus apps: backup do Meu Chat, do SK Jurídico, o ⬇ backup do 🗄 Banco/Neon (tabela mc_itens), o banco antigo do SK Jurídico 1.7… Reconhece sozinho, mostra o que achou, traz o que é do Meu Chat (junta, não apaga).
No app original ele tinha estas funções/partes: ler, trazerMeuChat, janela, abrirArquivo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 87 — `js/98-ponte-lab.js` (era `app/ferramentas/meu-chat/js/95-ponte-lab.js`, 20 linhas)

```text
Crie js/98-ponte-lab.js. Ele faz: 🔬 Ponte com o Laboratório: quando o Meu Chat está DENTRO do Laboratório (aba 🤖 IA), o Laboratório pode mandar texto para a caixa de escrever (o plano do projeto, a memória, a comparação A × B). Só aceita mensagens da própria página (mesmo endereço).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 88 — `js/98-janela-pc.js` (era `app/ferramentas/meu-chat/js/janela-pc.js`, 20 linhas)

```text
Crie js/98-janela-pc.js. Ele faz: 🖥 JANELA DO PC (18/11) — igual ao Mini SK para PC: um botão para a janela ir de 📱 cara de celular → 📟 média → 🖥 tela cheia, e voltar. Só aparece no programa .exe.
No app original ele tinha estas funções/partes: ler, por, botao.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 89 — `js/98-cofre-arquivo.js` (era `app/ferramentas/meu-chat/js/lib/cofre-arquivo.js`, 61 linhas)

```text
Crie js/98-cofre-arquivo.js. Ele faz: 🔐 Arquivo de chaves do Maikon — o MESMO formato no Mini SK, no Meu Chat e no que vier depois. Guarda SÓ as chaves (IA, GitHub, Expo, pesquisa e "Minhas chaves"), trancadas com uma senha sua (AES-GCM 256 + PBKDF2 com 250 mil voltas — sem a senha, o arquivo não abre). Assim dá para levar as chaves de um app/aparelho para outro sem passar pelo WhatsApp.
No app original ele tinha estas funções/partes: b64, deB64, chaveDaSenha, normal, selar, abrir, contar, mascara.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 90 — `js/98-ferramentas-lista.js` (era `app/ferramentas/meu-chat/js/lib/ferramentas-lista.js`, 3 linhas)

```text
Crie js/98-ferramentas-lista.js. Ele faz: lista das ferramentas sem IA (20/11) — usada pela 🧰 Mesa.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 91 — `js/98-ferramentas-montadas.js` (era `app/ferramentas/meu-chat/js/lib/ferramentas-montadas.js`, 5 linhas)

```text
Crie js/98-ferramentas-montadas.js. Ele faz: Meu Chat — ferramentas MONTADAS (04/12, Caça-Bug 2.9) Antes cada ferramenta era um .html solto e, no celular/APK, abria EM BRANCO. Agora vão aqui dentro e abrem por dentro do chat (srcdoc), igual as do Caça-Bug. Só carrega quando você abre o 🧰.
No app original ele tinha estas funções/partes: extension, normalize, setStatus, formatBytes, importFiles, renderFileList, openFile, updateEditorInfo, scheduleSave, saveProject, restoreProject, pasteCode, newFile, downloadCurrent, downloadBlob, createElement, heading, card.
Ele chamava estes endereços: http://127.0.0.1:, https://corsproxy.io/?. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 92 — `js/98-guia-maikon.js` (era `app/ferramentas/meu-chat/js/lib/guia-maikon.js`, 118 linhas)

```text
Crie js/98-guia-maikon.js. Ele faz: 🧭 Guia das ferramentas do Maikon — o MESMO texto em todos os apps (Mini SK, Meu Chat…). A IA de cada app lê isto sozinha: assim ela já sabe o que ele tem, para que serve cada coisa, e quando é melhor mandar para outra ferramenta ou "levar para o Claude". Para atualizar: troque este arquivo nos apps (o Claude manda a versão nova junto).
No app original ele tinha estas funções/partes: resumoParaClaude, esconder.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 93 — `js/98-guia-versoes.js` (era `app/ferramentas/meu-chat/js/lib/guia-versoes.js`, 179 linhas)

```text
Crie js/98-guia-versoes.js. Ele faz: 🧭 Guia das VERSÕES — o que é cada app do Maikon, qual a versão atual, e COMO USAR (passo a passo). Uma fonte só: o painel 🧭 do Meu Chat mostra isto para ele ler, e a IA recebe o mesmo texto (junto do guia-maikon.js) para saber explicar. Atualizado pelo Claude a cada versão nova.
No app original ele tinha estas funções/partes: texto.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 94 — `js/98-kits-terminal.js` (era `app/ferramentas/meu-chat/js/lib/kits-terminal.js`, 3 linhas)

```text
Crie js/98-kits-terminal.js. Ele faz: Kits do terminal (Meu Chat): voz, servir, juntar, dividir, faxina — embutidos.
No app original ele tinha estas funções/partes: _listar, _falar, Voz, _cabecalhos, do_OPTIONS, _json, _pedido, do_GET, do_POST, _tratar, log_message, achar_site, porta_da_pasta, abrir_janela, main, Pagina, __init__, send_head.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 95 — `js/98-nuvem-neon.js` (era `app/ferramentas/meu-chat/js/lib/nuvem-neon.js`, 75 linhas)

```text
Crie js/98-nuvem-neon.js. Ele faz: 🐘 Nuvem pelo NEON (17/11) — usada pelo Meu Chat e pelo SK Jurídico HTML. Você cola o endereço do banco (a "connection string" postgresql://…) e pronto: o app cria a tabela SOZINHO (não precisa rodar nada em inglês no site do Neon). ⚠ Esse endereço tem a SENHA do banco: fica só no seu aparelho (como uma chave de IA),.
No app original ele tinha estas funções/partes: traduzir, preparar, upsert, listar, conv, consulta.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 96 — `js/98-playground-replit.js` (era `app/ferramentas/meu-chat/js/lib/playground-replit.js`, 198 linhas)

```text
Crie js/98-playground-replit.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: ESC, App, completo, limparDoc, detectar, preJSX, docHTML, docReact, documento, doZip, pasta, junta, achar, abrir, aviso, guardarLocal, abas, info.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 97 — `js/98-reconhecer.js` (era `app/ferramentas/meu-chat/js/lib/reconhecer.js`, 126 linhas)

```text
Crie js/98-reconhecer.js. Ele faz: ♻️ RECONHECER (18/11) — a mesma peça no Meu Chat, no SK Jurídico HTML e no 🗄 Banco. Recebe QUALQUER coisa que veio dos seus apps e diz sozinho O QUE É e PARA ONDE VAI: - backup do Meu Chat (.json) · backup do SK Jurídico HTML / Assistente Jurídico (.json) - o "⬇ backup" do 🗄 Banco (todas as tabelas) ou o próprio banco lido direto (Neon).
No app original ele tinha estas funções/partes: vazio, quando, txtHtml, colunas, parse, pareceComando, media, deTabelas, detectar, formatoMarkdown.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 98 — `js/98-saldo-comum.js` (era `app/ferramentas/meu-chat/js/lib/saldo-comum.js`, 98 linhas)

```text
Crie js/98-saldo-comum.js. Ele faz: 💳 SALDO E PREÇO — comum ao AI Studio e ao Meu Chat (05/12) - Você coloca QUANTO DE CRÉDITO pôs em cada IA (ex.: US$ 5 no Claude). - A cada resposta: quanto custou (pelos tokens que a própria IA informa) e QUANTO AINDA RESTA. - 🔄 "Buscar preços de hoje": pega a tabela pública do OpenRouter (sem chave). Se não der, usa a tabela daqui.
No app original ele tinha estas funções/partes: ler, gravar, prov, norm, dolar, geminiPago, preco, registrar, fmt, reais, fmtR, restante, linha, atualizarPrecos, esc, painel, pintar.
Ele chamava estes endereços: https://openrouter.ai/api/v1/models. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 99 — `js/98-segredos.js` (era `app/ferramentas/meu-chat/js/lib/segredos.js`, 47 linhas)

```text
Crie js/98-segredos.js. Ele faz: 🛡 SEGREDOS (20/11) — reconhece CHAVES SECRETAS para elas não irem parar no chat, na IA nem na nuvem. Usado pelo Meu Chat e pelo SK Jurídico HTML. - ehSecreta(chave): true se for a chave "service" + "_role", "sb_secret_…", token "sbp_…" etc. (A palavra "service" + "_role" fica ESCONDIDA dentro da chave eyJ…: é preciso abrir a chave para ver.).
No app original ele tinha estas funções/partes: papelJwt, achar, tampar, ehSecreta.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 100 — `js/98-voz-conversa.js` (era `app/ferramentas/meu-chat/js/lib/voz-conversa.js`, 202 linhas)

```text
Crie js/98-voz-conversa.js. Ele faz: 🎙 CONVERSAR POR VOZ — comum ao ⚡ AI Studio e ao 💬 Chat oficial (05/12) Igual ao do jurídico: botão grandão com as ondas; você fala, ela responde FALANDO (a voz natural do app: Francisco/Francisca ou a melhor do aparelho) e volta a escutar sozinha. Só para quando você diz "pode parar", "chega", "tchau" — ou toca em ⏹.
No app original ele tinha estas funções/partes: cfg, gravar, usarGravador, esc, ehCaca, PCx, ACOES, saldoTexto, transcrever, escutar, fim, nivel, mandar, instalar, sistema, mudar, bolha, mini.
Ele chamava estes endereços: https://api.groq.com/openai/v1/audio/transcriptions, https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 101 — `js/98-nuvem-embutida.js` (era `app/ferramentas/meu-chat/js/nuvem-embutida.js`, 11 linhas)

```text
Crie js/98-nuvem-embutida.js. Ele faz: ☁️ SUPABASE EMBUTIDO (17/11 · 20/11: projeto do Maikon, conta maikonmg1@hotmail.com, chave publishable) Estas duas informações são PÚBLICAS de propósito (todo site que usa Supabase tem elas dentro). Quem protege os seus dados é o LOGIN (e-mail e senha) e a regra "cada um vê o seu" da tabela. Com elas aqui dentro, em qualquer aparelho o app abre a tela de login: e-mail + senha e pronto.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 102 — `js/98-voz-francisco.js` (era `app/ferramentas/meu-chat/voz-francisco.py`, 134 linhas)

```text
Crie js/98-voz-francisco.js. Ele faz: !/usr/bin/env python3 -*- coding: utf-8 -*-.
No app original ele tinha estas funções/partes: _listar, _falar, Voz, _cabecalhos, do_OPTIONS, _json, _pedido, do_GET, do_POST, _tratar, log_message.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 103 — `js/98-base.js` (era `app/ferramentas/navegador-sk/js/00-base.js`, 39 linhas)

```text
Crie js/98-base.js. Ele faz: Navegador SK — 00-base.js: peças comuns.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 104 — `js/98-busca.js` (era `app/ferramentas/navegador-sk/js/10-busca.js`, 69 linhas)

```text
Crie js/98-busca.js. Ele faz: Navegador SK — 10-busca.js: busca o site. No APK: direto (o Android não tem o bloqueio do navegador). No navegador: tenta direto e depois a CASCATA de proxies grátis (a mesma do extrator do Gemini, que funciona): AllOrigins → corsproxy.io → CodeTabs → AllOrigins (cru). Último recurso: leitor r.jina.ai (só o texto).
No app original ele tinha estas funções/partes: comTempo, pareceHtml, lerTexto.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 105 — `js/98-traducao.js` (era `app/ferramentas/navegador-sk/js/20-traducao.js`, 47 linhas)

```text
Crie js/98-traducao.js. Ele faz: Navegador SK — 20-traducao.js: traduz para o português, de graça (tradutor do Google), mantendo a página.
No app original ele tinha estas funções/partes: tradTexto.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 106 — `js/98-leitura.js` (era `app/ferramentas/navegador-sk/js/30-leitura.js`, 35 linhas)

```text
Crie js/98-leitura.js. Ele faz: Navegador SK — 30-leitura.js: tira só o texto principal da página (modo leitura).
No app original ele tinha estas funções/partes: limpa.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 107 — `js/98-pagina.js` (era `app/ferramentas/navegador-sk/js/40-pagina.js`, 120 linhas)

```text
Crie js/98-pagina.js. Ele faz: Navegador SK — 40-pagina.js: mostra o site aqui dentro (🌐 Página) ou só o texto (📖 Leitura), com tradução.
No app original ele tinha estas funções/partes: modo, traduzir, linkReal, montarPagina, montarLeitura, mostrar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 108 — `js/98-guardar.js` (era `app/ferramentas/navegador-sk/js/50-guardar.js`, 78 linhas)

```text
Crie js/98-guardar.js. Ele faz: Navegador SK — 50-guardar.js: favoritos, histórico, páginas guardadas e o menu ⋮.
No app original ele tinha estas funções/partes: favs, pintarFavs, textoAtual, titulo, precisa.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 109 — `js/98-inicio.js` (era `app/ferramentas/navegador-sk/js/90-inicio.js`, 22 linhas)

```text
Crie js/98-inicio.js. Ele faz: Navegador SK — 90-inicio.js: liga os botões e reabre a última página (sem sumir nada).
No app original ele tinha estas funções/partes: pintarModo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 110 — `js/98-ia.js` (era `app/js/10-ia.js`, 278 linhas)

```text
Crie js/98-ia.js. Ele faz: Assistente Jurídico — 10-ia.js Fala com a IA. Principal: Google Gemini (chave grátis, AIza… ou AQ.…). Reserva: Groq (grátis, chave gsk_…) — se o Gemini der "limite", troca sozinho. O modelo antigo (gemini-1.5-flash) foi desligado pelo Google: era um dos.
No app original ele tinha estas funções/partes: cfg, salvar, sistemaBase, textoDeErro, gFetch, corpoGemini, gemini, groq, ollamaPedir, ollama, ollamaInfo, compat, claude, modelosOpenRouter, temChaveDe, gerar, gerarUm, modelos.
Ele chamava estes endereços: /proxy/ia, https://corsproxy.io/?, https://api.anthropic.com/v1/messages, https://openrouter.ai/api/v1/models. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 111 — `js/98-saldo.js` (era `app/js/11-saldo.js`, 47 linhas)

```text
Crie js/98-saldo.js. Ele faz: Assistente Jurídico — 11-saldo.js (05/12) 💳 QUANTO CUSTOU E QUANTO RESTA: toda vez que a IA responde (peça, resumo, conversa…), desconta do crédito que você pôs (💳 lá em cima). O mesmo cofrinho do 💬 Chat (AI Studio). Conta aproximada: o valor certo é sempre o do site da IA.
No app original ele tinha estas funções/partes: modeloDe, tok, chip.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 112 — `js/98-online.js` (era `app/js/12-online.js`, 123 linhas)

```text
Crie js/98-online.js. Ele faz: SK Jurídico HTML — 12-online.js · ☁️ MODO ONLINE (IGUAL À REPLIT) (19/11) Com a nuvem ligada (Supabase com login OU o seu Neon), os documentos, modelos, ementas, conversas, regras e códigos ficam SÓ na nuvem — o aparelho (PWA/APK) não enche, e não existe mais "enviar e puxar": abriu em outro aparelho, está lá.
No app original ele tinha estas funções/partes: conta, ligado, neon, conn, limpaCache, nLista, nPega, nGrava, linhaDe, pendente, subirPendentes, liberar, subirOQueSoTemAqui, ocupa.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 113 — `js/98-voz.js` (era `app/js/12-voz.js`, 228 linhas)

```text
Crie js/98-voz.js. Ele faz: Assistente Jurídico — 12-voz.js 🎤 Ditado (falar e virar texto) e 🔊 leitura em voz NATURAL. A voz é a do Gemini (gente de verdade, não robô) — usa a mesma chave grátis. Voz "de robô" do aparelho NUNCA é usada. No navegador Edge, as vozes.
No app original ele tinha estas funções/partes: noPC, cfg, audioFrancisco, francisco, limpar, pedacos, wav, audioGemini, parar, vozesNaturais, nat, falar, fim, usarGravador, transcrever, ditarGravando, nivel, umaFala.
Ele chamava estes endereços: https://api.groq.com/openai/v1/audio/transcriptions. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 114 — `js/98-nuvem.js` (era `app/js/13-nuvem.js`, 393 linhas)

```text
Crie js/98-nuvem.js. Ele faz: SK Jurídico HTML — 13-nuvem.js · ☁️ NUVEM (Supabase) — 17/11 - O MESMO LOGIN e o MESMO Supabase do 💬 Meu Chat (entrou num, entrou no outro). - Tudo continua no aparelho (funciona sem internet); a nuvem COPIA e leva para o celular, o PC, outro aparelho.
No app original ele tinha estas funções/partes: MCK, lerMC, gravarMC, SQL_TABELAS, sqlCerto, temEmb, secreta, cfg, sessao, tipoNuvem, neonConn, ehNeon, logado, ligada, traduzir, auth, guardarSessao, token.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 115 — `js/98-entrada.js` (era `app/js/14-entrada.js`, 143 linhas)

```text
Crie js/98-entrada.js. Ele faz: SK Jurídico HTML — 14-entrada.js · 🔑 TELA DE LOGIN NA ENTRADA (17/11) Igual à Replit: abriu o app em qualquer aparelho (celular, PC, PWA, APK) → e-mail + senha → os seus processos aparecem. Ninguém cola endereço nenhum. 19/11: aparece sempre que você ainda não entrou (sem embutir nada): na 1ª vez.
No app original ele tinha estas funções/partes: conferirEmail, dentro, comConta, precisa, mostrar, msg, campos, recuperacao.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 116 — `js/98-importar.js` (era `app/js/15-importar.js`, 60 linhas)

```text
Crie js/98-importar.js. Ele faz: Assistente Jurídico — 15-importar.js Lê arquivos: PDF, Word (.docx), TXT, MD, RTF, HTML. PDF e Word usam bibliotecas que vêm da internet só na 1ª vez. Foto/escaneado (precisa de OCR): use a ferramenta 🧹 Limpador.
No app original ele tinha estas funções/partes: pdf, docx, rtf, htmlParaTexto, lerArquivo, escolher.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 117 — `js/98-internet.js` (era `app/js/16-internet.js`, 51 linhas)

```text
Crie js/98-internet.js. Ele faz: Assistente Jurídico — 16-internet.js 🌐 Pesquisa na internet para QUALQUER IA (Ollama, Groq, Claude, OpenAI…). O Gemini pesquisa sozinho. As outras usam a SUA chave de busca (Serper, Tavily ou Brave, todas com uso grátis) e recebem os resultados junto.
No app original ele tinha estas funções/partes: cfg, buscar, lerLink, preparar.
Ele chamava estes endereços: https://google.serper.dev/search, https://api.tavily.com/search, https://api.search.brave.com/res/v1/web/search?count=8&country=BR&search_lang=pt-br&q=, https://r.jina.ai/. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 118 — `js/98-banco.js` (era `app/js/17-banco.js`, 127 linhas)

```text
Crie js/98-banco.js. Ele faz: SK Jurídico HTML — 17-banco.js · 🗄 BANCO (23/11) — igual ao painel do Neon Abre por ⚙️ Config → ☁️ Nuvem → 🗄 Banco. Mostra, sem ir no site do Supabase: • 📐 o ESQUEMA: cada tabela, para que serve e as colunas; • 🔎 CONFERIR: quais tabelas existem e quais faltam, e quantas linhas cada uma tem;.
No app original ele tinha estas funções/partes: data, tabelas, linkSql, abrir, conferir, verLinhas, verConteudo, perguntar, clique.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 119 — `js/98-texto.js` (era `app/js/18-texto.js`, 77 linhas)

```text
Crie js/98-texto.js. Ele faz: Assistente Jurídico — 18-texto.js Transforma o texto que a IA devolve (com ##, **negrito**, listas) em texto formatado de verdade — para mostrar na tela e para o Editor/Word.
No app original ele tinha estas funções/partes: inline, mdParaHtml, cel, htmlParaTexto, limparHtml, andar, textoParaHtml.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 120 — `js/98-bd.js` (era `app/js/19-bd.js`, 319 linhas)

```text
Crie js/98-bd.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: masc, conn, ligado, criarTabelas, fila, porFila, aplicar, mandar, esvaziar, normal, clientesLocais, acharCliente, djen, datajud, b64, deB64, chaveDe, trancar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 121 — `js/98-processar.js` (era `app/js/20-processar.js`, 156 linhas)

```text
Crie js/98-processar.js. Ele faz: Assistente Jurídico — 20-processar.js ⚡ Processar: cole/abra o texto do processo → escolha o que fazer → resultado formatado → Editor, Word, ouvir, salvar ou conversar sobre ele. As ações vieram do "Assistente Jurídico Pro" antigo (mesmos pedidos).
No app original ele tinha estas funções/partes: montar, pintarAcoes, conta, receber, tentar, executar, andamento, podar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 122 — `js/98-motor.js` (era `app/js/21-motor.js`, 72 linhas)

```text
Crie js/98-motor.js. Ele faz: SK Jurídico HTML — 21-motor.js · ⚙️ O MOTOR DO SEU JURÍDICO (17/11) Os textos abaixo vieram PALAVRA POR PALAVRA do servidor do SK Jurídico 1.7.x (server/routes/ai.ts: SYSTEM_PROMPT_BASE, ACTION_PROMPTS e os níveis de esforço). Agora rodam aqui no aparelho, sem servidor: o texto vai direto para a IA que você escolheu.
No app original ele tinha estas funções/partes: editado, atual, montar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 123 — `js/98-drive.js` (era `app/js/22-drive.js`, 87 linhas)

```text
Crie js/98-drive.js. Ele faz: Assistente Jurídico — 22-drive.js ☁️ GOOGLE DRIVE DIRETO: manda e busca arquivos na SUA conta do Drive, numa pasta "Assistente Jurídico", sem precisar do app do Drive. Precisa de um "ID do cliente" (Client ID) do Google — é de graça, faz uma.
No app original ele tinha estas funções/partes: cfg, salvar, configurado, conectar, api, pasta, enviar, listar, baixar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 124 — `js/98-regras.js` (era `app/js/25-regras.js`, 160 linhas)

```text
Crie js/98-regras.js. Ele faz: Assistente Jurídico — 25-regras.js 📜 O "cérebro" do seu escritório, que cresce com o tempo, SEM mexer no código: - Regras: como a IA deve escrever e processar (cole quantas quiser; liga/desliga). - Memória: o que a IA deve saber (dados do escritório, preferências, casos).
No app original ele tinha estas funções/partes: adicionarPacote, tirarRepetidas, carregar, paraIA, textoMotor, eEditado, ligarMotor, pintarSel, mostrar, montar, exportar, pintar, clique.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 125 — `js/98-editor.js` (era `app/js/30-editor.js`, 133 linhas)

```text
Crie js/98-editor.js. Ele faz: Assistente Jurídico — 30-editor.js ✏️ Editor com formatação de verdade (folha A4, padrão ABNT): negrito, itálico, sublinhado, títulos, citação recuada, alinhamento, recuo da 1ª linha, listas, fonte e tamanho. Baixa em Word (.docx) de verdade.
No app original ele tinha estas funções/partes: montar, voltarSelecao, estilizar, marcarMudou, html, texto, nomeArquivo, paginaHtml, abrir, salvar, iaNaSelecao.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 126 — `js/98-docx.js` (era `app/js/35-docx.js`, 196 linhas)

```text
Crie js/98-docx.js. Ele faz: Assistente Jurídico — 35-docx.js ⬇ Word de VERDADE (.docx), feito aqui no aparelho, sem internet. Folha A4, margens ABNT (3/3/2/2 cm), Times 12, espaçamento 1,5, recuo de 2,5 cm na 1ª linha, citação recuada 4 cm em 10 pt,.
No app original ele tinha estas funções/partes: tamanhoMeioPonto, run, runs, paragrafo, alinhamento, corpo, bloco, filhos, despeja, timbrados, gerarComModelo, gerar, parTimbre, escolher, baixar, importarModelo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 127 — `js/98-conversa.js` (era `app/js/40-conversa.js`, 166 linhas)

```text
Crie js/98-conversa.js. Ele faz: Assistente Jurídico — 40-conversa.js 💬 Conversa com a IA sobre o caso — por texto ou por VOZ. 📎 Contexto: o documento do Editor, o texto do Processar ou um arquivo. 🔁 Modo voz: você fala → a IA responde em voz natural → escuta de novo.
No app original ele tinha estas funções/partes: nova, montar, pintarAssunto, definirContexto, pintarContexto, listar, pintar, guardar, enviar, escutar, alternarModoVoz, pintarModo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 128 — `js/98-voz-conversa.js` (era `app/js/42-voz-conversa.js`, 218 linhas)

```text
Crie js/98-voz-conversa.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: ACOES_MOTOR, regrasAcoes, cfgConv, salvarCfg, contexto, sistema, abrir, pintarVozes, mostrarVoz, mini, fechar, mudar, bolha, tocou, pararRec, ouvir, enviarAgora, responder.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 129 — `js/98-clientes.js` (era `app/js/45-clientes.js`, 183 linhas)

```text
Crie js/98-clientes.js. Ele faz: Assistente Jurídico — 45-clientes.js  (02/12) 👥 Cadastro de clientes + documentos prontos (procuração, declaração de hipossuficiência, contrato de honorários). Cadastrou uma vez → gera o documento com os dados preenchidos, abre no ✏️ Editor ou baixa em Word.
No app original ele tinha estas funções/partes: abrirDB, req, todos, guardar, apagar, modelos, adv, dataExtenso, preencher, emHtml, montar, carregar, pintarLista, abrirFicha, lerFicha, salvarFicha, gerarDoc, ligarModelos.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 130 — `js/98-documentos.js` (era `app/js/50-documentos.js`, 86 linhas)

```text
Crie js/98-documentos.js. Ele faz: Assistente Jurídico — 50-documentos.js 📁 Documentos salvos no aparelho + 🕐 histórico do que a IA fez. Abrir no Editor, baixar em Word, mandar ao Drive, duplicar, apagar. 💾 Backup de tudo num arquivo só (e restaurar em outro aparelho).
No app original ele tinha estas funções/partes: nomeArq, montar, casa, pintar, item, acao, backup, restaurar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 131 — `js/98-github.js` (era `app/js/52-github.js`, 113 linhas)

```text
Crie js/98-github.js. Ele faz: Assistente Jurídico — 52-github.js  (04/12) ☁️ GITHUB COMO "NUVEM" — sem banco de dados, sem conta nova: • Mandar: faz o backup de tudo (documentos, modelos, ementas, conversas, clientes, regras) e guarda num repositório SEU e PRIVADO, com data e hora.
No app original ele tinha estas funções/partes: b64, explicar, pedir, fim, repoPronto, guardarArquivo, enviar, puxar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 132 — `js/98-biblioteca.js` (era `app/js/55-biblioteca.js`, 87 linhas)

```text
Crie js/98-biblioteca.js. Ele faz: Assistente Jurídico — 55-biblioteca.js 📐 Modelos (peças prontas com [CAMPOS]) e 📚 Ementas (jurisprudência que VOCÊ guarda — a IA só usa as que você marcar; nada inventado). 🪄 Preencher modelo com o caso: a IA completa os [CAMPOS] com o texto do ⚡ Processar.
No app original ele tinha estas funções/partes: montar, pintarModelos, pintarEmentas, acao.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 133 — `js/98-restaurar.js` (era `app/js/56-restaurar.js`, 55 linhas)

```text
Crie js/98-restaurar.js. Ele faz: SK Jurídico HTML — 56-restaurar.js · ♻️ RESTAURAR QUALQUER BACKUP (18/11) Escolha QUALQUER arquivo dos seus apps (backup do SK Jurídico, do Meu Chat, o ⬇ backup do 🗄 Banco/Neon, o banco antigo do SK Jurídico 1.7 da Replit…). Ele RECONHECE sozinho o formato, mostra o que achou e traz para o lugar certo. Sempre JUNTA (não apaga nada do que já está aqui).
No app original ele tinha estas funções/partes: lerArquivo, janela, abrirArquivo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 134 — `js/98-codigos.js` (era `app/js/60-codigos.js`, 135 linhas)

```text
Crie js/98-codigos.js. Ele faz: Assistente Jurídico — 60-codigos.js 🧪 MEUS CÓDIGOS: playground que GUARDA. Para os seus códigos jurídicos (calculadoras, modelos em HTML, ferramentas antigas…). Cole ou importe (vários de uma vez, inclusive .zip), rode ao vivo.
No app original ele tinha estas funções/partes: humano, tipoDe, chaveDe, jaTem, tirarRepetidos, ant, playground, montar, guarda, carregar, pintar, abrir, modo, rodar, fechar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 135 — `js/98-ferramentas.js` (era `app/js/70-ferramentas.js`, 156 linhas)

```text
Crie js/98-ferramentas.js. Ele faz: Assistente Jurídico — 70-ferramentas.js 🧰 As ferramentas que já funcionam, cada uma no seu arquivo (ferramentas/), abertas aqui dentro. Ficam "vivas": trocar de aba não apaga o que estava sendo feito nelas.
No app original ele tinha estas funções/partes: montar, meus, abre, nuvem, lerTexto, pintarMeus, abrirMeu, passarChave, tenta, carregarJS, por, abrir, mandarAIStudio, enviar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 136 — `js/98-config.js` (era `app/js/80-config.js`, 321 linhas)

```text
Crie js/98-config.js. Ele faz: Assistente Jurídico — 80-config.js ⚙️ Chave da IA (Gemini grátis + Groq de reserva), voz, seus dados e regras do escritório (a IA segue sempre). Tudo fica só neste aparelho.
No app original ele tinha estas funções/partes: montar, pintarOutra, salvarO, pintarProv, salvarDr, preencherOl, olMsg, mostra, pega, rodarProg, msg, ensina, manda, espera, bindCp, pintarCat, guardarChave, linkBusca.
Ele chamava estes endereços: ollama/, ollama/faxina-termux.sh, ollama/faxina-pc.bat, ollama/arrumar-tudo-termux.sh, ollama/arrumar-tudo-pc.bat, ollama/consertar-ollama-termux.sh, ollama/consertar-ollama-pc.bat, kits/voz-francisco.py. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 137 — `js/98-conta-neon-embutida.js` (era `app/js/conta-neon-embutida.js`, 16 linhas)

```text
Crie js/98-conta-neon-embutida.js. Ele faz: 🐘 CONTA NO NEON EMBUTIDA (26/11) — igual à Replit: abriu em qualquer aparelho → e-mail + senha → tudo lá. O que vai aqui é o endereço do SEU banco Neon com um usuário LIMITADO ("sk_app"). Esse usuário NÃO lê nem apaga tabela nenhuma: ele só consegue chamar as funções sk_… (entrar, listar e gravar SÓ as coisas da conta que entrou com e-mail e senha). É público de propósito, como a chave "publishable".
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 138 — `js/98-janela-pc.js` (era `app/js/janela-pc.js`, 20 linhas)

```text
Crie js/98-janela-pc.js. Ele faz: 🖥 JANELA DO PC (18/11) — igual ao Mini SK para PC: um botão para a janela ir de 📱 cara de celular → 📟 média → 🖥 tela cheia, e voltar. Só aparece no programa .exe.
No app original ele tinha estas funções/partes: ler, por, botao.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 139 — `js/98-conta-neon.js` (era `app/js/lib/conta-neon.js`, 246 linhas)

```text
Crie js/98-conta-neon.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: ativa, conn, sessao, guardarSessao, traduzir, sk_, chamar, token, lista, pega, grava, trazerPrefs, mandarPrefs, b64, deB64, cadeado, trazerChaves, mandarChaves.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 140 — `js/98-ai-studio.js` (era `app/js/lib/ferr/ai-studio.js`, 3 linhas)

```text
Crie js/98-ai-studio.js. Ele é uma parte de logica do app.
Ele chamava estes endereços: https://api.anthropic.com/v1/messages, http://127.0.0.1:, https://corsproxy.io/?, https://api.anthropic.com/v1/models?limit=100, https://google.serper.dev/search, http://127.0.0.1:7790/falar, kits/, dados/x.json, kits/servir.py, https://openrouter.ai/api/v1/models, https://api.groq.com/openai/v1/audio/transcriptions, https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent, https://api.github.com. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 141 — `js/98-banco-neon-html.js` (era `app/js/lib/ferr/banco-neon_html.js`, 3 linhas)

```text
Crie js/98-banco-neon-html.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: vazio, quando, txtHtml, colunas, parse, pareceComando, media, deTabelas, detectar, formatoMarkdown, mostrarModelo, traduzir, listar, grade, cel, nomeSeguro, ver, baixar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 142 — `js/98-calculadora-sentenca-html.js` (era `app/js/lib/ferr/calculadora-sentenca_html.js`, 3 linhas)

```text
Crie js/98-calculadora-sentenca-html.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: setClock, log, avisar, fmtBRL, fmtPct, fmtFator, toNum, parseDateBR, dateToYM, listMonths, ymToLabel, mesNome, numU, anoU, lerTabelaMeses, lerColunasPorMes, tipoTabela, buscarSerie.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 143 — `js/98-colador-html.js` (era `app/js/lib/ferr/colador_html.js`, 3 linhas)

```text
Crie js/98-colador-html.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: uid, ler, gravar, nomeLista, nomeDe, pintar, fixar, tirar, mover, recarregar, pintarJanela, iniciar, montar, salvar, daLista, contar, pintarListas, caixaDe.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 144 — `js/98-comunicacoes-html.js` (era `app/js/lib/ferr/comunicacoes_html.js`, 3 linhas)

```text
Crie js/98-comunicacoes-html.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: esc, PAI, carregarDados, iso, periodo, limpar, fData, parse, paraData, sessao, soDig, lerClientes, cols, contaCli, clienteDo, aviso, blocoRobo, chave.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 145 — `js/98-conversor-indices-html.js` (era `app/js/lib/ferr/conversor-indices_html.js`, 3 linhas)

```text
Crie js/98-conversor-indices-html.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: num, ano, mesDe, chave, fmtMes, ler, pos, lerColunasPorMes, proxMes, tipoAuto, converter, saida, grafico, calcular, render, copiar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 146 — `js/98-datajud-html.js` (era `app/js/lib/ferr/datajud_html.js`, 3 linhas)

```text
Crie js/98-datajud-html.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: esc, ler, gravar, mascara, tribunal, chamar, dataBR, render, ultimaMov, paraBanco, consultar, lista.
Ele chamava estes endereços: https://api-publica.datajud.cnj.jus.br/api_publica_. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 147 — `js/98-estudio-historias.js` (era `app/js/lib/ferr/estudio-historias.js`, 3 linhas)

```text
Crie js/98-estudio-historias.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: buscar, parar, sistema, roteiroModelo, passo, pintar, textoRoteiro, fft, tirarRuido, aparar, salaImpulso, cfg, gerar, Ponte, cabecalhos, do_OPTIONS, do_GET, do_POST.
Ele chamava estes endereços: /proxy/ia, https://corsproxy.io/?, https://generativelanguage.googleapis.com/v1beta/models/, voz-francisco.py, kits/. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 148 — `js/98-extrator-html.js` (era `app/js/lib/ferr/extrator_html.js`, 3 linhas)

```text
Crie js/98-extrator-html.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: esc, LEITOR, hist, salvarHist, renderHist, status, buscar, absoluto, analisar, addRec, extrair, realce, conteudoAba, mostrar, copiar, baixar, nomeBase, CRC.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 149 — `js/98-extrator-juridico-html.js` (era `app/js/lib/ferr/extrator-juridico_html.js`, 3 linhas)

```text
Crie js/98-extrator-juridico-html.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: qsa, esc, copyText, dlBlob, toast, loadKeyFromStorage, detectKeyProvider, detectProvider, saveKey, updateKeyHint, iaJuridico, usarJur, callAI, toggleAI, clearAI, openKeyModal, closeKeyModal, addMsg.
Ele chamava estes endereços: https://api.anthropic.com/v1/messages, https://generativelanguage.googleapis.com/v1beta/models/${model||, ${base}/chat/completions. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 150 — `js/98-extrator-regras-html.js` (era `app/js/lib/ferr/extrator-regras_html.js`, 3 linhas)

```text
Crie js/98-extrator-regras-html.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: nota, tipoSugerido, deCodigo, deJSON, anda, deTexto, ehTitulo, deDocx, lerUm, processar, visiveis, pintar, pega, resumir, levar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 151 — `js/98-gerenciador-chaves-html.js` (era `app/js/lib/ferr/gerenciador-chaves_html.js`, 3 linhas)

```text
Crie js/98-gerenciador-chaves-html.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: aviso, b64, de64, chaveDe, ler, gravar, abrir, inicio, esconder, nomeTipo, pintar, limpar, buscar, testar, hoje, baixar.
Ele chamava estes endereços: http://127.0.0.1:, https://corsproxy.io/?. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 152 — `js/98-limpador-html.js` (era `app/js/lib/ferr/limpador_html.js`, 3 linhas)

```text
Crie js/98-limpador-html.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: esc, fmt, linhasDaPagina, lerPdf, lerTxt, progresso, adicionar, regrasAtivas, minhasRegras, normLinha, acharRepetidas, nivelLinha, nucleo, desembolar, limparPagina, indexarPecas, montarPecas, textoIndice.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 153 — `js/98-meu-chat.js` (era `app/js/lib/ferr/meu-chat.js`, 3 linhas)

```text
Crie js/98-meu-chat.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: abrir, req, loja, temFotos, semFotos, ligado, guardarSemInternet, subirPendentes, liberar, ocupa, codsDaNuvem, enxugar, papelJwt, achar, tampar, ehSecreta, traduzir, preparar.
Ele chamava estes endereços: http://127.0.0.1:11434/api/tags, /proxy/ia, https://corsproxy.io/?, https://openrouter.ai/api/v1/models, https://api.groq.com/openai/v1/audio/transcriptions, https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent, https://api.github.com/repos/, docs/, https://google.serper.dev/search, https://api.tavily.com/search, https://api.search.brave.com/res/v1/web/search?count=8&country=BR&search_lang=pt-br&q=, https://r.jina.ai/, http://127.0.0.1:, https://api.github.com, voz-francisco.py. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 154 — `js/98-montador-html.js` (era `app/js/lib/ferr/montador_html.js`, 3 linhas)

```text
Crie js/98-montador-html.js. Ele é uma parte de logica do app.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 155 — `js/98-montador-padroes-html.js` (era `app/js/lib/ferr/montador-padroes_html.js`, 3 linhas)

```text
Crie js/98-montador-padroes-html.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: esc, tipo, pedacos, forma, semTexto, analisar, sugerir, escolher, pintarCols, normal, linhasDoPadrao, montar, fmt, num, saida, modelos, gravarModelos, pintarModelos.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 156 — `js/98-navegador-sk.js` (era `app/js/lib/ferr/navegador-sk.js`, 3 linhas)

```text
Crie js/98-navegador-sk.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: comTempo, pareceHtml, lerTexto, tradTexto, limpa, modo, traduzir, linkReal, montarPagina, montarLeitura, mostrar, favs, pintarFavs, textoAtual, titulo, precisa, pintarModo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 157 — `js/98-perito-html.js` (era `app/js/lib/ferr/perito_html.js`, 3 linhas)

```text
Crie js/98-perito-html.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: EMBUTIDO, esc, latin1, deLatin1, juntar, utf8, decTexto, tamanhoTxt, sha256js, sha256, inflar, inflarZlib, mkData, dataPdf, dataExif, dataIso, difTxt, num.
Ele chamava estes endereços: https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=br&q=. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 158 — `js/98-testar-ia-html.js` (era `app/js/lib/ferr/testar-ia_html.js`, 3 linhas)

```text
Crie js/98-testar-ia-html.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: prov, pintarProv, passo, motivo, chamar.
Ele chamava estes endereços: /proxy/ia, https://corsproxy.io/?. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 159 — `js/98-token-pdpj-html.js` (era `app/js/lib/ferr/token-pdpj_html.js`, 3 linhas)

```text
Crie js/98-token-pdpj-html.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: ler, gravar, noPC, formatarPem, derLen, der, pkcs1para8, bytesDaChave, hasAlgOid, b64u, txt64, chave, gerarToken, copiar, pintarAba, endereco, buscar.
Ele chamava estes endereços: /proxy/pdpj. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 160 — `js/98-transcrever-html.js` (era `app/js/lib/ferr/transcrever_html.js`, 3 linhas)

```text
Crie js/98-transcrever-html.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: chavesDoApp, lerLocal, gravarLocal, chave, pintarChave, tamanho, relogio, sha256, duracao, tipoDe, pintar, transcrever, groq, gemini, texto, baixar.
Ele chamava estes endereços: https://api.groq.com/openai/v1/audio/transcriptions, https://generativelanguage.googleapis.com/v1beta/models/. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 161 — `js/98-nuvem-neon.js` (era `app/js/lib/nuvem-neon.js`, 75 linhas)

```text
Crie js/98-nuvem-neon.js. Ele faz: 🐘 Nuvem pelo NEON (17/11) — usada pelo Meu Chat e pelo SK Jurídico HTML. Você cola o endereço do banco (a "connection string" postgresql://…) e pronto: o app cria a tabela SOZINHO (não precisa rodar nada em inglês no site do Neon). ⚠ Esse endereço tem a SENHA do banco: fica só no seu aparelho (como uma chave de IA),.
No app original ele tinha estas funções/partes: traduzir, preparar, upsert, listar, conv, consulta.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 162 — `js/98-playground-replit.js` (era `app/js/lib/playground-replit.js`, 198 linhas)

```text
Crie js/98-playground-replit.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: ESC, App, completo, limparDoc, detectar, preJSX, docHTML, docReact, documento, doZip, pasta, junta, achar, abrir, aviso, guardarLocal, abas, info.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 163 — `js/98-reconhecer.js` (era `app/js/lib/reconhecer.js`, 126 linhas)

```text
Crie js/98-reconhecer.js. Ele faz: ♻️ RECONHECER (18/11) — a mesma peça no Meu Chat, no SK Jurídico HTML e no 🗄 Banco. Recebe QUALQUER coisa que veio dos seus apps e diz sozinho O QUE É e PARA ONDE VAI: - backup do Meu Chat (.json) · backup do SK Jurídico HTML / Assistente Jurídico (.json) - o "⬇ backup" do 🗄 Banco (todas as tabelas) ou o próprio banco lido direto (Neon).
No app original ele tinha estas funções/partes: vazio, quando, txtHtml, colunas, parse, pareceComando, media, deTabelas, detectar, formatoMarkdown.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 164 — `js/98-saldo-comum.js` (era `app/js/lib/saldo-comum.js`, 98 linhas)

```text
Crie js/98-saldo-comum.js. Ele faz: 💳 SALDO E PREÇO — comum ao AI Studio e ao Meu Chat (05/12) - Você coloca QUANTO DE CRÉDITO pôs em cada IA (ex.: US$ 5 no Claude). - A cada resposta: quanto custou (pelos tokens que a própria IA informa) e QUANTO AINDA RESTA. - 🔄 "Buscar preços de hoje": pega a tabela pública do OpenRouter (sem chave). Se não der, usa a tabela daqui.
No app original ele tinha estas funções/partes: ler, gravar, prov, norm, dolar, geminiPago, preco, registrar, fmt, reais, fmtR, restante, linha, atualizarPrecos, esc, painel, pintar.
Ele chamava estes endereços: https://openrouter.ai/api/v1/models. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 165 — `js/98-segredos.js` (era `app/js/lib/segredos.js`, 47 linhas)

```text
Crie js/98-segredos.js. Ele faz: 🛡 SEGREDOS (20/11) — reconhece CHAVES SECRETAS para elas não irem parar no chat, na IA nem na nuvem. Usado pelo Meu Chat e pelo SK Jurídico HTML. - ehSecreta(chave): true se for a chave "service" + "_role", "sb_secret_…", token "sbp_…" etc. (A palavra "service" + "_role" fica ESCONDIDA dentro da chave eyJ…: é preciso abrir a chave para ver.).
No app original ele tinha estas funções/partes: papelJwt, achar, tampar, ehSecreta.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 166 — `js/98-nuvem-embutida.js` (era `app/js/nuvem-embutida.js`, 11 linhas)

```text
Crie js/98-nuvem-embutida.js. Ele faz: ☁️ SUPABASE EMBUTIDO (17/11 · 20/11: projeto do Maikon, conta maikonmg1@hotmail.com, chave publishable) Estas duas informações são PÚBLICAS de propósito (todo site que usa Supabase tem elas dentro). Quem protege os seus dados é o LOGIN (e-mail e senha) e a regra "cada um vê o seu" da tabela. Com elas aqui dentro, em qualquer aparelho o app abre a tela de login: e-mail + senha e pronto.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 167 — `js/98-tema.js` (era `app/js/tema.js`, 44 linhas)

```text
Crie js/98-tema.js. Ele faz: 🎨 TEMA — trocar as cores do app (18/11). O mesmo arquivo em todos os apps do Maikon. Escuro (o de sempre) · Claro · Alto contraste (letra bem branca no preto) · Papel (sépia, cansa menos a vista). Cada app diz quais são as cores dele (window.TEMA_APP) e onde fica o botão 🎨. Fica guardado neste aparelho. Não muda nada do projeto, só as cores da tela.
No app original ele tinha estas funções/partes: ler, aplicar, menu, fora, botao.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 168 — `js/98-voz-francisco.js` (era `app/kits/voz-francisco.py`, 134 linhas)

```text
Crie js/98-voz-francisco.js. Ele faz: !/usr/bin/env python3 -*- coding: utf-8 -*-.
No app original ele tinha estas funções/partes: _listar, _falar, Voz, _cabecalhos, do_OPTIONS, _json, _pedido, do_GET, do_POST, _tratar, log_message.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 169 — `js/98-datajud.js` (era `app/netlify/functions/datajud.js`, 14 linhas)

```text
Crie js/98-datajud.js. Ele faz: 📡 Ponte do DataJud (CNJ) — a API pública não deixa ser chamada direto do navegador (CORS); esta função do Netlify chama por você. Chave PÚBLICA do CNJ (a mesma para todo mundo, divulgada na página da API Pública). Se o CNJ trocar, defina DATAJUD_KEY no Netlify.
Ele chamava estes endereços: https://api-publica.datajud.cnj.jus.br/api_publica_. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 170 — `js/98-faxina.js` (era `electron/faxina.cjs`, 153 linhas)

```text
Crie js/98-faxina.js. Ele faz: 🧹 Faxina do computador — SK Jurídico para PC (27/11-X) Tudo em Node, dentro do programa (sem .bat e sem PowerShell). - analisar: espaço livre e o que mais ocupa nas pastas do usuário - repetidos: acha arquivos com o MESMO conteúdo (fica sempre 1 cópia, a mais antiga) e instaladores velhos.
No app original ele tinha estas funções/partes: PASTAS, log, livre, andar, hash, analisar, repetidos, lerIndice, mover, quarentena, devolver, esvaziar, temporarios, backup, fazer, ips, celular.
O original usava as bibliotecas http, fs, path, os, crypto: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: /api/. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 171 — `js/98-ponte.js` (era `electron/ponte.cjs`, 81 linhas)

```text
Crie js/98-ponte.js. Ele faz: Ponte de arquivos do Mini SK — no PC, o próprio programa liga (no celular, roda no Termux). Leva o projeto da árvore para ~/minisk/NOME e traz de volta o que o terminal criou (dist, arquivos novos…). Só o próprio celular enxerga (127.0.0.1) e só quem tem o código entra.
No app original ele tinha estas funções/partes: nomeProj, dentro, responder, corpo, andar.
O original usava as bibliotecas http, fs, path, os: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 172 — `js/98-terminal.js` (era `electron/terminal.cjs`, 98 linhas)

```text
Crie js/98-terminal.js. Ele faz: Terminal do computador para o Mini SK — fala o mesmo "idioma" do ttyd (o do Termux), então o painel 📱/💻 do Mini SK funciona sem mudar nada. Cada linha que você digita roda como um comando (cmd no Windows). Ctrl+C para o comando que está rodando. "cd" muda de pasta.
No app original ele tinha estas funções/partes: matar, iniciarTerminal, mandar, curto, prompt, trocarLinha, parar, expandir, rodar, tecla.
O original usava as bibliotecas ws, child_process, path, fs, os: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 173 — `js/98-saude.js` (era `electron/saude.cjs`, 159 linhas)

```text
Crie js/98-saude.js. Ele faz: 🩺 Saúde do computador — para o Mini SK para PC. Mostra, em português simples: espaço nos discos, memória, o que está usando as portas, as peças instaladas (Node, npm, Git, Ollama), o tamanho das pastas do Mini SK e o que dá para limpar. Também faz cópia de segurança (backup) dos projetos para outra pasta / HD externo.
No app original ele tinha estas funções/partes: rodar, tamanho, discos, nomesDosProgramas, portas, versao, analisar, apagarConteudo, limpar, backup, fecharPrograma.
O original usava as bibliotecas child_process, os, fs, path: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 174 — `js/98-voz.js` (era `electron/voz.cjs`, 85 linhas)

```text
Crie js/98-voz.js. Ele faz: 🗣 voz.cjs — a voz Francisco GRÁTIS, já DENTRO do programa do PC (não precisa de Python). Liga sozinha junto com o programa, em http://127.0.0.1:7790 — o mesmo endereço do voz-francisco.py, então os apps (Meu Chat, Assistente Jurídico…) usam igualzinho: ⚙️ → Voz → 🗣 Francisco. Usa a voz do Microsoft Edge (pacote msedge-tts). Precisa de internet. Só aceita pedidos deste PC.
No app original ele tinha estas funções/partes: umAudio, falar, vozes, cabecalhos, json, ligar.
O original usava as bibliotecas http, msedge-tts: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 175 — `js/98-preload-nav.js` (era `electron/preload-nav.cjs`, 4 linhas)

```text
Crie js/98-preload-nav.js. Ele faz: 🌐 o Navegador do Mini SK só pode pedir uma coisa ao programa: abrir a página no navegador do Windows.
O original usava as bibliotecas electron: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 176 — `js/98-preload.js` (era `electron/preload.cjs`, 6 linhas)

```text
Crie js/98-preload.js. Ele faz: Conta para o Mini SK que ele está no PC (terminal e ponte já ligados pelo programa).
No app original ele tinha estas funções/partes: arg.
O original usava as bibliotecas electron: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 177 — `js/98-ai-studio.js` (era `app/ferramentas/ai-studio/index.html`, 1949 linhas)

```text
Crie js/98-ai-studio.js. Ele faz: AI Studio PC — Título.
No app original ele tinha estas funções/partes: desligar, rol, est, uid, isMobile, escapeHtml, copyText, activeConv, MODULE_Storage, pacote, idb, salvarIdb, lerIdb, marcarSalvo, save, carregarIdb, saveSoon, load.
Ele usa o que já foi criado em: js/98-segredos.js, js/80-pc-extras.js, js/75-pc-acoes.js, js/98-zip-indice.js, js/85-ponte-pai.js, js/15-baixar-seguro.js, js/90-previa-viva.js, js/95-rodar-projeto.js, js/35-editor-projeto.js, js/45-github-projeto.js, js/30-economico.js, js/96-saldo-comum.js, js/65-pacotes.js, js/98-voz-conversa.js, js/98-voz-ais.js, js/97-sk-repo.js, js/94-repo-ais.js, js/25-conversa-celular.js, js/70-partes-juntar.js, js/20-celular-firme.js, js/98-terminal-chat.js, js/92-receitas-prontas.js, js/91-receitas-leitor.js, js/93-receitas.js, js/40-ferramentas-extras.js, js/50-juridico-motor.js, js/60-modo-juridico.js, js/98-tela-compacta.js, js/55-kits-terminal.js, js/10-ais-tudo.js (pelo APP).
Ele chamava estes endereços: https://api.anthropic.com/v1/messages, http://127.0.0.1:, https://corsproxy.io/?, https://api.anthropic.com/v1/models?limit=100, https://google.serper.dev/search. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 178 — `js/98-banco-neon.js` (era `app/ferramentas/banco-neon.html`, 579 linhas)

```text
Crie js/98-banco-neon.js. Ele faz: Banco de Dados (Neon) — 🗄 Banco de Dados (Neon) v27/11.
No app original ele tinha estas funções/partes: vazio, quando, txtHtml, colunas, parse, pareceComando, media, deTabelas, detectar, formatoMarkdown, mostrarModelo, traduzir, listar, grade, cel, nomeSeguro, ver, baixar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 179 — `js/98-calculadora-sentenca.js` (era `app/ferramentas/calculadora-sentenca.html`, 1408 linhas)

```text
Crie js/98-calculadora-sentenca.js. Ele faz: Calculadora de Sentença — Modelo Geral (v25/11-A) — Auditoria Financeira — Calculadora de Sentença · Geral v25/11-A.
No app original ele tinha estas funções/partes: setClock, log, avisar, fmtBRL, fmtPct, fmtFator, toNum, parseDateBR, dateToYM, listMonths, ymToLabel, mesNome, numU, anoU, lerTabelaMeses, lerColunasPorMes, tipoTabela, buscarSerie.
Ele chamava estes endereços: https://api.bcb.gov.br/dados/serie/bcdata.sgs., /api/tjmg/fatores?startYear=. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 180 — `js/98-colador.js` (era `app/ferramentas/colador.html`, 797 linhas)

```text
Crie js/98-colador.js. Ele faz: Colador de Links — 🔗 Colador de Links.
No app original ele tinha estas funções/partes: uid, ler, gravar, nomeLista, nomeDe, pintar, fixar, tirar, mover, recarregar, pintarJanela, iniciar, montar, salvar, daLista, contar, pintarListas, caixaDe.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 181 — `js/98-comunicacoes.js` (era `app/ferramentas/comunicacoes.html`, 364 linhas)

```text
Crie js/98-comunicacoes.js. Ele faz: Comunicações Processuais — ⚖️ Comunicações Processuais.
No app original ele tinha estas funções/partes: esc, PAI, carregarDados, iso, periodo, limpar, fData, parse, paraData, sessao, soDig, lerClientes, cols, contaCli, clienteDo, aviso, blocoRobo, chave.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 182 — `js/98-conversor-indices.js` (era `app/ferramentas/conversor-indices.html`, 293 linhas)

```text
Crie js/98-conversor-indices.js. Ele faz: Conversor de Índices — Conversor de índices.
No app original ele tinha estas funções/partes: num, ano, mesDe, chave, fmtMes, ler, pos, lerColunasPorMes, proxMes, tipoAuto, converter, saida, grafico, calcular, render, copiar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 183 — `js/98-datajud.js` (era `app/ferramentas/datajud.html`, 166 linhas)

```text
Crie js/98-datajud.js. Ele faz: Processos e Jurisprudência (CNJ) — Processos e jurisprudência.
No app original ele tinha estas funções/partes: esc, ler, gravar, mascara, tribunal, chamar, dataBR, render, ultimaMov, paraBanco, consultar, lista.
Ele chamava estes endereços: https://api-publica.datajud.cnj.jus.br/api_publica_. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 184 — `js/98-estudio-historias.js` (era `app/ferramentas/estudio-historias/index.html`, 223 linhas)

```text
Crie js/98-estudio-historias.js. Ele faz: Estúdio de Histórias.
Ele usa o que já foi criado em: js/98-base.js, js/98-ia.js, js/98-caso.js, js/98-roteiro.js, js/98-som.js, js/98-voz-ia.js, js/98-voz-clonada.js, js/98-voz.js, js/98-musica.js, js/98-imagens-ia.js, js/98-imagens.js, js/98-video.js, js/98-config.js, js/98-arrumar.js, js/98-inicio.js (pelo APP).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 185 — `js/98-extrator-juridico.js` (era `app/ferramentas/extrator-juridico.html`, 1069 linhas)

```text
Crie js/98-extrator-juridico.js. Ele faz: Extrator Jurídico — Maikon Caldeira OAB/MG 183712.
No app original ele tinha estas funções/partes: qsa, esc, copyText, dlBlob, toast, loadKeyFromStorage, detectKeyProvider, detectProvider, saveKey, updateKeyHint, iaJuridico, usarJur, callAI, toggleAI, clearAI, openKeyModal, closeKeyModal, addMsg.
Ele chamava estes endereços: https://api.anthropic.com/v1/messages, https://generativelanguage.googleapis.com/v1beta/models/${model||, ${base}/chat/completions. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 186 — `js/98-extrator-regras.js` (era `app/ferramentas/extrator-regras.html`, 205 linhas)

```text
Crie js/98-extrator-regras.js. Ele faz: Extrator de Regras — 🧩 Extrator de Regras.
No app original ele tinha estas funções/partes: nota, tipoSugerido, deCodigo, deJSON, anda, deTexto, ehTitulo, deDocx, lerUm, processar, visiveis, pintar, pega, resumir, levar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 187 — `js/98-extrator.js` (era `app/ferramentas/extrator.html`, 265 linhas)

```text
Crie js/98-extrator.js. Ele faz: Extrator de Sites — 🛠️ Extrator de Sites.
No app original ele tinha estas funções/partes: esc, LEITOR, hist, salvarHist, renderHist, status, buscar, absoluto, analisar, addRec, extrair, realce, conteudoAba, mostrar, copiar, baixar, nomeBase, CRC.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 188 — `js/98-gerenciador-chaves.js` (era `app/ferramentas/gerenciador-chaves.html`, 198 linhas)

```text
Crie js/98-gerenciador-chaves.js. Ele faz: Gerenciador de Chaves — 🔑 Gerenciador de Chaves 27/11.
No app original ele tinha estas funções/partes: aviso, b64, de64, chaveDe, ler, gravar, abrir, inicio, esconder, nomeTipo, pintar, limpar, buscar, testar, hoje, baixar.
Ele chamava estes endereços: http://127.0.0.1:, https://corsproxy.io/?. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 189 — `js/98-limpador.js` (era `app/ferramentas/limpador.html`, 976 linhas)

```text
Crie js/98-limpador.js. Ele faz: Limpador de Processos — Limpador de Processos.
No app original ele tinha estas funções/partes: esc, fmt, linhasDaPagina, lerPdf, lerTxt, progresso, adicionar, regrasAtivas, minhasRegras, normLinha, acharRepetidas, nivelLinha, nucleo, desembolar, limparPagina, indexarPecas, montarPecas, textoIndice.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 190 — `js/98-meu-chat.js` (era `app/ferramentas/meu-chat/index.html`, 172 linhas)

```text
Crie js/98-meu-chat.js. Ele faz: Meu Chat.
No app original ele tinha estas funções/partes: desligar, rol.
Ele usa o que já foi criado em: js/98-base.js, js/98-banco.js, js/98-online.js, js/98-segredos.js, js/98-nuvem-embutida.js, js/98-nuvem-neon.js, js/98-nuvem.js, js/98-aovivo.js, js/98-entrada.js, js/98-ver-nuvem.js, js/98-provedores.js, js/98-memoria.js, js/98-contextos.js, js/98-guia.js, js/98-jeito.js, js/98-saldo-comum.js, js/98-gasto.js, js/98-limpo.js, js/98-voz-conversa.js, js/98-voz-conversa.js, js/98-arquivos.js, js/98-playground-replit.js, js/98-codigos.js, js/98-qr.js, js/98-pronto.js, js/98-testar.js, js/98-links.js, js/98-docs.js, js/98-ferramentas-lista.js, js/98-mesa.js, js/98-mesa-kits.js, js/98-voz.js, js/98-internet.js, js/98-previa.js, js/98-texto.js, js/98-chat.js, js/98-cofre-arquivo.js, js/98-kits-terminal.js, js/98-kits.js, js/98-repo-terminal.js, js/98-guia-versoes.js, js/98-guia-maikon.js, js/98-config.js, js/98-cofre.js, js/98-reconhecer.js, js/98-backup.js, js/98-restaurar.js, js/98-ponte-lab.js, js/98-janela-pc.js (pelo APP).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 191 — `js/98-montador-padroes.js` (era `app/ferramentas/montador-padroes.html`, 236 linhas)

```text
Crie js/98-montador-padroes.js. Ele faz: Montador de Padrões — 🧩 Montador de Padrões.
No app original ele tinha estas funções/partes: esc, tipo, pedacos, forma, semTexto, analisar, sugerir, escolher, pintarCols, normal, linhasDoPadrao, montar, fmt, num, saida, modelos, gravarModelos, pintarModelos.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 192 — `js/98-montador.js` (era `app/ferramentas/montador.html`, 1011 linhas)

```text
Crie js/98-montador.js. Ele faz: Montador Universal — 🧩 Montador Universal.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 193 — `js/98-navegador-sk.js` (era `app/ferramentas/navegador-sk/index.html`, 71 linhas)

```text
Crie js/98-navegador-sk.js. Ele faz: Navegador SK.
Ele usa o que já foi criado em: js/98-base.js, js/98-busca.js, js/98-traducao.js, js/98-leitura.js, js/98-pagina.js, js/98-guardar.js, js/98-inicio.js (pelo APP).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 194 — `js/98-perito.js` (era `app/ferramentas/perito.html`, 1142 linhas)

```text
Crie js/98-perito.js. Ele faz: Perito de Metadados — Perito de Metadados.
No app original ele tinha estas funções/partes: EMBUTIDO, esc, latin1, deLatin1, juntar, utf8, decTexto, tamanhoTxt, sha256js, sha256, inflar, inflarZlib, mkData, dataPdf, dataExif, dataIso, difTxt, num.
Ele chamava estes endereços: https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=br&q=. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 195 — `js/98-testar-ia.js` (era `app/ferramentas/testar-ia.html`, 118 linhas)

```text
Crie js/98-testar-ia.js. Ele faz: Testar chave de IA — 🔌 Testar chave de IA.
No app original ele tinha estas funções/partes: prov, pintarProv, passo, motivo, chamar.
Ele chamava estes endereços: /proxy/ia, https://corsproxy.io/?. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 196 — `js/98-token-pdpj.js` (era `app/ferramentas/token-pdpj.html`, 204 linhas)

```text
Crie js/98-token-pdpj.js. Ele faz: Consulta PDPJ — chave PEM e token — 🔐 Consulta PDPJ — chave PEM.
No app original ele tinha estas funções/partes: ler, gravar, noPC, formatarPem, derLen, der, pkcs1para8, bytesDaChave, hasAlgOid, b64u, txt64, chave, gerarToken, copiar, pintarAba, endereco, buscar.
Ele chamava estes endereços: /proxy/pdpj. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 197 — `js/98-transcrever.js` (era `app/ferramentas/transcrever.html`, 195 linhas)

```text
Crie js/98-transcrever.js. Ele faz: Transcrever Áudio — 🎙 Transcrever Áudio.
No app original ele tinha estas funções/partes: chavesDoApp, lerLocal, gravarLocal, chave, pintarChave, tamanho, relogio, sha256, duracao, tipoDe, pintar, transcrever, groq, gemini, texto, baixar.
Ele chamava estes endereços: https://api.groq.com/openai/v1/audio/transcriptions, https://generativelanguage.googleapis.com/v1beta/models/. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 198 — `js/98-app.js` (era `app/index.html`, 113 linhas)

```text
Crie js/98-app.js. Ele faz: SK Jurídico HTML.
No app original ele tinha estas funções/partes: desligar, rol.
Ele usa o que já foi criado em: js/98-ia.js, js/98-segredos.js, js/98-nuvem-embutida.js, js/98-nuvem-neon.js, js/98-conta-neon-embutida.js, js/98-conta-neon.js, js/98-reconhecer.js, js/98-online.js, js/98-nuvem.js, js/98-entrada.js, js/98-banco.js, js/98-saldo-comum.js, js/98-saldo.js, js/98-voz.js, js/98-internet.js, js/98-drive.js, js/98-importar.js, js/98-texto.js, js/98-regras.js, js/98-motor.js, js/98-processar.js, js/98-editor.js, js/98-docx.js, js/98-conversa.js, js/98-voz-conversa.js, js/98-clientes.js, js/98-bd.js, js/98-documentos.js, js/98-github.js, js/98-biblioteca.js, js/98-restaurar.js, js/98-playground-replit.js, js/98-codigos.js, js/98-ferramentas.js, js/98-config.js, js/98-tema.js, js/98-janela-pc.js (pelo APP).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 199 — `js/98-navegador.js` (era `electron/navegador.html`, 69 linhas)

```text
Crie js/98-navegador.js. Ele faz: 🌐 Navegador — Mini SK.
No app original ele tinha estas funções/partes: historico, guardar, arrumar, botoes.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 200 — `js/98-inicio.js` (era `index.html`, 81 linhas)

```text
Crie js/98-inicio.js. Ele faz: sk-juridico-html-pc (3) — sk-juridico-html-pc (3).
No app original ele tinha estas funções/partes: rec, esc, card, show.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 201 — `js/99-app.js` e conferir

```text
Crie js/99-app.js: ele olha APP.modulos e monta o menu/abas com um botão para cada módulo. Depois, me mande o index.html atualizado com todos os <script src="js/…"> na ordem certa: js/00-core.js, js/10-ais-tudo.js, js/15-baixar-seguro.js, js/20-celular-firme.js, js/25-conversa-celular.js, js/30-economico.js, js/35-editor-projeto.js, js/40-ferramentas-extras.js, js/45-github-projeto.js, js/50-juridico-motor.js, js/55-kits-terminal.js, js/60-modo-juridico.js, js/65-pacotes.js, js/70-partes-juntar.js, js/75-pc-acoes.js, js/80-pc-extras.js, js/85-ponte-pai.js, js/90-previa-viva.js, js/91-receitas-leitor.js, js/92-receitas-prontas.js, js/93-receitas.js, js/94-repo-ais.js, js/95-rodar-projeto.js, js/96-saldo-comum.js, js/97-sk-repo.js, js/98-tela-compacta.js, js/98-terminal-chat.js, js/98-voz-ais.js, js/98-voz-conversa.js, js/98-zip-indice.js, js/98-juntar.js, js/98-organizar.js, js/98-servir.js, js/98-voz-francisco.js, js/98-segredos.js, js/98-base.js, js/98-ia.js, js/98-caso.js, js/98-roteiro.js, js/98-voz.js, js/98-som.js, js/98-voz-ia.js, js/98-musica.js, js/98-voz-clonada.js, js/98-imagens.js, js/98-imagens-ia.js, js/98-video.js, js/98-config.js, js/98-arrumar.js, js/98-inicio.js, js/98-voz-clonada.js, js/98-voz-francisco.js, js/98-base.js, js/98-banco.js, js/98-online.js, js/98-nuvem.js, js/98-aovivo.js, js/98-entrada.js, js/98-ver-nuvem.js, js/98-provedores.js, js/98-memoria.js, js/98-contextos.js, js/98-guia.js, js/98-jeito.js, js/98-gasto.js, js/98-arquivos.js, js/98-limpo.js, js/98-codigos.js, js/98-voz-conversa.js, js/98-qr.js, js/98-voz.js, js/98-pronto.js, js/98-testar.js, js/98-links.js, js/98-docs.js, js/98-mesa.js, js/98-mesa-kits.js, js/98-internet.js, js/98-previa.js, js/98-texto.js, js/98-chat.js, js/98-config.js, js/98-cofre.js, js/98-repo-terminal.js, js/98-kits.js, js/98-backup.js, js/98-restaurar.js, js/98-ponte-lab.js, js/98-janela-pc.js, js/98-cofre-arquivo.js, js/98-ferramentas-lista.js, js/98-ferramentas-montadas.js, js/98-guia-maikon.js, js/98-guia-versoes.js, js/98-kits-terminal.js, js/98-nuvem-neon.js, js/98-playground-replit.js, js/98-reconhecer.js, js/98-saldo-comum.js, js/98-segredos.js, js/98-voz-conversa.js, js/98-nuvem-embutida.js, js/98-voz-francisco.js, js/98-base.js, js/98-busca.js, js/98-traducao.js, js/98-leitura.js, js/98-pagina.js, js/98-guardar.js, js/98-inicio.js, js/98-ia.js, js/98-saldo.js, js/98-online.js, js/98-voz.js, js/98-nuvem.js, js/98-entrada.js, js/98-importar.js, js/98-internet.js, js/98-banco.js, js/98-texto.js, js/98-bd.js, js/98-processar.js, js/98-motor.js, js/98-drive.js, js/98-regras.js, js/98-editor.js, js/98-docx.js, js/98-conversa.js, js/98-voz-conversa.js, js/98-clientes.js, js/98-documentos.js, js/98-github.js, js/98-biblioteca.js, js/98-restaurar.js, js/98-codigos.js, js/98-ferramentas.js, js/98-config.js, js/98-conta-neon-embutida.js, js/98-janela-pc.js, js/98-conta-neon.js, js/98-ai-studio.js, js/98-banco-neon-html.js, js/98-calculadora-sentenca-html.js, js/98-colador-html.js, js/98-comunicacoes-html.js, js/98-conversor-indices-html.js, js/98-datajud-html.js, js/98-estudio-historias.js, js/98-extrator-html.js, js/98-extrator-juridico-html.js, js/98-extrator-regras-html.js, js/98-gerenciador-chaves-html.js, js/98-limpador-html.js, js/98-meu-chat.js, js/98-montador-html.js, js/98-montador-padroes-html.js, js/98-navegador-sk.js, js/98-perito-html.js, js/98-testar-ia-html.js, js/98-token-pdpj-html.js, js/98-transcrever-html.js, js/98-nuvem-neon.js, js/98-playground-replit.js, js/98-reconhecer.js, js/98-saldo-comum.js, js/98-segredos.js, js/98-nuvem-embutida.js, js/98-tema.js, js/98-voz-francisco.js, js/98-datajud.js, js/98-faxina.js, js/98-ponte.js, js/98-terminal.js, js/98-saude.js, js/98-voz.js, js/98-preload-nav.js, js/98-preload.js, js/98-ai-studio.js, js/98-banco-neon.js, js/98-calculadora-sentenca.js, js/98-colador.js, js/98-comunicacoes.js, js/98-conversor-indices.js, js/98-datajud.js, js/98-estudio-historias.js, js/98-extrator-juridico.js, js/98-extrator-regras.js, js/98-extrator.js, js/98-gerenciador-chaves.js, js/98-limpador.js, js/98-meu-chat.js, js/98-montador-padroes.js, js/98-montador.js, js/98-navegador-sk.js, js/98-perito.js, js/98-testar-ia.js, js/98-token-pdpj.js, js/98-transcrever.js, js/98-app.js, js/98-navegador.js, js/98-inicio.js, js/99-app.js.
```

## 5. Conferir no final

- [ ] Abrir o index.html na prévia: aparece a tela sem erro (▤ console vazio)?
- [ ] Cada botão abre a sua parte?
- [ ] Fechar e abrir de novo: os dados continuam?
- [ ] Nada com "replit", "REPL_", "@workspace" no código (🏗️ Preparar confere).
- [ ] 📱 PWA → deixar instalável; 📦 APK ou 🖥️ .exe.
