import Link from "next/link";
import { CONTATO, SITE } from "@/lib/site";
import { SelosDeConfianca } from "./SelosDeConfianca";
import { OfertaDoWorkbook } from "./venda/OfertaDoWorkbook";
import { PAUSADO, linkAberto } from "@/lib/pausa";

/**
 * O rodapé de todas as páginas públicas.
 *
 * ## Ele existia só na home
 *
 * Vinte e sete páginas públicas, e o rodapé estava numa. Nas outras vinte e seis
 * o conteúdo simplesmente acabava: sem aviso legal, sem contato, sem caminho de
 * saída. Quem chegava por busca — que é como quase todo mundo chega nos guias —
 * lia o texto e batia no fim da página sem nada para fazer depois.
 *
 * O custo não é só de navegação. As páginas legais precisam estar alcançáveis de
 * qualquer lugar do site: é assim que o visitante confere quem está por trás
 * antes de entregar o e-mail, e é a expectativa de qualquer comprador B2B que
 * avalie o fornecedor.
 *
 * ## Por que os links legais vêm primeiro na ordem do HTML
 *
 * A coluna legal é a primeira do documento — não a última — porque é ela que o
 * leitor de tela alcança primeiro ao entrar no rodapé, e é a que responde à
 * pergunta que trava a decisão: *com quem eu estou falando, e o que vocês fazem
 * com o meu dado?* No layout de várias colunas a ordem visual é a mesma; num
 * celular, a coluna legal fica no topo do bloco em vez do fim.
 *
 * ## A ressalva jurídica continua aqui, e não some no rodapé
 *
 * Ela é a mesma frase que a home já trazia, e a razão de estar em TODA página
 * agora é que ela é uma promessa do produto: nunca prometer vitória, nunca
 * substituir advogado. Uma ressalva que aparece só na home é uma ressalva que a
 * maioria dos visitantes nunca vê, porque a maioria nunca passa pela home.
 */

const PRODUTO = [
  // Primeiro da lista de propósito: é a página que responde a busca mais
  // frequente do setor, e a única do site com dado do dia. Fora do rodapé ela
  // ficaria acessível só pelo sitemap — que foi exatamente como 25 posts
  // nasceram órfãos em 16/08.
  { href: "/editais-abertos/", texto: "Editais abertos hoje" },
  { href: "/alerta-de-licitacao/", texto: "Alerta de licitações" },
  { href: "/como-funciona/", texto: "Como funciona" },
  { href: "/metodologia/", texto: "Como medimos" },
  { href: "/portais-de-licitacao/#pracas", texto: "Praças medidas" },
];

const CONTEUDO = [
  { href: "/blog/", texto: "Guias" },
  { href: "/editais-publicados/", texto: "Histórico de editais" },
  { href: "/lei-14133/", texto: "Lei 14.133" },
  { href: "/habilitacao/", texto: "Habilitação" },
  { href: "/vender-para-o-governo/", texto: "Vender para o governo" },
];

const LEGAL = [
  { href: "/privacidade/", texto: "Privacidade e LGPD" },
  { href: "/termos/", texto: "Termos de uso" },
  { href: "/aviso-legal/", texto: "Aviso legal" },
  { href: "/sobre/", texto: "Quem somos" },
];

function Coluna({
  titulo,
  itens,
}: {
  titulo: string;
  itens: readonly { href: string; texto: string }[];
}) {
  // Na pausa (`@/lib/pausa`) a coluna mostra só o que abre, e some inteira
  // quando nada abre.
  const abertos = itens.filter((item) => linkAberto(item.href));
  if (abertos.length === 0) return null;
  return (
    <div>
      <h2 className="text-xs font-semibold tracking-wide uppercase">
        {titulo}
      </h2>
      <ul className="mt-3 space-y-2">
        {abertos.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              prefetch={false}
              className="underline-offset-4 hover:underline"
            >
              {item.texto}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * ## Por que a oferta do Workbook nasce ligada aqui
 *
 * O pedido foi que ela aparecesse em toda página aberta ao público, e que
 * página nova já nascesse com ela. Posta uma a uma, isso dura até o próximo
 * guia: alguém cria a página, esquece o bloco, e ninguém percebe, porque não
 * quebra nada.
 *
 * O rodapé já é exatamente a fronteira que se queria. Ele está nas 24 páginas
 * abertas ao público e em nenhuma outra: a área logada, a administração, as
 * telas de entrar e cadastrar e a própria página de venda não o usam. Então
 * quem herda o rodapé herda a oferta, e o padrão é vir ligada.
 *
 * `oferta={false}` é a saída para as poucas em que o bloco atrapalha, e cada
 * uma delas está nomeada com o motivo na guarda deste componente. Vale a
 * inversão: esquecer de LIGAR é silencioso, esquecer de DESLIGAR aparece na
 * hora, porque o bloco surge onde não devia.
 */
export function RodapeSite({ oferta = true }: { oferta?: boolean } = {}) {
  return (
    // A oferta fica FORA do `<footer>`, e logo acima dele: um convite de venda
    // não é informação de rodapé, e leitor de tela anuncia `footer` como
    // "informações do site".
    <>
      {oferta ? <OfertaDoWorkbook /> : null}

      <footer className="mt-16 border-t">
        <div className="mx-auto max-w-5xl px-6 py-12 text-sm text-[var(--muted)]">
          <div className="grid gap-8 sm:grid-cols-3">
            <Coluna titulo="Transparência" itens={LEGAL} />
            <Coluna titulo="Produto" itens={PRODUTO} />
            <Coluna titulo="Conteúdo" itens={CONTEUDO} />
          </div>

          <SelosDeConfianca />

          <div className="mt-10 border-t pt-8">
            <p className="font-medium text-[var(--foreground)]">{SITE.name}</p>

            <p className="mt-2 max-w-2xl leading-relaxed">
              {PAUSADO
                ? "Conteúdo informativo sobre licitações públicas."
                : "Conteúdo informativo e triagem operacional de editais."}{" "}
              <strong className="font-medium text-[var(--foreground)]">
                Não constitui parecer jurídico
              </strong>{" "}
              e não substitui advogado — a decisão de participar de um certame é
              sempre da empresa licitante, e nenhum resultado é prometido.
            </p>

            <p className="mt-4">
              Dados públicos do{" "}
              <a href="https://www.pncp.gov.br/" rel="noopener">
                Portal Nacional de Contratações Públicas
              </a>
              . Fale com a gente:{" "}
              <a
                href={`mailto:${CONTATO.email}`}
                className="underline underline-offset-4"
              >
                {CONTATO.email}
              </a>
            </p>

            {/*
            O ano sai de `new Date()` no servidor a cada render. Não é
            decoração: um "© 2026" chumbado no código vira "© 2026" em 2028, e
            rodapé desatualizado é o sinal mais barato de site abandonado.
          */}
            <p className="mt-4">
              © {new Date().getFullYear()} {SITE.name} · Domínio desde {SITE.foundingYear}.
              Operação atual desde 2026.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
