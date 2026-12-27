/**
 * O site em pausa, com o Workbook aberto.
 *
 * Decisão do dono em 27/12/2026: o produto para empresas está parado porque
 * ele não tem CNPJ para emitir nota fiscal às contratantes. O Workbook (a
 * Jornada de 12 Semanas, vendido pela Hotmart) continua à venda, e quem
 * comprou continua usando. O porquê completo está no `AGENTS.md`, na seção
 * "PROJETO PAUSADO".
 *
 * Com `PAUSADO` ligado, o `proxy.ts` deixa passar só as rotas abaixo. Todo o
 * resto vai para a página do Workbook (visitante) ou para a área de quem
 * comprou (com sessão). O redirecionamento é 307, temporário de propósito:
 * a pausa tem volta, e um 301 ensinaria o Google a esquecer as páginas.
 *
 * `/api` não passa pelo proxy (ver o `matcher`), então o aviso de venda da
 * Hotmart em `/api/hotmart/webhook/` segue chegando sem depender desta lista.
 *
 * Para religar o site inteiro, `PAUSADO = false`. A lista pode ficar.
 */
export const PAUSADO = true;

export const ROTAS_ABERTAS_NA_PAUSA = [
  // O Workbook: a página de venda e a área de quem comprou.
  "/jornada",
  "/minha-jornada",
  // O blog e os artigos, liberados pelo dono em 27/12/2026, sem nada que leve
  // ao produto para empresas (ver `linkAberto` e quem o usa).
  "/blog",
  // O caminho até a área: criar conta, entrar, confirmar o e-mail.
  "/criar-conta",
  "/entrar",
  "/confirmar",
  "/boas-vindas",
  // O que a página de venda e o cadastro citam, e o que a lei pede aberto.
  "/sobre",
  "/termos",
  "/privacidade",
  "/aviso-legal",
  "/descadastrar",
  // A tela sem internet do app instalado, que aponta para a jornada.
  "/sem-conexao",
  // O painel do dono, atrás de login.
  "/administracao",
  // Arquivos que o Next gera sem extensão e o matcher não exclui.
  "/manifest.webmanifest",
  "/opengraph-image",
] as const;

export const DESTINO_DO_VISITANTE = "/jornada/";
export const DESTINO_DE_QUEM_TEM_SESSAO = "/minha-jornada/";

/**
 * Se um link do site leva a uma página que está aberta agora.
 *
 * Endereço externo, âncora e e-mail estão sempre abertos. Serve para o texto
 * dos artigos, o cabeçalho e o rodapé não apontarem para uma página que
 * devolveria o leitor ao Workbook sem explicação.
 */
export function linkAberto(destino: string): boolean {
  if (!PAUSADO) return true;
  if (!destino.startsWith("/") || destino.startsWith("//")) return true;
  const caminho = destino.split(/[?#]/)[0];
  return destinoNaPausa(caminho, false) === null;
}

/**
 * Para onde mandar quem pediu `caminho`, ou `null` se a rota está aberta.
 * `caminho` chega sem a barra final, como o proxy o calcula.
 */
export function destinoNaPausa(caminho: string, autenticado: boolean): string | null {
  if (!PAUSADO) return null;

  const limpo = caminho.replace(/\/+$/, "") || "/";
  const aberta = ROTAS_ABERTAS_NA_PAUSA.some(
    (p) => limpo === p || limpo.startsWith(`${p}/`),
  );
  if (aberta) return null;

  return autenticado ? DESTINO_DE_QUEM_TEM_SESSAO : DESTINO_DO_VISITANTE;
}
