import { describe, expect, it } from "vitest";

import { ARTIGOS_PUBLICADOS } from "./blog";
import { blocoDoServico } from "./blog/tipos";
import { destinoNaPausa, linkAberto, PAUSADO } from "./pausa";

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
    expect(destinoNaPausa("/editais-abertos", false)).toBe("/jornada/");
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

describe.runIf(PAUSADO)("blog aberto na pausa, sem o produto para empresas", () => {
  it("deixa aberto o índice e cada artigo", () => {
    expect(destinoNaPausa("/blog", false)).toBeNull();
    expect(destinoNaPausa("/blog/sicaf-cadastro-gratuito", false)).toBeNull();
    expect(destinoNaPausa("/blog/sicaf-cadastro-gratuito", true)).toBeNull();
  });

  it("fecha o link interno para página parada e abre o resto", () => {
    expect(linkAberto("/precos/")).toBe(false);
    expect(linkAberto("/habilitacao/#documentos")).toBe(false);
    expect(linkAberto("/editais-abertos/?uf=SP")).toBe(false);
    expect(linkAberto("/blog/")).toBe(true);
    expect(linkAberto("/jornada/")).toBe(true);
    expect(linkAberto("https://www.pncp.gov.br/")).toBe(true);
    expect(linkAberto("#perguntas")).toBe(true);
    expect(linkAberto("mailto:contato@exemplo.com")).toBe(true);
  });

  // A guarda que importa: o que sobra visível em cada artigo publicado não
  // oferece o produto parado. Um artigo novo que venda a assinatura sem marcar
  // o parágrafo com `servico` reprova aqui.
  it("nenhum artigo publicado mostra oferta do produto para empresas", () => {
    // "14 dias" sozinho não serve: é também a mediana de prazo dos editais.
    const oferta =
      /(testar|experimentar) por 14 dias|sem cartão|\/precos\/|planos do Licitante Vencedor|O Licitante Vencedor (varre|manda|envia)/;
    for (const artigo of ARTIGOS_PUBLICADOS) {
      const visiveis = artigo.corpo.filter((b) => !blocoDoServico(b));
      const texto = JSON.stringify([visiveis, artigo.faq]);
      expect(texto, artigo.slug).not.toMatch(oferta);
    }
  });
});
