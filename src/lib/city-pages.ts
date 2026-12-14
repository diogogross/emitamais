// Piloto SEO por cidade (aprovado 13/12/2026): 16 páginas
// "Emissor de Nota Fiscal em {cidade}", uma por cidade da prospecção Maps.
// Cada cidade tem bloco local próprio (segmento forte + documento típico)
// para não virar conteúdo duplicado trocando só o nome.

export interface CityPage {
  slug: string;
  city: string;
  state: string;
  /** Segmento forte da cidade, usado no H1 de apoio e no bloco local. */
  segment: string;
  /** Documento fiscal mais emitido por esse segmento. */
  mainDocument: string;
  /** Slug em /solucoes/<slug> do documento principal. */
  solutionSlug: string;
  /** Bloco local único: 2 parágrafos sobre a realidade da cidade. */
  localParagraphs: [string, string];
  /** Exemplos concretos de negócios locais atendidos. */
  examples: string[];
  /** FAQ local (além das perguntas gerais de preço/suporte). */
  localFaq: { question: string; answer: string };
}

export const cityPages: CityPage[] = [
  {
    slug: "porto-alegre",
    city: "Porto Alegre",
    state: "RS",
    segment: "comércio, serviços e contadores da capital",
    mainDocument: "NFS-e e NF-e",
    solutionSlug: "nfse",
    localParagraphs: [
      "Porto Alegre concentra escritórios de contabilidade, clínicas, prestadores de serviço e um comércio de bairro enorme — do Centro Histórico à Zona Norte. Quem presta serviço na capital emite NFS-e pelo padrão do município, e quem vende produto emite NF-e e NFC-e para a SEFAZ-RS. São dois fluxos diferentes, e muita empresa pequena acaba com dois sistemas (ou pagando caro em um só).",
      "Com o EmitaGo, a empresa porto-alegrense emite NFS-e, NF-e e NFC-e no mesmo painel, pelo computador, celular ou maquininha. Para o contador da capital com vários clientes, o painel multi-CNPJ sai a R$ 40 por CNPJ/mês acima de 5 CNPJs — sem fidelidade.",
    ],
    examples: ["Clínicas e consultórios", "Lojas de bairro e boutiques", "Escritórios de contabilidade", "Prestadores de serviço e MEIs"],
    localFaq: {
      question: "O EmitaGo emite NFS-e para Porto Alegre?",
      answer:
        "Sim, conforme o padrão de emissão aplicável ao município. Confirme com a equipe, pelo WhatsApp, a cobertura para o seu enquadramento antes de contratar — a ativação é feita pela EmitaGo, você só confere os dados fiscais e emite.",
    },
  },
  {
    slug: "caxias-do-sul",
    city: "Caxias do Sul",
    state: "RS",
    segment: "indústria, metalmecânica e comércio da Serra",
    mainDocument: "NF-e",
    solutionSlug: "nfe",
    localParagraphs: [
      "Caxias do Sul é o coração industrial da Serra Gaúcha: metalúrgicas, autopeças, móveis e uma cadeia inteira de pequenas indústrias e distribuidoras que vendem para todo o Brasil. Nesse perfil, a NF-e modelo 55 é o documento do dia a dia — venda, remessa, devolução e retorno — e erro de CFOP ou de tributação vira rejeição na SEFAZ e caminhão parado na expedição.",
      "O EmitaGo emite NF-e com os cadastros de produto, cliente e natureza da operação organizados no painel, e o mesmo sistema cobre NFC-e da loja, NFS-e do serviço e CT-e/MDF-e de quem transporta a própria carga. R$ 60 por CNPJ/mês, sem fidelidade.",
    ],
    examples: ["Pequenas indústrias e metalúrgicas", "Distribuidoras e atacados", "Lojas de autopeças e materiais", "Transportadoras da Serra"],
    localFaq: {
      question: "Serve para indústria que emite muita NF-e em Caxias do Sul?",
      answer:
        "Sim. No mês pago a emissão é ilimitada para o CNPJ contratado, então o custo não sobe com o volume de notas. O plano é pré-pago e sem fidelidade: R$ 60/CNPJ/mês até 5 CNPJs e R$ 40/CNPJ/mês acima de 5.",
    },
  },
  {
    slug: "torres",
    city: "Torres",
    state: "RS",
    segment: "comércio e serviços do litoral norte gaúcho",
    mainDocument: "NFC-e e NFS-e",
    solutionSlug: "nfce",
    localParagraphs: [
      "Torres vive do turismo e do comércio de temporada: restaurantes, pousadas, lojas e prestadores que faturam forte no verão e precisam de um emissor que não pese no resto do ano. Para o varejo, a NFC-e sai na hora da venda; para quem presta serviço, a NFS-e do município.",
      "É exatamente o perfil do modelo pré-pago do EmitaGo: você paga o mês em que usa o CNPJ e emite sem limite naquele mês, direto do celular ou da maquininha. Na baixa temporada, sem mensalidade fixa drenando o caixa.",
    ],
    examples: ["Restaurantes e bares", "Pousadas e hospedagem", "Lojas de roupas e souvenires", "Clínicas de estética e salões"],
    localFaq: {
      question: "Tenho negócio de temporada em Torres. Preciso pagar o ano todo?",
      answer:
        "Não. O EmitaGo é pré-pago por mês de uso: R$ 60/CNPJ no mês em que você ativar. Nos meses em que não precisar emitir, não é necessário pagar pelo uso daquele CNPJ, conforme as condições contratadas.",
    },
  },
  {
    slug: "capao-da-canoa",
    city: "Capão da Canoa",
    state: "RS",
    segment: "varejo, alimentação e estética do litoral",
    mainDocument: "NFC-e",
    solutionSlug: "nfce",
    localParagraphs: [
      "Capão da Canoa é uma das praias mais movimentadas do Rio Grande do Sul, com avenida comercial cheia de lojas de roupas, restaurantes, clínicas de estética e salões que vendem o ano inteiro — e dobram no verão. Nesse ritmo, a NFC-e precisa sair rápido no caixa, sem travar a fila.",
      "Com o EmitaGo, a loja emite NFC-e pelo computador, celular ou maquininha (PDV), e o mesmo painel cobre NF-e e NFS-e quando precisa. Suporte humano das 7h à meia-noite, inclusive no fim de semana de temporada.",
    ],
    examples: ["Lojas de roupas e boutiques", "Clínicas de estética", "Restaurantes e lancherias", "Salões de beleza e barbearias"],
    localFaq: {
      question: "Consigo emitir NFC-e na maquininha em Capão da Canoa?",
      answer:
        "Sim. O EmitaGo funciona no computador, no celular e na maquininha como PDV, emitindo a NFC-e na hora da venda. O plano é R$ 60/CNPJ/mês, pré-pago e sem fidelidade.",
    },
  },
  {
    slug: "tramandai",
    city: "Tramandaí",
    state: "RS",
    segment: "comércio, pesca e serviços da capital das praias",
    mainDocument: "NFC-e e NF-e",
    solutionSlug: "nfce",
    localParagraphs: [
      "Tramandaí mistura comércio popular forte, restaurantes, pescados e serviços para toda a região do litoral norte. É o tipo de cidade onde a mesma empresa vende no balcão (NFC-e), entrega para outro comércio (NF-e) e ainda presta serviço (NFS-e) — e não pode pagar três sistemas diferentes.",
      "O EmitaGo junta NF-e, NFC-e e NFS-e num painel só, por R$ 60/CNPJ/mês sem fidelidade, com suporte humano das 7h à meia-noite para quando a nota rejeitar bem na hora do movimento.",
    ],
    examples: ["Mercados e peixarias", "Lojas do centro comercial", "Restaurantes", "Prestadores de serviço e MEIs"],
    localFaq: {
      question: "Um sistema só emite NFC-e, NF-e e NFS-e em Tramandaí?",
      answer:
        "Sim. O EmitaGo emite NF-e, NFC-e, NFS-e, CT-e, MDF-e e CIOT no mesmo painel, conforme os módulos ativados para o seu CNPJ. Você paga R$ 60/CNPJ/mês (R$ 40 acima de 5 CNPJs), sem fidelidade.",
    },
  },
  {
    slug: "imbe",
    city: "Imbé",
    state: "RS",
    segment: "pequenos negócios e MEIs da praia",
    mainDocument: "NFS-e e NFC-e",
    solutionSlug: "nfse",
    localParagraphs: [
      "Imbé é cidade de pequeno negócio: MEI prestando serviço, lojinha de bairro, salão, clínica de estética e comércio que vive do morador e do veranista. Para esse perfil, sistema caro com fidelidade de 12 meses não fecha a conta — o que fecha é pagar pouco e só no mês que usa.",
      "No EmitaGo, o MEI e a microempresa de Imbé emitem NFS-e e NFC-e pelo celular por R$ 60/CNPJ/mês, pré-pago e sem fidelidade, com a EmitaGo criando o usuário e deixando tudo pronto para emitir.",
    ],
    examples: ["MEIs e prestadores de serviço", "Salões e clínicas de estética", "Lojinhas e mercados de bairro", "Borracharias e oficinas"],
    localFaq: {
      question: "Sou MEI em Imbé. O EmitaGo serve para mim?",
      answer:
        "Sim. O MEI emite NFS-e e, conforme a operação, NF-e pelo EmitaGo, por R$ 60/CNPJ/mês sem fidelidade. A EmitaGo cria o seu usuário: você só confere os dados fiscais e emite pelo celular ou computador.",
    },
  },
  {
    slug: "florianopolis",
    city: "Florianópolis",
    state: "SC",
    segment: "tecnologia, serviços e turismo da Ilha",
    mainDocument: "NFS-e",
    solutionSlug: "nfse",
    localParagraphs: [
      "Florianópolis junta dois mundos: o polo de tecnologia e serviços (agências, software, consultorias que faturam para o Brasil inteiro) e o turismo forte das praias. Nos dois casos, a NFS-e é o documento central — e cada município tem seu padrão, o que torna o emissor nacional uma loteria para quem atende cliente de fora.",
      "O EmitaGo emite NFS-e com integração com prefeituras de todo o Brasil, além de NF-e e NFC-e para o comércio da Ilha, tudo por R$ 60/CNPJ/mês sem fidelidade e suporte humano das 7h à meia-noite.",
    ],
    examples: ["Empresas de tecnologia e agências", "Consultorias e prestadores PJ", "Restaurantes e beach clubs", "Clínicas e serviços de saúde"],
    localFaq: {
      question: "Presto serviço de Florianópolis para clientes de outros estados. Funciona?",
      answer:
        "Sim. O EmitaGo possui integração com prefeituras de todo o Brasil para NFS-e, conforme a cobertura disponível. Confirme pelo WhatsApp o seu município e enquadramento antes de contratar.",
    },
  },
  {
    slug: "balneario-camboriu",
    city: "Balneário Camboriú",
    state: "SC",
    segment: "varejo, gastronomia e serviços premium",
    mainDocument: "NFC-e e NFS-e",
    solutionSlug: "nfce",
    localParagraphs: [
      "Balneário Camboriú tem um dos metros quadrados comerciais mais caros do país: Avenida Atlântica e Brasil cheias de restaurantes, boutiques, clínicas de estética e serviços que atendem um público exigente o ano todo. Com aluguel alto, cada mensalidade de sistema pesa — e nota travada no caixa custa venda.",
      "O EmitaGo emite NFC-e e NFS-e rápido, pelo computador, celular ou maquininha, por R$ 60/CNPJ/mês sem fidelidade. Quem tem mais de uma loja ou CNPJ paga R$ 40 por CNPJ/mês acima de 5.",
    ],
    examples: ["Restaurantes e bares da orla", "Boutiques e lojas premium", "Clínicas de estética", "Imobiliárias e serviços"],
    localFaq: {
      question: "Tenho duas lojas em Balneário Camboriú. Como fica o preço?",
      answer:
        "Cada CNPJ ativo custa R$ 60/mês até 5 CNPJs; acima de 5 CNPJs, R$ 40 por CNPJ/mês. É pré-pago por mês de uso, sem fidelidade e com emissão ilimitada no mês pago.",
    },
  },
  {
    slug: "itajai",
    city: "Itajaí",
    state: "SC",
    segment: "porto, logística e transportadoras",
    mainDocument: "CT-e, MDF-e e CIOT",
    solutionSlug: "cte",
    localParagraphs: [
      "Itajaí é um dos maiores portos do Brasil: transportadoras, armazéns, despachantes e autônomos movimentam carga o dia inteiro. Nesse setor, o documento não é a nota de venda — é o CT-e do frete, o MDF-e do manifesto e o CIOT do pagamento ao autônomo. Sem eles, o caminhão não sai e a multa é pesada.",
      "O EmitaGo emite CT-e, MDF-e e CIOT no mesmo painel da NF-e, por R$ 60/CNPJ/mês sem fidelidade. O CIOT é cobrado à parte, R$ 1,50 por emissão, transparente desde o início — sem surpresa na fatura.",
    ],
    examples: ["Transportadoras e frotistas", "Armazéns e operadores logísticos", "Despachantes e comissárias", "Motoristas autônomos (via contratante)"],
    localFaq: {
      question: "O EmitaGo emite CT-e, MDF-e e CIOT para transportadora em Itajaí?",
      answer:
        "Sim, os três no mesmo painel. O plano é R$ 60/CNPJ/mês (R$ 40 acima de 5 CNPJs), sem fidelidade, e o CIOT custa R$ 1,50 por emissão, cobrado à parte do plano.",
    },
  },
  {
    slug: "curitiba",
    city: "Curitiba",
    state: "PR",
    segment: "comércio, serviços e contadores da capital paranaense",
    mainDocument: "NFS-e e NF-e",
    solutionSlug: "nfse",
    localParagraphs: [
      "Curitiba tem um tecido enorme de pequenas empresas: comércio de bairro, clínicas, prestadores de serviço e escritórios de contabilidade que cuidam de dezenas de CNPJs. O problema clássico do contador curitibano é cliente emitindo errado no emissor gratuito e a correção caindo no escritório.",
      "Com o EmitaGo, o contador coloca os clientes num painel multi-CNPJ com a própria marca (white-label), a R$ 40 por CNPJ/mês acima de 5, e o suporte humano das 7h à meia-noite atende o cliente direto — sem virar suporte técnico do escritório.",
    ],
    examples: ["Escritórios de contabilidade", "Clínicas e consultórios", "Comércio de bairro", "Prestadores de serviço"],
    localFaq: {
      question: "Sou contador em Curitiba. Existe plano para vários clientes?",
      answer:
        "Sim. Acima de 5 CNPJs, o valor cai para R$ 40 por CNPJ/mês, com painel multi-CNPJ e opção white-label com a sua logo. Sem fidelidade e com suporte humano das 7h à meia-noite atendendo seu cliente direto.",
    },
  },
  {
    slug: "paranagua",
    city: "Paranaguá",
    state: "PR",
    segment: "porto, grãos e transporte rodoviário",
    mainDocument: "CT-e e MDF-e",
    solutionSlug: "cte",
    localParagraphs: [
      "Paranaguá é o porto do Paraná: grãos, fertilizantes e contêineres geram um fluxo constante de caminhões, transportadoras e autônomos. Cada viagem pede CT-e, MDF-e e, quando o motorista é autônomo, CIOT — documento errado ou faltando significa carga parada e multa de até R$ 10.500 por operação.",
      "O EmitaGo emite CT-e, MDF-e e CIOT (R$ 1,50 por emissão, à parte do plano de R$ 60/CNPJ/mês) no mesmo sistema da NF-e, com suporte humano das 7h à meia-noite para resolver rejeição na hora do carregamento.",
    ],
    examples: ["Transportadoras de grãos e carga geral", "Armazéns e terminais", "Agenciadores de frete", "Comércio e serviços do centro"],
    localFaq: {
      question: "Quanto custa emitir CIOT em Paranaguá pelo EmitaGo?",
      answer:
        "O CIOT custa R$ 1,50 por emissão, cobrado à parte do plano. O plano do sistema é R$ 60/CNPJ/mês até 5 CNPJs (R$ 40 acima de 5), pré-pago, sem fidelidade, com CT-e e MDF-e no mesmo painel.",
    },
  },
  {
    slug: "sao-paulo",
    city: "São Paulo",
    state: "SP",
    segment: "comércio, serviços e transportadoras da capital",
    mainDocument: "NF-e, NFS-e e CT-e",
    solutionSlug: "nfe",
    localParagraphs: [
      "São Paulo é o maior mercado do país — e o mais caro para errar: loja que vende para todo o Brasil emitindo NF-e, prestador emitindo NFS-e no padrão paulistano, transportadora emitindo CT-e na marginal. Sistema de emissor com fidelidade e taxa por nota come a margem de quem está começando.",
      "O EmitaGo emite NF-e, NFC-e, NFS-e, CT-e, MDF-e e CIOT num painel só, por R$ 60/CNPJ/mês sem fidelidade e emissão ilimitada no mês pago. Funciona no computador, celular e maquininha, com suporte humano das 7h à meia-noite.",
    ],
    examples: ["Lojas físicas e e-commerce", "Prestadores de serviço PJ", "Transportadoras e entregadores", "Contadores com carteira de clientes"],
    localFaq: {
      question: "Vendo de São Paulo para todo o Brasil. O EmitaGo emite NF-e interestadual?",
      answer:
        "Sim, a NF-e modelo 55 é emitida online para operações dentro e fora do estado, conforme a tributação configurada para o seu CNPJ. No mês pago a emissão é ilimitada, por R$ 60/CNPJ/mês sem fidelidade.",
    },
  },
  {
    slug: "santos",
    city: "Santos",
    state: "SP",
    segment: "porto, logística e comércio da Baixada",
    mainDocument: "CT-e, MDF-e e NF-e",
    solutionSlug: "cte",
    localParagraphs: [
      "Santos abriga o maior porto da América Latina: transportadoras, armazéns, despachantes aduaneiros e uma cadeia de serviços que vive do movimento de carga. Para esse setor, CT-e, MDF-e e CIOT em dia não são burocracia — são a condição para o caminhão rodar.",
      "O EmitaGo emite CT-e, MDF-e e CIOT (R$ 1,50 por emissão, à parte) junto com NF-e e NFS-e, por R$ 60/CNPJ/mês sem fidelidade. E para o comércio e os serviços da Baixada, o mesmo painel cobre NFC-e no caixa e NFS-e do serviço.",
    ],
    examples: ["Transportadoras e operadores logísticos", "Despachantes aduaneiros", "Armazéns retroportuários", "Comércio e clínicas da Baixada"],
    localFaq: {
      question: "Transportadora em Santos consegue emitir CT-e e MDF-e no mesmo sistema?",
      answer:
        "Sim. CT-e, MDF-e e CIOT ficam no mesmo painel da NF-e. Plano de R$ 60/CNPJ/mês (R$ 40 acima de 5 CNPJs), sem fidelidade; o CIOT é R$ 1,50 por emissão, cobrado à parte.",
    },
  },
  {
    slug: "salvador",
    city: "Salvador",
    state: "BA",
    segment: "comércio, turismo e serviços da capital baiana",
    mainDocument: "NFC-e e NFS-e",
    solutionSlug: "nfce",
    localParagraphs: [
      "Salvador mistura comércio popular forte, turismo o ano inteiro e uma rede grande de prestadores de serviço e MEIs. Restaurante no Pelourinho, loja no shopping de bairro, clínica na Pituba: todo mundo precisa emitir NFC-e ou NFS-e sem pagar sistema caro com fidelidade.",
      "O EmitaGo emite NFC-e, NFS-e e NF-e pelo computador, celular ou maquininha, por R$ 60/CNPJ/mês pré-pago e sem fidelidade, com suporte humano das 7h à meia-noite — inclusive no movimento do Carnaval e do verão.",
    ],
    examples: ["Restaurantes e bares", "Lojas e comércio popular", "Clínicas de estética e saúde", "MEIs e prestadores de serviço"],
    localFaq: {
      question: "O suporte atende à noite e no fim de semana em Salvador?",
      answer:
        "Sim. O suporte do EmitaGo é humano e funciona todos os dias das 7h à meia-noite, para resolver rejeição de nota na hora do movimento — sem depender de robô ou de esperar o próximo dia útil.",
    },
  },
  {
    slug: "goiania",
    city: "Goiânia",
    state: "GO",
    segment: "comércio de confecção, serviços e agro",
    mainDocument: "NF-e e NFC-e",
    solutionSlug: "nfe",
    localParagraphs: [
      "Goiânia é polo de confecção e comércio atacadista: a Rua 44 e os polos de moda vendem para sacoleiras e lojistas de todo o Brasil, emitindo NF-e em volume. Somam-se os serviços da capital e o agro do entorno, que movimenta transporte e insumos.",
      "Para esse perfil, o EmitaGo emite NF-e e NFC-e com emissão ilimitada no mês pago, por R$ 60/CNPJ/mês sem fidelidade — sem taxa por nota para quem emite centenas por mês. E o mesmo painel cobre NFS-e, CT-e e MDF-e quando a operação pede.",
    ],
    examples: ["Confecções e atacadistas de moda", "Lojas da Rua 44 e polos comerciais", "Distribuidoras e representantes", "Transportadoras do agro"],
    localFaq: {
      question: "Emito centenas de NF-e por mês em Goiânia. Pago por nota?",
      answer:
        "Não. No mês pago, a emissão é ilimitada para o CNPJ contratado. O plano é fixo: R$ 60/CNPJ/mês até 5 CNPJs e R$ 40/CNPJ/mês acima de 5, pré-pago e sem fidelidade.",
    },
  },
  {
    slug: "aparecida-de-goiania",
    city: "Aparecida de Goiânia",
    state: "GO",
    segment: "indústria, logística e comércio da região metropolitana",
    mainDocument: "NF-e e CT-e",
    solutionSlug: "nfe",
    localParagraphs: [
      "Aparecida de Goiânia cresceu como cidade industrial e logística da região metropolitana: distritos industriais, centros de distribuição e um comércio local forte que atende a própria população. Quem produz e distribui emite NF-e o dia todo; quem transporta, CT-e e MDF-e.",
      "O EmitaGo junta NF-e, NFC-e, NFS-e, CT-e, MDF-e e CIOT num sistema só, por R$ 60/CNPJ/mês sem fidelidade, funcionando no computador, celular e maquininha — com suporte humano das 7h à meia-noite.",
    ],
    examples: ["Indústrias e distribuidoras", "Centros de distribuição e logística", "Comércio local e mercados", "Prestadores de serviço"],
    localFaq: {
      question: "Minha empresa fica em Aparecida e vende para Goiânia e outros estados. Serve?",
      answer:
        "Sim. A NF-e é emitida online para operações dentro e fora de Goiás, conforme a tributação do seu CNPJ, e o mesmo painel emite CT-e e MDF-e do transporte. Plano de R$ 60/CNPJ/mês, sem fidelidade.",
    },
  },
];

export function getCityPageBySlug(slug: string): CityPage | undefined {
  return cityPages.find((page) => page.slug === slug);
}

export function cityPageUrl(page: CityPage): string {
  return `https://www.emitago.com.br/emissor-nota-fiscal-em-${page.slug}`;
}

export function cityWhatsappUrl(page: CityPage): string {
  const text = `Olá, sou de ${page.city}/${page.state} e quero saber mais sobre o EmitaGo para emitir notas fiscais.`;
  return `https://wa.me/5554991193146?text=${encodeURIComponent(text)}`;
}
