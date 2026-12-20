import Image from "next/image";
import Link from "next/link";
import { OFERTA } from "@/lib/jornada/oferta";
import { Icone } from "./Icone";

/**
 * O convite ao Workbook, para as páginas abertas ao público.
 *
 * O título na largura toda; embaixo, a imagem do produto à esquerda e o que a
 * pessoa recebe, com o preço, à direita. No celular tudo empilha.
 *
 * POR QUE O PREÇO VEM DE `OFERTA`, E NÃO ESCRITO AQUI
 *
 * Este bloco se repete em mais de dez páginas. Preço escrito à mão em cada uma
 * é a receita conhecida para o cliente ler R$ 47 num guia, R$ 57 noutro, e
 * pagar um terceiro valor no checkout. `oferta.ts` existe para ser a única
 * fonte, e o valor riscado sai de `ancoragem`, onde o Workbook já estava
 * avaliado em R$ 97 desde antes desta seção existir.
 *
 * O QUE O TEXTO PODE AFIRMAR
 *
 * Só o que está no livro e no sistema, e conferido contra o livro pela guarda
 * `numeros-do-livro.guarda.test.ts`: as 126 páginas, as 12 semanas, os 25
 * exercícios, as 7 folhas de trabalho e os 89 termos do glossário. Nenhuma
 * promessa de resultado, porque licitação é disputa aberta e quem promete
 * contrato promete o que não depende dele.
 */

/**
 * A arte do produto.
 *
 * Fica numa constante porque trocar a imagem é decisão do dono e não deve
 * exigir procurar `<Image>` no meio do JSX.
 */
const ARTE = {
  src: "/workbook-do-licitante-produto.webp",
  largura: 1200,
  altura: 1200,
  alt:
    "O Workbook do Licitante: o livro em pé sobre uma mesa de madeira, ao lado de um " +
    "celular que mostra a mesma capa. Na base da capa, três selos: 12 semanas guiadas, " +
    "7 folhas de trabalho e o glossário de 89 termos.",
};

/** O valor com que o Workbook já era ancorado na página de venda. */
const VALOR_ANCORADO = OFERTA.ancoragem[0].valor;

/**
 * O que a pessoa recebe, e o acesso à Jornada vem primeiro de propósito.
 *
 * O R$ 47 não compra um PDF solto: compra a Jornada de 12 Semanas, e o
 * Workbook vem junto dela. Anunciar só o livro venderia por menos do que a
 * oferta é, e deixaria o comprador surpreso com o que encontrou depois.
 * Cada item aqui existe em `OFERTA.ancoragem`.
 */
const ENTREGAS = [
  "Acesso à Jornada de 12 Semanas dentro do sistema, com o seu progresso salvo",
  "7 folhas de trabalho para preencher e reusar a cada edital",
  "Exportação das suas respostas em PDF",
  "Glossário de 89 termos, para a leitura não travar na primeira palavra",
];

/**
 * As três garantias do rodapé do bloco. Cada uma é fato da oferta: o acesso
 * sai logo depois do pagamento na Hotmart, a garantia vem de `OFERTA`, e o
 * pagamento é único (sem assinatura escondida).
 */
const SELOS = [
  { icone: "relogio", texto: "Acesso imediato" },
  { icone: "escudo", texto: `${OFERTA.diasDeGarantia} dias de garantia` },
  { icone: "moeda", texto: "Pagamento único" },
];

/**
 * ## O desenho, desde 20/12/2026
 *
 * Pedido do dono: o bloco estava sem graça. A captura mostrava o defeito: a
 * imagem quadrada flutuava no meio de uma coluna escura muito mais alta que
 * ela, e o título se espremia em cinco linhas na metade direita.
 *
 * Agora o título ocupa a largura toda, a imagem preenche a coluna dela, o
 * preço ganha uma caixa própria e o botão ocupa a largura dessa caixa. A
 * ordem segue a da home: a dor primeiro, o que a pessoa recebe depois, o preço
 * por último.
 *
 * As cores de borda vão em `style`: `* { border-color }`, em `globals.css`,
 * fica fora de camada e vence qualquer classe `border-[cor]` do Tailwind.
 */
export function OfertaDoWorkbook({ embutida = false }: { embutida?: boolean } = {}) {
  return (
    // O container próprio deixa o bloco cair certo em qualquer página, dentro
    // ou fora do `<main>`, sem depender da largura que cada uma escolheu. A
    // medida é a mesma dos guias, senão o cartão desalinha do texto acima dele.
    //
    // `embutida` é para quando o bloco entra no meio de uma lista que já tem a
    // própria largura e margem lateral, como a dos guias em /blog/: aí o
    // container sobraria e o cartão ficaria mais estreito que os vizinhos.
    <div className={embutida ? "my-10" : "mx-auto my-16 max-w-3xl px-6"}>
      <aside
        aria-labelledby="oferta-do-workbook"
        style={{ borderColor: "rgba(217,182,95,0.28)" }}
        className="relative overflow-hidden rounded-2xl border bg-gradient-to-br from-[#0F2240] via-[#0C1B33] to-[#030814] shadow-[0_30px_60px_-30px_rgba(3,8,20,0.8)]"
      >
        {/* O brilho dourado atrás do título. Só decoração. */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#D9B65F]/15 blur-3xl"
        />

        <div className="relative px-6 pt-8 md:px-10 md:pt-10">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#D9B65F] uppercase">
            O Workbook do Licitante
          </p>

          <h2
            id="oferta-do-workbook"
            className="mt-3 max-w-2xl text-2xl leading-tight font-semibold text-balance text-white sm:text-3xl"
          >
            Quem perde licitação quase nunca perde no preço.{" "}
            <span className="text-[#D9B65F]">Perde no documento que faltou.</span>
          </h2>

          <p className="mt-4 max-w-2xl leading-relaxed text-[#C7D0DE]">
            Uma certidão vencida ou um anexo esquecido tiram a proposta da
            disputa antes de o preço ser aberto. A {OFERTA.nome} transforma
            isso em rotina: uma etapa por semana, do primeiro cadastro ao
            contrato assinado, sem depender da sua memória.
          </p>
        </div>

        <div className="relative grid gap-8 px-6 pt-8 pb-8 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-10 md:px-10 md:pb-10">
          <div className="relative mx-auto w-full max-w-xs self-start md:max-w-none md:self-center">
            <Image
              src={ARTE.src}
              alt={ARTE.alt}
              width={ARTE.largura}
              height={ARTE.altura}
              sizes="(max-width: 768px) 320px, 300px"
              style={{ borderColor: "rgba(217,182,95,0.25)" }}
              className="aspect-square h-auto w-full rounded-xl border object-cover shadow-[0_20px_40px_-20px_rgba(0,0,0,0.9)]"
            />
            <p className="absolute -bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-[#D9B65F] px-4 py-1 text-xs font-semibold whitespace-nowrap text-[#0C1B33] shadow-lg">
              126 páginas · 25 exercícios
            </p>
          </div>

          <div className="flex flex-col">
            <p className="text-sm font-semibold text-white">O que você recebe</p>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#C7D0DE]">
              {ENTREGAS.map((item) => (
                <li key={item} className="flex gap-3">
                  <span
                    aria-hidden
                    className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#D9B65F]/15 text-[#D9B65F]"
                  >
                    <Icone nome="certo" tamanho={14} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div
              style={{ borderColor: "rgba(217,182,95,0.3)" }}
              className="mt-7 rounded-xl border bg-[#030814]/60 p-5"
            >
              <p className="text-sm text-[#8C9AB1]">
                de <span className="line-through">R$ {VALOR_ANCORADO}</span> por
              </p>
              <p className="mt-1 flex flex-wrap items-baseline gap-x-2">
                <span className="text-4xl font-semibold tracking-tight text-[#D9B65F]">
                  {OFERTA.precoEscrito}
                </span>
                <span className="text-sm text-[#C7D0DE]">{OFERTA.formaDeCobranca}</span>
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#8C9AB1]">
                O Workbook e o acesso à {OFERTA.nome} vêm juntos.
              </p>

              <Link
                href="/jornada/"
                className="group mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#D9B65F] px-6 py-3 font-semibold text-[#0C1B33] shadow-[0_10px_24px_-12px_rgba(217,182,95,0.8)] transition-colors hover:bg-[#E6C674]"
              >
                <span>
                  Saiba mais<span className="hidden sm:inline"> sobre a Jornada</span>
                </span>
                <span aria-hidden className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </Link>

              <ul className="mt-4 flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs text-[#C7D0DE]">
                {SELOS.map((selo) => (
                  <li key={selo.texto} className="flex items-center gap-1.5">
                    <span aria-hidden className="text-[#D9B65F]">
                      <Icone nome={selo.icone} tamanho={14} />
                    </span>
                    {selo.texto}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
