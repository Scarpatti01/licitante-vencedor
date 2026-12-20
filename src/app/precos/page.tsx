import type { Metadata } from "next";
import { Fragment } from "react";
import Link from "next/link";
import { SEMANA_MEDIDA } from "@/lib/dominio/semana-medida";
import { SITE, IMAGENS_DE_COMPARTILHAMENTO } from "@/lib/site";
import {
  PLANOS,
  O_QUE_NENHUM_PLANO_FAZ,
  O_QUE_O_PLANO_DE_LISTA_NAO_FAZ,
  oQueIncluiO,
  emReais,
  porEmpresa,
  QUANTOS_PLANOS,
} from "@/lib/precos";
import { limitarDescricao } from "@/lib/seo/resultado-de-busca";
import { pagamentoLigado } from "@/lib/pagamento/configuracao";
import { DIAS_DE_TESTE } from "@/lib/assinatura/teste";
import { BotaoDeAssinatura } from "@/components/precos/BotaoDeAssinatura";
import { Faq, P, RespostaDireta, Secao } from "@/components/Prose";
import { CabecalhoSite, Trilha } from "@/components/Navegacao";
import { RodapeSite } from "@/components/RodapeSite";
import { CapturaAlerta } from "@/components/CapturaAlerta";
import { ComparacaoDePlanos } from "@/components/precos/ComparacaoDePlanos";
import Image from "next/image";
import {
  ALT_DA_ASSINATURA,
  IMAGEM_DA_ASSINATURA,
  assinaturaEmDadosEstruturados,
} from "@/lib/assinatura/dados-estruturados";

const TITULO = "Planos e preços para acompanhar licitações";
/*
 * A descrição DERIVA dos planos, e não os repete.
 *
 * Este é o texto que aparece no resultado da busca. Fixá-lo na mão significa
 * que, no dia em que o preço mudar, o Google continuaria anunciando o antigo
 * até alguém lembrar deste arquivo — e o visitante chegaria achando que o site
 * subiu o preço no meio do caminho.
 */
/**
 * Os dois grupos da página, na ordem em que o leitor decide.
 *
 * A pergunta que separa os planos não é "quanto posso gastar", é "eu preciso
 * que alguém abra o arquivo do edital?". Quem responde não já sabe qual metade
 * olhar, e não perde tempo comparando com o plano caro; quem responde sim
 * precisa entender do que está abrindo mão antes de ser atraído pelo barato.
 */
const GRUPOS = [
  {
    profundidade: "lista" as const,
    pergunta: "Só preciso saber que existe",
    titulo: "Sem abrir o arquivo do edital",
    explicacao:
      "Você fica sabendo que o edital existe, onde, de quanto e até quando, com um score de aderência ao seu perfil. É o que a publicação informa, chegando cedo e filtrado.",
  },
  {
    profundidade: "documento" as const,
    pergunta: "Preciso saber o que ele exige",
    titulo: "Com a leitura do documento",
    explicacao:
      "Além do acima, alguém lê o arquivo: exigências de habilitação, garantia, visita técnica, riscos, e o que falta na sua documentação para cada edital.",
  },
];

const MAIS_BARATO = PLANOS.reduce((a, b) =>
  a.mensalidadeEmCentavos <= b.mensalidadeEmCentavos ? a : b,
);

/**
 * O que cada plano muda na semana de quem assina (o "benefício" do método
 * FAB). Uma frase por plano, e só o que o plano entrega: os de lista não falam
 * de leitura, e a guarda de preços confere isso nas listas de cada plano.
 *
 * Indexado por `codigo` porque o código é estável. Um plano novo sem frase
 * aqui faz `precos.test.ts` reprovar, que é melhor que um cartão com buraco.
 */
const NA_SUA_SEMANA: Record<string, string> = {
  leve: "você para de abrir portal atrás de edital. O que é do seu ramo chega cedo, e você decide o que merece atenção.",
  leve_escritorio: "um painel para todos os clientes, no lugar de uma rotina de busca para cada um.",
  empresa: "a exigência que desclassifica aparece antes da disputa, quando ainda dá tempo de providenciar o documento.",
  consultoria: "as exigências e a comparação documental de cada cliente, sem multiplicar a equipe.",
};

/**
 * Dias úteis num mês, para o custo por dia útil. Vinte e um é a média de um
 * mês sem feriado; com feriado são menos dias e o custo por dia sobe um pouco,
 * por isso o texto diz "cerca de".
 */
const DIAS_UTEIS_NO_MES = 21;

/** A mensalidade dividida pelos dias úteis, com centavos, que é onde ela faz sentido. */
function porDiaUtil(centavos: number): string {
  return (centavos / DIAS_UTEIS_NO_MES / 100).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

const DESCRICAO = limitarDescricao(
  `${QUANTOS_PLANOS} planos, a partir de ${emReais(MAIS_BARATO.mensalidadeEmCentavos)} por mês. ` +
    `O que muda é o quanto entramos no edital e quantas empresas cabem na conta.`,
);
const ATUALIZADO = "2026-08-22";

export const metadata: Metadata = {
  title: TITULO,
  description: DESCRICAO,
  alternates: { canonical: "/precos/" },
  openGraph: {
    images: IMAGENS_DE_COMPARTILHAMENTO,
    title: TITULO,
    description: DESCRICAO,
    url: `${SITE.url}/precos/`,
    type: "website",
  },
};

/*
 * A assinatura como `Product`, com a imagem que o Google exige. A montagem, e
 * o porquê de cada campo, moram em `assinaturaEmDadosEstruturados`.
 */
const schema = assinaturaEmDadosEstruturados(DESCRICAO, pagamentoLigado());

export default function Precos() {
  return (
    <div className="min-h-screen">
      <CabecalhoSite />

      <main className="mx-auto max-w-3xl px-6 py-12">
        <Trilha atual="Preços" />

        <h1 className="mt-6 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          Planos de alertas e leitura de editais
        </h1>

        <div className="mt-4 space-y-4">
          <P>
            {QUANTOS_PLANOS} planos, e o que muda entre eles são duas coisas:{" "}
            <strong>se alguém abre o arquivo do edital por você</strong> e{" "}
            <strong>quantas empresas cabem na conta</strong>.
          </P>
        </div>

        {/*
          O convite ao diagnóstico, antes de qualquer número.

          A mesma ordem da home desde 20/12/2026: o preço só faz sentido para
          quem já sabe quanto a rotina atual custa. Quem chegou direto aqui por
          uma busca de preço não precisa rolar para achar os planos; o convite
          é uma linha, e os planos vêm logo abaixo.
        */}
        <p className="mt-5 text-sm leading-relaxed text-[var(--muted)]">
          Antes de comparar preço, vale saber quanto a sua rotina atual custa.{" "}
          <Link href="/#diagnostico" className="font-medium text-[var(--foreground)] underline underline-offset-4">
            Faça o diagnóstico de quatro perguntas
          </Link>
          , sem cadastro.
        </p>

        <p className="mt-5 rounded-lg border bg-[var(--surface)] p-4 text-sm leading-relaxed">
          {pagamentoLigado()
            ? "As assinaturas estão disponíveis. Compare os recursos antes de escolher."
            : `As assinaturas pagas ainda não estão abertas. Você pode pedir o convite para testar o Leve por ${DIAS_DE_TESTE} dias, sem cartão.`}
          {" "}<Link href="#comparar-planos" className="font-medium underline underline-offset-4">Comparar todos os planos</Link>.
        </p>

        {/*
          ## Qual plano é o seu

          As duas perguntas que separam os planos, em grade. Cada célula é um
          plano e leva ao cartão dele. Sai de `PLANOS`, e não de nomes escritos
          à mão: um plano novo, ou um nome trocado, aparece aqui sozinho.
        */}
        <section aria-labelledby="qual-plano" className="mt-10">
          <h2 id="qual-plano" className="text-lg font-semibold tracking-tight">
            Qual plano é o seu
          </h2>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Duas perguntas: você precisa que alguém abra o arquivo do edital? E quantas empresas acompanha?
          </p>
          <div className="mt-5 grid grid-cols-[auto_1fr_1fr] overflow-hidden rounded-xl border text-sm">
            <p className="border-b bg-[var(--surface)] p-3" />
            <p className="border-b border-l bg-[var(--surface)] p-3 font-semibold">1 empresa</p>
            <p className="border-b border-l bg-[var(--surface)] p-3 font-semibold">Várias empresas</p>
            {GRUPOS.map((grupo, i) => (
              <Fragment key={grupo.profundidade}>
                <p className={`bg-[var(--surface)] p-3 font-semibold ${i === 0 ? "border-b" : ""}`}>
                  {grupo.pergunta}
                </p>
                {[1, 5].map((empresas) => {
                  const plano = PLANOS.find(
                    (p) => p.profundidade === grupo.profundidade && (empresas === 1 ? p.empresas === 1 : p.empresas > 1),
                  );
                  return plano ? (
                    <a
                      key={empresas}
                      href={`#plano-${plano.codigo}`}
                      className={`group border-l p-3 transition-colors hover:bg-[var(--surface)] ${i === 0 ? "border-b" : ""}`}
                    >
                      <span className="block font-semibold text-[var(--accent)] group-hover:underline">
                        {plano.nome}
                      </span>
                      <span className="text-[var(--muted)]">{emReais(plano.mensalidadeEmCentavos)}/mês</span>
                    </a>
                  ) : (
                    <p key={empresas} className={`border-l p-3 ${i === 0 ? "border-b" : ""}`} />
                  );
                })}
              </Fragment>
            ))}
          </div>
        </section>

        {/*
          Os planos ANTES de qualquer outra coisa. Quem abre esta página veio
          por um número; fazer a pessoa rolar por três parágrafos até achá-lo é
          o que transforma interesse em desistência.
        */}
        <div className="mt-12 space-y-12">
          {/*
            Agrupado por PROFUNDIDADE, e não por preço crescente.

            O eixo que decide a compra não é quanto custa, é se o produto abre o
            arquivo do edital ou não. Quem só quer saber que o edital existe não
            precisa comparar com o plano caro; quem precisa das exigências de
            habilitação não deve ser tentado pelo barato sem entender o que
            está abrindo mão. Uma fileira de quatro cartões em ordem de preço
            faria as duas coisas erradas ao mesmo tempo.
          */}
          {GRUPOS.map((grupo) => (
            <section key={grupo.profundidade}>
              <p className="text-xs font-semibold tracking-wide text-[var(--accent)] uppercase">
                {grupo.pergunta}
              </p>
              <h2 className="mt-1 text-xl font-semibold tracking-tight">{grupo.titulo}</h2>
              <p className="mt-1 max-w-2xl text-sm text-[var(--muted)]">{grupo.explicacao}</p>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                {PLANOS.filter((p) => p.profundidade === grupo.profundidade).map((plano) => (
                  <div
                    key={plano.codigo}
                    id={`plano-${plano.codigo}`}
                    className="flex scroll-mt-24 flex-col rounded-xl border bg-[var(--surface)] p-6 shadow-sm"
                  >
                    <p className="text-lg font-semibold">{plano.nome}</p>
                    <p className="mt-1 text-sm text-[var(--muted)]">{plano.paraQuem}</p>

                    <p className="mt-5 text-4xl font-semibold tracking-tight">
                      {emReais(plano.mensalidadeEmCentavos)}
                      <span className="text-base font-normal text-[var(--muted)]"> /mês</span>
                    </p>

                    <p className="mt-1 text-sm text-[var(--muted)]">
                      {plano.empresas === 1 ? "1 empresa" : `até ${plano.empresas} empresas`}
                      {plano.empresas > 1 ? ` · ${porEmpresa(plano)}` : ""}
                      {plano.recortes !== null ? ` · até ${plano.recortes} recortes` : ""}
                    </p>
                    <p className="mt-1 text-xs text-[var(--muted)]">
                      Cerca de {porDiaUtil(plano.mensalidadeEmCentavos)} por dia útil
                    </p>

                    <p className="mt-5 rounded-lg border-l-4 border-l-[var(--accent)] bg-[var(--background)] p-3 text-sm leading-relaxed">
                      <span className="font-semibold">Na sua semana: </span>
                      {NA_SUA_SEMANA[plano.codigo]}
                    </p>

                    <ul className="mt-5 space-y-2">
                      {oQueIncluiO(plano).map((item) => (
                        <li key={item} className="flex gap-2 text-sm leading-relaxed">
                          <span aria-hidden className="mt-0.5 font-semibold text-[var(--accent)]">
                            ✓
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto pt-6">
                      {pagamentoLigado() ? (
                        <BotaoDeAssinatura plano={plano.codigo} nome={plano.nome} />
                      ) : plano.profundidade === "lista" ? (
                        <Link
                          href="/alerta-de-licitacao/"
                          className="flex min-h-11 w-full items-center justify-center rounded-md bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                        >
                          Testar o Leve por {DIAS_DE_TESTE} dias, sem cartão
                        </Link>
                      ) : (
                        <Link
                          href="/#demonstracao"
                          className="flex min-h-11 w-full items-center justify-center rounded-md border px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-[var(--background)]"
                        >
                          Ver uma análise real de edital
                        </Link>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/*
          ## O custo de ficar sem

          Aversão à perda com número que se confere. O primeiro dado é a mesma
          medição da home (`SEMANA_MEDIDA`, conferida contra o guia que a
          publicou); os outros dois são fatos do processo, sem número, porque
          não medimos quantas empresas são inabilitadas por papel.
        */}
        <section aria-labelledby="custo-de-ficar-sem" className="mt-14 rounded-xl border bg-[var(--surface)] p-6 sm:p-8">
          <h2 id="custo-de-ficar-sem" className="text-xl font-semibold tracking-tight">
            O que custa continuar sem
          </h2>
          <ul className="mt-5 space-y-4 text-sm leading-relaxed">
            <li>
              <strong>{SEMANA_MEDIDA.percentualEmMenosDeOitoDias} dos editais</strong> da semana que
              medimos encerraram em menos de oito dias. Olhando o portal uma vez por semana, essa
              fatia passa antes de você ver.{" "}
              <Link href={SEMANA_MEDIDA.fonte} className="underline underline-offset-4">
                Ver a medição
              </Link>
            </li>
            <li>
              <strong>Uma certidão vencida</strong> tira a proposta da disputa antes de o preço ser
              aberto. O melhor preço da sessão não serve de nada se a habilitação cair.
            </li>
            <li>
              <strong>Um contrato que escapa</strong> não aparece no extrato. É dinheiro que não entrou,
              e por isso ninguém soma.
            </li>
          </ul>
          <p className="mt-5 text-sm leading-relaxed text-[var(--muted)]">
            Compare qualquer mensalidade desta página com o valor de um único contrato do seu ramo.{" "}
            <Link href="/#diagnostico" className="font-medium text-[var(--foreground)] underline underline-offset-4">
              Fazer a conta da minha rotina
            </Link>
          </p>
        </section>

        <ComparacaoDePlanos />

        <div className="mt-12 space-y-12">
          {/*
            A ressalva vem LOGO depois do preço, e não no rodapé.
            
            Este site declara limitação em toda superfície, e a página que pede
            dinheiro não seria a exceção. Deixar o visitante descobrir no
            checkout que não há checkout é o caminho mais curto para ele nunca
            mais voltar.
          */}
          {pagamentoLigado() ? null : (
          <Secao id="ainda-nao-abriu" titulo="Ainda não dá para assinar. Receba o aviso de abertura">
            <RespostaDireta>
              O preço está definido, a forma de pagamento ainda não. Preferimos
              publicar o valor e dizer isso a deixar você descobrir no fim do
              cadastro.
            </RespostaDireta>
            <P>
              Deixe o seu e-mail abaixo. Quando a
              cobrança abrir, você é avisado primeiro. O preço que você vê
              hoje é o que vai valer para quem entrou nesta lista.
            </P>
            <div className="mt-2">
              {/*
                `origem` é o que qualifica este cadastro: quem se inscreve AQUI
                já viu o preço e continuou. O painel de leads agrupa por origem,
                então essa distinção aparece sem trabalho nenhum.

                Não pedimos qual plano. O formulário tem e-mail e cidade, e
                enfiar a escolha do plano no campo de cidade seria gambiarra que
                suja o dado que o alerta usa para filtrar praça.
              */}
              <CapturaAlerta
                origem="/precos/"
                chamada={{
                  titulo: "Avise-me quando a assinatura abrir",
                  texto:
                    "Você entra na frente e mantém o preço desta página. Enquanto isso, mandamos o convite para os 14 dias de teste — sem cartão, e o acesso para sozinho no fim.",
                }}
                textoDoBotao="Quero ser avisado"
              />
            </div>
          </Secao>
          )}

          {/*
            A foto do produto, visível, porque o Google exige que a imagem dos
            dados estruturados seja a que a página mostra. Ela vem DEPOIS dos
            planos e da ressalva: quem abre esta página veio ver preço.
          */}
          <Secao id="o-que-chega" titulo="O que chega no seu e-mail">
            <P>
              Todo dia útil, de manhã, um e-mail com os editais de maior
              aderência ao perfil da sua empresa: objeto, órgão, local, valor,
              prazo e o link para a publicação oficial.
            </P>
            <figure className="mt-4">
              <Image
                src={IMAGEM_DA_ASSINATURA}
                alt={ALT_DA_ASSINATURA}
                width={1200}
                height={1200}
                sizes="(max-width: 767px) 92vw, 640px"
                className="h-auto w-full rounded-xl border border-[var(--border)]"
              />
              <figcaption className="mt-2 text-sm text-[var(--muted)]">
                O resumo de 29/09/2026 no plano Leve, com os editais reais daquele
                dia, publicados no PNCP. Trocamos só o nome do cliente por
                &ldquo;sua empresa&rdquo;.
              </figcaption>
            </figure>
          </Secao>

          <Secao id="nao-faz" titulo="O que os planos não fazem">
            <P>
              Esta seção fica na mesma altura da de cima porque descobrir
              limitação depois de pagar é o que gera pedido de reembolso — e
              porque é o que separa uma ferramenta de trabalho de uma promessa.
            </P>

            <h3 className="mt-6 text-base font-semibold">
              O Leve e o Leve Escritório, especificamente
            </h3>
            <P>
              Eles dizem <strong>que</strong> o edital existe e <strong>o quanto</strong>{" "}
              ele parece combinar com o seu perfil. Eles não abrem o arquivo.
            </P>
            <ul className="mt-2 space-y-2">
              {O_QUE_O_PLANO_DE_LISTA_NAO_FAZ.map((item) => (
                <li key={item} className="flex gap-2 text-sm leading-relaxed">
                  <span aria-hidden className="text-[var(--muted)]">
                    —
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <h3 className="mt-8 text-base font-semibold">Nenhum plano, nem o mais caro</h3>
            <ul className="mt-2 space-y-2">
              {O_QUE_NENHUM_PLANO_FAZ.map((item) => (
                <li key={item} className="flex gap-2 text-sm leading-relaxed text-[var(--muted)]">
                  <span aria-hidden>—</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Secao>

          {/*
            Esta seção chamava-se "Se ainda é cedo para assinar" e oferecia o
            alerta gratuito. Ele acabou em 25/08 — entregava de graça e para
            sempre o essencial do que o Leve cobra, e nenhuma tabela de preços
            sobrevive a ter, no rodapé, um link para a versão sem preço.

            O que ficou no lugar não é um plano menor: é o mesmo Leve, por
            catorze dias, e depois ele para sozinho.
          */}
          <Secao id="teste" titulo="Se quiser ver antes de decidir">
            <P>
              São {DIAS_DE_TESTE} dias no plano Leve, sem cartão. Você cadastra
              a empresa, escolhe até três recortes e passa a receber o resumo
              nos dias úteis, exatamente como quem assina.
            </P>
            <P>
              O teste não inclui leitura do arquivo, extração de exigências nem
              comparação documental. Você pode <Link href="/#demonstracao" className="underline underline-offset-4">ver uma análise real</Link> antes de escolher um plano com leitura.
            </P>
            <P>
              No fim do prazo o acesso para sozinho. Não há cobrança automática,
              porque não há cartão cadastrado para cobrar — se você quiser
              continuar, assina; se não quiser, não precisa fazer nada.
            </P>
            <P>
              <Link className="underline underline-offset-4" href="/alerta-de-licitacao/">
                Como funciona o teste de {DIAS_DE_TESTE} dias
              </Link>
            </P>
          </Secao>

          <Secao id="faq" titulo="Perguntas frequentes">
            <Faq
              itens={[
                {
                  pergunta: "O que muda de um plano para o outro?",
                  resposta:
                    "Duas coisas, e só elas. Se abrimos o arquivo do edital ou não, que é a diferença entre saber que ele existe e saber o que ele exige; e quantas empresas cabem na mesma conta. Não cobramos por uso, porque isso puniria justamente quem disputa mais.",
                },
                {
                  pergunta: "Sou contador e cuido de vários clientes. Preciso de uma conta por cliente?",
                  resposta:
                    `Não. O plano ${PLANOS[1].nome} cobre até ${PLANOS[1].empresas} empresas na ` +
                    `mesma conta, e o painel troca entre elas. Sai ${porEmpresa(PLANOS[1])}, ` +
                    `contra ${emReais(PLANOS[0].mensalidadeEmCentavos)} de uma conta avulsa.`,
                },
                {
                  pergunta: "O que acontece se eu passar de cinco empresas?",
                  resposta:
                    "Fale com a gente antes de contratar. Acima de cinco o preço deixa de ser de tabela e depende do volume, e prometer um número aqui que não conseguimos sustentar seria pior que não ter número.",
                },
                {
                  pergunta: "Tem fidelidade ou multa?",
                  resposta:
                    "Não. A assinatura é mensal e você cancela quando quiser. Prender cliente por contrato é o que se faz quando o produto não segura sozinho.",
                },
                {
                  pergunta: "Vocês leem TODOS os editais que chegam?",
                  resposta:
                    "Depende do plano, e a tela diz sempre qual é o caso. No Leve e no Leve Escritório não lemos nenhum: você recebe o que o órgão publicou, cedo e filtrado pelo seu perfil. No Empresa e no Consultoria lemos os de maior aderência, com volume diário limitado, e nos demais aparece o que o órgão publicou — marcado como não analisado.",
                },
              ]}
            />
          </Secao>
        </div>

        <p className="mt-12 text-sm leading-relaxed text-[var(--muted)]">
          Preços em reais, por mês. Atualizado em{" "}
          {new Date(`${ATUALIZADO}T12:00:00Z`).toLocaleDateString("pt-BR", { timeZone: "UTC" })}.
        </p>
      </main>

      {/* Sem a oferta do Workbook: já é a página de preços, com a oferta inteira aberta. */}
      <RodapeSite oferta={false} />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </div>
  );
}
