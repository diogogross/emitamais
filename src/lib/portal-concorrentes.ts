// Regra do Diogo (19/12/2026): nada de concorrência dentro do próprio site.
// Post/serviço de usuário que mencione ou promova outro emissor fiscal é
// bloqueado no painel e, se passar, cai em moderação (pending) no banco —
// ver docs/portal-migracao-bloqueio-concorrentes.sql (mesma lista lá).
export const MENSAGEM_CONCORRENTE =
  "Conteúdo não permitido. Não é permitido divulgar outros emissores fiscais no portal EmitaGo. Sua conta pode ser banida.";

const CONCORRENTES =
  /\b(conta\s?azul|bling(\s?erp)?|omie|iob|vhsys|emitte|enotas|nfe\.?io|tecnospeed|notanet|main[oô]|gest[aã]o\s?click|marketup|tiny\s?erp|olist|lexos|granatum|nibo)\b/i;

export function mencionaConcorrente(...textos: (string | undefined | null)[]): boolean {
  return CONCORRENTES.test(textos.filter(Boolean).join(" "));
}
