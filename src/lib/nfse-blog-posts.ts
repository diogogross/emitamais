import type { BlogPost } from "./blog-posts";

export const nfseBlogPosts: BlogPost[] = [
  {
    slug: "iss-retido-na-nfse-quem-paga",
    category: "Notas Fiscais",
    title: "ISS retido na NFS-e: não pague 2 vezes no DAS de janeiro",
    seoTitle: "ISS retido na NFS-e: quem paga sem pagar 2x no DAS | EmitaGo",
    excerpt:
      "Cliente descontou ISS da sua NFS-e de dezembro? Quem paga é o tomador que reteve — mas, se a retenção não estiver certa na nota, o DAS de janeiro cobra de novo. Veja a alíquota do Simples, o caso do MEI e como não pagar 2 vezes.",
    date: "16 Dec 2026",
    updatedAt: "30 Dec 2026",
    readMin: 7,
    image: "/images/blog/nfse-nacional-simples.svg",
    imageWidth: 1200,
    imageHeight: 675,
    imageAlt: "Ilustração sobre NFS-e nacional e ISS retido pelo tomador do serviço",
    author: "Equipe EmitaGo",
    content: [
      {
        type: "paragraph",
        text: "Resposta direta: quem paga o ISS retido é o tomador que descontou o imposto do seu pagamento — ele recolhe à prefeitura. O perigo é a retenção sair errada ou não sair na NFS-e: aí o DAS cobra o mesmo ISS de novo. Errou a nota de dezembro? Não existe carta de correção na NFS-e: veja [como corrigir antes de 2027](https://www.emitago.com.br/blog/carta-de-correcao-nfse-nao-existe-substituicao). “Quem paga o ISS retido na nota fiscal de serviço?” é uma das perguntas que mais aparecem no Google — e a confusão é compreensível: o cliente desconta um valor do seu pagamento, diz que é o ISS, e você fica sem saber se ainda deve o imposto no DAS. A resposta curta: na retenção, quem recolhe o ISS à prefeitura é o tomador (o cliente), que desconta o imposto do valor que paga a você. Mas isso só vale quando a lei manda reter — não é o cliente quem decide. Este guia mostra quando há retenção, qual alíquota a empresa do Simples Nacional informa na NFS-e, por que o MEI não sofre retenção de ISS e o erro que faz muita gente pagar o imposto duas vezes. Para emitir NFS-e com a retenção certa, conheça o [emissor de NFS-e da EmitaGo](https://www.emitago.com.br/solucoes/nfse), R$ 60/CNPJ/mês nos [planos](https://www.emitago.com.br/planos).",
      },
      { type: "heading", text: "Exemplo prático (revisão editorial EmitaGo)" },
      { type: "list", items: ["Serviço de R$ 1.000 com ISS retido de 5%: cliente retém R$ 50 e prestador recebe R$ 950, com a retenção destacada na NFS-e.", "Confira na fonte oficial citada nesta matéria antes de decidir: prazo e regra mudam por estado, município e regime.", "Guarde XML, protocolo e comprovante: é o que prova a operação em fiscalização."] },
      { type: "quote", text: "ISS retido não é desconto comercial: é o cliente recolhendo o seu ISS à prefeitura. Se a nota e o DAS não contarem essa história direito, você paga o mesmo imposto duas vezes." },
      { type: "heading", text: "Quem paga o ISS da nota fiscal: a regra geral" },
      {
        type: "paragraph",
        text: "Na regra geral, o contribuinte do ISS é o prestador do serviço (Lei Complementar nº 116/2003, art. 5º): você emite a NFS-e pelo valor cheio, recebe o valor cheio e recolhe o ISS — no Simples Nacional, dentro do DAS mensal; fora dele, na guia da prefeitura. A retenção é a exceção: a lei transfere a obrigação de recolher para outra pessoa ligada ao serviço, quase sempre o tomador. Ele desconta o ISS do pagamento e repassa esse valor ao município. Para você, mudam três coisas: o valor que entra na conta é o líquido (serviço menos ISS retido), quem recolhe é o cliente, e a NFS-e precisa dizer que houve retenção.",
      },
      {
        type: "paragraph",
        text: "Detalhe que protege o prestador: pelo art. 6º, § 1º, da LC 116/2003, o responsável pela retenção deve recolher o imposto integral, com multa e acréscimos, mesmo que não tenha retido. Ou seja, se o cliente era obrigado a reter, pagou a nota cheia e esqueceu de recolher, a dívida com a prefeitura continua sendo dele — não vira sua.",
      },
      { type: "heading", text: "Quando o ISS é retido pelo tomador" },
      {
        type: "paragraph",
        text: "A retenção só existe quando uma lei a determina. São duas portas de entrada, ambas no art. 6º da LC 116/2003:",
      },
      {
        type: "list",
        items: [
          "Lista federal (art. 6º, § 2º): a pessoa jurídica tomadora ou intermediária é responsável pelo ISS em serviços específicos, em todo o país — por exemplo, construção civil (subitem 7.02), limpeza e conservação (7.10), vigilância e segurança (11.02), fornecimento de mão de obra (17.05) e organização de feiras e eventos (17.10). Também retém quem toma serviço vindo do exterior.",
          "Lei do município (art. 6º, caput): cada prefeitura pode, por lei própria, atribuir a responsabilidade ao tomador em outros serviços. Por isso a mesma prestação pode ter retenção numa cidade e não ter em outra.",
          "Local do imposto: a retenção anda junto com o local de incidência. A regra geral é o ISS devido no município do prestador, com exceções listadas no art. 3º da LC 116/2003 (como obra e limpeza de imóvel, devidos onde o serviço é executado). Para o Simples Nacional, a LC 123/2006 (art. 21, § 4º) só permite a retenção observada essa regra de local.",
          "Cliente pessoa física não entra na lista federal de responsáveis: a retenção da LC 116 é de pessoa jurídica tomadora. Se um cliente pessoa física “descontar o ISS” do seu pagamento, isso não é retenção — é desconto sem base.",
        ],
      },
      {
        type: "paragraph",
        text: "Na prática, antes de aceitar a retenção, confira três coisas: o cliente é empresa (CNPJ)? O seu serviço está na lista federal ou na lei da cidade onde o ISS é devido? O ISS dessa operação é devido no município do cliente? Se alguma resposta for não, provavelmente não há retenção — e o caminho é emitir pelo valor cheio e recolher você mesmo. Em caso de dúvida, a contabilidade confirma pela lei municipal; o cliente não pode impor retenção por vontade própria.",
      },
      { type: "heading", text: "Simples Nacional: qual alíquota vai na NFS-e com ISS retido" },
      {
        type: "paragraph",
        text: "Aqui mora o erro mais caro. Para ME e EPP do Simples Nacional, a alíquota da retenção não é a alíquota da prefeitura (que vai de 2% a 5%): é a alíquota efetiva de ISS da sua empresa no Simples, referente ao mês anterior ao da prestação, informada no documento fiscal (LC 123/2006, art. 21, § 4º, I). As regras completas:",
      },
      {
        type: "list",
        items: [
          "Regra geral: o tomador retém pela alíquota efetiva de ISS do mês anterior, que você informa na NFS-e. O valor retido e recolhido é definitivo.",
          "Mês de início das atividades: a retenção é de 2%; se a alíquota efetivamente apurada for diferente, a sua empresa recolhe a diferença no mês seguinte, em guia própria do município.",
          "Não informou a alíquota na nota: o tomador retém 5% — o teto. É o castigo por emitir sem o dado: num serviço de R$ 10.000,00, são R$ 500,00 retidos em vez dos, por exemplo, R$ 280,00 de uma alíquota efetiva de 2,8%.",
          "Informou alíquota menor que a devida: a diferença continua sendo sua, recolhida em guia própria do município. Informar alíquota “para reter menos” não funciona e a falsidade da informação tem penalidade própria.",
          "ISS por valor fixo mensal: não cabe retenção. É o caso do MEI, tratado logo abaixo.",
        ],
      },
      {
        type: "paragraph",
        text: "Exemplo completo: sua ME prestou um serviço de R$ 10.000,00 sujeito à retenção, com alíquota efetiva de ISS de 2,8% no mês anterior. A NFS-e sai com o ISS retido pelo tomador de R$ 280,00, o cliente paga R$ 9.720,00 a você e recolhe os R$ 280,00 à prefeitura. Na apuração do mês, essa receita entra no PGDAS-D sem a parcela de ISS — porque, pela LC 123/2006 (art. 21, § 4º, VII), sobre a receita que sofreu retenção não há ISS a recolher no Simples Nacional. Se você (ou o sistema) lançar a receita como se não houvesse retenção, o DAS cobra o ISS de novo: é assim que se paga duas vezes.",
      },
      { type: "heading", text: "MEI: não há retenção de ISS" },
      {
        type: "paragraph",
        text: "O MEI recolhe o ISS em valor fixo dentro do DAS mensal, e a LC 123/2006 é expressa: quando o ISS é tributado por valores fixos mensais, não cabe retenção (art. 21, § 4º, IV). Traduzindo: nenhum cliente pode descontar ISS do pagamento de um MEI prestador de serviço. Se a empresa tomadora insistir no desconto, mostre a regra e emita a NFS-e sem retenção — o seu ISS já está no DAS. O mesmo raciocínio vale para ME/EPP que, excepcionalmente, recolha ISS por valor fixo.",
      },
      { type: "heading", text: "Como emitir a NFS-e com ISS retido (padrão nacional)" },
      {
        type: "paragraph",
        text: "Desde 1º de novembro de 2026, ME e EPP do Simples Nacional emitem a NFS-e de padrão nacional pelo Emissor Nacional, pela web ou por integração via API (Resolução CGSN nº 191/2026) — o MEI já emitia no padrão nacional desde setembro de 2023. Com a retenção, o preenchimento pede atenção redobrada:",
      },
      {
        type: "list",
        items: [
          "Tomador identificado com CNPJ e endereço: sem tomador na nota, não há quem retenha.",
          "Código de tributação nacional do serviço correto: é ele que liga a nota à lista da LC 116/2003 e à regra de retenção e de local do ISS.",
          "Campo de retenção marcado como “ISS retido pelo tomador” (ou pelo intermediário, quando for o caso) — nunca deixe “não retido” se o cliente vai descontar, nem marque retenção se ele não vai.",
          "Alíquota efetiva de ISS do mês anterior informada (empresa do Simples), para o tomador não aplicar os 5% por falta do dado.",
          "Confira o valor líquido antes de transmitir: ele deve ser o valor do serviço menos o ISS retido — é esse líquido que o cliente vai pagar.",
          "Guarde o XML e o DANFSe: no fechamento do mês, a contabilidade precisa separar a receita com retenção para o DAS sair sem a parcela de ISS.",
        ],
      },
      {
        type: "paragraph",
        text: "Emitiu sem retenção e o cliente descontou mesmo assim (ou o contrário)? Não aceite o desconto “por fora”: o documento e o pagamento precisam contar a mesma história. Conforme o prazo e a regra do município, o caminho é cancelar ou substituir a NFS-e — veja o guia de [como cancelar NFS-e: prazo, motivos e substituição](https://www.emitago.com.br/blog/como-cancelar-nfse-prazo-e-substituicao) — e reemitir com a retenção certa.",
      },
      { type: "heading", text: "Erros que mais custam caro com ISS retido" },
      {
        type: "list",
        items: [
          "Aceitar retenção de qualquer cliente, sem conferir se o serviço e a cidade realmente mandam reter.",
          "MEI aceitar desconto de ISS: não há retenção para quem paga ISS fixo no DAS.",
          "Empresa do Simples emitir sem informar a alíquota efetiva e ver o tomador reter 5%.",
          "Informar a alíquota da prefeitura em vez da alíquota efetiva do Simples do mês anterior.",
          "Pagar o DAS cheio sobre receita que já sofreu retenção — o ISS pago duas vezes.",
          "Marcar retenção na nota e o cliente pagar o valor cheio (ou o inverso), deixando nota e pagamento divergentes.",
          "Confundir ISS retido com retenções federais (IR, PIS/COFINS/CSLL): são regras diferentes, com responsáveis e alíquotas próprias — uma não autoriza a outra.",
        ],
      },
      { type: "heading", text: "Perguntas frequentes sobre ISS retido na NFS-e" },
      { type: "heading", text: "Quem paga o ISS retido na nota fiscal de serviço?" },
      {
        type: "paragraph",
        text: "Quem recolhe é o tomador (o cliente empresa): ele desconta o ISS do valor que paga ao prestador e repassa o imposto à prefeitura do município onde o ISS é devido. O prestador recebe o valor líquido e, se for do Simples Nacional, não recolhe ISS de novo sobre essa receita no DAS.",
      },
      { type: "heading", text: "Quando o ISS é retido pelo tomador, quem paga?" },
      {
        type: "paragraph",
        text: "O tomador paga o imposto à prefeitura e paga a você o serviço menos o ISS. E se ele era obrigado a reter e não reteve nem recolheu, a responsabilidade pelo imposto integral, com multa e acréscimos, continua sendo dele (LC 116/2003, art. 6º, § 1º).",
      },
      { type: "heading", text: "Quem paga imposto retido na fonte: prestador ou tomador?" },
      {
        type: "paragraph",
        text: "Na retenção na fonte, quem recolhe ao fisco é a fonte pagadora — no ISS, o tomador do serviço. O imposto continua sendo “do” prestador no sentido econômico (sai do valor do serviço dele), mas a obrigação de recolher, e a dívida se não recolher, são de quem reteve ou deveria ter retido.",
      },
      { type: "heading", text: "Cliente pode reter ISS de MEI?" },
      {
        type: "paragraph",
        text: "Não. O MEI paga ISS em valor fixo no DAS mensal, e a LC 123/2006 (art. 21, § 4º, IV) diz que, nesse caso, não cabe retenção. A NFS-e do MEI sai sem retenção e o cliente paga o valor cheio do serviço.",
      },
      { type: "heading", text: "Emitir NFS-e com ou sem retenção no EmitaGo" },
      {
        type: "paragraph",
        text: "No EmitaGo, a NFS-e sai no padrão nacional com o tomador, o código do serviço e a retenção de ISS configurados por cliente e serviço favoritos — para a nota não sair sem a alíquota e o tomador não reter 5% por falta do dado. O mesmo sistema emite NF-e, NFC-e, NFS-e, CT-e, MDF-e e CIOT por R$ 60,00 por CNPJ/mês (R$ 40,00 por CNPJ acima de 5 CNPJs), sem fidelidade e com suporte humano das 07h às 00h — a gente cadastra sua empresa e você só emite. Conheça a [solução de NFS-e](https://www.emitago.com.br/solucoes/nfse), veja os [planos](https://www.emitago.com.br/planos) e chame a equipe no [WhatsApp](https://wa.me/5554991193146?text=Ol%C3%A1%2C%20quero%20emitir%20NFS-e%20com%20ISS%20retido%20no%20EmitaGo.) para emitir a nota de serviço sem pagar imposto duas vezes.",
      },
      { type: "heading", text: "Fontes oficiais para conferir" },
      {
        type: "source",
        label: "Planalto — Lei Complementar nº 116/2003: contribuinte, local do ISS e responsáveis pela retenção (arts. 3º, 5º e 6º)",
        href: "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp116.htm",
      },
      {
        type: "source",
        label: "Planalto — Lei Complementar nº 123/2006: retenção de ISS no Simples Nacional, alíquota efetiva e valor fixo (art. 21, § 4º)",
        href: "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp123.htm",
      },
      {
        type: "source",
        label: "Receita Federal — NFS-e Nacional obrigatória para ME e EPP do Simples a partir de 1º de novembro de 2026 (Resolução CGSN nº 191/2026)",
        href: "https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/agosto/simples-nacional-nfs-e-nacional-sera-obrigatoria-para-me-e-epp-a-partir-de-1o-de-novembro-de-2026/",
      },
    ],
  },
  {
    slug: "nfse-retroativa-pode-emitir-nota-do-mes-passado",
    category: "Notas Fiscais",
    title: "NFS-e do mês passado: competência errada bagunça o imposto de 2 meses",
    seoTitle: "NFS-e retroativa: nota do mês passado sem bagunçar o imposto | EmitaGo",
    excerpt:
      "Esqueceu a NFS-e do mês passado? Dá pra emitir hoje com a competência no dia do serviço — mas data errada desloca o imposto e pode virar autuação. Veja os limites E0015, E0016 e E0018 antes de emitir.",
    date: "23 Dec 2026",
    updatedAt: "31 Dec 2026",
    readMin: 7,
    image: "/images/blog/nfse-nacional-simples.svg",
    imageWidth: 1200,
    imageHeight: 675,
    imageAlt: "Ilustração sobre NFS-e retroativa e data de competência do serviço",
    author: "Equipe EmitaGo",
    content: [
      {
        type: "paragraph",
        text: "Resposta direta: pode emitir hoje a NFS-e do serviço do mês passado, com a competência no dia em que o serviço foi prestado — o que não existe é data de emissão retroativa. Errou a competência, o imposto cai no mês errado. Para emitir sem travar, conheça o [emissor de NFS-e da EmitaGo](https://www.emitago.com.br/solucoes/nfse), R$ 60,00/CNPJ/mês nos [planos](https://www.emitago.com.br/planos) (R$ 40,00 acima de 5 CNPJs), ou chame no [WhatsApp](https://wa.me/5554991193146?text=Ol%C3%A1%2C%20preciso%20emitir%20NFS-e%20retroativa%20e%20quero%20ajuda.). “Posso emitir hoje a nota fiscal de serviço do mês passado?” Pode — e o nome disso é NFS-e retroativa. O truque está em entender que a nota de serviço tem duas datas: a data de emissão, que é sempre o dia e a hora em que a nota é gerada, e a data de competência, que é o dia em que o serviço foi prestado. Na nota atrasada, você emite hoje e informa a competência no passado. Não existe nota com data de emissão retroativa: o que retroage é a competência. Este guia mostra até onde dá para retroagir, o que os erros E0015, E0016 e E0018 querem dizer, o que acontece com o imposto do mês do serviço e como emitir sem transformar o atraso em problema maior — inclusive na virada de dezembro para janeiro.",
      },
      { type: "quote", text: "NFS-e retroativa não é nota com data falsa: é nota emitida hoje, com a competência no dia verdadeiro do serviço. Quem muda a data para a nota passar bagunça o imposto de dois meses." },
      { type: "heading", text: "Data de competência x data de emissão: qual é qual" },
      {
        type: "paragraph",
        text: "A data de competência é o dia em que o serviço foi prestado — no leiaute nacional, o campo dCompet da DPS (a declaração que vira NFS-e depois de autorizada). A data de emissão é registrada pelo sistema no momento em que você gera a nota, e ninguém escolhe outra. Exemplo: serviço concluído em 28 de novembro e faturado em 3 de dezembro sai com emissão em dezembro e competência em novembro. As duas datas aparecem no DANFSe e no XML, então o cliente e a prefeitura enxergam exatamente o que aconteceu: serviço de novembro, nota de dezembro.",
      },
      {
        type: "paragraph",
        text: "A competência não é a data do pagamento, nem a do contrato, nem o dia em que você lembrou de emitir. É a data real da prestação do serviço — em serviço continuado, o período combinado com o cliente, descrito na nota (por exemplo, “serviços prestados em novembro de 2026”). Colocar a data errada de propósito para a nota “passar” desloca a receita e o imposto para o mês errado e pode virar autuação.",
      },
      { type: "heading", text: "Até quando posso retroagir a competência?" },
      {
        type: "paragraph",
        text: "Não há um número máximo de meses no sistema nacional, mas há três limites cumulativos, resumidos nas Perguntas Frequentes oficiais da NFS-e (versão 1.5, de 23/11/2026, assunto 23.1). Se a competência violar qualquer um deles, a nota é recusada com o código do erro:",
      },
      {
        type: "list",
        items: [
          "E0015 — competência no futuro: a competência não pode ser posterior à data de emissão. Nota de serviço que ainda vai acontecer não pode ser emitida hoje com data futura; espere o dia do serviço.",
          "E0016/E1270 — competência anterior à entrada da cidade no sistema nacional: a competência precisa ser igual ou posterior à data em que o município emissor ativou o convênio com o Sistema Nacional da NFS-e. Serviço anterior a essa data, em geral, sai pelo sistema que a prefeitura usava na época.",
          "E0018/E0020 — competência anterior à existência da empresa: a competência não pode ser anterior à data de inscrição do CNPJ (ou do CPF, para autônomo) de quem emite. Se apareceu esse erro, revise a data: a empresa ainda não existia naquele dia.",
        ],
      },
      {
        type: "paragraph",
        text: "Dois travamentos menos conhecidos também aparecem na nota retroativa. O E0025 surge quando a prefeitura cadastrou uma data de autorização individual para o seu CNPJ posterior à competência informada — resolve-se com a prefeitura ajustando o cadastro. E o E0312 aparece quando o código de serviço não tinha alíquota parametrizada na data de competência: a cidade precisa parametrizar a vigência ou autorizar a emissão retroativa por decisão administrativa. Em todos esses casos, o caminho é corrigir o cadastro, nunca trocar a data do serviço.",
      },
      { type: "heading", text: "MEI pode emitir NFS-e retroativa?" },
      {
        type: "paragraph",
        text: "Pode, e com menos travas. O MEI emite sempre pelo Emissor Nacional e está dispensado das travas ligadas ao convênio do município (E0016 e regras correlatas): a competência pode ser anterior à entrada da cidade no sistema nacional. Continuam valendo a proibição de competência futura (E0015) e a de competência anterior à abertura do CNPJ (E0018). E atenção ao teto: a receita da nota retroativa conta no faturamento do MEI no mês da competência — o teto de 2026 é de R$ 81 mil, e a LC 238/2026 eleva o limite para R$ 110 mil em 2027 e R$ 140 mil em 2028. Nota atrasada de dezembro emitida em janeiro não “empurra” faturamento para o ano seguinte.",
      },
      { type: "heading", text: "O que acontece com o imposto da nota atrasada" },
      {
        type: "paragraph",
        text: "Emitir depois não muda o mês do imposto: a receita pertence ao mês da competência. Para quem apura por competência no Simples Nacional, se o PGDAS-D daquele mês já foi transmitido sem essa receita, a apuração precisa ser retificada e o DAS complementar pago com multa e juros. A partir de 1º de janeiro de 2027, com o fim do regime de caixa no Simples (Resolução CGSN nº 196/2026), a receita passa a ser reconhecida, em regra, no faturamento — e, se a nota não for emitida ou sair fora do prazo, conta o momento da efetiva realização do serviço. Ou seja: em 2027, atrasar a nota não adia o imposto, só acumula acréscimos.",
      },
      {
        type: "paragraph",
        text: "Fora do Simples, o ISS da nota retroativa também é do mês do serviço, e a guia daquele mês pode já estar vencida na prefeitura. Some a isso o prazo municipal: o sistema nacional aceita a competência passada, mas o prazo legal para emitir a nota depois do serviço é definido pela lei de cada município — passar dele pode gerar multa municipal mesmo com a nota aceita pelo sistema. Antes de emitir a nota atrasada, avise o contador: é ele quem retifica a apuração e calcula os acréscimos.",
      },
      { type: "heading", text: "Passo a passo para emitir a NFS-e do mês passado" },
      {
        type: "list",
        items: [
          "Confirme a data real do serviço e avise o contador, principalmente se o mês já foi apurado.",
          "No emissor, preencha a nota normalmente e informe essa data no campo de competência (data do serviço).",
          "Na descrição, escreva o período: “serviços prestados em novembro de 2026”, com o contrato ou a ordem de serviço, se houver.",
          "Confira tomador, código de serviço e valor antes de transmitir — corrigir competência depois é bem mais difícil: na substituição da NFS-e, a competência não pode ser alterada.",
          "Se o sistema recusar, leia o código do erro (E0015, E0016, E0018, E0025 ou E0312) e resolva a causa; não mude a data do serviço para forçar a emissão.",
          "Guarde o XML e o DANFSe e ajuste a apuração do mês da competência com o contador.",
        ],
      },
      { type: "heading", text: "Serviço de dezembro, nota em janeiro: cuidado redobrado" },
      {
        type: "paragraph",
        text: "A virada do ano é o caso clássico: serviço prestado em dezembro de 2026, cliente pede a nota em janeiro de 2027. A competência continua sendo dezembro de 2026, a receita entra no faturamento de 2026 (inclusive para o teto do MEI) e o imposto é o de dezembro. Para empresas do Simples que emitem pelo Emissor Nacional desde 1º de novembro de 2026, serviço de outubro de 2026 ou anterior, em cidade com sistema próprio, pode ter de sair pelo sistema da prefeitura — a competência decide onde a nota nasce. Regularizar em dezembro, antes do fechamento, evita retificação de apuração e DAS complementar com juros.",
      },
      { type: "heading", text: "Perguntas frequentes sobre NFS-e retroativa" },
      { type: "heading", text: "Posso emitir nota fiscal de serviço com data anterior?" },
      {
        type: "paragraph",
        text: "A data de emissão, não: ela é sempre a de hoje. O que pode ser anterior é a data de competência, que registra o dia em que o serviço foi prestado. É assim que a NFS-e retroativa funciona no padrão nacional.",
      },
      { type: "heading", text: "Posso emitir NFS-e com data futura?" },
      {
        type: "paragraph",
        text: "Não. Competência posterior à emissão é recusada com o erro E0015. Para serviço que ainda vai ser prestado, emita a nota no dia do serviço ou depois dele.",
      },
      { type: "heading", text: "Qual é o prazo máximo para emitir a nota atrasada?" },
      {
        type: "paragraph",
        text: "O sistema nacional não fixa um número de meses: valem os limites E0015, E0016 e E0018. Mas o prazo legal de emissão é da lei do município, e o imposto do mês da competência vence na data normal, com multa e juros se atrasar. Quanto antes regularizar, menor o custo.",
      },
      { type: "heading", text: "Emitir a nota atrasada muda o mês do imposto?" },
      {
        type: "paragraph",
        text: "Não. A receita e o imposto são do mês da competência, mesmo que a nota saia meses depois. Se a apuração daquele mês já foi entregue, ela precisa ser retificada.",
      },
      { type: "heading", text: "Emita a NFS-e retroativa sem retrabalho no EmitaGo" },
      {
        type: "paragraph",
        text: "No EmitaGo, a NFS-e sai no padrão nacional com a competência que você informar, tomador e serviço favoritos salvos para não redigitar nada a cada nota atrasada. O mesmo sistema emite NF-e, NFC-e, NFS-e, CT-e, MDF-e e CIOT por R$ 60,00 por CNPJ/mês (R$ 40,00 por CNPJ acima de 5 CNPJs), sem fidelidade e com suporte humano das 07h às 00h — a gente cadastra sua empresa e você só emite. Conheça a [solução de NFS-e](https://www.emitago.com.br/solucoes/nfse), veja os [planos](https://www.emitago.com.br/planos) e chame a equipe no [WhatsApp](https://wa.me/5554991193146?text=Ol%C3%A1%2C%20quero%20emitir%20NFS-e%20retroativa%20no%20EmitaGo.) para regularizar a nota do mês passado sem dor de cabeça.",
      },
      { type: "heading", text: "Fontes oficiais para conferir" },
      {
        type: "source",
        label: "Gov.br NFS-e — Perguntas Frequentes v1.5 (23/11/2026), assunto 23: emissão retroativa e datas de competência (E0015, E0016, E0018, E0025, E0312)",
        href: "https://www.gov.br/nfse/pt-br/perguntas-frequentes",
      },
      {
        type: "source",
        label: "Receita Federal — NFS-e Nacional obrigatória para ME e EPP do Simples a partir de 1º de novembro de 2026 (Resolução CGSN nº 191/2026)",
        href: "https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/agosto/simples-nacional-nfs-e-nacional-sera-obrigatoria-para-me-e-epp-a-partir-de-1o-de-novembro-de-2026/",
      },
    ],
  },
{
    slug: "carta-de-correcao-nfse-nao-existe-substituicao",
    category: "Notas Fiscais",
    title: "Carta de correção NFS-e não existe: corrija antes de 2027",
    seoTitle: "Carta de correção NFS-e: não existe, substitua a nota | EmitaGo",
    excerpt:
      "Errou a NFS-e de dezembro e procurou carta de correção? No padrão nacional ela não existe: a nota só muda por substituição ou cancelamento. Veja o que cada caminho corrige, as travas por regime e o prazo da prefeitura antes da virada para 2027.",
    date: "30 Dec 2026",
    readMin: 6,
    image: "/images/blog/nfse-nacional-simples.svg",
    imageWidth: 1200,
    imageHeight: 675,
    imageAlt: "Ilustração sobre NFS-e nacional e correção de nota de serviço por substituição",
    author: "Equipe EmitaGo",
    content: [
      {
        type: "paragraph",
        text: "Resposta direta: não existe carta de correção (CC-e) na NFS-e de padrão nacional. A Resolução CGNFS-e nº 3/2023, art. 7º, é curta e definitiva: a NFS-e emitida não pode ser alterada, ressalvadas as hipóteses de cancelamento ou substituição — e nem o cancelamento nem a substituição podem ser desfeitos depois de processados. Se a nota de dezembro saiu com erro, o caminho é substituir (serviço prestado, dado errado) ou cancelar e emitir outra (serviço não prestado, duplicidade ou campo que a substituição não deixa mudar). Não deixe para janeiro: o prazo é o que a sua prefeitura parametrizou no sistema nacional, e nota errada virando o ano vira imposto errado no DAS ou na guia. Para emitir a NFS-e certa de primeira, conheça o [emissor de NFS-e da EmitaGo](https://www.emitago.com.br/solucoes/nfse), R$ 60,00/CNPJ/mês nos [planos](https://www.emitago.com.br/planos) — ou chame no [WhatsApp](https://wa.me/5554991193146?text=Ol%C3%A1%2C%20errei%20uma%20NFS-e%20e%20quero%20corrigir%20sem%20travar.) que a gente confere o seu caso.",
      },
      { type: "heading", text: "Por que a CC-e da NF-e não vale para a nota de serviço" },
      {
        type: "paragraph",
        text: "A carta de correção nasceu na NF-e de mercadoria (modelo 55): o Ajuste SINIEF 07/05 permite sanar erros que não mudam valor, imposto, remetente ou destinatário com um evento transmitido à SEFAZ. Muita gente tenta o mesmo botão na NFS-e e não encontra — porque ele não existe. No padrão nacional de serviço, os eventos ligados à nota são cancelamento, cancelamento por substituição, análise fiscal e manifestações do tomador; nenhum deles registra correção de campo mantendo a mesma nota. Prefeituras com sistema próprio já tiveram CC-e municipal no passado, mas isso não se aplica à NFS-e nacional que MEI e empresas do Simples usam hoje. Regra prática: errou, não procure carta — decida entre substituir e cancelar.",
      },
      { type: "heading", text: "Substituir ou cancelar: a pergunta que decide" },
      {
        type: "list",
        items: [
          "Serviço prestado e dado errado (descrição, código de serviço, retenção): substitua. Você envia uma nova declaração (DPS) apontando para a chave da nota antiga; o sistema cancela a original por substituição e gera a nota nova vinculada a ela.",
          "Serviço não prestado, nota duplicada ou emitida por engano: cancele, com motivo e justificativa, e não emita outra no lugar.",
          "Cliente errado, valor errado no Simples ou competência errada: a substituição não deixa mudar esses campos (veja as travas abaixo) — cancele a original e emita uma nota nova para o tomador certo, com a competência certa.",
          "Cliente rejeitou a nota no sistema: a rejeição sozinha não cancela nada. Substitua pelo motivo de rejeição do tomador ou cancele, conforme o caso.",
        ],
      },
      { type: "heading", text: "O que a substituição não deixa mudar (travas por regime)" },
      {
        type: "paragraph",
        text: "A substituição não é uma edição livre: as regras do sistema nacional travam campos conforme o regime do prestador. Para MEI e ME/EPP do Simples Nacional, a nota substituta não pode mudar a identificação do tomador já informado, a data de competência nem o valor do serviço. Para empresa fora do Simples, não pode mudar a competência, o subitem da lista de serviços, o código complementar municipal nem o local da prestação. Em qualquer regime, não dá para trocar o tomador nem incluir um tomador que faltava na nota original. Caiu numa dessas travas? Não force: cancele e emita outra nota, dentro do prazo da prefeitura. O passo a passo completo de prazos e motivos está no nosso guia de [como cancelar NFS-e](https://www.emitago.com.br/blog/como-cancelar-nfse-prazo-e-substituicao).",
      },
      { type: "heading", text: "Motivos oficiais da substituição" },
      {
        type: "paragraph",
        text: "O motivo da substituição é um código oficial, não texto livre. São seis: 01 desenquadramento do Simples Nacional; 02 enquadramento no Simples Nacional; 03 inclusão retroativa de imunidade ou isenção; 04 exclusão retroativa de imunidade ou isenção; 05 rejeição da nota pelo tomador ou intermediário; 99 outros — é o que cobre o erro comum do dia a dia, como descrição ou código errado. Escolher o motivo certo importa porque ele fica registrado no evento que cancela a nota original e é o que o cliente e o contador veem na consulta.",
      },
      { type: "heading", text: "Prazo: é da prefeitura, e dezembro não espera" },
      {
        type: "paragraph",
        text: "Não há um prazo único no país para cancelar ou substituir: cada município parametriza o seu no sistema nacional (quando o município não define, vale o teto padrão de 730 dias das perguntas frequentes oficiais). Na prática, muitas prefeituras bloqueiam o botão bem antes, e passado o prazo o caminho vira solicitação de análise fiscal ou processo na prefeitura — lento justamente na virada do ano, com o DAS de dezembro vencendo em janeiro. Se a nota errada é de dezembro, corrija ainda em dezembro: a competência fica no mês certo, o imposto não entra errado na apuração e o cliente recebe o DANFSe novo antes de fechar o mês dele. Erro de retenção é o caso clássico: veja também [quem paga o ISS retido na NFS-e](https://www.emitago.com.br/blog/iss-retido-na-nfse-quem-paga) para não pagar o imposto duas vezes.",
      },
      {
        type: "quote",
        text: "Na NFS-e nacional não há carta de correção nem botão de editar: ou substitui, ou cancela e emite outra. Quem descobre isso em janeiro, com o prazo da prefeitura vencido, troca um clique por um processo.",
      },
      { type: "heading", text: "Passo a passo para corrigir a NFS-e errada" },
      {
        type: "list",
        items: [
          "Decida o caminho: serviço prestado com erro corrigível por substituição, ou cancelamento + nota nova.",
          "No Emissor Nacional (ou no seu sistema), abra as NFS-e emitidas, localize a nota pela chave, número ou cliente e escolha Substituir ou Cancelar no menu da nota.",
          "Na substituição, confira os dados recarregados, corrija só o que a regra do seu regime permite, escolha o motivo oficial (99 para erro comum) e emita: a original é cancelada por substituição automaticamente.",
          "No cancelamento, informe motivo e justificativa claros; depois emita a nota nova com tomador, competência e valor certos, se o serviço aconteceu.",
          "Envie ao cliente o DANFSe e o XML da nota nova e avise o contador: é isso que tira a nota errada da contabilidade dos dois lados.",
          "Confira o status final na consulta da nota — é o dado oficial, não a tela de emissão.",
        ],
      },
      { type: "heading", text: "Perguntas frequentes sobre carta de correção e NFS-e" },
      { type: "heading", text: "Existe carta de correção para NFS-e?" },
      {
        type: "paragraph",
        text: "No padrão nacional, não. A Resolução CGNFS-e nº 3/2023 (art. 7º) só permite cancelar ou substituir a NFS-e emitida. Carta de correção é instrumento da NF-e de mercadoria e de alguns sistemas municipais antigos.",
      },
      { type: "heading", text: "Errei o valor da NFS-e. Substituo ou cancelo?" },
      {
        type: "paragraph",
        text: "Depende do regime. MEI e empresa do Simples não podem mudar o valor na substituição: cancele e emita outra com o valor certo. Fora do Simples, o valor pode ser corrigido na nota substituta, respeitadas as outras travas.",
      },
      { type: "heading", text: "Errei o cliente (tomador) da nota. Dá para substituir?" },
      {
        type: "paragraph",
        text: "Não. A identificação do tomador não muda na substituição, nem dá para incluir um tomador que faltava. Cancele a nota e emita outra para o cliente certo, dentro do prazo da prefeitura.",
      },
      { type: "heading", text: "Posso desfazer um cancelamento ou uma substituição?" },
      {
        type: "paragraph",
        text: "Não. O parágrafo único do art. 7º da Resolução CGNFS-e nº 3/2023 veda reverter cancelamento ou substituição depois de processados. Por isso confira tomador, competência e valor antes de confirmar — e antes de emitir.",
      },
      { type: "heading", text: "Corrija e emita sem retrabalho no EmitaGo" },
      {
        type: "paragraph",
        text: "No EmitaGo, a NFS-e sai no padrão nacional com tomador e serviço salvos, para o erro não se repetir nota após nota — e o mesmo sistema emite NF-e, NFC-e, CT-e, MDF-e e CIOT por R$ 60,00 por CNPJ/mês (R$ 40,00 por CNPJ acima de 5 CNPJs, na parceria white-label para contadores e assessorias), pré-pago, sem fidelidade e com suporte humano das 07h às 00h. A gente cadastra sua empresa e você só emite. Conheça a [solução de NFS-e](https://www.emitago.com.br/solucoes/nfse), veja os [planos](https://www.emitago.com.br/planos) e chame a equipe no [WhatsApp](https://wa.me/5554991193146?text=Ol%C3%A1%2C%20errei%20uma%20NFS-e%20e%20quero%20corrigir%20sem%20travar.) para entrar em 2027 com as notas de dezembro em ordem. Contador com vários clientes emitindo: a parceria white-label põe o painel com a sua logo a R$ 40,00/CNPJ acima de 5.",
      },
      { type: "heading", text: "Fontes oficiais para conferir" },
      {
        type: "source",
        label: "Gov.br NFS-e — Resolução CGNFS-e nº 3, de 30/08/2023: NFS-e emitida não pode ser alterada, só cancelada ou substituída (art. 7º)",
        href: "https://www.gov.br/nfse/pt-br/biblioteca/portarias-e-resolucoes-cgnfs-e/resolucaocgnfsen330082023.pdf",
      },
      {
        type: "source",
        label: "Gov.br NFS-e — Perguntas Frequentes: substituição, motivos oficiais, travas por regime e prazo do município",
        href: "https://www.gov.br/nfse/pt-br/perguntas-frequentes",
      },
      {
        type: "source",
        label: "Prefeitura de Nova Odessa/SP — Perguntas e Respostas NFS-e: não existe carta de correção, correção é por cancelamento e substituição",
        href: "https://novaodessa.sp.gov.br/perguntas-e-respostas-nfs-e",
      },
    ],
  },
];
