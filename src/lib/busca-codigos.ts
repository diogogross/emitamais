// ---------------------------------------------------------------------------
// Busca de códigos fiscais — lógica de busca da ferramenta
// "Consulta de códigos fiscais" (/ferramentas/consulta-codigos).
//
// Problema que esta lógica resolve: as descrições oficiais (NBS, NCM, LC 116)
// usam vocabulário formal que o usuário nunca digita — "refrigerante" não
// aparece na descrição do NCM 2202.10.00, "celular" não aparece na do
// 8517.13.00, "notebook" não aparece em nenhuma descrição de NCM e
// "chapeação" não existe na LC 116 (o termo oficial é "funilaria e
// lanternagem", item 14.12). Por isso a busca tem 3 camadas:
//
// 1. Stopwords: palavras como "ncm", "nbs", "código", "de", "do" são
//    ignoradas — o usuário digita "Ncm refrigerante" e quer "refrigerante".
// 2. Sinônimos: termos do dia a dia mapeados para os termos oficiais (ou
//    para o código) — SEMPRE apontando para códigos reais já presentes nos
//    dados. Nenhum código é inventado aqui.
// 3. Relevância (OR com ranking): basta UM grupo de termos bater para o
//    resultado aparecer, mas quem bate em mais termos e no código exato
//    aparece primeiro. Código exato > prefixo do código > palavra exata >
//    substring/prefixo de palavra.
// ---------------------------------------------------------------------------

export function norm(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

export function digitsOnly(value: string): string {
  return value.replace(/\D/g, "");
}

function stripLeadingZeros(digits: string): string {
  return digits.replace(/^0+/, "") || "0";
}

// Palavras que não ajudam a busca (meta-palavras que o usuário digita junto
// com o termo, artigos, preposições e conectivos). Todas já normalizadas.
const STOPWORDS = new Set([
  "ncm",
  "nbs",
  "codigo",
  "codigos",
  "cod",
  "de",
  "do",
  "da",
  "dos",
  "das",
  "para",
  "por",
  "com",
  "em",
  "no",
  "na",
  "nos",
  "nas",
  "ao",
  "aos",
  "pelo",
  "pela",
  "pelos",
  "pelas",
  "o",
  "a",
  "os",
  "as",
  "e",
  "ou",
  "um",
  "uma",
  "uns",
  "umas",
  "qual",
  "quais",
  "que",
  "meu",
  "minha",
  "seu",
  "sua",
  "fiscal",
  "nota",
  "nf",
  "nfe",
  "nfse",
  "cte",
  "tributario",
  "tributaria",
  "imposto",
  "buscar",
  "busca",
  "consulta",
  "consultar",
  "emitir",
  "quero",
  "saber",
  "ar",
]);

interface Synonym {
  /** Termos oficiais (já normalizados) para buscar junto com o termo popular. */
  words?: string[];
  /** Prefixos/códigos oficiais (com pontos, como na tabela) para priorizar. */
  codes?: string[];
}

// Termo popular (chave já normalizada) -> termos/códigos oficiais.
// Cada entrada foi conferida contra os JSONs reais (services.json / ncm.json):
// todo `words` aparece em ao menos uma descrição e todo `codes` existe na
// tabela. Sinônimos só apontam para códigos reais — nenhum é inventado.
export const SYNONYMS: Record<string, Synonym> = {
  // ---- Serviços: o termo do dia a dia -> termo oficial da LC 116 / NBS ----
  chapeacao: { words: ["funilaria", "lanternagem", "manutencao", "reparacao", "veiculos"] },
  funilaria: { words: ["lanternagem"] },
  mecanico: { words: ["manutencao", "reparacao", "veiculos", "conserto"] },
  encanador: { words: ["hidraulica", "instalacoes"] },
  eletricista: { words: ["eletrica", "instalacoes"] },
  pedreiro: { words: ["construcao", "edificacoes"] },
  marceneiro: { words: ["moveis"] },
  buffet: { words: ["bufe", "festas"] },
  motoboy: { words: ["transporte", "entrega"] },
  frete: { words: ["transporte"] },
  sapateiro: { words: ["calcado", "conserto", "restauracao"] },
  relojoeiro: { words: ["conserto", "reparacao", "manutencao"] },
  tosa: { words: ["veterinario", "animais"] },
  barbeiro: { words: ["barbearia"] },
  advogado: { words: ["advocacia"] },
  contador: { words: ["contabilidade"] },
  consultor: { words: ["consultoria"] },
  engenheiro: { words: ["engenharia"] },
  arquiteto: { words: ["arquitetura"] },
  pintor: { words: ["pintura"] },
  serralheiro: { words: ["serralheria"] },
  vidraceiro: { words: ["vidracaria"] },
  jardineiro: { words: ["jardinagem", "paisagismo"] },
  faxineiro: { words: ["limpeza"] },
  vigia: { words: ["vigilancia"] },
  fotografo: { words: ["fotografia"] },
  motorista: { words: ["transporte"] },
  caminhoneiro: { words: ["transporte"] },
  professor: { words: ["ensino", "treinamento"] },
  diarista: { words: ["limpeza"] },
  cozinheiro: { words: ["alimentacao"] },
  corretor: { words: ["corretagem", "intermediacao"] },
  agencia: { words: ["turismo", "agenciamento"] },
  dentista: { words: ["odontologia"] },
  medico: { words: ["medicina"] },
  psicologo: { words: ["psicologia"] },
  fisioterapeuta: { words: ["fisioterapia"] },
  nutricionista: { words: ["nutricao"] },

  // ---- Produtos: o termo do dia a dia -> termo oficial do NCM / código ----
  refrigerante: { words: ["aguas", "gaseificadas"], codes: ["2202.10.00"] },
  agua: { words: ["aguas", "minerais"], codes: ["2201"] },
  whisky: { codes: ["2208.30"] },
  celular: { words: ["telefones", "inteligentes", "smartphones"], codes: ["8517.13.00"] },
  smartphone: { words: ["telefones", "inteligentes"], codes: ["8517.13.00"] },
  notebook: { codes: ["8471.30.12", "8471.30.11"] },
  tablet: { codes: ["8471.30"] },
  computador: { words: ["maquinas", "processamento", "dados"], codes: ["8471"] },
  drone: { words: ["aereos", "tripulados"], codes: ["8806"] },
  geladeira: { words: ["refrigeradores"], codes: ["8418.10.00"] },
  fogao: { words: ["fogoes"], codes: ["8516.60.00"] },
  microondas: { words: ["micro-ondas"], codes: ["8516.50.00"] },
  sofa: { words: ["assentos"], codes: ["9401.41", "9401.49"] },
  colchao: { codes: ["9404.21"] },
  talher: { codes: ["8215"] },
  remedio: { words: ["medicamentos"] },
  medicamento: { words: ["medicamentos"] },
  camiseta: { codes: ["6109"] },
  joia: { codes: ["7113"] },
  carro: { words: ["automoveis"], codes: ["8703"] },
  sapato: { words: ["calcado"], codes: ["6403"] },
  feijao: { words: ["feijoes"] },
  frango: { words: ["aves", "galinha"] },
  shampoo: { words: ["xampu"] },
  roupa: { words: ["vestuario"] },
  fones: { words: ["auscultadores"] },
  monitor: { codes: ["8528.52"] },
};

export interface TokenGroup {
  /** Termos (o digitado + sinônimos) — basta um bater. */
  words: string[];
  /** Dígitos de códigos (o digitado + códigos dos sinônimos). */
  codes: string[];
}

// Sinônimos de frase inteira (chave = termos da busca, já normalizados e sem
// stopwords, separados por espaço). Ex.: "pintura de veículos" não tem
// nenhuma linha com as duas palavras juntas — a frase aponta para o serviço
// de funilaria/lanternagem, que é quem faz esse serviço.
export const PHRASE_SYNONYMS: Record<string, Synonym> = {
  "pintura veiculos": { words: ["funilaria", "lanternagem"] },
  "pintura veiculo": { words: ["funilaria", "lanternagem"] },
  "banho tosa": { words: ["veterinario", "animais"] },
};

export interface QueryPlan {
  groups: TokenGroup[];
  /** Dígitos do primeiro código digitado, se houver (ex: "01.01" -> "0101"). */
  codeDigits: string | null;
}

export function prepareQuery(rawQuery: string): QueryPlan {
  const tokens = norm(rawQuery)
    .split(/[^a-z0-9.]+/)
    .map((t) => t.replace(/^\.+|\.+$/g, ""))
    .filter((t) => t.length > 0 && !STOPWORDS.has(t) && !(t.length === 1 && !/\d/.test(t)));

  const groups: TokenGroup[] = [];
  let codeDigits: string | null = null;

  for (const token of tokens) {
    const syn = SYNONYMS[token];
    const words = [token, ...(syn?.words ?? []).flatMap((w) => norm(w).split(/[^a-z0-9]+/).filter(Boolean))];
    const codes: string[] = [];
    const tokenDigits = digitsOnly(token);
    if (tokenDigits.length >= 2) {
      codes.push(tokenDigits);
      if (!codeDigits) codeDigits = tokenDigits;
    }
    for (const code of syn?.codes ?? []) codes.push(digitsOnly(code));
    groups.push({ words: [...new Set(words)], codes: [...new Set(codes)] });
  }

  // Sinônimo de frase inteira (ex.: "pintura de veículos" -> funilaria).
  const phraseKey = tokens.join(" ");
  const phraseSyn = PHRASE_SYNONYMS[phraseKey];
  if (phraseSyn) {
    const words = (phraseSyn.words ?? []).flatMap((w) => norm(w).split(/[^a-z0-9]+/).filter(Boolean));
    const codes = (phraseSyn.codes ?? []).map(digitsOnly);
    groups.push({ words: [...new Set(words)], codes: [...new Set(codes)] });
  }

  return { groups, codeDigits };
}

function wordScore(hayWords: string[], word: string): number {
  if (hayWords.includes(word)) return 4;
  if (word.length >= 3) {
    for (const hay of hayWords) {
      if (hay.includes(word)) return 3;
    }
  }
  return 0;
}

function codeScore(codeDigits: string, queryDigits: string): number {
  if (!queryDigits || !codeDigits) return 0;
  // Código exato (tolerando zeros à esquerda: "1.01" acha "01.01").
  if (stripLeadingZeros(codeDigits) === stripLeadingZeros(queryDigits)) return 50;
  // Prefixo do código ("8471" acha "8471.30.12").
  if (codeDigits.startsWith(queryDigits)) return 30;
  // Contido no código, só para códigos com 4+ dígitos (evita ruído).
  if (queryDigits.length >= 4 && codeDigits.includes(queryDigits)) return 10;
  return 0;
}

/**
 * Pontua uma linha contra a busca. `codes` são só os campos de código
 * (LC + NBS, ou NCM) — nunca os dígitos de cIndOp/cClassTrib, que antes
 * faziam "01.01" devolver centenas de grupos. `text` é o texto pesquisável
 * (descrições e demais campos). Retorna 0 quando não há relação.
 */
export function scoreRow(codes: string[], text: string, plan: QueryPlan): number {
  if (plan.groups.length === 0) return 0;
  const hayWords = norm(text)
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
  const codeDigitsList = codes.map(digitsOnly);

  let total = 0;
  let matchedGroups = 0;

  for (const group of plan.groups) {
    let wordPart = 0;
    for (const word of group.words) {
      wordPart += wordScore(hayWords, word);
    }
    wordPart = Math.min(wordPart, 20);

    let codePart = 0;
    for (const queryDigits of group.codes) {
      for (const codeDigits of codeDigitsList) {
        codePart = Math.max(codePart, codeScore(codeDigits, queryDigits));
      }
    }

    const groupScore = wordPart + codePart;
    if (groupScore > 0) matchedGroups += 1;
    total += groupScore;
  }

  // Bônus quando a busca multi-palavra bate em todos os termos.
  if (plan.groups.length > 1 && matchedGroups === plan.groups.length) {
    total += 15;
  }

  return total;
}
