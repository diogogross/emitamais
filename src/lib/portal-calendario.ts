// Calendário fiscal do portal + lembrete .ics gerado 100% no navegador.
// Sem banco, sem rede: o arquivo é montado localmente e baixado pelo
// visitante para importar no Google Agenda, Outlook ou Apple Calendar.

export type Vencimento = { day: number; name: string; desc: string };

export const VENCIMENTOS_FISCAIS: Vencimento[] = [
  { day: 15, name: "DCTFWeb e eSocial (folha)", desc: "Entrega da folha e confissão dos débitos do mês anterior" },
  { day: 20, name: "DAS do MEI e do Simples", desc: "Vencimento da guia mensal do MEI e das empresas do Simples" },
  { day: 20, name: "FGTS Digital", desc: "Recolhimento mensal do FGTS dos empregados" },
  { day: 25, name: "PIS/Cofins (regime geral)", desc: "Apuração mensal fora do Simples — confira o seu regime" },
];

export function proximaData(day: number, from = new Date()): Date {
  const hoje = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  const d = new Date(from.getFullYear(), from.getMonth(), day);
  if (d < hoje) d.setMonth(d.getMonth() + 1);
  return d;
}

function icsDate(d: Date): string {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}`;
}
function escapeIcs(text: string): string {
  return text.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
}

/**
 * Gera o .ics com os próximos 12 meses de cada vencimento (evento de dia
 * inteiro, com lembrete 1 dia antes às 9h). Se o vencimento cair em fim de
 * semana/feriado, a descrição manda antecipar — não inventamos feriado.
 */
export function gerarIcsCalendarioFiscal(from = new Date()): string {
  const stamp = `${icsDate(from)}T${String(from.getHours()).padStart(2, "0")}${String(from.getMinutes()).padStart(2, "0")}00`;
  const linhas: string[] = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//EmitaGo//Calendario Fiscal//PT-BR",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "X-WR-CALNAME:Calendário fiscal EmitaGo",
  ];
  for (const v of VENCIMENTOS_FISCAIS) {
    for (let i = 0; i < 12; i++) {
      const base = new Date(from.getFullYear(), from.getMonth() + i, v.day);
      if (base < new Date(from.getFullYear(), from.getMonth(), from.getDate())) continue;
      const fim = new Date(base.getFullYear(), base.getMonth(), base.getDate() + 1);
      linhas.push(
        "BEGIN:VEVENT",
        `UID:emitago-${v.day}-${v.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${icsDate(base)}@emitago.com.br`,
        `DTSTAMP:${stamp}`,
        `DTSTART;VALUE=DATE:${icsDate(base)}`,
        `DTEND;VALUE=DATE:${icsDate(fim)}`,
        `SUMMARY:${escapeIcs(`Vencimento fiscal: ${v.name}`)}`,
        `DESCRIPTION:${escapeIcs(`${v.desc}. Se cair em fim de semana ou feriado, antecipe para o dia útil anterior e confira a agenda oficial da Receita. Lembrete do portal EmitaGo: https://www.emitago.com.br/blog`)}`,
        "BEGIN:VALARM",
        "TRIGGER:-PT15H",
        "ACTION:DISPLAY",
        `DESCRIPTION:${escapeIcs(`Amanhã vence: ${v.name}`)}`,
        "END:VALARM",
        "END:VEVENT",
      );
    }
  }
  linhas.push("END:VCALENDAR");
  return linhas.join("\r\n") + "\r\n";
}

export function baixarIcsCalendarioFiscal(): void {
  const blob = new Blob([gerarIcsCalendarioFiscal()], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "calendario-fiscal-emitago.ics";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
