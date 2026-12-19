import type { BlogPost } from "./blog-posts";

// Notícias fiscais do portal EmitaGo (publicadas a partir de 19/12/2026).
// Texto original, com fonte citada e linkada em cada matéria.
export const noticiasBlogPosts: BlogPost[] = [
  {
    slug: "stf-mantem-ibs-cbs-janeiro-2027-reforma-tributaria",
    category: "Notas Fiscais",
    title: "STF mantém IBS e CBS em 1º de janeiro de 2027: reforma tributária não foi adiada",
    seoTitle: "STF mantém IBS e CBS em janeiro de 2027 | EmitaGo",
    excerpt:
      "Por 7 votos a 3, o STF rejeitou o pedido de adiamento e manteve a cobrança da CBS e do IBS a partir de 1º de janeiro de 2027. Veja o que muda na nota fiscal e o que conferir agora.",
    date: "19 Dec 2026",
    updatedAt: "19 Dec 2026",
    readMin: 6,
    image: "/images/blog/checklist-reforma-2027.svg",
    imageWidth: 1200,
    imageHeight: 675,
    imageAlt: "Checklist da reforma tributária 2027 com IBS e CBS na nota fiscal",
    author: "Equipe EmitaGo",
    content: [
      {
        type: "paragraph",
        text: "A reforma tributária não foi adiada. Nesta sexta-feira, 18 de dezembro de 2026, o Supremo Tribunal Federal (STF) concluiu o julgamento dos pedidos de adiamento e manteve, por 7 votos a 3, o início da cobrança da CBS (Contribuição sobre Bens e Serviços) e do IBS (Imposto sobre Bens e Serviços) em 1º de janeiro de 2027. Para quem emite nota fiscal, o recado é direto: não dá mais para esperar um prazo extra — preços, cadastros e sistemas precisam entrar em janeiro já ajustados.",
      },
      {
        type: "heading",
        text: "O que o STF decidiu",
      },
      {
        type: "paragraph",
        text: "Confederações da agricultura, do comércio, do transporte e de serviços pediam o adiamento da nova etapa da reforma, alegando pendências na regulamentação e o prazo curto entre a definição da alíquota de referência da CBS e o início da cobrança. O relator, ministro Dias Toffoli, negou os pedidos em 16 de dezembro, e o Plenário Virtual confirmou a decisão por 7 votos a 3. A divergência defendia adiar a CBS para março de 2027, mas não prevaleceu.",
      },
      {
        type: "paragraph",
        text: "Atenção a um detalhe importante: o STF julgou apenas os pedidos de urgência (medidas cautelares). O mérito das ações ainda será analisado, sem data marcada. Até lá, vale o calendário aprovado: a cobrança começa em 1º de janeiro de 2027 e a decisão não autoriza nenhuma empresa a deixar de recolher.",
      },
      {
        type: "heading",
        text: "O que passa a valer em 1º de janeiro de 2027",
      },
      {
        type: "list",
        items: [
          "CBS no lugar do PIS e da Cofins: a alíquota de referência foi fixada pelo Senado em 10,5%, com redução de 0,1 ponto percentual em 2027 e 2028, o que resulta em alíquota padrão de 10,4% nas operações sem redução ou regime próprio.",
          "IBS em fase inicial: 0,05% estadual e 0,05% municipal em 2027 e 2028, totalizando 0,1%. ICMS e ISS continuam sendo cobrados nesse período de transição.",
          "Nota fiscal com os novos campos: NF-e, NFC-e, NFS-e, CT-e e MDF-e carregam as informações de IBS e CBS, e é o que está na nota que alimenta a apuração e o crédito de quem compra.",
          "Transição longa: a substituição completa de ICMS e ISS pelo IBS é gradual, até 2033 — mas a etapa de 2027 já é cobrança de verdade, não mais só teste.",
        ],
      },
      {
        type: "heading",
        text: "Quem é afetado",
      },
      {
        type: "paragraph",
        text: "Empresas do regime normal sentem primeiro, porque a CBS substitui PIS e Cofins já em janeiro. Quem está no Simples Nacional tem regras próprias de opção pelo regime regular de IBS e CBS (o chamado Simples Híbrido) e prazos específicos para os campos na NFS-e — vale conferir o guia [IBS e CBS no Simples: consultar opção 2027](https://www.emitago.com.br/blog/simples-ibs-cbs-consultar-opcao-cancelamento-2027). Prestadores de serviço e transportadores também entram na conta, porque a NFS-e e o CT-e passam a carregar os novos tributos. E quem vende para outras empresas precisa lembrar: o crédito do cliente depende da nota emitida corretamente.",
      },
      {
        type: "heading",
        text: "O que fazer agora",
      },
      {
        type: "list",
        items: [
          "Confirme com o contador o enquadramento da empresa em 2027 e, no Simples, se a opção pelo regime regular de IBS e CBS faz sentido para o seu caso.",
          "Revise cadastros de produtos e serviços: NCM, CFOP, código de serviço e a classificação tributária de cada item.",
          "Teste a emissão com os campos de IBS e CBS antes da primeira nota de janeiro — erro de cadastro aparece na rejeição, não no fechamento do mês.",
          "Reveja preços e contratos: a troca de PIS/Cofins pela CBS muda a conta de quem vende para empresa e de quem compra com crédito.",
          "Guarde XML e DANFE organizados: em 2027, o documento fiscal é a base da apuração assistida e do crédito do comprador.",
        ],
      },
      {
        type: "paragraph",
        text: "Se o seu emissor atual ainda não trata os campos de IBS e CBS, janeiro vira corrida. O EmitaGo emite NF-e, NFC-e, NFS-e, CT-e, MDF-e e CIOT por R$ 60/CNPJ/mês, sem fidelidade e com suporte humano das 07h às 00h — conheça os [planos](https://www.emitago.com.br/planos) e as páginas de [NF-e](https://www.emitago.com.br/solucoes/nfe) e [NFS-e](https://www.emitago.com.br/solucoes/nfse). Para o panorama completo da transição, leia também [IBS e CBS: o que muda de 2026 para 2027 na prática](https://www.emitago.com.br/blog/ibs-cbs-transicao-2026-2027-o-que-muda).",
      },
      {
        type: "heading",
        text: "Perguntas frequentes",
      },
      {
        type: "heading",
        text: "A reforma tributária foi adiada para março de 2027?",
      },
      {
        type: "paragraph",
        text: "Não. O adiamento para março foi a posição da divergência, que ficou vencida por 7 votos a 3. A cobrança da CBS e do IBS começa em 1º de janeiro de 2027, conforme o calendário mantido pelo STF.",
      },
      {
        type: "heading",
        text: "A decisão do STF é definitiva?",
      },
      {
        type: "paragraph",
        text: "Não é a palavra final sobre o mérito: o STF analisou só os pedidos de urgência. O mérito das ações ainda será julgado. Enquanto isso, o cronograma vale e a empresa deve se preparar para recolher a partir de janeiro.",
      },
      {
        type: "heading",
        text: "Qual é a alíquota da CBS em 2027?",
      },
      {
        type: "paragraph",
        text: "A alíquota de referência é 10,5%, com redução de 0,1 ponto percentual em 2027 e 2028, resultando em 10,4% como alíquota padrão. Operações com redução ou regime próprio têm percentuais diferentes — confirme o seu caso com o contador.",
      },
      {
        type: "heading",
        text: "Fontes",
      },
      {
        type: "source",
        label: "Contábeis — STF mantém cronograma da CBS e do IBS para 2027 (18/12/2026)",
        href: "https://www.contabeis.com.br/noticias/81939/stf-mantem-cronograma-da-cbs-e-do-ibs-para-2027",
      },
      {
        type: "source",
        label: "STF — Confederações pedem adiamento de nova etapa da Reforma Tributária (ADI 8053)",
        href: "https://noticias.stf.jus.br/postsnoticias/confederacoes-pedem-ao-stf-adiamento-de-nova-etapa-da-reforma-tributaria/",
      },
      {
        type: "source",
        label: "STF — Reforma Tributária: setor de serviços pede adiamento da cobrança da CBS (ADI 8071)",
        href: "https://noticias.stf.jus.br/postsnoticias/reforma-tributaria-setor-de-servicos-pede-adiamento-da-cobranca-da-cbs",
      },
    ],
  },
  {
    slug: "mei-desenquadrado-2026-reenquadramento-janeiro-2027",
    category: "Notas Fiscais",
    title: "MEI desenquadrado em 2026 pode voltar em janeiro de 2027: veja quem precisa pedir",
    seoTitle: "MEI desenquadrado: como voltar em janeiro de 2027 | EmitaGo",
    excerpt:
      "A Receita Federal orientou os MEI desenquadrados por excesso de receita de até R$ 110 mil: parte volta automaticamente em 1º de janeiro e parte precisa pedir de 4 a 29 de janeiro de 2027.",
    date: "19 Dec 2026",
    updatedAt: "19 Dec 2026",
    readMin: 5,
    image: "/images/blog/mei-limite-2027.svg",
    imageWidth: 1200,
    imageHeight: 675,
    imageAlt: "Limite de faturamento do MEI e reenquadramento em janeiro de 2027",
    author: "Equipe EmitaGo",
    content: [
      {
        type: "paragraph",
        text: "Quem foi desenquadrado do MEI em 2026 por estourar o limite de faturamento ganhou um caminho de volta. Em orientação publicada em 18 de dezembro de 2026, a Secretaria-Executiva do Comitê Gestor do Simples Nacional informou que os sistemas de opção foram adaptados para permitir o reenquadramento no SIMEI, conforme a Lei Complementar nº 238/2026 — a mesma que elevou o teto do MEI para R$ 110 mil em 2027. O detalhe que decide tudo é o tamanho do excesso: em um grupo a volta é automática; no outro, quem não pedir no prazo fica de fora.",
      },
      {
        type: "heading",
        text: "Excesso de até 20%: volta automática em 1º de janeiro",
      },
      {
        type: "paragraph",
        text: "O MEI desenquadrado por excesso de receita bruta de até 20% — ou seja, faturou entre R$ 81 mil e R$ 97.200,00 em 2026 — não precisa fazer nova opção. A Receita Federal fará o reenquadramento automaticamente a partir de 1º de janeiro de 2027. Mesmo assim, vale conferir a situação no Consulta Optantes, no Portal do Simples Nacional, nos primeiros dias de janeiro.",
      },
      {
        type: "heading",
        text: "Excesso acima de 20%, até R$ 110 mil: precisa pedir de 4 a 29 de janeiro",
      },
      {
        type: "paragraph",
        text: "Quem faturou entre R$ 97.200,01 e R$ 110 mil em 2026 — excesso superior a 20% do limite antigo, mas dentro do novo teto — precisa solicitar o reenquadramento entre 4 e 29 de janeiro de 2027, pelo Portal do Simples Nacional, na funcionalidade de opção pelo SIMEI. Esse é o grupo que corre risco de perder o prazo: sem o pedido dentro da janela, não há volta automática.",
      },
      {
        type: "heading",
        text: "Quem abriu o MEI em 2026: limite proporcional",
      },
      {
        type: "list",
        items: [
          "Para quem iniciou a atividade em 2026, os limites são proporcionais aos meses de atividade, contando fração de mês como mês inteiro.",
          "Excesso de até 20% do limite proporcional de R$ 81 mil: reenquadramento automático em 1º de janeiro de 2027, sem nova opção.",
          "Excesso acima de 20% do limite proporcional: o desenquadramento produz efeitos retroativos à abertura do CNPJ, mas é possível pedir novo enquadramento em janeiro de 2027 se a receita de 2026 não passou do limite proporcional de R$ 110 mil e os demais requisitos forem atendidos.",
        ],
      },
      {
        type: "heading",
        text: "Quem não entra nessa regra",
      },
      {
        type: "paragraph",
        text: "A medida vale só para quem foi desenquadrado por comunicação obrigatória do próprio contribuinte, por excesso de receita bruta dentro do limite previsto. Desenquadramento de ofício por outros motivos — atividade não permitida, sócio em outra empresa, débito, por exemplo — não está abrangido. Também não muda nada para quem seguiu MEI normalmente: a DASN-SIMEI e o DAS mensal continuam como sempre.",
      },
      {
        type: "heading",
        text: "O que fazer agora",
      },
      {
        type: "list",
        items: [
          "Some a receita bruta de 2026 com notas, relatórios de venda e recebimentos — é esse total que define em qual grupo você está.",
          "Confira a situação atual no Consulta Optantes, no Portal do Simples Nacional.",
          "Se faturou entre R$ 97.200,01 e R$ 110 mil, marque o período de 4 a 29 de janeiro de 2027 para pedir o reenquadramento — não deixe para o último dia.",
          "Se a volta for automática, confirme em janeiro se o enquadramento apareceu e retome o DAS mensal normalmente.",
          "Organize a emissão de notas para 2027: com o teto maior, mais vendas passam pelo MEI — e nota emitida certa é o que comprova o faturamento. Veja o guia [MEI ultrapassou o limite em 2027: o que fazer?](https://www.emitago.com.br/blog/mei-ultrapassou-limite-faturamento-2027) e como fica o [DAS do MEI em 2027](https://www.emitago.com.br/blog/das-mei-2027-valor-contribuicao).",
        ],
      },
      {
        type: "paragraph",
        text: "Precisa emitir NF-e ou NFS-e como MEI sem travar no portal? O EmitaGo emite por R$ 60/CNPJ/mês, sem fidelidade, com suporte humano das 07h às 00h. Conheça os [planos](https://www.emitago.com.br/planos) e a página de [NFS-e](https://www.emitago.com.br/solucoes/nfse).",
      },
      {
        type: "heading",
        text: "Perguntas frequentes",
      },
      {
        type: "heading",
        text: "Faturei R$ 95 mil em 2026 e fui desenquadrado. Preciso pedir para voltar?",
      },
      {
        type: "paragraph",
        text: "Não. R$ 95 mil está na faixa de excesso de até 20% (R$ 81 mil a R$ 97.200,00), e o reenquadramento será automático a partir de 1º de janeiro de 2027. Confira mesmo assim no Consulta Optantes em janeiro.",
      },
      {
        type: "heading",
        text: "Faturei R$ 105 mil em 2026. Qual é o prazo para voltar ao MEI?",
      },
      {
        type: "paragraph",
        text: "Você está na faixa de excesso acima de 20% e até R$ 110 mil: precisa solicitar o reenquadramento de 4 a 29 de janeiro de 2027, pelo Portal do Simples Nacional, na opção pelo SIMEI.",
      },
      {
        type: "heading",
        text: "Fui desenquadrado de ofício por outro motivo. A regra vale para mim?",
      },
      {
        type: "paragraph",
        text: "Não. A orientação alcança só o desenquadramento por comunicação obrigatória do próprio MEI em razão de excesso de receita bruta. Desenquadramentos de ofício por outros motivos ficaram fora.",
      },
      {
        type: "heading",
        text: "Fontes oficiais",
      },
      {
        type: "source",
        label: "Portal do Simples Nacional — Orientação para os MEI desenquadrados por excesso de receita bruta em 2026 de até R$ 110 mil (18/12/2026)",
        href: "https://www8.receita.fazenda.gov.br/SimplesNacional/Noticias/NoticiaCompleta.aspx?id=c89ad002-be81-401e-8b4f-9fdbd0879fd7",
      },
    ],
  },
];
