/* 🐘 CONTA NO NEON EMBUTIDA (26/11) — igual à Replit: abriu em qualquer aparelho → e-mail + senha → tudo lá.
   O que vai aqui é o endereço do SEU banco Neon com um usuário LIMITADO ("sk_app").
   Esse usuário NÃO lê nem apaga tabela nenhuma: ele só consegue chamar as funções sk_… (entrar, listar e gravar
   SÓ as coisas da conta que entrou com e-mail e senha). É público de propósito, como a chave "publishable".
   A senha de verdade do banco (neondb_owner) NUNCA vai aqui.
   Deixe host vazio ('') para desligar a conta no Neon. */
window.CONTA_NEON = {
  host: 'ep-empty-smoke-ac91kcz7-pooler.sa-east-1.aws.neon.tech',
  banco: 'neondb',
  usuario: 'sk_app',
  senha: 'vS6APwYz22cI9iJlUrQZYvsn27Vm3jdmxm4kPADS',
};
// 🔁 28/11: o banco pode ser TROCADO pelo próprio app (tela de entrar → ⚙ preparar o banco → cole o endereço de QUALQUER projeto seu do Neon).
// Fica guardado só o endereço do servidor (sem senha). O usuário do app (sk_app) é o mesmo em qualquer banco: ele só chama as funções sk_….
try { const o = JSON.parse(localStorage.getItem('sk:conta:banco') || 'null'); if (o && o.host) { window.CONTA_NEON.hostEmbutido = window.CONTA_NEON.host; window.CONTA_NEON.host = o.host; if (o.banco) window.CONTA_NEON.banco = o.banco; } } catch (e) {}
