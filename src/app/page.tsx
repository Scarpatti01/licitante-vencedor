import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { GUIAS_PUBLICADOS } from "@/lib/guias";
import { AutorBio } from "@/components/AutorBio";
import { CartaoDeConteudo } from "@/components/CartaoDeConteudo";
import { numerosDaColeta } from "@/lib/regioes";
import { BuscaDePracas } from "@/components/BuscaDePracas";
import { RodapeSite } from "@/components/RodapeSite";
import { ChuvaDeDados } from "@/components/ChuvaDeDados";
import { EsferasDaColeta } from "@/components/EsferasDaColeta";
import { distribuicaoPorEsfera } from "@/lib/dominio/esferas";
import { dataDeBrasilia, dataEHoraDeBrasilia } from "@/lib/dominio/datas";
import { DemonstracaoDoProduto } from "@/components/DemonstracaoDoProduto";
import { AmostraDoPainel } from "@/components/AmostraDoPainel";
import { pagamentoLigado } from "@/lib/pagamento/configuracao";
import { DIAS_DE_TESTE } from "@/lib/assinatura/teste";
import { Logo } from "@/components/Logo";
import { VideoDoYoutube } from "@/components/VideoDoYoutube";
import { OFERTA } from "@/lib/jornada/oferta";
import { SEMANA_MEDIDA } from "@/lib/dominio/semana-medida";
import { DiagnosticoDaRotina } from "@/components/DiagnosticoDaRotina";

/** O vídeo abaixo do hero. Título conferido no oEmbed do YouTube em 12/10/2026. */
const VIDEO_DA_HOME = {
  id: "PkwofiRElo8",
  titulo: "Como vender para o governo mesmo sendo microempreendedor",
  capa: "/video-vender-para-o-governo-mei.webp",
};

/**
 * O que o livro entrega, em coisas que existem dentro dele.
 *
 * Cada linha é conferível abrindo o PDF: as doze semanas são a Folha D, as
 * folhas de trabalho são os Anexos, e o glossário tem os 89 verbetes contados.
 * Promessa de resultado não entra aqui, porque licitação é disputa aberta e o
 * livro ensina processo, não vitória.
 */
const LIVRO_ENTREGA = [
  "As doze semanas guiadas, na ordem em que uma coisa depende da outra",
  "7 folhas de trabalho para preencher e reusar: habilitação, leitura de edital, acompanhamento de contrato e o registro das disputas de que você participou",
  "Um glossário de 89 termos do edital, para a leitura não travar na primeira palavra que ninguém explicou",
];

/**
 * Problema, no SPIN: os três lugares onde a licitação se perde antes da
 * sessão. Cada um termina numa pergunta para o visitante, e não numa oferta.
 */
const ONDE_SE_PERDE = [
  {
    titulo: "No edital que você não viu",
    texto: `Na semana que medimos, ${SEMANA_MEDIDA.percentualEmMenosDeOitoDias} dos editais encerraram em menos de oito dias. Quem olha o portal uma vez por semana chega tarde nessa fatia inteira, por melhor que seja o preço.`,
    pergunta: "Quantos editais do seu ramo passaram assim no último mês?",
  },
  {
    titulo: "No papel que venceu",
    texto:
      "Certidão vencida derruba a habilitação, e a proposta sai da disputa por um documento que custava uma tarde para renovar.",
    pergunta: "Sem abrir a pasta, você sabe qual certidão da sua empresa vence primeiro?",
  },
  {
    titulo: "No edital lido pela metade",
    texto:
      "A exigência que desclassifica costuma estar num anexo, longe do objeto. Ler tudo de todos não cabe na semana, e ler pela metade custa a disputa.",
    pergunta: "Quanto tempo a sua equipe gastou lendo edital que não servia?",
  },
];

/**
 * A mesma semana, contada duas vezes. A coluna do depois só afirma o que o
 * produto faz hoje, com o mesmo limite de plano dos textos de preço.
 */
const ANTES_E_DEPOIS = [
  {
    momento: "Segunda de manhã",
    antes: "Abrir o PNCP, os portais estaduais e o grupo de mensagens, e torcer para não ter passado nada.",
    depois: "Ler um e-mail com o que saiu para o seu ramo e a sua região desde o último dia útil.",
  },
  {
    momento: "Triagem",
    antes: "Abrir edital por edital para descobrir, na página dez, que o objeto não é seu.",
    depois: "Cada edital chega com objeto, órgão, valor, prazo e nota de aderência. Você abre só os que merecem.",
  },
  {
    momento: "Habilitação",
    antes: "Descobrir na véspera que a certidão venceu.",
    depois:
      "Ver as exigências de habilitação ao lado dos documentos que a sua empresa declarou, nos planos Empresa e Consultoria.",
  },
  {
    momento: "Proposta",
    antes: "Montar a proposta em dois dias porque o edital chegou tarde.",
    depois: "Começar no dia em que o edital foi publicado, com o prazo inteiro pela frente.",
  },
];

/**
 * A ponte, no método FAB: o que é, o que faz, o que a pessoa ganha. O "o que
 * é" repete os pilares que estavam aqui até 20/12/2026, sem prometer nada
 * além deles.
 */
const PONTE = [
  {
    titulo: "Triagem diária do PNCP",
    e: "A varredura das publicações do Portal Nacional de Contratações Públicas em todos os dias úteis.",
    faz: "Separa o que serve para o seu CNAE, o seu porte e a sua região. O que não serve, você nem vê.",
    ganho: "Você fica sabendo no dia da publicação e tem o prazo inteiro para a proposta, e não o que sobrou dele.",
  },
  {
    titulo: "Checklist de habilitação",
    e: "Nos planos Empresa e Consultoria, as exigências de habilitação de cada edital analisado.",
    faz: "Compara o que o edital pede com os documentos declarados pela sua empresa.",
    ganho: "O papel vencido aparece antes da disputa, quando ainda dá tempo de renovar.",
  },
  {
    titulo: "Prazo e risco na frente",
    e: "Data da sessão, tempo restante e os pontos do edital que mais desclassificam fornecedor.",
    faz: "Põe isso no topo de cada edital, em português e sem juridiquês.",
    ganho: "Você decide em minutos se vale ler o edital inteiro, e quando lê, já sabe onde está o risco.",
  },
];

export default function Home() {
  const coleta = numerosDaColeta();
  const esferas = distribuicaoPorEsfera();

  return (
    <div className="min-h-screen">
      {/*
        O cabeçalho da home mora DENTRO do hero, e não acima dele.

        Separado, ele deixava uma emenda dura: barra clara colada num hero preto,
        exatamente na linha que o visitante olha primeiro. Absorvido, a primeira
        dobra vira um bloco só, e a chuva passa por trás do nome do site.
      */}
      {/*
        ## Sem `overflow-hidden` aqui, e com `z-30`

        As duas coisas consertam o mesmo defeito, que foi visto em produção: o
        painel da busca aparecia CORTADO na altura do cabeçalho — digitando
        "rio", "Rio Largo (AL)" ficava metade visível e metade recortada.

        `overflow-hidden` foi posto para conter a chuva, e recortava junto o
        painel da busca, que é posicionado fora da caixa do cabeçalho. Não era
        necessário: o canvas é `absolute inset-0`, então ele já está limitado à
        caixa por construção — não havia nada para conter.

        `z-30` resolve a segunda metade: o hero vem DEPOIS no documento e, com
        os dois criando contexto de empilhamento no mesmo nível, ele pintaria
        por cima do painel. Tirar só o recorte deixaria a lista aparecendo por
        trás do título — trocaria um defeito por outro.
      */}
      <header className="relative z-30 bg-[#030814]">
        <ChuvaDeDados />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-r from-[#030814] via-[#030814]/85 to-[#030814]/40"
        />

        <div className="relative mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
          {/*
            `role="img"` não é enfeite: sem ele o `aria-label` é IGNORADO.
            Leitor de tela só honra rótulo em elemento com papel semântico, e
            `span` não tem nenhum — o Lighthouse acusa como
            `aria-prohibited-attr`.
            
            Aqui o logo não é link porque esta É a home, então não há `<a>` para
            carregar o rótulo. E ele precisa de rótulo: o SVG é `aria-hidden` e
            o nome escrito some no celular (`hidden sm:inline`), de modo que sem
            isto quem usa leitor de tela não recebe nada no lugar do logo.
          */}
          <span role="img" aria-label={SITE.name}>
            <Logo />
          </span>
          <nav className="flex items-center gap-4 text-sm text-slate-300 sm:gap-6">
            <Link href="/blog/" className="underline-offset-4 hover:underline">Guias</Link>
            {/* Some no celular para o campo de busca caber sem espremer o nome
                do site; a página continua alcançável pelo rodapé. */}
            <a href="/sobre/" className="hidden underline-offset-4 hover:underline sm:inline">Sobre</a>
            <BuscaDePracas className="w-36 sm:w-56" />
            {/* Não escondido no celular, diferente de "Sobre": login e cadastro
                já funcionam, e era o único caminho que faltava no site público. */}
            <Link href="/entrar/" className="shrink-0 font-medium underline-offset-4 hover:underline">
              Entrar
            </Link>
          </nav>
        </div>
      </header>

      <main>
        {/*
          O hero é escuro nos dois temas, de propósito.

          A chuva de caracteres só existe sobre fundo profundo — em tema claro
          ela vira poluição cinza. Em vez de renderizar duas versões e manter as
          duas, esta faixa declara a própria cor e o resto da página segue o tema
          do visitante. É a única seção do site que faz isso.

          O gradiente é pintado no CSS, e não pelo canvas: assim ele aparece no
          primeiro quadro, antes de qualquer JavaScript — e continua lá se o
          canvas nunca montar.

          ## A home abre com uma pergunta, e não com o produto (20/12/2026)

          Pedido do dono: o site estava comercial demais. A página passou a
          seguir a ordem do SPIN Selling: Situação, Problema, Implicação e
          Necessidade, e só então o produto. Por isso o hero não oferece preço:
          o botão principal leva ao diagnóstico, e preço e teste aparecem no
          fim, para quem já fez a conta da própria rotina. O preço continua a
          um clique, no cabeçalho do bloco final e em /precos/.
        */}
        <section className="relative isolate overflow-hidden bg-[#030814] pb-20 sm:pb-28">
          <ChuvaDeDados />

          {/*
            O véu entre a chuva e o texto. Sem ele o contraste do parágrafo cai
            abaixo do mínimo legível justamente onde uma coluna brilhante passa,
            e o texto pisca conforme a animação. Fixo, e não animado, para o
            contraste ser uma garantia e não uma média.
          */}
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-r from-[#030814] via-[#030814]/85 to-[#030814]/40"
          />

          <div className="relative mx-auto max-w-5xl px-6 pt-14 sm:pt-20">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1 text-xs font-medium tracking-wide text-sky-300 uppercase">
              <span aria-hidden className="size-1.5 animate-pulse rounded-full bg-sky-400" />
              {coleta.editais.toLocaleString("pt-BR")} editais {coleta.abrangencia}
              , na coleta de {dataDeBrasilia(coleta.medidoEm)}
            </p>

            <h1 className="max-w-3xl text-4xl leading-[1.1] font-semibold tracking-tight text-balance text-white sm:text-6xl">
              Quantas licitações do seu ramo encerraram esta semana sem você saber?
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
              Na semana que medimos, {SEMANA_MEDIDA.percentualEmMenosDeOitoDias} dos editais deram
              menos de oito dias entre a publicação e o fim das propostas. Quem perde licitação
              raramente perde no preço. Perde no edital que não viu, no papel que venceu e no
              edital lido pela metade.
            </p>

            <p className="mt-6 max-w-2xl leading-relaxed text-slate-400">
              Antes de falar de ferramenta, vale saber onde a sua rotina está deixando contrato na
              mesa. São quatro perguntas e menos de um minuto.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="#diagnostico"
                className="inline-flex min-h-11 items-center rounded-md bg-sky-400 px-5 py-2.5 text-sm font-semibold text-[#030814] transition-colors hover:bg-sky-300"
              >
                Fazer o diagnóstico da minha rotina
              </Link>
              <Link
                href="#demonstracao"
                className="inline-flex min-h-11 items-center rounded-md border border-slate-600 px-5 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-slate-400"
              >
                Ver uma análise real
              </Link>
            </div>

            {/*
              A procedência do número, junto do número.

              É a mesma regra das páginas regionais: toda afirmação medida diz
              quando foi medida e de onde veio. Sem esta linha, a contagem do
              hero é propaganda; com ela, é um dado que o visitante pode conferir
              na fonte oficial.
            */}
            <p className="mt-8 text-xs text-slate-400">
              Coleta própria do{" "}
              <a href="https://www.pncp.gov.br/" rel="noopener" className="underline underline-offset-4">
                Portal Nacional de Contratações Públicas
              </a>{" "}
              em {dataEHoraDeBrasilia(coleta.medidoEm)}, horário de Brasília · {coleta.siglas.join(", ")} ·{" "}
              <Link href="/metodologia/" className="underline underline-offset-4">
                como medimos
              </Link>{" "}
              · prazos da{" "}
              <Link href={SEMANA_MEDIDA.fonte} className="underline underline-offset-4">
                semana de {SEMANA_MEDIDA.periodo}
              </Link>
            </p>
          </div>
        </section>

        {/*
          O vídeo do canal, logo abaixo do hero, a pedido do dono em 12/10/2026.

          Só a capa carrega com a página; o player do YouTube entra no clique.
          Ver `VideoDoYoutube` para o porquê: o iframe direto custaria perto de
          1 MB a toda visita da home, assistindo ou não.

          O texto não descreve o conteúdo além do título: dizer o que o vídeo
          ensina sem conferir seria afirmar o que ninguém checou.
        */}
        <section className="mx-auto max-w-4xl px-6 py-16">
          <h2 className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
            {VIDEO_DA_HOME.titulo}
          </h2>
          <p className="mt-3 leading-relaxed text-[var(--muted)]">
            Do nosso canal no YouTube.{" "}
            <a
              href={`https://www.youtube.com/watch?v=${VIDEO_DA_HOME.id}`}
              rel="noopener"
              className="underline underline-offset-4"
            >
              Abrir no YouTube
            </a>
          </p>
          <div className="mt-6">
            <VideoDoYoutube {...VIDEO_DA_HOME} />
          </div>
        </section>

        {/*
          ## Problema: onde a licitação se perde

          Três lugares, cada um com a pergunta que faz o visitante olhar para a
          própria rotina. Só o primeiro tem número, porque só ele foi medido:
          não temos medição de quantas empresas são inabilitadas por papel, e
          inventar uma seria pior do que não dizer.
        */}
        <section aria-labelledby="onde-se-perde" className="border-t bg-[var(--surface)]">
          <div className="mx-auto max-w-5xl px-6 py-16">
            <h2 id="onde-se-perde" className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
              Onde a licitação se perde, antes de a sessão começar
            </h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-[var(--muted)]">
              Nenhum desses três lugares aparece na ata. Por isso a empresa que perde por eles
              costuma achar que perdeu no preço.
            </p>
            <div className="mt-8 grid gap-5 sm:grid-cols-3">
              {ONDE_SE_PERDE.map((item) => (
                <div key={item.titulo} className="flex flex-col rounded-xl border bg-[var(--background)] p-6">
                  <h3 className="font-semibold">{item.titulo}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{item.texto}</p>
                  <p className="mt-auto border-t pt-4 text-sm font-medium italic">{item.pergunta}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        {/*
          ## De onde vêm as licitações, medido e não desenhado

          Responde à objeção silenciosa de quem chega na home: "licitação é
          coisa de empresa grande, para contrato federal". Não é, e a razão de
          a triagem começar pela região do cliente está neste número.

          ### Esta seção já foi um PNG, e o PNG era o defeito

          De 13/09 a 19/09/2026 aqui morava um infográfico gerado uma vez. Ele
          era honesto no dia em que nasceu, e a conferência feita naquele dia já
          mediu a deriva: no recorte de 17 a 22/08/2026 a arte dizia 13.397
          editais e a recontagem contra o banco dava 13.408, porque o PNCP
          publica com data retroativa e segue enchendo a semana depois que ela
          acaba.

          Onze editais não enganam ninguém. O problema é a direção: a diferença
          só cresce, e número dentro de imagem é número escrito à mão que
          `numeros-da-coleta.test.ts` não consegue ler. A guarda proíbe contagem
          chumbada no JSX desta página exatamente para isso, e a arte passava por
          baixo dela em pixel.

          Agora o desenho é HTML e os números saem da coleta diária, pelo mesmo
          caminho do hero. Inclusive o "em cada 10" do título: se a distribuição
          andar, o título anda junto, sem ninguém lembrar de reescrevê-lo.

          ### Por que a seção inteira some quando não há contagem

          `distribuicaoPorEsfera()` devolve `null` num agregado anterior a
          20/09/2026, que é quando a coleta passou a escrever `esferas`. Melhor
          a seção não existir do que desenhar barra de zero: gráfico vazio
          parece afirmação sobre o mercado, e seria afirmação sobre a nossa
          coleta. Ver `lib/dominio/esferas.ts`.
        */}
        {esferas && (
          <section className="mx-auto max-w-5xl px-6 py-16">
            <h2 className="text-2xl font-semibold tracking-tight">
              {esferas.emCadaDez} em cada 10 editais saem de uma prefeitura
            </h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-[var(--muted)]">
              A maior parte das oportunidades não está no governo federal, está
              na cidade ao lado. É por isso que a triagem começa pela sua
              região: o volume que decide o seu mês é municipal.
            </p>

            <EsferasDaColeta dados={esferas} />
          </section>
        )}

        {/*
          ## Implicação e Necessidade: a conta feita pelo próprio visitante

          É o passo que o SPIN chama de mais importante, e por isso ele é
          interativo: a pessoa responde sobre a rotina dela e lê o custo na tela.
          O produto só aparece depois, como link. Ver `DiagnosticoDaRotina`.
        */}
        <section id="diagnostico" aria-labelledby="titulo-diagnostico" className="scroll-mt-8 border-t">
          <div className="mx-auto max-w-3xl px-6 py-16">
            <p className="text-sm font-semibold text-[var(--accent)]">Diagnóstico da rotina</p>
            <h2 id="titulo-diagnostico" className="mt-3 text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
              Faça a conta da sua rotina antes de olhar qualquer ferramenta
            </h2>
            <p className="mt-4 leading-relaxed text-[var(--muted)]">
              Quatro perguntas, menos de um minuto, sem cadastro. A conta acontece aqui, na sua tela.
            </p>
            <DiagnosticoDaRotina />
          </div>
        </section>

        {/*
          ## Antes e depois

          A mesma semana, contada duas vezes. A coluna da direita só promete o
          que o produto entrega hoje, e diz em que plano, como os pilares que
          ocupavam este lugar até 20/12/2026.
        */}
        <section aria-labelledby="antes-e-depois" className="border-t bg-[var(--surface)]">
          <div className="mx-auto max-w-5xl px-6 py-16">
            <h2 id="antes-e-depois" className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
              A mesma semana, de dois jeitos
            </h2>
            <div className="mt-8 overflow-hidden rounded-xl border">
              <div className="hidden grid-cols-[10rem_1fr_1fr] border-b bg-[var(--background)] text-sm font-semibold sm:grid">
                <p className="p-4" />
                <p className="p-4 text-[var(--muted)]">Como costuma ser</p>
                <p className="p-4 text-[var(--accent)]">Com uma rotina diária</p>
              </div>
              {ANTES_E_DEPOIS.map((linha) => (
                <div key={linha.momento} className="grid gap-2 border-b p-4 last:border-b-0 sm:grid-cols-[10rem_1fr_1fr] sm:gap-0 sm:p-0">
                  <p className="font-semibold sm:p-4">{linha.momento}</p>
                  <p className="text-sm leading-relaxed text-[var(--muted)] sm:p-4">
                    <span className="font-semibold sm:hidden">Como costuma ser: </span>
                    {linha.antes}
                  </p>
                  <p className="text-sm leading-relaxed sm:p-4">
                    <span className="font-semibold text-[var(--accent)] sm:hidden">Com uma rotina diária: </span>
                    {linha.depois}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/*
          ## A ponte: o produto, traduzido em ganho

          Cada item diz o que é, o que faz e o que muda na semana de quem
          assina (o método FAB). O texto de "o que é" repete o que os pilares
          já afirmavam, com os mesmos limites de plano.
        */}
        <section id="como-ajudamos" aria-labelledby="titulo-como-ajudamos" className="scroll-mt-8 border-t">
          <div className="mx-auto max-w-5xl px-6 py-16">
            <h2 id="titulo-como-ajudamos" className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
              O que fazemos, e o que isso muda na sua semana
            </h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-[var(--muted)]">
              Uma função só vale pelo que devolve a você. Por isso cada uma vem com a conta do que
              ela muda.
            </p>
            <div className="mt-8 grid gap-5 lg:grid-cols-3">
              {PONTE.map((item) => (
                <div key={item.titulo} className="rounded-xl border bg-[var(--surface)] p-6">
                  <h3 className="text-lg font-semibold">{item.titulo}</h3>
                  <dl className="mt-4 space-y-4 text-sm leading-relaxed">
                    <div>
                      <dt className="font-semibold text-[var(--muted)]">O que é</dt>
                      <dd className="mt-1">{item.e}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-[var(--muted)]">O que faz</dt>
                      <dd className="mt-1">{item.faz}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-[var(--accent)]">O que você ganha</dt>
                      <dd className="mt-1 font-medium">{item.ganho}</dd>
                    </div>
                  </dl>
                </div>
              ))}
            </div>
          </div>
        </section>

        <AmostraDoPainel />

        <DemonstracaoDoProduto />
        <section aria-labelledby="seu-momento" className="border-t">
          <div className="mx-auto max-w-5xl px-6 py-16">
            <h2 id="seu-momento" className="text-2xl font-semibold">Por onde você quer começar?</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-3">
              {[
                { titulo: "Nunca participei", texto: "Entenda os cadastros, os documentos e o caminho até a primeira disputa.", href: "/vender-para-o-governo/", botao: "Ver o guia para começar" },
                { titulo: "Minha empresa já participa", texto: "Experimente os alertas do seu ramo e organize a busca por oportunidades.", href: "/alerta-de-licitacao/", botao: "Conhecer o teste do Leve" },
                { titulo: "Atendo vários clientes", texto: "Compare os planos para acompanhar mais de uma empresa na mesma conta.", href: "/precos/#comparar-planos", botao: "Comparar planos para escritórios" },
              ].map((item) => (
                <div key={item.titulo} className="rounded-xl border bg-[var(--surface)] p-6">
                  <h3 className="font-semibold">{item.titulo}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{item.texto}</p>
                  <Link href={item.href} className="mt-5 inline-block text-sm font-medium underline underline-offset-4">{item.botao}</Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-6 py-16">
          <h2 className="text-2xl font-semibold tracking-tight">
            Guias para quem vende ao governo
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-[var(--muted)]">
            O domínio publica sobre licitações desde {SITE.foundingYear}.
            A operação atual começou em 2026, com novo autor e guias escritos
            do zero para a Lei 14.133/2021. Conheça os conteúdos disponíveis
            e a <Link href="/sobre/" className="underline underline-offset-4">história do site</Link>.
          </p>

          {/*
            O cartão, e a pista de que ali se clica, moram em
            `CartaoDeConteudo` — o mesmo componente que o índice do blog usa.
            O porquê de cada parte está escrito lá.

            `prefetch={false}` porque são nove hubs de conteúdo na mesma dobra:
            o padrão do Next pré-carrega o que entra na viewport, e aqui isso
            seria baixar nove páginas pesadas em toda visita à home.
          */}
          <div className="mt-8 grid gap-4 sm:grid-cols-3 sm:gap-6">
            {GUIAS_PUBLICADOS.map((guia) => (
              <CartaoDeConteudo
                key={guia.href}
                href={guia.href}
                titulo={guia.titulo}
                resumo={guia.resumo}
                chamada="Ler o guia"
                prefetch={false}
              />
            ))}
          </div>

          <p className="mt-8">
            <Link href="/blog/" className="underline underline-offset-4">
              Ver todos os guias
            </Link>
          </p>
        </section>

        {/*
          ## O custo de esperar, e só então o convite

          Aversão à perda com número que se confere: a contagem da coleta, que
          anda todo dia. O preço só aparece aqui, depois de a pessoa ter visto o
          problema, feito a conta e conhecido o produto. O teste vem primeiro
          porque é o passo que deixa ela conferir com os editais do próprio
          ramo antes de pagar.
        */}
        <section aria-labelledby="custo-de-esperar" className="border-t bg-[var(--surface)]">
          <div className="mx-auto max-w-3xl px-6 py-16">
            <h2 id="custo-de-esperar" className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
              Edital que encerra não volta
            </h2>
            <p className="mt-4 leading-relaxed">
              A coleta de {dataDeBrasilia(coleta.medidoEm)} encontrou{" "}
              {coleta.editais.toLocaleString("pt-BR")} editais {coleta.abrangencia}. Cada um deles
              já está contando prazo. Os que encerrarem antes de você saber vão para quem soube.
            </p>
            <p className="mt-4 leading-relaxed text-[var(--muted)]">
              Se o diagnóstico mostrou que a sua rotina está custando, confira com os editais do seu
              ramo antes de decidir. O teste de {DIAS_DE_TESTE} dias funciona no plano Leve: alertas
              e filtros, sem leitura do arquivo do edital. Não exige cartão e termina sem cobrança
              automática.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/alerta-de-licitacao/"
                className="inline-flex min-h-11 items-center rounded-md bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                Testar {DIAS_DE_TESTE} dias, sem cartão
              </Link>
              <Link
                href="/precos/"
                className="inline-flex min-h-11 items-center rounded-md border px-5 py-2.5 text-sm font-medium transition-colors hover:bg-[var(--background)]"
              >
                Ver planos e preços
              </Link>
            </div>

            {!pagamentoLigado() && (
              <p className="mt-5 text-sm leading-relaxed text-[var(--muted)]">
                O teste já está disponível por convite. As assinaturas pagas ainda não estão abertas.
              </p>
            )}
          </div>
        </section>
        {/*
          O livro entra depois do convite final e antes do autor, que é onde a
          pessoa já entendeu o que o produto faz e ainda não sabe o que leva
          junto.

          A ARTE, E O QUE ELA É

          Até 05/09 aqui vinha `workbook-do-licitante.webp`, uma composição de
          páginas reais do PDF. Trocada a pedido do dono pela mesma arte de
          produto que o site já usa em `/jornada/` e no bloco de oferta de
          todas as páginas públicas, para a home parar de ser a única com uma
          imagem diferente do resto.

          Esta é uma ilustração gerada, não uma foto e não um recorte do
          livro: o livro é digital e nunca teve capa dura. Os números que
          valem estão no texto ao lado, conferidos contra o `completo.html`
          por `numeros-do-livro.guarda.test.ts`.

          A PRIMEIRA VERSÃO DESTA ARTE MENTIA, E A GUARDA NÃO ALCANÇAVA

          A tarja anunciava uma folha de trabalho a mais do que o livro tem,
          e a arte esteve assim em `/jornada/` e no bloco de oferta de todas as
          páginas públicas. Nenhum teste pegou, porque a guarda lê o fonte e
          não enxerga pixel. Regerada em 05/09 com o número certo.

          (O número errado não vai escrito aqui de propósito: a guarda casa
          qualquer "N folhas de trabalho" no arquivo, comentário incluído, e
          está certa em não tentar adivinhar o que é código e o que é prosa.
          Foi ela mesma que reprovou a primeira versão deste comentário.)

          O que sobrou disso: o `alt` de cada uso desta imagem passou a
          declarar "7 folhas de trabalho" por escrito. Não é só descrição para
          quem usa leitor de tela — é o número da arte entrando no texto que a
          guarda confere, que é o mais perto de cobrir a imagem que dá para
          chegar sem ler pixel.
        */}
        <section className="border-t bg-[#030814]">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 lg:grid-cols-2 lg:gap-14 lg:py-20">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#D9B65F] uppercase">
                Incluído na assinatura
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl">
                Do primeiro cadastro ao contrato assinado, sem depender da sua
                memória
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-[#C7D0DE]">
                O <strong className="font-semibold text-white">Workbook do Licitante</strong>{" "}
                é o caminho inteiro em 126 páginas, escrito para quem nunca
                disputou e ainda serve a quem já disputa. Ele vai junto com a
                assinatura, sem custo à parte.
              </p>

              <ul className="mt-7 space-y-3 text-[#C7D0DE]">
                {LIVRO_ENTREGA.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D9B65F]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/precos/"
                  className="rounded-lg bg-[#D9B65F] px-5 py-3 font-semibold text-[#0C1B33]"
                >
                  Ver os planos
                </Link>
                {/*
                  A cor da borda vai em `style` porque `* { border-color }`, em
                  `globals.css`, fica fora de camada e vence qualquer classe
                  `border-[cor]` do Tailwind: com a classe, o contorno saía cinza.
                */}
                <Link
                  href="/jornada/"
                  style={{ borderColor: "#D9B65F" }}
                  className="rounded-lg border-2 px-5 py-[10px] font-semibold text-[#D9B65F] transition-colors hover:bg-[#D9B65F] hover:text-[#0C1B33]"
                >
                  Comprar só o Workbook, {OFERTA.precoEscrito}
                </Link>
              </div>
            </div>

            <Image
              src="/workbook-do-licitante-produto.webp"
              alt="O Workbook do Licitante: o livro em pé sobre uma mesa de madeira, ao lado de um celular que mostra a mesma capa. Na base da capa, três selos: 12 semanas guiadas, 7 folhas de trabalho e o glossário de 89 termos."
              width={1200}
              height={1200}
              sizes="(max-width: 1024px) 100vw, 560px"
              className="mx-auto h-auto w-full max-w-lg rounded-xl"
            />
          </div>
        </section>

        <section className="border-t">
          <div className="mx-auto max-w-5xl px-6 py-16">
            <AutorBio variante="home" />
          </div>
        </section>
      </main>

      {/*
        O rodapé próprio da home virou o global. Ele já dizia a ressalva
        jurídica, mas era o único do site: as outras 26 páginas públicas
        terminavam sem aviso legal, sem contato e sem saída.
      */}
      {/* Sem a oferta do Workbook: a home já tem a sua própria seção do Workbook, maior que este bloco. */}
      <RodapeSite oferta={false} />
    </div>
  );
}
