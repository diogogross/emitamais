import type { BlogPost } from "./blog-posts";

// Conteúdo editorial sobre operações de NF-e além da venda: remessa e devolução.
export const nfeOperacoesBlogPosts: BlogPost[] = [
  {
    slug: "nota-fiscal-de-remessa-como-emitir",
    category: "Notas Fiscais",
    title: "Nota fiscal de remessa: quando emitir, CFOPs e como fazer",
    seoTitle: "Nota fiscal de remessa: CFOP e como emitir | EmitaGo",
    excerpt:
      "Remessa para conserto, demonstração, industrialização ou armazenagem: veja quando a nota de remessa é obrigatória, qual CFOP usar em cada caso e como emitir sem erro.",
    date: "11 Dec 2026",
    updatedAt: "11 Dec 2026",
    readMin: 8,
    image: "/images/blog/nfe-cfop.svg",
    imageWidth: 1200,
    imageHeight: 675,
    imageAlt: "Ilustração sobre CFOP na nota fiscal de remessa",
    author: "Equipe EmitaGo",
    content: [
      {
        type: "paragraph",
        text: "Nem toda mercadoria que sai da sua empresa foi vendida. Equipamento que vai para conserto, produto enviado para demonstração, matéria-prima que segue para industrialização em terceiro, estoque transferido para um depósito: em todos esses casos a mercadoria circula — e mercadoria em circulação precisa de nota fiscal. É aí que entra a nota fiscal de remessa, uma NF-e de saída que documenta o envio sem caracterizar venda. Neste guia você vê quando ela é obrigatória, qual CFOP usar em cada tipo de remessa, como ficam ICMS e IPI e o passo a passo para emitir. Se a sua dúvida é o caminho inverso — a mercadoria voltou — veja também o guia de [nota fiscal de devolução](https://www.emitago.com.br/blog/nota-fiscal-de-devolucao-como-emitir).",
      },
      { type: "quote", text: "Remessa não é venda: a mercadoria sai, mas continua sendo sua. A nota prova isso para a fiscalização — e para o seu estoque." },
      { type: "heading", text: "O que é a nota fiscal de remessa" },
      {
        type: "paragraph",
        text: "A nota de remessa é uma NF-e modelo 55 emitida na saída de mercadoria que não decorre de venda. A propriedade do bem não muda: ele vai e, em regra, volta — consertado, demonstrado, industrializado ou armazenado. Por isso a operação usa natureza própria (\"Remessa para conserto\", \"Remessa em demonstração\" etc.), CFOP específico de remessa e, na maioria dos casos, suspensão do ICMS e do IPI, desde que o retorno aconteça dentro do prazo e nas condições da legislação do seu estado.",
      },
      {
        type: "paragraph",
        text: "Emitir a remessa como se fosse venda é um erro comum e caro: gera imposto indevido, bagunça o estoque e pode caracterizar operação simulada. Emitir sem nota é pior: mercadoria sem documento fiscal pode ser apreendida em fiscalização de trânsito, com multa para remetente e transportador.",
      },
      { type: "heading", text: "Tipos de remessa e o CFOP de cada um" },
      {
        type: "paragraph",
        text: "O CFOP muda conforme o motivo da saída e se a operação é dentro do estado (começa com 5) ou para outro estado (começa com 6). Os casos mais comuns:",
      },
      {
        type: "list",
        items: [
          "Remessa para conserto ou reparo: CFOP 5.915 (interno) ou 6.915 (interestadual). O retorno do bem consertado usa 5.916/6.916.",
          "Remessa para industrialização por encomenda: CFOP 5.901/6.901. O retorno dos insumos usa 5.902/6.902, e a mão de obra do industrializador é faturada à parte.",
          "Remessa em demonstração: CFOP 5.912/6.912. Se o cliente não comprar, o retorno usa 5.913/6.913; se comprar, emite-se a nota de venda referenciando a remessa.",
          "Remessa para armazenagem ou depósito fechado: CFOP 5.905/6.905. A devolução do depósito usa 5.906/6.906.",
          "Remessa de vasilhame ou embalagem: CFOP 5.920/6.920, comum em bebidas, gás e produtos retornáveis.",
          "Outras remessas sem CFOP específico: CFOP 5.949/6.949 (outras saídas não especificadas), descrevendo o motivo na natureza da operação e nos dados complementares.",
        ],
      },
      { type: "heading", text: "ICMS e IPI na remessa: suspensão, não isenção" },
      {
        type: "paragraph",
        text: "Na remessa para conserto, demonstração e industrialização, o ICMS em geral fica suspenso: não se destaca o imposto na saída, desde que a mercadoria retorne dentro do prazo legal — no conserto, em regra 180 dias, conforme a legislação de cada estado. Se o bem não voltar no prazo, ou voltar para outra finalidade, o imposto suspenso passa a ser devido, com os acréscimos cabíveis. O IPI segue lógica parecida nas remessas para industrialização e conserto, com suspensão condicionada ao retorno.",
      },
      {
        type: "paragraph",
        text: "Na prática: controle o prazo de retorno de cada remessa como controla vencimento de boleto. Remessa esquecida na oficina ou no cliente vira imposto e multa. E confirme a regra do seu estado com a contabilidade — prazo e condições variam por UF e por tipo de operação.",
      },
      { type: "heading", text: "Como emitir a nota de remessa passo a passo" },
      {
        type: "list",
        items: [
          "Natureza da operação: descreva o motivo real — \"Remessa para conserto\", \"Remessa em demonstração\", \"Remessa para industrialização\" etc.",
          "Destinatário: quem vai receber a mercadoria (oficina, cliente da demonstração, industrializador, depósito), com CNPJ/CPF e endereço completos.",
          "Produtos: os mesmos itens, quantidades e valores de custo/estoque que estão saindo — a nota precisa refletir o que está no caminhão.",
          "CFOP: o código da remessa correspondente (lista acima), item a item.",
          "Impostos: em regra sem destaque de ICMS/IPI, com CST/CSOSN compatível com a suspensão e a observação do benefício nos dados complementares, quando a legislação estadual exigir.",
          "Dados complementares: informe o motivo, o prazo previsto de retorno e, se houver, o número do pedido, da ordem de serviço ou do contrato que ampara a remessa.",
          "Transporte: informe transportador e placa quando houver, e emita o MDF-e quando a operação exigir manifesto.",
        ],
      },
      { type: "heading", text: "E quando a mercadoria volta?" },
      {
        type: "paragraph",
        text: "O retorno também precisa de nota. Quem recebeu a remessa emite a nota de retorno com o CFOP correspondente (5.916 no conserto, 5.913 na demonstração, 5.902 na industrialização), referenciando a chave da nota de remessa original. Se quem está com a mercadoria não emite nota — uma oficina MEI, por exemplo — a sua empresa pode precisar emitir nota de entrada para documentar o retorno, conforme a regra do estado. Sem a nota de retorno, a suspensão do imposto fica em aberto e o estoque não fecha.",
      },
      {
        type: "paragraph",
        text: "Se a mercadoria não volta porque foi vendida no destino (demonstração que virou venda), o caminho é emitir a nota de venda referenciando a remessa — não cancelar a remessa, porque a mercadoria já circulou. Cancelamento só cabe antes da circulação, como explicamos no guia de [cancelamento de NF-e](https://www.emitago.com.br/blog/cancelamento-nfe).",
      },
      { type: "heading", text: "Erros mais comuns na nota de remessa" },
      {
        type: "list",
        items: [
          "Usar CFOP de venda (5.101/5.102) numa remessa, pagando imposto que não era devido.",
          "Destacar ICMS na remessa com suspensão, ou não destacar quando a operação não tem suspensão.",
          "Não controlar o prazo de retorno e perder o benefício da suspensão.",
          "Valor dos itens zerado ou simbólico: a nota deve refletir o valor real da mercadoria.",
          "Esquecer a nota de retorno e deixar a operação aberta no estoque e na fiscalização.",
        ],
      },
      { type: "heading", text: "Remessa no EmitaGo" },
      {
        type: "paragraph",
        text: "No EmitaGo você emite a NF-e de remessa com a natureza e o CFOP certos em segundos, no computador, no celular ou na maquininha — e o mesmo sistema emite a nota de retorno, a de venda e todos os outros documentos da sua operação: NF-e, NFC-e, NFS-e, CT-e, MDF-e e CIOT. Planos a partir de R$ 60 por CNPJ/mês, sem fidelidade, com suporte humano das 7h à meia-noite. Veja os [planos](https://www.emitago.com.br/planos) e comece hoje.",
      },
    ],
  },
  {
    slug: "nota-fiscal-de-devolucao-como-emitir",
    category: "Notas Fiscais",
    title: "Nota fiscal de devolução: quando emitir e como fazer certo",
    seoTitle: "Nota fiscal de devolução: como emitir | EmitaGo",
    excerpt:
      "Cliente devolveu a mercadoria ou você precisa devolver uma compra? Veja a diferença entre devolução e cancelamento, os CFOPs 1.202/5.202 e o passo a passo para emitir.",
    date: "11 Dec 2026",
    updatedAt: "11 Dec 2026",
    readMin: 8,
    image: "/images/blog/nfe-danfe.svg",
    imageWidth: 1200,
    imageHeight: 675,
    imageAlt: "Ilustração de DANFE da nota fiscal de devolução",
    author: "Equipe EmitaGo",
    content: [
      {
        type: "paragraph",
        text: "A mercadoria voltou: cliente desistiu, produto chegou com defeito, quantidade errada, compra que não serviu. Quando a nota de venda já foi emitida e a mercadoria já circulou, não dá para simplesmente cancelar — o caminho fiscal é a nota fiscal de devolução, que anula os efeitos da operação original e devolve o imposto destacado. Neste guia você vê a diferença entre devolução e cancelamento, quem emite em cada situação, os CFOPs certos e o passo a passo. Se a mercadoria saiu sem ser venda, o tema é outro: veja o guia de [nota fiscal de remessa](https://www.emitago.com.br/blog/nota-fiscal-de-remessa-como-emitir).",
      },
      { type: "quote", text: "Cancelamento apaga uma nota que não deveria existir. Devolução desfaz uma operação que aconteceu — e recupera o imposto dela." },
      { type: "heading", text: "Devolução não é cancelamento" },
      {
        type: "paragraph",
        text: "O cancelamento da NF-e só é possível antes da circulação da mercadoria e, em regra, em até 24 horas da autorização. Depois que o caminhão saiu ou o prazo passou, a operação existiu para o fisco: se a mercadoria volta, emite-se a nota de devolução, referenciando a nota original. Tentar cancelar nota de mercadoria que já circulou é o tipo de atalho que gera autuação — o estoque, o imposto e o documento deixam de bater.",
      },
      { type: "heading", text: "Quem emite a nota de devolução" },
      {
        type: "list",
        items: [
          "Devolução de venda: o cliente devolve para a sua empresa. Se o cliente emite nota, ele emite a devolução; se é pessoa física ou não emite, a sua empresa emite uma nota de entrada de devolução, documentando o retorno da mercadoria.",
          "Devolução de compra: a sua empresa devolve para o fornecedor. Você emite uma NF-e de saída de devolução, referenciando a nota de compra original.",
          "Recusa no ato da entrega: se o cliente recusa a mercadoria na porta, sem aceitá-la, a mercadoria retorna com a própria nota de venda, acompanhada da declaração de recusa — não se emite devolução, porque a entrega nunca aconteceu. Confirme o procedimento com a contabilidade, pois há regras estaduais específicas.",
        ],
      },
      { type: "heading", text: "CFOP da devolução: 1.202, 2.202, 5.202 e 6.202" },
      {
        type: "list",
        items: [
          "Devolução de venda (entrada na sua empresa): CFOP 1.202 para venda dentro do estado e 2.202 para venda interestadual. É a nota que anula a venda e permite recuperar o ICMS destacado.",
          "Devolução de compra (saída da sua empresa): CFOP 5.202 para fornecedor do mesmo estado e 6.202 para fornecedor de outro estado.",
          "Finalidade da NF-e: marque \"Devolução\" (finalidade 4) — é isso que liga a nota nova à operação original no sistema da SEFAZ.",
          "Referência obrigatória: informe a chave de acesso da nota original que está sendo devolvida, total ou parcialmente.",
        ],
      },
      { type: "heading", text: "Impostos: a devolução espelha a nota original" },
      {
        type: "paragraph",
        text: "A regra de ouro da devolução é espelhar a nota original: mesmos produtos, quantidades devolvidas, valores e impostos destacados na operação de origem. É esse espelhamento que permite anular o débito de ICMS da venda (ou estornar o crédito da compra) sem sobra nem falta. Se a devolução é parcial, espelhe só os itens e quantidades que voltaram. Frete, seguro e outras despesas seguem o que foi destacado na nota original e o acordo comercial entre as partes — na dúvida, alinhe com a contabilidade antes de emitir.",
      },
      {
        type: "paragraph",
        text: "Atenção ao prazo: a recuperação do imposto na devolução depende de a mercadoria retornar dentro das condições e prazos da legislação estadual. Devolução muito antiga pode não gerar o mesmo crédito. Quanto antes a devolução for documentada, mais limpa a operação.",
      },
      { type: "heading", text: "Como emitir a nota de devolução passo a passo" },
      {
        type: "list",
        items: [
          "Localize a nota original: chave de acesso, itens, valores e impostos destacados. A devolução nasce dela.",
          "Natureza da operação: \"Devolução de venda\" ou \"Devolução de compra\", conforme o caso.",
          "Finalidade: selecione \"Devolução\" e referencie a chave da nota original.",
          "Itens: somente o que está voltando, com os mesmos valores e impostos da nota de origem.",
          "CFOP: 1.202/2.202 na devolução de venda; 5.202/6.202 na devolução de compra.",
          "Dados complementares: motivo da devolução (defeito, desistência, erro de quantidade etc.) e qualquer informação que amarre a operação.",
          "Transporte: informe quem transporta o retorno; a mercadoria devolvida também circula com documento.",
        ],
      },
      { type: "heading", text: "Erros mais comuns na devolução" },
      {
        type: "list",
        items: [
          "Cancelar a nota de venda depois que a mercadoria já circulou, em vez de emitir a devolução.",
          "Emitir a devolução sem referenciar a chave da nota original — a SEFAZ pode rejeitar e o crédito fica sem lastro.",
          "Valores ou impostos diferentes dos da nota original, gerando diferença de crédito/débito.",
          "CFOP de venda ou de remessa numa devolução, descaracterizando a operação.",
          "Devolução de cliente pessoa física sem nota de entrada, deixando o retorno sem documento e o estoque furado.",
        ],
      },
      { type: "heading", text: "Devolução no EmitaGo" },
      {
        type: "paragraph",
        text: "No EmitaGo, a nota de devolução sai a partir da nota original, com finalidade, CFOP e referência certos, em segundos — no computador, no celular ou na maquininha. E o mesmo sistema cuida de toda a sua emissão: NF-e, NFC-e, NFS-e, CT-e, MDF-e e CIOT, a partir de R$ 60 por CNPJ/mês, sem fidelidade e com suporte humano das 7h à meia-noite. Conheça os [planos](https://www.emitago.com.br/planos) e emita sem dor de cabeça.",
      },
    ],
  },
];
