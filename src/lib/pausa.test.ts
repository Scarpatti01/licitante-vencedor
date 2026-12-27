import { describe, expect, it } from "vitest";

import { destinoNaPausa, PAUSADO } from "./pausa";

describe.runIf(PAUSADO)("site em pausa com o Workbook aberto", () => {
  it("deixa abertas a página do Workbook e a área de quem comprou", () => {
    expect(destinoNaPausa("/jornada", false)).toBeNull();
    expect(destinoNaPausa("/minha-jornada", true)).toBeNull();
    expect(destinoNaPausa("/minha-jornada/3", true)).toBeNull();
    expect(destinoNaPausa("/minha-jornada/exportar", true)).toBeNull();
  });

  it("deixa aberto o caminho de cadastro e entrada", () => {
    for (const rota of ["/criar-conta", "/entrar", "/confirmar", "/boas-vindas"]) {
      expect(destinoNaPausa(rota, false)).toBeNull();
    }
  });

  it("manda o visitante para a página do Workbook", () => {
    expect(destinoNaPausa("/", false)).toBe("/jornada/");
    expect(destinoNaPausa("/precos", false)).toBe("/jornada/");
    expect(destinoNaPausa("/licitacoes/sp/campinas", false)).toBe("/jornada/");
    expect(destinoNaPausa("/blog/qualquer-post", false)).toBe("/jornada/");
  });

  it("manda quem tem sessão para a área do Workbook, não para a venda", () => {
    expect(destinoNaPausa("/painel", true)).toBe("/minha-jornada/");
    expect(destinoNaPausa("/cadastrar-empresa", true)).toBe("/minha-jornada/");
    expect(destinoNaPausa("/", true)).toBe("/minha-jornada/");
  });

  it("não confunde prefixo com rota", () => {
    expect(destinoNaPausa("/jornadas-antigas", false)).toBe("/jornada/");
    expect(destinoNaPausa("/entrarx", false)).toBe("/jornada/");
  });
});
