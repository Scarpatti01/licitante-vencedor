import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { SEMANA_MEDIDA } from "./semana-medida";

/**
 * A home faz a conta do visitante com dois números de prazo. Eles só valem
 * enquanto o guia que os publicou disser a mesma coisa: se a medição for
 * refeita e o guia mudar, a home precisa mudar junto.
 */
const GUIA = readFileSync(
  join("src", "lib", "blog", "artigos", "quantas-licitacoes-sao-publicadas-por-dia.ts"),
  "utf8",
);

describe("os números de prazo da home batem com o guia que os publicou", () => {
  it("o guia existe no endereço citado", () => {
    const slug = SEMANA_MEDIDA.fonte.split("/").filter(Boolean).at(-1);
    expect(GUIA).toContain(`slug: "${slug}"`);
  });

  it("a fatia que encerra em menos de oito dias", () => {
    expect(GUIA).toContain(`${SEMANA_MEDIDA.percentualEmMenosDeOitoDias} do total) encerraram em menos de oito dias`);
  });

  it("a mediana entre publicação e encerramento", () => {
    expect(GUIA).toContain(`a mediana da semana foi de ${SEMANA_MEDIDA.medianaEmDias} dias`);
  });
});
