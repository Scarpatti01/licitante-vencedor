import type { Metadata } from "next";
import { SITE, IMAGENS_DE_COMPARTILHAMENTO } from "@/lib/site";
import { GUIAS_EM_RECONSTRUCAO, GUIAS_PUBLICADOS } from "@/lib/guias";
import { ARTIGOS_PUBLICADOS } from "@/lib/blog";
import { redirecionamentosAtivos, urlsDoAcervo } from "@/lib/legacy";
import { CabecalhoSite, Trilha } from "@/components/Navegacao";
import { RodapeSite } from "@/components/RodapeSite";
import { OfertaDoWorkbook } from "@/components/venda/OfertaDoWorkbook";
import { CapturaAlerta } from "@/components/CapturaAlerta";
import { CartaoDeConteudo } from "@/components/CartaoDeConteudo";
import { dataDeBrasilia } from "@/lib/dominio/datas";
import { PAUSADO } from "@/lib/pausa";

/**
 * Os guias que esta página lista. Na pausa de 27/12/2026 (`@/lib/pausa`) os
 * guias ficam fora do ar, e a página mostra só os artigos e o Workbook.
 */
const GUIAS_VISIVEIS = PAUSADO ? [] : GUIAS_PUBLICADOS;

/** Onde a oferta do Workbook entra na lista de guias: no meio, arredondado para cima. */
const METADE_DOS_GUIAS = Math.ceil(GUIAS_VISIVEIS.length / 2);

const TITULO = "Guias e artigos sobre licitações públicas";
const DESCRICAO =
  "Artigos sobre licitação, habilitação, contratos e jurisprudência para quem vende ao poder público, atualizados para a Lei 14.133/2021.";

export const metadata: Metadata = {
  title: TITULO,
  description: DESCRICAO,
  alternates: { canonical: "/blog/" },
  openGraph: {
    images: IMAGENS_DE_COMPARTILHAMENTO, title: TITULO, description: DESCRICAO, url: `${SITE.url}/blog/`, type: "website" },
};

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${SITE.url}/blog/#collection`,
      name: TITULO,
      description: DESCRICAO,
      inLanguage: SITE.locale,
      isPartOf: { "@id": `${SITE.url}/#website` },
      publisher: { "@id": `${SITE.url}/#organization` },
      mainEntity: {
        "@type": "ItemList",
        // Artigos primeiro, na mesma ordem em que aparecem na página: a lista
        // estruturada que discorda do que está visível é sinal contraditório.
        itemListElement: [
          ...ARTIGOS_PUBLICADOS.map((artigo) => ({
            name: artigo.titulo,
            url: `${SITE.url}/blog/${artigo.slug}/`,
          })),
          ...GUIAS_VISIVEIS.map((guia) => ({
            name: guia.titulo,
            url: `${SITE.url}${guia.href}`,
          })),
        ].map((item, i) => ({ "@type": "ListItem", position: i + 1, ...item })),
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: `${SITE.url}/` },
        { "@type": "ListItem", position: 2, name: "Guias", item: `${SITE.url}/blog/` },
      ],
    },
  ],
};

export default function Blog() {
  const resgatadas = redirecionamentosAtivos().length;

  return (
    <div className="min-h-screen">
      <CabecalhoSite />

      <main className="mx-auto max-w-3xl px-6 py-12">
        <Trilha atual="Guias" />

        <h1 className="mt-6 text-4xl leading-[1.1] font-semibold tracking-tight text-balance sm:text-5xl">
          Guias e artigos sobre licitações públicas
        </h1>

        {/* Na pausa não há guias, e o texto fala só dos artigos. */}
        {PAUSADO ? (
          <p className="mt-6 leading-relaxed text-[var(--muted)]">
            Cada artigo responde a uma dúvida específica de quem vende ao
            governo, conferida nas fontes oficiais. Nenhum deles é notícia.
          </p>
        ) : (
          <p className="mt-6 leading-relaxed text-[var(--muted)]">
            Dois tipos de texto, com propósitos diferentes. Os{" "}
            <strong className="font-medium text-[var(--foreground)]">guias</strong> cobrem um assunto
            inteiro, do começo ao fim, e são revisados quando a norma ou o entendimento muda. Os{" "}
            <strong className="font-medium text-[var(--foreground)]">artigos</strong> respondem a uma
            dúvida específica de quem está executando agora. Nenhum dos dois é notícia.
          </p>
        )}

        {/*
          Os artigos vêm antes dos guias porque é neles que a busca de cauda
          longa cai — "documentos para participar de licitação" tem intenção
          imediata, "habilitação" não. Quem chega por um artigo tende a estar no
          meio de um problema, que é exatamente quem o produto atende.
        */}
        {ARTIGOS_PUBLICADOS.length > 0 ? (
          <section className="mt-14">
            <h2 className="text-sm font-semibold tracking-wide text-[var(--muted)] uppercase">
              Artigos
            </h2>
            {/*
              Os dois blocos desta página são cartões desde 12/09, pelo mesmo
              motivo que a home: eram títulos soltos separados por um filete,
              e a pista de que ali se clica dependia de passar o mouse por
              cima. No celular, que é de onde vem a maior parte de quem cai
              num artigo pela busca, essa pista não existe.

              Continua em coluna única, e não em grade: o título grande é a
              hierarquia desta página, e é ele que a pessoa varre.
            */}
            <div className="mt-6 space-y-4">
              {ARTIGOS_PUBLICADOS.map((artigo) => (
                <CartaoDeConteudo
                  key={artigo.slug}
                  href={`/blog/${artigo.slug}/`}
                  titulo={artigo.titulo}
                  resumo={artigo.descricao}
                  nota={`Conferido nas fontes oficiais em ${dataDeBrasilia(`${artigo.verificadoEm}T12:00:00-03:00`)}`}
                  chamada="Ler o artigo"
                  destaque
                />
              ))}
            </div>
          </section>
        ) : null}

        {/* O histórico de editais é do produto para empresas, parado na pausa. */}
        {PAUSADO ? null : (
          <section className="mt-16">
            <h2 className="mb-6 text-sm font-semibold tracking-wide text-[var(--muted)] uppercase">
              Publicações de editais
            </h2>
            <CartaoDeConteudo
              href="/editais-publicados/"
              titulo="Histórico de editais publicados"
              resumo="Consulte as publicações por data, com órgão, município e prazo informado na coleta. O acervo inclui certames encerrados."
              chamada="Consultar o histórico"
            />
          </section>
        )}

        {/* O teste de 14 dias é do produto para empresas, parado na pausa. */}
        {PAUSADO ? null : (
          <section className="mt-16">
            <CapturaAlerta
              origem="blog/indice"
              chamada={{
                titulo: "Antes de continuar lendo: os editais podem vir até você",
                texto:
                  "Teste por 14 dias, sem cartão: nos dias úteis, os editais publicados no PNCP que combinam com o que a sua empresa vende — com nota de aderência, órgão, valor, prazo e link para o registro oficial. No fim dos 14 dias o acesso para sozinho, sem cobrança.",
              }}
              textoDoBotao="Quero testar por 14 dias"
            />
          </section>
        )}

        {/* Sem guias na pausa, sem o título deles. */}
        {PAUSADO ? null : (
          <h2 className="mt-16 text-sm font-semibold tracking-wide text-[var(--muted)] uppercase">
            Guias
          </h2>
        )}

        {/* O h3 dentro do cartão é deliberado: existe um h2 "Guias" acima de
            toda a lista. E `prefetch={false}` porque são nove hubs pesados
            numa lista só, como na home. */}
        {/*
          O Workbook no meio da lista de guias, a pedido do dono em 20/12/2026.

          Quem rola até aqui está escolhendo o que estudar, e o Workbook é o
          estudo inteiro em ordem. Por isso ele entra entre os guias, e não só
          no rodapé, que pouca gente alcança numa lista longa. O rodapé desta
          página perdeu a oferta para ela não aparecer duas vezes.
        */}
        <section className="mt-6 space-y-4">
          {GUIAS_VISIVEIS.slice(0, METADE_DOS_GUIAS).map((guia) => (
            <CartaoDeConteudo
              key={guia.href}
              href={guia.href}
              titulo={guia.titulo}
              resumo={guia.resumo}
              chamada="Ler o guia"
              destaque
              prefetch={false}
            />
          ))}
        </section>

        <OfertaDoWorkbook embutida />

        <section className="space-y-4">
          {GUIAS_VISIVEIS.slice(METADE_DOS_GUIAS).map((guia) => (
            <CartaoDeConteudo
              key={guia.href}
              href={guia.href}
              titulo={guia.titulo}
              resumo={guia.resumo}
              chamada="Ler o guia"
              destaque
              prefetch={false}
            />
          ))}
        </section>

        {/*
          Quando o último hub sai do forno, esta seção não pode continuar
          anunciando "os próximos:" seguido de lista vazia — foi o que aconteceu
          ao publicar /portais-de-licitacao/. O texto passa a depender de haver
          ou não hub pendente, derivado do catálogo e não escrito à mão.
        */}
        {/* O acervo fala dos guias, que estão fora do ar na pausa. */}
        {PAUSADO ? null : (
          <section className="mt-16 rounded-lg border bg-[var(--surface)] p-6">
            <h2 className="text-lg font-semibold tracking-tight">
              {GUIAS_EM_RECONSTRUCAO.length > 0
                ? "O que ainda está sendo escrito"
                : "O acervo, e o que ele virou"}
            </h2>
            <p className="mt-3 leading-relaxed text-[var(--muted)]">
              Este site publica sobre licitações desde {SITE.foundingYear}. O
              acervo foi reescrito guia a guia, para a Lei 14.133/2021 —{" "}
              {resgatadas} endereços antigos apontam para o conteúdo novo
              correspondente.
              {GUIAS_EM_RECONSTRUCAO.length > 0 ? " Os próximos:" : null}
            </p>
            {GUIAS_EM_RECONSTRUCAO.length > 0 ? (
              <ul className="mt-4 space-y-3">
                {GUIAS_EM_RECONSTRUCAO.map((guia) => (
                  <li key={guia.href}>
                    <span className="font-medium">{guia.titulo}</span>
                    <span className="text-[var(--muted)]">
                      {" "}
                      — {guia.resumo} ({urlsDoAcervo(guia.href)} endereços do acervo)
                    </span>
                  </li>
                ))}
              </ul>
            ) : null}
          </section>
        )}

        <p className="mt-12 text-sm leading-relaxed text-[var(--muted)]">
          Conteúdo informativo e operacional. Não constitui parecer jurídico.
          Saiba{" "}
          <a className="underline underline-offset-4" href="/sobre/">
            quem escreve e como este site é feito
          </a>
          .
        </p>
      </main>

      {/* Sem a oferta no rodapé: ela já aparece no meio da lista de guias. */}
      <RodapeSite oferta={false} />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </div>
  );
}
