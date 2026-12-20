"use client";

import { useState } from "react";
import Link from "next/link";
import { SEMANA_MEDIDA, SEMANAS_DE_TRABALHO_NO_ANO } from "@/lib/dominio/semana-medida";

/**
 * O diagnóstico da home: quatro perguntas na ordem do SPIN.
 *
 * Situação (como você fica sabendo), Problema (o que já aconteceu), Implicação
 * (quanto isso custa em horas e em contrato) e Necessidade (o que você faria
 * com isso resolvido). O produto só aparece depois da quarta resposta, e só
 * como um link para a seção que o explica.
 *
 * ## Nada sai da tela
 *
 * A conta é feita aqui, no navegador. Não há envio, não há cadastro e não há
 * evento de análise com as respostas: é uma ferramenta de reflexão, e pedir
 * e-mail no meio dela a transformaria em formulário de captura.
 *
 * ## Toda frase com número tem lastro
 *
 * Os percentuais de prazo vêm de `SEMANA_MEDIDA`, que a guarda confere contra o
 * guia publicado. As horas por ano são a conta do próprio visitante, com
 * `SEMANAS_DE_TRABALHO_NO_ANO` declarado na tela.
 */

type Rotina = "diario" | "semanal" | "quando-sobra" | "indicacao";
type Problema = "tarde" | "documento" | "exigencia" | "leitura";

const ROTINAS: { valor: Rotina; texto: string }[] = [
  { valor: "diario", texto: "Alguém confere os portais todo dia útil" },
  { valor: "semanal", texto: "Alguém confere uma vez por semana" },
  { valor: "quando-sobra", texto: "Confiro quando sobra tempo" },
  { valor: "indicacao", texto: "Fico sabendo por indicação, grupo ou contador" },
];

const PROBLEMAS: { valor: Problema; texto: string; consequencia: string }[] = [
  {
    valor: "tarde",
    texto: "Achei um edital do meu ramo quando o prazo já tinha passado",
    consequencia:
      "Edital visto tarde não é disputa perdida. É disputa que nunca existiu, e o contrato foi para quem viu antes.",
  },
  {
    valor: "documento",
    texto: "Fui inabilitado, ou quase, por certidão vencida ou documento faltando",
    consequencia:
      "Inabilitação por papel é a derrota mais cara que existe: o seu preço podia ser o melhor da sessão.",
  },
  {
    valor: "exigencia",
    texto: "Desisti de um edital porque não entendi o que ele pedia",
    consequencia:
      "Cada edital abandonado por dúvida é um concorrente a menos para os outros. E uma chance a menos para você.",
  },
  {
    valor: "leitura",
    texto: "Li um edital inteiro para descobrir no fim que ele não servia",
    consequencia:
      "Ler para descartar é o trabalho que mais consome e menos rende. Ele come as horas que iriam para a proposta.",
  },
];

const NECESSIDADES = [
  "Montaria mais propostas",
  "Cuidaria melhor das propostas que já faço",
  "Voltaria para a operação da empresa",
];

function emReais(valor: number): string {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
}

function fraseDaRotina(rotina: Rotina): string {
  switch (rotina) {
    case "diario":
      return "Você já faz a parte mais difícil, que é olhar todo dia. O custo da sua rotina está nas horas, e nelas está a conta abaixo.";
    case "semanal":
      return `Na semana que medimos, ${SEMANA_MEDIDA.percentualEmMenosDeOitoDias} dos editais encerraram em menos de oito dias. Olhando uma vez por semana, essa fatia passa antes de chegar à sua mesa, por mais preparada que a empresa esteja.`;
    case "quando-sobra":
    case "indicacao":
      return `Na semana que medimos, metade dos editais encerrou em até ${SEMANA_MEDIDA.medianaEmDias} dias. Sem uma rotina fixa, boa parte do que é do seu ramo encerra antes de você saber que existiu.`;
  }
}

const caixa = "rounded-xl border bg-[var(--surface)] p-5 sm:p-6";
const legenda = "text-base font-semibold";
const etiqueta = "text-xs font-semibold tracking-wide text-[var(--accent)] uppercase";
const opcao =
  "flex min-h-11 cursor-pointer items-start gap-3 rounded-lg border bg-[var(--background)] px-4 py-3 text-sm leading-relaxed has-[:checked]:border-[var(--accent)]";

export function DiagnosticoDaRotina() {
  const [rotina, setRotina] = useState<Rotina | null>(null);
  const [problemas, setProblemas] = useState<Problema[]>([]);
  const [nenhum, setNenhum] = useState(false);
  const [horas, setHoras] = useState(4);
  const [valorDoContrato, setValorDoContrato] = useState("");
  const [necessidade, setNecessidade] = useState<string | null>(null);

  const respondeuProblemas = problemas.length > 0 || nenhum;
  const horasNoAno = horas * SEMANAS_DE_TRABALHO_NO_ANO;
  const valor = Number(valorDoContrato.replace(/\D/g, ""));

  function alternarProblema(valor: Problema) {
    setNenhum(false);
    setProblemas((atuais) =>
      atuais.includes(valor) ? atuais.filter((p) => p !== valor) : [...atuais, valor],
    );
  }

  return (
    <div className="mt-8 grid gap-5">
      <fieldset className={caixa}>
        <p className={etiqueta}>1 de 4 · A sua situação</p>
        <legend className="sr-only">Como a sua empresa fica sabendo de uma licitação hoje?</legend>
        <p aria-hidden className={`mt-2 ${legenda}`}>
          Como a sua empresa fica sabendo de uma licitação hoje?
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {ROTINAS.map((item) => (
            <label key={item.valor} className={opcao}>
              <input
                type="radio"
                name="rotina"
                value={item.valor}
                checked={rotina === item.valor}
                onChange={() => setRotina(item.valor)}
                className="mt-1 accent-[var(--accent)]"
              />
              <span>{item.texto}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {rotina && (
        <fieldset className={caixa}>
          <p className={etiqueta}>2 de 4 · O que já aconteceu</p>
          <legend className="sr-only">Alguma destas já aconteceu com você?</legend>
          <p aria-hidden className={`mt-2 ${legenda}`}>Alguma destas já aconteceu com você?</p>
          <div className="mt-4 grid gap-3">
            {PROBLEMAS.map((item) => (
              <label key={item.valor} className={opcao}>
                <input
                  type="checkbox"
                  checked={problemas.includes(item.valor)}
                  onChange={() => alternarProblema(item.valor)}
                  className="mt-1 accent-[var(--accent)]"
                />
                <span>{item.texto}</span>
              </label>
            ))}
            <label className={opcao}>
              <input
                type="checkbox"
                checked={nenhum}
                onChange={() => {
                  setNenhum(!nenhum);
                  setProblemas([]);
                }}
                className="mt-1 accent-[var(--accent)]"
              />
              <span>Nenhuma delas</span>
            </label>
          </div>
        </fieldset>
      )}

      {rotina && respondeuProblemas && (
        <fieldset className={caixa}>
          <p className={etiqueta}>3 de 4 · Quanto isso custa</p>
          <legend className="sr-only">Quanto a sua rotina atual custa</legend>

          <label htmlFor="horas" className={`mt-2 block ${legenda}`}>
            Quantas horas por semana alguém da empresa gasta procurando e lendo edital?
          </label>
          <div className="mt-4 flex items-center gap-4">
            <input
              id="horas"
              type="range"
              min={0}
              max={20}
              step={1}
              value={horas}
              onChange={(e) => setHoras(Number(e.target.value))}
              className="w-full accent-[var(--accent)]"
            />
            <output htmlFor="horas" className="w-24 shrink-0 text-right font-semibold tabular-nums">
              {horas} {horas === 1 ? "hora" : "horas"}
            </output>
          </div>

          <label htmlFor="valor-do-contrato" className={`mt-6 block ${legenda}`}>
            Quanto vale, em média, um contrato que a sua empresa disputaria?
          </label>
          <p className="mt-1 text-sm text-[var(--muted)]">Opcional. Um valor aproximado já serve.</p>
          <div className="mt-3 flex max-w-xs items-center rounded-lg border bg-[var(--background)] px-3">
            <span aria-hidden className="text-sm text-[var(--muted)]">R$</span>
            <input
              id="valor-do-contrato"
              inputMode="numeric"
              autoComplete="off"
              placeholder="50.000"
              value={valor ? valor.toLocaleString("pt-BR") : valorDoContrato}
              onChange={(e) => setValorDoContrato(e.target.value)}
              className="min-h-11 w-full bg-transparent px-2 outline-none"
            />
          </div>

          <div aria-live="polite" className="mt-6 space-y-4 rounded-lg border-l-4 border-[var(--accent)] bg-[var(--background)] p-4 leading-relaxed">
            <p>{fraseDaRotina(rotina)}</p>
            <p>
              <strong>{horasNoAno.toLocaleString("pt-BR")} horas por ano</strong> vão para procurar e
              ler edital, contando {SEMANAS_DE_TRABALHO_NO_ANO} semanas de trabalho. São{" "}
              {Math.round(horasNoAno / 40).toLocaleString("pt-BR")} semanas inteiras de 40 horas.
            </p>
            {PROBLEMAS.filter((p) => problemas.includes(p.valor)).map((p) => (
              <p key={p.valor}>{p.consequencia}</p>
            ))}
            {valor > 0 && (
              <p>
                Se <strong>um único contrato de {emReais(valor)}</strong> escapar por qualquer um desses
                motivos, essa é a conta. Ela não aparece no extrato, porque dinheiro que não entrou não
                deixa rastro.
              </p>
            )}
            <p className="text-xs text-[var(--muted)]">
              Prazos medidos na coleta própria do PNCP, semana de {SEMANA_MEDIDA.periodo}.{" "}
              <Link href={SEMANA_MEDIDA.fonte} className="underline underline-offset-4">
                Ver a medição
              </Link>
              . Nada do que você respondeu sai desta tela.
            </p>
          </div>
        </fieldset>
      )}

      {rotina && respondeuProblemas && (
        <fieldset className={caixa}>
          <p className={etiqueta}>4 de 4 · Se estivesse resolvido</p>
          <legend className="sr-only">O que você faria com o tempo de volta?</legend>
          <p aria-hidden className={`mt-2 ${legenda}`}>
            Se amanhã cedo chegasse no seu e-mail só o que é do seu ramo, com prazo e valor, o que você
            faria com {horas === 0 ? "o tempo de volta" : `as ${horas} ${horas === 1 ? "hora" : "horas"} da semana`}?
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {NECESSIDADES.map((texto) => (
              <label key={texto} className={opcao}>
                <input
                  type="radio"
                  name="necessidade"
                  value={texto}
                  checked={necessidade === texto}
                  onChange={() => setNecessidade(texto)}
                  className="mt-1 accent-[var(--accent)]"
                />
                <span>{texto}</span>
              </label>
            ))}
          </div>

          {necessidade && (
            <div aria-live="polite" className="mt-6 leading-relaxed">
              <p>
                Guarde essa resposta. Ela é o critério certo para julgar qualquer ferramenta de
                licitação, inclusive a nossa: se não devolver esse tempo, não vale o que custa.
              </p>
              <p className="mt-4">
                <Link href="#como-ajudamos" className="font-medium underline underline-offset-4">
                  Ver como a nossa rotina resolve cada ponto
                </Link>
              </p>
            </div>
          )}
        </fieldset>
      )}
    </div>
  );
}
