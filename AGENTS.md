<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# PROJETO PAUSADO desde 27/12/2026

Decisão do dono, em 27/12/2026: o produto para empresas está parado. O motivo
não é técnico. Ele não tem CNPJ, e as empresas que contratariam o serviço
precisam de nota fiscal. Vender sem poder emitir a nota não é opção.

**O Workbook continua.** No mesmo dia o dono decidiu que a Jornada de 12
Semanas (vendida pela Hotmart, página `/jornada/`) segue à venda, e quem
comprou segue usando `/minha-jornada/`.

O que foi desligado, e só isso:

  **O site, menos o Workbook.** `PAUSADO = true` em `src/lib/pausa.ts`. O
  `proxy.ts` deixa abertas só as rotas de `ROTAS_ABERTAS_NA_PAUSA` (Workbook,
  cadastro e entrada, páginas legais) e manda todo o resto, com 307, para
  `/jornada/` (visitante) ou `/minha-jornada/` (com sessão). `/api` não passa
  pelo proxy, então o aviso de venda da Hotmart chega normalmente.

  **O blog também ficou aberto**, a pedido do dono no mesmo dia: `/blog/` e
  os artigos, com o cartão do Workbook e sem nada do produto para empresas.
  Com `PAUSADO`, somem a captura do teste de 14 dias, o cartão de assinatura,
  o parágrafo de artigo marcado com `servico: true`, a busca de municípios e o
  selo do Gemini. Link interno para página fechada vira texto comum
  (`linkAberto`, em `pausa.ts`). Os guias (`/habilitacao/`, `/lei-14133/`…)
  continuam fechados. Um artigo novo que ofereça o produto precisa do
  `servico: true`, ou a guarda em `pausa.test.ts` reprova.

  Por algumas horas de 27/12 o projeto inteiro ficou pausado na Vercel, com 503
  em tudo. Foi desfeito quando o dono pediu o Workbook de volta. A pausa agora
  mora no código, não na Vercel: não pause o projeto de novo, porque isso
  derruba também o Workbook e o aviso de venda.

  **As quatro tarefas com horário.** No GitHub Actions ficaram em
  `disabled_manually`: `coletar-pncp-paralelo.yml`, `enviar-resumo-diario.yml`,
  `ler-em-lote.yml` e `conferir-precos.yml`. As outras só rodam à mão e
  continuam ativas, as da LGPD inclusive, porque um pedido de exclusão de
  dados precisa ser atendido mesmo com o projeto parado.

O banco no Supabase e os dados continuam intactos. Nada foi apagado.

Retrato no dia da pausa, para quem voltar sem contexto: a Stripe nunca chegou a
ser configurada em produção (sem `STRIPE_SECRET_KEY`), então ninguém pagava
assinatura. Havia 4 compras do Workbook pela Hotmart, 2 ainda ativas em
`compras_da_jornada`, 5 usuários e 1 empresa, e nenhum login desde 18/10.

**Não religue nada disto por conta própria.** Uma tarefa desligada aqui não é
defeito a consertar, e a página que cai sempre no Workbook não é erro de rota.
A volta depende de o dono ter como emitir nota, e só ele sabe quando isso
acontece. Quando ele pedir:

  1. `PAUSADO = false` em `src/lib/pausa.ts`, por PR.
  2. Religar as quatro tarefas:
     `gh api -X PUT repos/Scarpatti01/licitante-vencedor/actions/workflows/<arquivo>/enable`.
  3. Rodar uma coleta à mão antes da primeira com horário: os dados estarão
     velhos, e a leva de posts do dia depende dela.

Quanto mais tempo as páginas ficam redirecionadas, mais o Google as tira do índice. As
~1.900 páginas de município eram o canal de aquisição, e a volta vai levar
semanas para recuperar a posição. Isso foi dito ao dono na hora da pausa.

# PR verde, PR mesclada

Decisão do dono, em 17/08: **mescle assim que o CI fechar verde**, sem pedir
autorização e sem esperar nova palavra. Ele testa em produção, e prefere o
defeito aparecendo na tela dele hoje ao trabalho parado esperando a palavra dele
amanhã.

O gatilho é o CI fechando, não o fim da conversa. Abriu a PR, ficou verde,
mesclou — inclusive quando ninguém está lendo. Não deixe PR verde dormindo para
"confirmar depois": é exatamente o que a seção seguinte deste arquivo existe
para impedir.

Isso é permissão para mesclar, não para deixar de julgar. Continua valendo:

  **Verde primeiro.** `verificar` (tipos, lint, testes, build) precisa ter
  passado. Mesclar vermelho não é agilidade, é empurrar o problema para a
  produção dele.

  **O que você mesmo marcou como pendente, continua pendente.** Se a PR depende
  de uma decisão que você levantou — promover a coleta paralela, mudar preço,
  apagar dado —, ela espera. Autorização para mesclar não é autorização para
  decidir no lugar dele.

  **Diga o que entrou.** Depois de mesclar, o que mudou em produção e o que
  observar. Ele está testando lá.

# Antes de limpar a conversa: a conferência

Combinado com o dono em 17/08: quando ele achar que a sessão terminou, ele
avisa, e **você confere e responde se pode limpar ou não**. Não é formalidade —
`/clear` apaga o histórico, e o que você sabia por ter conversado some junto.

Este bloco está escrito aqui, e não só na conversa, porque um acordo sobre
limpar a conversa que vive dentro dela morre na primeira limpeza.

Confira, nesta ordem, e responda com o que encontrou:

  **1. Nada por commitar.** `git status` limpo em todos os clones em uso.

  **2. Nada empurrado e não mesclado.** PR aberta, ou ramo à frente da `main`
  sem PR. Se houver PR verde, mescle antes de responder — é a regra acima.

  **3. Nenhuma PR esperando CI.** Verde depois da limpeza não tem quem mescle.

  **4. Nenhum check-in agendado prestes a disparar.** O relatório cai na
  conversa, e uma conversa recém-limpa recebe um relatório sem o contexto que o
  originou. Se falta pouco, vale esperar ele chegar.

  **5. Nada prometido e não entregue.** Pergunta em aberto, decisão que ele
  pediu para tomar depois, achado que você viu e não relatou.

  **6. — E ESTE É O QUE IMPORTA — nada aprendido que exista só na conversa.**
  Decisão de conduta, regra nova, causa-raiz descoberta, medição feita: tudo
  isso precisa estar em arquivo (`AGENTS.md`, comentário no código, corpo da PR,
  texto do agendamento) ANTES de a conversa sumir. Se estiver só no histórico,
  escreva primeiro e responda depois.

O que sobrevive a `/clear`: código, commits, comentários, este arquivo, os
agendamentos guardados no servidor, o banco e os deploys. O que se perde: o
raciocínio em andamento e o fio da conversa.

Responder "pode limpar" sem ter conferido o item 6 é o modo de falha caro: o
projeto continua funcionando e ninguém percebe que a razão de uma decisão
evaporou — até alguém desfazê-la sem saber que ela existia.

# Antes de fechar qualquer etapa: olhe as PRs abertas

Toda vez que uma evolução do projeto for concluída, liste as pull requests
abertas e decida sobre cada uma. Não é burocracia — é o defeito que já
aconteceu aqui.

Em 14/08 havia duas PRs de 10/08 esquecidas. Uma consertava quatro erros de
eslint que já não existiam: mesclá-la seria conflito para não mudar nada. A
outra dava ao site o cartão de compartilhamento, e enquanto ela dormia **todo
link do site era compartilhado pelado** — inclusive as páginas de conteúdo, que
são o canal de aquisição. Quatro dias de custo silencioso.

O par de perguntas que resolve cada uma:

  **O problema que ela conserta ainda existe?** Conferir na `main` atual, não no
  corpo da PR. Se não existe, fechar com a explicação e o comando que prova.

  **O que mudou embaixo dela desde que foi escrita?** Uma PR de quatro dias
  atrás pode ter perdido o alcance sem perder a razão: a dos cartões cobria três
  rotas quando o site tinha três, e o site tinha quinze quando ela foi
  recuperada.

PR aberta parada não é trabalho guardado. É trabalho apodrecendo — o custo de
mesclá-la sobe todo dia, e o benefício que ela não entrega é cobrado todo dia.

# Pendência aberta: o que a leva de 03/10 mostrou

A leva de posts voltou: as duas coletas de 03/10 leram 4 de 5, e a seção sobre
o crédito do Gemini (esgotado de 03/09 a 02/10) saiu por ter cumprido o
critério dela. Se post voltar a sair sem leitura, leia primeiro a linha
`análise recusada em …` do log: `prepayment credits` é crédito, e o conserto é
recarregar em https://ai.studio/projects.

A mesma conferência achou três coisas. A primeira foi decidida pelo dono em
04/10: a segunda coleta do dia trocava os posts publicados pela primeira (em
03/10, cinco páginas sumiram uma hora depois de publicadas), e desde então
nenhuma coleta publica um dia que já tem leva. O porquê está no passo
"Publicar a leva de posts do dia" das duas coletas. As outras duas continuam
abertas.

**1. Leitura cortada pelo limite de tokens de saída.** Em 03/10 um edital
(Palminópolis/GO) foi recusado com `resposta_invalida`: "A resposta foi cortada
por atingir o limite de tokens de saída". O limite é `maxOutputTokens: 8_192`
em `ia/gemini.ts` (o lote usa 16_384). Em agosto ele já derrubava 2 de 21
leituras de oportunidades; a pendência de 21/08 registrava isso, e foi apagada
em 02/10 sem levar este item junto. Não impede a leva, porque a guarda só
recusa quando nenhum post é lido. Apague quando o limite for revisto, ou
medido como raro.

**2. Limpeza de decisões com timeout.** Na segunda coleta de 03/10,
`limpar_decisoes_expiradas` estourou o `statement timeout` do Supabase
(`57014`) com só 59 decisões na mira. Na primeira, uma hora antes, a mesma
função apagou 1.699 em uma rodada, já com as permissões da #168 aplicadas, então
elas não são a causa. O passo tolera a falha e repete no dia seguinte. Se
voltar a acontecer, a pergunta é o plano da consulta logo depois de a triagem
regravar 29.823 decisões. Apague quando passar uma semana sem repetir.

# Custo na Vercel: cada coleta é uma publicação

Medido em 02/12/2026, com a fatura de novembro na mão: cada coleta muda
`dados/` e republica o site inteiro, e a Vercel cobra o espaço das versões
guardadas (Deployment Storage, US$ 0,10 por GB-mês, o maior item variável da
fatura). Desde 02/12 os projetos do time guardam versões por 7 dias, mas a
Vercel mantém sempre as 20 últimas publicações de produção, então aqui o que
manda no custo é o **tamanho** de cada publicação, não o prazo.

Por isso o peso por página importa multiplicado por ~1.900 páginas de
município. Um bloco repetido em todas elas custa caro duas vezes: no
armazenamento e no celular de quem lê. Foi o que aconteceu com o rodapé que
listava todas as praças (o porquê está no comentário de `OutrosMunicipios`,
em `src/app/licitacoes/[uf]/[municipio]/page.tsx`): 510 KB de HTML por página,
caindo para ~100 KB ao listar só o estado. Antes de pôr algo em todas as
páginas de município, meça o `.next/server/app/licitacoes` antes e depois.

# A voz do texto que o cliente lê

Decisão do dono, 23/08. Vale para **post, guia, página e e-mail** — tudo que
um cliente lê. Não vale para comentário de código, que é conversa entre quem
mantém o repositório.

## Sem travessão

O travessão (`—`) está proibido nesses textos. O motivo é comercial, não
estético: ele virou marca registrada de texto gerado por IA, e o leitor
brasileiro já reconhece. Um texto que parece escrito por máquina perde
autoridade justamente no assunto em que a autoridade é o produto.

Trocar por travessão curto ou por hífen não resolve — o problema é a
construção, não o caractere. Cada caso pede a pontuação que um humano usaria:

| No lugar de | Use |
|---|---|
| Aposto explicativo no meio da frase | vírgulas, ou parênteses |
| Frase que completa a anterior | dois-pontos |
| Ideia que muda de direção | ponto final, e uma frase nova |
| Lista curta dentro do período | vírgulas, ou uma lista de verdade |

Frase longa demais para caber sem travessão é frase que quer virar duas.

`src/lib/voz.test.ts` guarda isto lendo o texto publicado. Ele cobre as áreas
já limpas e cresce conforme as outras forem passando — guarda que reprova o
repositório inteiro no primeiro dia vira `skip` na primeira pressa.

## E, em geral: escreva como gente

Sem "além disso", sem "vale ressaltar", sem "em suma", sem parágrafo que
anuncia o que o próximo parágrafo vai dizer. Frase curta. Voz ativa. O número
antes da adjetivação: "29,4% encerram em menos de oito dias" convence, "prazos
extremamente apertados" não.
