# Como fazer os e-mails do site chegarem (Resend)

O site usa o [Resend](https://resend.com) para mandar para a coordenação:

- os dados da **pré-matrícula** e dos formulários de condomínio e empresa;
- o **resultado do teste de nível**, com cada pergunta, a resposta do aluno e a resposta certa.

Tudo vai para **pedagogico@snowfieldlanguages.com**.

Hoje os e-mails não chegam porque a chave do Resend não está configurada na hospedagem.
Sem a chave, o site não envia nada.

## 1. Criar a conta no Resend

1. Acesse https://resend.com e crie uma conta (o plano gratuito manda até 3.000 e-mails por mês e 100 por dia).
2. Use um e-mail da escola, para a conta não ficar presa a uma pessoa.

## 2. Verificar o domínio snowfieldlanguages.com

O Resend só manda e-mail "em nome" de um domínio que você prova que é seu.

1. No Resend, vá em **Domains → Add Domain** e digite `snowfieldlanguages.com`.
2. O Resend mostra alguns registros de DNS (normalmente 1 MX e 2 ou 3 TXT, com nomes como `send` e `resend._domainkey`).
3. Entre no painel onde o domínio foi comprado ou onde o DNS é gerenciado (Registro.br, GoDaddy, Squarespace, Cloudflare, Hostinger…) e crie **exatamente** esses registros, copiando nome, tipo e valor.
   - Esses registros ficam no subdomínio `send`, então **não mexem** no e-mail pedagogico@ que já funciona.
   - Não apague nenhum registro que já existe.
4. Volte ao Resend e clique em **Verify DNS Records**. Pode levar de alguns minutos a algumas horas. Quando todos ficarem **Verified**, está pronto.

## 3. Criar a chave (API key)

1. No Resend, vá em **API Keys → Create API Key**.
2. Nome: `site`. Permissão: **Sending access**. Domínio: `snowfieldlanguages.com`.
3. Copie a chave (começa com `re_`). Ela só aparece uma vez.
4. Envie a chave para quem cuida do site **por um canal privado** (não em grupo).

## 4. Configurar na hospedagem do site (quem cuida do site)

No painel da hospedagem (por exemplo Vercel → Project → Settings → Environment Variables), criar:

| Nome | Valor |
| --- | --- |
| `RESEND_API_KEY` | a chave `re_...` |
| `LEADS_TO_EMAIL` | `pedagogico@snowfieldlanguages.com` |
| `RESEND_FROM_EMAIL` | `Snowfield Languages <noreply@snowfieldlanguages.com>` |

Depois, fazer um novo deploy, porque as variáveis só valem a partir do próximo deploy.

## 5. Testar

1. Preencha a pré-matrícula no site com dados de teste.
2. Faça um teste de nível até o fim.
3. Confira a caixa pedagogico@snowfieldlanguages.com (olhe também o spam/lixo eletrônico na primeira vez).
4. Se não chegar, veja em Resend → **Emails** (ou **Logs**) se o envio aparece e qual erro deu.

Se aparecer o erro "domain is not verified", o passo 2 ainda não terminou.

Ao responder o e-mail de um lead, a resposta vai direto para o e-mail que o aluno digitou.
