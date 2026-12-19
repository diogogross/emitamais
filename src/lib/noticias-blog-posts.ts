import type { BlogPost } from "./blog-posts";

// Notícias fiscais do portal EmitaGo (publicadas a partir de 19/12/2026).
// Texto original, com fonte citada e linkada em cada matéria.
export const noticiasBlogPosts: BlogPost[] = [
  {
    slug: "cartilha-cbs-receita-federal-boatos-reforma-tributaria-2027",
    category: "Notas Fiscais",
    title: "Cartilha da CBS: Receita desmente boatos e confirma o que muda para MEI, Simples e autônomo em 2027",
    seoTitle: "Cartilha da CBS da Receita: boatos e regras 2027 | EmitaGo",
    excerpt:
      "A Receita Federal publicou uma cartilha de perguntas e respostas sobre a CBS: alíquota padrão de 10,4% em 2027, MEI e Simples continuam, nanoempreendedor sem CBS e cashback sem cadastro. Veja o que é boato e o que é regra.",
    date: "19 Dec 2026",
    updatedAt: "19 Dec 2026",
    readMin: 6,
    image: "/images/blog/cartilha-cbs-receita-2027.svg",
    imageWidth: 1200,
    imageHeight: 675,
    imageAlt: "Cartilha da CBS da Receita Federal com boatos desmentidos e alíquota de 10,4% em 2027",
    author: "Equipe EmitaGo",
    content: [
      {
        type: "paragraph",
        text: "Faltando poucos dias para a virada, a Receita Federal resolveu atacar o problema que mais atrapalha quem emite nota: o boato. Na sexta-feira, 18 de dezembro de 2026, o Ministério da Fazenda divulgou uma cartilha de perguntas e respostas sobre a CBS (Contribuição Social sobre Bens e Serviços), o tributo federal que entra no lugar do PIS e da Cofins em 1º de janeiro de 2027. São oito páginas, cada resposta apontando para o artigo da lei que a sustenta — e quadros de “não caia nessa” desmontando as mensagens que circulam em grupo de WhatsApp.",
      },
      {
        type: "heading",
        text: "O que a cartilha confirma para 1º de janeiro de 2027",
      },
      {
        type: "list",
        items: [
          "A CBS substitui o PIS e a Cofins, que deixam de existir. Não é um imposto a mais empilhado: ela ocupa o lugar de tributos que já estão embutidos nos preços, e o IPI vai a zero para quase todos os produtos.",
          "A alíquota padrão da CBS em 2027 é 10,4%. A alíquota de referência fixada pelo Senado é 10,5%, com redução de 0,1 ponto percentual em 2027 e 2028 para abrir espaço ao IBS, cobrado a 0,1% nesses dois anos.",
          "Os 26,5% que circulam por aí não são a CBS: são o teto para a soma de CBS + IBS quando o sistema estiver completo, em 2033. Em 2027, a conta padrão é 10,4% + 0,1%.",
          "Alimentos da Cesta Básica Nacional, arroz e feijão incluídos, têm alíquota zero de CBS e de IBS. Saúde e educação têm redução de 60% nas alíquotas, assim como medicamentos fora da lista de alíquota zero.",
        ],
      },
      {
        type: "heading",
        text: "Simples, MEI e nanoempreendedor: continuidade, não migração forçada",
      },
      {
        type: "paragraph",
        text: "Para o pequeno, o recado da cartilha é de continuidade. O Simples Nacional continua existindo, sem migração obrigatória: a empresa pode optar por pagar IBS e CBS fora do DAS, no regime regular (o chamado Simples Híbrido), para gerar crédito integral ao cliente que é empresa — quem optou para o primeiro semestre de 2027 e mudou de ideia tem até domingo, 20 de dezembro de 2026, para cancelar, e o cancelamento é irretratável para o semestre. Confira o passo a passo em [IBS e CBS no Simples: consultar opção 2027](https://www.emitago.com.br/blog/simples-ibs-cbs-consultar-opcao-cancelamento-2027).",
      },
      {
        type: "paragraph",
        text: "O MEI segue pagando o valor fixo mensal no DAS, como hoje. E o nanoempreendedor — quem trabalha por conta própria, sem CNPJ, em atividade permitida ao MEI e faturando menos da metade do limite do MEI — não paga CBS nem IBS e não emite nota: ele está dispensado de CNPJ e de documentos fiscais do IBS/CBS até 31 de dezembro de 2028. Com o teto do MEI em R$ 110 mil em 2027, a metade fica em R$ 55 mil.",
      },
      {
        type: "heading",
        text: "Os boatos que a cartilha desmente",
      },
      {
        type: "list",
        items: [
          "“CBS é imposto sobre o Pix ou sobre o salário”: falso. O tributo incide sobre a venda de bens e serviços, não sobre transferência de dinheiro nem sobre salário. Boato desse tipo já foi usado em golpe.",
          "“Cadastre-se neste link para receber o cashback”: é golpe. Não existe cadastro nem taxa. Famílias do CadÚnico com renda de até meio salário mínimo por pessoa entram automaticamente, com devolução calculada a partir da nota fiscal com CPF de integrante da família — 100% da CBS no botijão de gás de até 13 kg e nas contas de luz, água, esgoto, gás canalizado e telecomunicações, e 20% nas demais compras.",
          "“Pedreiro, diarista e motorista de aplicativo vão ter de tirar CNPJ”: falso. O CNPJ da pessoa física (CNPJ técnico) só é obrigatório para atividades previstas em lei, serve apenas para cadastro para fins de CBS e IBS e não transforma ninguém em empresa.",
          "“Em janeiro tudo fica 26,5% mais caro”: falso. A CBS ocupa o lugar de tributos já embutidos no preço, o IPI zera para quase tudo e muitos itens têm alíquota menor ou zero.",
        ],
      },
      {
        type: "heading",
        text: "O que fazer com isso na prática",
      },
      {
        type: "list",
        items: [
          "Use a cartilha como resposta pronta: quando cliente, fornecedor ou funcionário trouxer um boato, mostre a página oficial em vez de discutir no achismo.",
          "No Simples, decida até 20 de dezembro se mantém ou cancela a opção pelo regime regular de IBS e CBS do primeiro semestre — depois disso, não há volta para o semestre.",
          "Confira se o seu emissor já trata os campos de IBS e CBS na NF-e, NFC-e e NFS-e: é a nota que alimenta a apuração, o crédito de quem compra e até o cashback de quem vende para o consumidor final.",
          "Desconfie de qualquer link pedindo cadastro, senha ou pagamento em nome da Receita: a orientação oficial é ir direto às páginas do gov.br.",
        ],
      },
      {
        type: "paragraph",
        text: "Precisa emitir NF-e, NFC-e, NFS-e, CT-e ou MDF-e já com os campos da reforma? O EmitaGo emite por R$ 60/CNPJ/mês, sem fidelidade e com suporte humano das 07h às 00h — veja os [planos](https://www.emitago.com.br/planos) e as páginas de [NF-e](https://www.emitago.com.br/solucoes/nfe) e [NFS-e](https://www.emitago.com.br/solucoes/nfse). E para o calendário completo da virada, leia [STF mantém IBS e CBS em 1º de janeiro de 2027](https://www.emitago.com.br/blog/stf-mantem-ibs-cbs-janeiro-2027-reforma-tributaria).",
      },
      {
        type: "heading",
        text: "Perguntas frequentes",
      },
      {
        type: "heading",
        text: "A CBS é um imposto novo, além do PIS e da Cofins?",
      },
      {
        type: "paragraph",
        text: "Não. A CBS substitui o PIS e a Cofins a partir de 1º de janeiro de 2027, e o IPI vai a zero para quase todos os produtos. Pela Constituição, a arrecadação da CBS somada à do Imposto Seletivo deve equivaler ao que a União deixa de receber com PIS, Cofins, IPI e IOF sobre seguros.",
      },
      {
        type: "heading",
        text: "MEI e Simples Nacional acabam com a reforma?",
      },
      {
        type: "paragraph",
        text: "Não. O MEI continua pagando o DAS fixo mensal e o Simples Nacional continua existindo, com a opção adicional de pagar IBS e CBS fora do DAS no regime regular. O nanoempreendedor não paga CBS/IBS e está dispensado de emitir nota até 31/12/2028.",
      },
      {
        type: "heading",
        text: "Preciso me cadastrar para receber o cashback?",
      },
      {
        type: "paragraph",
        text: "Não. Quem tem direito entra automaticamente, sem cadastro e sem taxa. Link pedindo cadastro para cashback é golpe — a devolução é calculada a partir da nota fiscal com CPF de integrante da família do CadÚnico.",
      },
      {
        type: "heading",
        text: "Fontes oficiais",
      },
      {
        type: "source",
        label: "Ministério da Fazenda (gov.br) — Cartilha da Receita Federal tira dúvidas sobre a CBS e desmonta boatos sobre a Reforma Tributária (18/12/2026)",
        href: "https://www.gov.br/fazenda/pt-br/assuntos/noticias/2026/dezembro/cartilha-da-receita-federal-tira-duvidas-sobre-a-cbs-e-desmonta-boatos-sobre-a-reforma-tributaria",
      },
    ],
  },
  {
    slug: "pagamento-cbs-ibs-2027-novo-prazo-saldo-estimado",
    category: "Notas Fiscais",
    title: "Pagamento da CBS e do IBS em 2027 ganha prazo maior, mas exige saldo estimado todo mês",
    seoTitle: "Pagamento CBS e IBS 2027: novo prazo e saldo estimado | EmitaGo",
    excerpt:
      "Ato Conjunto RFB/CGIBS nº 15/2026 cria regime transitório de janeiro a outubro de 2027: saldo estimado no mês seguinte e saldo definitivo no segundo mês. Veja o calendário e o efeito no caixa.",
    date: "19 Dec 2026",
    updatedAt: "19 Dec 2026",
    readMin: 6,
    image: "/images/blog/pagamento-cbs-ibs-2027-calendario.svg",
    imageWidth: 1200,
    imageHeight: 675,
    imageAlt: "Calendário de pagamento da CBS e do IBS em 2027 com saldo estimado e saldo definitivo",
    author: "Equipe EmitaGo",
    content: [
      {
        type: "paragraph",
        text: "Quem vai recolher CBS e IBS fora do DAS ganhou fôlego no primeiro ano da reforma — mas com uma contrapartida mensal. A Receita Federal e o Comitê Gestor do IBS (CGIBS) criaram um regime transitório de pagamento para os períodos de apuração de janeiro a outubro de 2027, pelo Ato Conjunto RFB/CGIBS nº 15, de 14 de dezembro de 2026, publicado em edição extra do Diário Oficial em 15 de dezembro. O saldo definitivo pode ser pago mais tarde; em troca, a empresa recolhe todo mês um valor estimado, calculado pela diferença entre débitos e créditos do período.",
      },
      {
        type: "heading",
        text: "Como fica o calendário de janeiro a outubro de 2027",
      },
      {
        type: "list",
        items: [
          "CBS de janeiro a maio de 2027 e IBS de abril e maio de 2027: saldo estimado até o último dia útil do mês seguinte à apuração e saldo definitivo até o último dia útil do segundo mês seguinte. Exemplo: a CBS de janeiro tem estimado no fim de fevereiro e definitivo no fim de março.",
          "IBS de janeiro a março de 2027: regra especial — o saldo dos três primeiros meses pode ser pago em bloco até o último dia útil de abril de 2027, sem saldo estimado nesse trimestre.",
          "CBS e IBS de junho a outubro de 2027: saldo estimado continua no último dia útil do mês seguinte, mas o saldo definitivo passa para o dia 15 do segundo mês seguinte (se o dia 15 não for útil, o vencimento antecipa para o dia útil anterior).",
          "A partir da competência de novembro de 2027, volta a valer a regra geral de vencimento dos regulamentos da CBS e do IBS.",
        ],
      },
      {
        type: "heading",
        text: "O que é o saldo estimado — e o que ele não é",
      },
      {
        type: "paragraph",
        text: "O saldo estimado é a diferença positiva entre os débitos e os créditos de CBS (e, separadamente, de IBS) apurados no período. Ele não é um tributo novo nem muda alíquota, incidência ou forma de cálculo: o ato trata só de prazos e procedimentos de pagamento. Quem preferir pode dispensar o cálculo do estimado pagando integralmente o saldo a recolher do período. Outro ponto útil: o crédito apropriado de CBS ou de IBS pode compensar débito do mesmo tributo ainda não vencido de período anterior, o que ajuda a não deixar crédito parado enquanto o definitivo não vence.",
      },
      {
        type: "heading",
        text: "Quem é afetado e quem fica fora",
      },
      {
        type: "paragraph",
        text: "O regime transitório vale para quem recolhe CBS e IBS no regime regular — empresas do Lucro Real e do Lucro Presumido e quem optou pelo Simples Híbrido, pagando os dois tributos fora do DAS. Quem permanece no Simples Nacional recolhendo tudo no DAS e o MEI, no DAS fixo, não entram nesse calendário. Também ficam fora a CBS e o IBS sobre importação de bens materiais, que mantêm vencimentos próprios.",
      },
      {
        type: "heading",
        text: "O efeito prático no caixa e na nota fiscal",
      },
      {
        type: "list",
        items: [
          "Mais tempo para conferir: o prazo maior do saldo definitivo dá margem para revisar informações fiscais, apropriar créditos e corrigir ajustes no primeiro ano de cobrança — que é justamente o ano de aprendizado do sistema novo.",
          "Mas o caixa sente todo mês: o saldo estimado vence no mês seguinte, então não dá para tratar 2027 como “pago tudo depois”. O planejamento precisa prever os dois desembolsos por competência.",
          "A nota fiscal vira o centro da conta: débito e crédito nascem do documento emitido e do documento recebido. NF-e, NFC-e, NFS-e e CT-e com campos de IBS e CBS errados distorcem o estimado e o definitivo.",
          "Combine o calendário com o contador antes de janeiro: quem apura, quem confere o crédito e em que dia o estimado é calculado precisam estar definidos, não improvisados no primeiro vencimento.",
        ],
      },
      {
        type: "paragraph",
        text: "Se o seu emissor atual não trata os campos de IBS e CBS, a apuração de 2027 nasce torta. O EmitaGo emite NF-e, NFC-e, NFS-e, CT-e, MDF-e e CIOT por R$ 60/CNPJ/mês, sem fidelidade e com suporte humano das 07h às 00h — conheça os [planos](https://www.emitago.com.br/planos) e a página de [NF-e](https://www.emitago.com.br/solucoes/nfe). Para o contexto da virada, leia também [STF mantém IBS e CBS em 1º de janeiro de 2027](https://www.emitago.com.br/blog/stf-mantem-ibs-cbs-janeiro-2027-reforma-tributaria) e a [cartilha da CBS da Receita](https://www.emitago.com.br/blog/cartilha-cbs-receita-federal-boatos-reforma-tributaria-2027).",
      },
      {
        type: "heading",
        text: "Perguntas frequentes",
      },
      {
        type: "heading",
        text: "O Ato Conjunto nº 15/2026 adiou o pagamento da CBS e do IBS?",
      },
      {
        type: "paragraph",
        text: "Ele ampliou o prazo do saldo definitivo para o segundo mês seguinte à apuração (janeiro a outubro de 2027), mas exige o recolhimento de um saldo estimado até o último dia útil do mês seguinte. Não é adiamento sem contrapartida: é um calendário em duas etapas.",
      },
      {
        type: "heading",
        text: "Quando vence o IBS dos primeiros meses de 2027?",
      },
      {
        type: "paragraph",
        text: "O IBS de janeiro, fevereiro e março de 2027 pode ser pago em bloco até o último dia útil de abril de 2027, sem saldo estimado nesse trimestre. De abril em diante, vale a lógica do estimado no mês seguinte e definitivo no segundo mês.",
      },
      {
        type: "heading",
        text: "Quem está no Simples Nacional ou é MEI entra nesse calendário?",
      },
      {
        type: "paragraph",
        text: "Só quem recolhe CBS e IBS no regime regular, fora do DAS — Lucro Real, Lucro Presumido e Simples Híbrido. Quem recolhe tudo no DAS do Simples e o MEI no DAS fixo seguem o calendário de sempre.",
      },
      {
        type: "heading",
        text: "Fontes oficiais",
      },
      {
        type: "source",
        label: "Ministério da Fazenda (gov.br) — Receita Federal e Comitê Gestor ampliam prazo para pagar CBS e IBS de janeiro a outubro de 2027",
        href: "https://www.gov.br/fazenda/pt-br/assuntos/noticias/2026/dezembro/receita-federal-e-comite-gestor-ampliam-prazo-para-pagar-cbs-e-ibs-de-janeiro-a-outubro-de-2027",
      },
      {
        type: "source",
        label: "CGIBS — Ato Conjunto RFB/CGIBS nº 15, de 14 de dezembro de 2026 (texto integral em PDF)",
        href: "https://cgibs.gov.br/upload/arquivos/202612/16081724-ato-conjunto-rfb-cgibs-15-14-12-dou.pdf",
      },
      {
        type: "source",
        label: "Contábeis — CBS e IBS 2027: ato adia pagamento e exige antecipação",
        href: "https://www.contabeis.com.br/noticias/81886/cbs-e-ibs-2027-ato-adia-pagamento-e-exige-antecipacao",
      },
    ],
  },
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
