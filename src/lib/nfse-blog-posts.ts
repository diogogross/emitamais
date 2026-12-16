import type { BlogPost } from "./blog-posts";

export const nfseBlogPosts: BlogPost[] = [
  {
    slug: "iss-retido-na-nfse-quem-paga",
    category: "Notas Fiscais",
    title: "ISS retido na NFS-e: quem paga e como não pagar 2 vezes",
    seoTitle: "ISS retido na NFS-e: quem paga e como não pagar 2 vezes | EmitaGo",
    excerpt:
      "Quem paga o ISS retido na nota fiscal de serviço? Veja quando o tomador retém, qual alíquota a ME/EPP do Simples informa na NFS-e, por que o MEI não sofre retenção e como não pagar o ISS duas vezes no DAS.",
    date: "16 Dec 2026",
    updatedAt: "16 Dec 2026",
    readMin: 7,
    image: "/images/blog/nfse-nacional-simples.svg",
    imageWidth: 1200,
    imageHeight: 675,
    imageAlt: "Ilustração sobre NFS-e nacional e ISS retido pelo tomador do serviço",
    author: "Equipe EmitaGo",
    content: [
      {
        type: "paragraph",
        text: "“Quem paga o ISS retido na nota fiscal de serviço?” é uma das perguntas que mais aparecem no Google — e a confusão é compreensível: o cliente desconta um valor do seu pagamento, diz que é o ISS, e você fica sem saber se ainda deve o imposto no DAS. A resposta curta: na retenção, quem recolhe o ISS à prefeitura é o tomador (o cliente), que desconta o imposto do valor que paga a você. Mas isso só vale quando a lei manda reter — não é o cliente quem decide. Este guia mostra quando há retenção, qual alíquota a empresa do Simples Nacional informa na NFS-e, por que o MEI não sofre retenção de ISS e o erro que faz muita gente pagar o imposto duas vezes.",
      },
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
];
