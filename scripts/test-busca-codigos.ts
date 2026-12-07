// Harness de verificação da busca (não vai para o site).
// Uso: node_modules/.bin/jiti scripts/test-busca-codigos.ts
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { norm, prepareQuery, scoreRow, SYNONYMS, PHRASE_SYNONYMS } from "../src/lib/busca-codigos";

const BASE = join(process.cwd(), "public/data/consulta-codigos");

type ServiceRow = [string, string, string, string, string, string, string, string];
type NcmRow = [string, string];

const services: { rows: ServiceRow[] } = JSON.parse(readFileSync(join(BASE, "services.json"), "utf-8"));
const ncm: { rows: NcmRow[] } = JSON.parse(readFileSync(join(BASE, "ncm.json"), "utf-8"));

function serviceSearch(query: string) {
  const plan = prepareQuery(query);
  const scored = services.rows
    .map((row) => ({
      row,
      score: scoreRow([row[0], row[2]], [row[1], row[3], row[5], row[7]].join(" "), plan),
    }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score);
  const groups = new Map<string, { lc: string; lcDesc: string; top: number; n: number }>();
  for (const { row, score } of scored) {
    const g = groups.get(row[0]);
    if (g) {
      g.top = Math.max(g.top, score);
      g.n += 1;
    } else {
      groups.set(row[0], { lc: row[0], lcDesc: row[1], top: score, n: 1 });
    }
  }
  return [...groups.values()].sort((a, b) => b.top - a.top).slice(0, 20);
}

function ncmSearch(query: string) {
  const plan = prepareQuery(query);
  return ncm.rows
    .map((row) => ({ row, score: scoreRow([row[0]], row[1], plan) }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 50);
}

// --- 1. Verificação dos sinônimos: todo termo/código precisa existir nos dados ---
let failures = 0;
const serviceText = services.rows.map((r) => norm([r[1], r[3]].join(" "))).join("\n");
const ncmText = ncm.rows.map((r) => norm(r[1])).join("\n");
const serviceCodes = new Set(services.rows.flatMap((r) => [r[0], r[2]]));
const ncmCodes = new Set(ncm.rows.map((r) => r[0]));

for (const [key, syn] of Object.entries(SYNONYMS)) {
  for (const word of syn.words ?? []) {
    const w = norm(word);
    const inServices = serviceText.includes(w);
    const inNcm = ncmText.includes(w);
    if (!inServices && !inNcm) {
      console.log(`SINONIMO SEM DADOS: "${key}" -> palavra "${w}" nao aparece em nenhuma descricao`);
      failures += 1;
    }
  }
  for (const code of syn.codes ?? []) {
    const digits = code.replace(/\D/g, "");
    const exists =
      [...serviceCodes].some((c) => c.replace(/\D/g, "").startsWith(digits)) ||
      [...ncmCodes].some((c) => c.replace(/\D/g, "").startsWith(digits));
    if (!exists) {
      console.log(`SINONIMO SEM DADOS: "${key}" -> codigo "${code}" nao existe na tabela`);
      failures += 1;
    }
  }
}
for (const [key, syn] of Object.entries(PHRASE_SYNONYMS)) {
  for (const word of syn.words ?? []) {
    const w = norm(word);
    if (!serviceText.includes(w) && !ncmText.includes(w)) {
      console.log(`SINONIMO DE FRASE SEM DADOS: "${key}" -> palavra "${w}" nao aparece em nenhuma descricao`);
      failures += 1;
    }
  }
  for (const code of syn.codes ?? []) {
    const digits = code.replace(/\D/g, "");
    const exists =
      [...serviceCodes].some((c) => c.replace(/\D/g, "").startsWith(digits)) ||
      [...ncmCodes].some((c) => c.replace(/\D/g, "").startsWith(digits));
    if (!exists) {
      console.log(`SINONIMO DE FRASE SEM DADOS: "${key}" -> codigo "${code}" nao existe na tabela`);
      failures += 1;
    }
  }
}
console.log(failures === 0 ? "Sinonimos: todos verificados." : `Sinonimos: ${failures} problema(s).`);

// --- 2. Consultas obrigatórias ---
const QUERIES: Array<{ tab: "servicos" | "produtos"; q: string }> = [
  { tab: "produtos", q: "Ncm refrigerante" },
  { tab: "produtos", q: "refrigerante" },
  { tab: "servicos", q: "cabeleireiro" },
  { tab: "servicos", q: "contabilidade" },
  { tab: "servicos", q: "software" },
  { tab: "servicos", q: "01.01" },
  { tab: "produtos", q: "8471" },
  { tab: "produtos", q: "celular" },
  { tab: "servicos", q: "suporte técnico" },
  { tab: "servicos", q: "consultoria" },
  { tab: "servicos", q: "chapeação" },
  { tab: "servicos", q: "chapeacao" },
  { tab: "servicos", q: "funilaria" },
  { tab: "servicos", q: "lanternagem" },
  { tab: "servicos", q: "pintura de veículos" },
  { tab: "servicos", q: "encanador" },
  { tab: "servicos", q: "eletricista" },
  { tab: "servicos", q: "pedreiro" },
  { tab: "servicos", q: "marceneiro" },
  { tab: "servicos", q: "mecânico" },
  { tab: "servicos", q: "dedetização" },
  { tab: "servicos", q: "limpeza" },
  { tab: "servicos", q: "segurança" },
  { tab: "servicos", q: "buffet" },
  { tab: "servicos", q: "fotografia" },
  { tab: "produtos", q: "notebook" },
  { tab: "produtos", q: "geladeira" },
  { tab: "produtos", q: "carro" },
  { tab: "produtos", q: "cerveja" },
  { tab: "produtos", q: "sofa" },
  { tab: "produtos", q: "talher" },
  { tab: "produtos", q: "camiseta" },
  { tab: "produtos", q: "joia" },
  { tab: "produtos", q: "celular" },
  { tab: "servicos", q: "banho e tosa" },
  { tab: "servicos", q: "código NBS contabilidade" },
  { tab: "produtos", q: "NCM notebook" },
];

let empty = 0;
for (const { tab, q } of QUERIES) {
  if (tab === "servicos") {
    const res = serviceSearch(q);
    const top = res.slice(0, 3).map((g) => `${g.lc} (score ${g.top})`).join(", ");
    console.log(`[${tab}] ${q}: ${res.length} grupos -> ${top || "NADA"}`);
    if (res.length === 0) empty += 1;
  } else {
    const res = ncmSearch(q);
    const top = res.slice(0, 3).map((r) => `${r.row[0]} (score ${r.score})`).join(", ");
    console.log(`[${tab}] ${q}: ${res.length} NCM -> ${top || "NADA"}`);
    if (res.length === 0) empty += 1;
  }
}
console.log(empty === 0 ? "Consultas: todas com resultado." : `Consultas: ${empty} sem resultado!`);
if (failures > 0 || empty > 0) process.exit(1);
