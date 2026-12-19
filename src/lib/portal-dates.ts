// Datas das matérias estáticas do portal ("18 Dec 2026", "18 Dez 2025").
// As matérias guardam só a data, sem hora — por isso o portal mostra a
// data real da atualização, sem inventar horário nem "ao vivo" falso.
const MONTHS: Record<string, number> = {
  jan: 0, janeiro: 0, feb: 1, fev: 1, fevereiro: 1, mar: 2, marco: 2, março: 2,
  apr: 3, abr: 3, abril: 3, may: 4, mai: 4, maio: 4, jun: 5, junho: 5,
  jul: 6, julho: 6, aug: 7, ago: 7, agosto: 7, sep: 8, set: 8, setembro: 8,
  oct: 9, out: 9, outubro: 9, nov: 10, novembro: 10, dec: 11, dez: 11, dezembro: 11,
};

export function parsePostDate(label: string): Date | null {
  const match = label.trim().match(/^(\d{1,2})\s+([\p{L}]+)\s+(\d{4})$/u);
  if (!match) return null;
  const month = MONTHS[match[2].toLocaleLowerCase("pt-BR")];
  if (month === undefined) return null;
  const date = new Date(Date.UTC(Number(match[3]), month, Number(match[1])));
  return Number.isNaN(date.getTime()) ? null : date;
}

export function postStamp(post: { date: string; updatedAt?: string }): number {
  return (parsePostDate(post.updatedAt ?? post.date) ?? parsePostDate(post.date))?.getTime() ?? 0;
}

const dateFmt = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit", month: "short", year: "numeric", timeZone: "UTC",
});
const shortFmt = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit", month: "2-digit", timeZone: "UTC",
});

export function formatPostDate(label: string): string {
  const date = parsePostDate(label);
  return date ? dateFmt.format(date).replace(".", "") : label;
}

export function formatPostDateShort(label: string): string {
  const date = parsePostDate(label);
  return date ? shortFmt.format(date) : label;
}
