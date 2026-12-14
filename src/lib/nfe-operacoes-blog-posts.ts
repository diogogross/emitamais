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
  {
    slug: "remessa-para-conserto-cfop-5915-prazo-180-dias",
    category: "Notas Fiscais",
    title: "Remessa para conserto: CFOP 5.915 e prazo de 180 dias",
    seoTitle: "Remessa para conserto: CFOP 5.915 e prazo de 180 dias | EmitaGo",
    excerpt:
      "Remessa para conserto usa CFOP 5.915/6.915, retorno 5.916/6.916 e, em regra, prazo de 180 dias com ICMS suspenso. Veja o passo a passo, peças, garantia e o que acontece se o bem não voltar.",
    date: "14 Dec 2026",
    updatedAt: "14 Dec 2026",
    readMin: 7,
    image: "/images/blog/nfe-cfop.svg",
    imageWidth: 1200,
    imageHeight: 675,
    imageAlt: "Ilustração sobre CFOP na remessa de mercadoria para conserto",
    author: "Equipe EmitaGo",
    content: [
      {
        type: "paragraph",
        text: "Equipamento quebrou e precisa ir para a assistência técnica: qual nota acompanha o bem, qual CFOP usar e quanto tempo ele pode ficar fora? A remessa para conserto é uma NF-e modelo 55 de saída, com CFOP 5.915 dentro do estado ou 6.915 para outro estado, sem destaque de ICMS enquanto o bem retorna dentro do prazo — em regra, 180 dias contados da saída, conforme a legislação de cada estado. Na volta, quem consertou emite a nota de retorno com CFOP 5.916/6.916. Este guia mostra o ciclo completo: ida, retorno, peças trocadas, garantia e o que acontece se o prazo estourar. Para os outros tipos de remessa, veja o guia geral de [nota fiscal de remessa](https://www.emitago.com.br/blog/nota-fiscal-de-remessa-como-emitir).",
      },
      { type: "quote", text: "No conserto, o bem sai e volta sem mudar de dono. A nota de remessa é a prova disso — e o prazo de retorno é o que mantém o ICMS suspenso." },
      { type: "heading", text: "O ciclo do conserto em quatro CFOPs" },
      {
        type: "paragraph",
        text: "A tabela oficial de CFOP (Anexo II do Convênio SINIEF s/nº de 1970) tem códigos próprios para o conserto. O primeiro dígito indica o destino: 5 é operação dentro do estado, 6 é para outro estado, e 1 e 2 são as entradas correspondentes. São quatro registros, dois em cada empresa:",
      },
      {
        type: "list",
        items: [
          "5.915 / 6.915 — Remessa de mercadoria ou bem para conserto ou reparo: quem é dono do bem emite ao mandar para a assistência.",
          "1.915 / 2.915 — Entrada de mercadoria ou bem recebido para conserto ou reparo: quem vai consertar registra a entrada do bem.",
          "5.916 / 6.916 — Retorno de mercadoria ou bem recebido para conserto ou reparo: quem consertou emite ao devolver o bem ao dono.",
          "1.916 / 2.916 — Retorno de mercadoria ou bem remetido para conserto ou reparo: o dono registra a volta e encerra o ciclo.",
        ],
      },
      {
        type: "paragraph",
        text: "O erro mais comum é inverter os papéis: o dono do bem não usa o 5.916, e a assistência não usa o 5.915 na devolução. Cada um emite a sua nota de saída — remessa na ida, retorno na volta — referenciando a chave de acesso da nota anterior.",
      },
      { type: "heading", text: "ICMS suspenso e o prazo de 180 dias" },
      {
        type: "paragraph",
        text: "Na remessa para conserto, o ICMS em geral fica suspenso: não se destaca o imposto na saída nem no retorno, desde que o bem volte ao estabelecimento de origem dentro do prazo legal. Nas operações interestaduais, a suspensão vem do Convênio ICM 15/74, com prazo de retorno de 180 dias contados da saída. Nas operações internas, cada estado define a regra no seu regulamento — a maioria também trabalha com 180 dias, mas há exceções, então confirme o prazo da sua UF com a contabilidade antes de emitir.",
      },
      {
        type: "paragraph",
        text: "Suspensão não é isenção: é um imposto adiado e condicionado. Se o bem não retornar no prazo, a suspensão é descaracterizada e o ICMS passa a ser devido sobre a operação, com os acréscimos cabíveis — mesmo que o bem volte depois. Por isso, trate cada remessa como um vencimento: anote a data limite, cobre a assistência antes dela e, se o conserto for demorar, peça a prorrogação do prazo ao fisco estadual antes do vencimento, nos casos em que a legislação permite (em vários estados, por até igual período, mediante requerimento fundamentado).",
      },
      { type: "heading", text: "Peças trocadas e serviço: notas separadas" },
      {
        type: "paragraph",
        text: "A nota de retorno com CFOP 5.916/6.916 acoberta só a volta do bem do cliente, pelo mesmo valor da remessa. O que a assistência vendeu ou prestou vai em documento próprio:",
      },
      {
        type: "list",
        items: [
          "Peças novas aplicadas no conserto: são mercadoria vendida pela assistência — NF-e de venda (CFOP 5.101/5.102 ou 6.101/6.102, conforme o caso), com destaque de ICMS quando devido, em nome do dono do bem.",
          "Mão de obra do conserto: é serviço — NFS-e emitida pela assistência, com ISS conforme o município.",
          "Bem que não tem conserto e é substituído por um novo: a saída do bem novo é operação tributada normalmente, não é simples retorno de conserto.",
        ],
      },
      {
        type: "paragraph",
        text: "Misturar tudo numa nota só — bem do cliente, peça nova e serviço com o mesmo CFOP — bagunça o estoque dos dois lados e pode gerar imposto indevido ou falta de recolhimento. Separe: retorno do bem, venda da peça, nota do serviço.",
      },
      { type: "heading", text: "E na garantia? Não existe CFOP de garantia" },
      {
        type: "paragraph",
        text: "A tabela de CFOP não tem código de garantia nem de simples remessa. Bem enviado para conserto em garantia segue o mesmo caminho: remessa com 5.915/6.915 e retorno com 5.916/6.916. Já a troca de peça em garantia tem tratamento próprio em alguns estados: em São Paulo, por exemplo, a SEFAZ orienta que a peça nova enviada em substituição saia com nota de venda (CFOP 5.101/5.102) com destaque do ICMS, acompanhada do retorno simbólico da peça defeituosa. Como o entendimento varia por UF, confirme o procedimento do seu estado com a contabilidade antes de operar em garantia em volume.",
      },
      { type: "heading", text: "Como emitir a remessa para conserto passo a passo" },
      {
        type: "list",
        items: [
          "Natureza da operação: \"Remessa para conserto ou reparo\" — descreva o motivo real, não \"venda\" nem \"outras saídas\".",
          "Destinatário: a assistência técnica que vai receber o bem, com CNPJ/CPF, inscrição estadual e endereço completos.",
          "Itens: o bem que está saindo, com descrição, NCM, quantidade e valor — em regra, o valor contábil ou de custo registrado no estoque/ativo.",
          "CFOP: 5.915 se a assistência fica no mesmo estado, 6.915 se fica em outro estado.",
          "Impostos: sem destaque de ICMS (suspensão), com CST/CSOSN compatível e a observação do benefício nos dados complementares, quando a legislação estadual exigir.",
          "Dados complementares: número da ordem de serviço, defeito relatado, prazo previsto de retorno e, se houver, o número de série do equipamento.",
          "Transporte: informe quem transporta; o DANFE acompanha o bem até a assistência.",
        ],
      },
      { type: "heading", text: "Como emitir o retorno do conserto" },
      {
        type: "list",
        items: [
          "Quem emite é a assistência, com natureza \"Retorno de mercadoria ou bem recebido para conserto ou reparo\".",
          "CFOP 5.916 (mesmo estado) ou 6.916 (outro estado), referenciando a chave de acesso da nota de remessa original.",
          "Mesmo bem, mesma quantidade e mesmo valor da remessa, sem destaque de ICMS sobre o bem.",
          "Peças aplicadas e mão de obra faturadas à parte, como explicado acima.",
          "O dono do bem registra a entrada do retorno (1.916/2.916) e baixa a remessa em aberto no controle de prazos.",
        ],
      },
      { type: "heading", text: "Erros mais comuns na remessa para conserto" },
      {
        type: "list",
        items: [
          "Emitir a ida como venda (5.102) e pagar ICMS sobre um bem que continua sendo seu.",
          "Usar 5.949 (outras saídas) tendo CFOP próprio para conserto — a operação fica descaracterizada.",
          "Não controlar o prazo de 180 dias e descobrir o estouro só numa fiscalização, com ICMS e multa.",
          "Retorno sem referenciar a chave da remessa, deixando o ciclo aberto no sistema da SEFAZ.",
          "Incluir peça nova e serviço na nota de retorno, misturando mercadoria do cliente com venda da assistência.",
          "Mandar o bem sem nota nenhuma \"porque é só um conserto\" — mercadoria sem documento pode ser apreendida no trânsito.",
        ],
      },
      { type: "heading", text: "Perguntas frequentes sobre remessa para conserto" },
      {
        type: "paragraph",
        text: "Qual o CFOP da remessa para conserto? 5.915 dentro do estado e 6.915 para outro estado. O retorno usa 5.916/6.916. Qual o prazo para o bem voltar? Em regra 180 dias contados da saída nas operações interestaduais (Convênio ICM 15/74); nas internas, vale o prazo do regulamento do seu estado — confirme com a contabilidade. Tem ICMS na remessa para conserto? Não há destaque enquanto o bem retorna no prazo: o imposto fica suspenso. Se não voltar, a suspensão cai e o ICMS é devido. Quem emite a nota de retorno? A assistência técnica que fez o conserto, referenciando a nota de remessa. E se trocou peça? A peça nova vai em nota de venda separada, e a mão de obra em NFS-e.",
      },
      { type: "heading", text: "Remessa para conserto no EmitaGo" },
      {
        type: "paragraph",
        text: "No EmitaGo, a NF-e de remessa para conserto e a nota de retorno saem com natureza, CFOP e referência certos em segundos — no computador, no celular ou na maquininha, junto com a NFS-e do serviço e a nota das peças. O mesmo sistema emite NF-e, NFC-e, NFS-e, CT-e, MDF-e e CIOT por R$ 60,00 por CNPJ/mês (R$ 40,00 por CNPJ acima de 5 CNPJs), sem fidelidade e com suporte humano das 07h às 00h. Conheça a [solução de NF-e](https://www.emitago.com.br/solucoes/nfe), veja os [planos](https://www.emitago.com.br/planos) e chame a equipe no [WhatsApp](https://wa.me/5554991193146?text=Ol%C3%A1%2C%20quero%20emitir%20nota%20de%20remessa%20para%20conserto%20no%20EmitaGo.) para começar a emitir hoje.",
      },
      { type: "heading", text: "Fontes oficiais para conferir" },
      {
        type: "source",
        label: "Ajuste SINIEF 03/2024 — Tabela de CFOP (Anexo II do Convênio s/nº de 1970)",
        href: "https://app1.sefaz.mt.gov.br/Sistema/Legislacao/legislacaotribut.nsf/2b2e6c5ed54869788425671300480214/8cb9fa40a3b4188f03258b11004c7e12?OpenDocument",
      },
      {
        type: "source",
        label: "SEFAZ-PE — Manual de remessa para conserto (prazos e procedimentos)",
        href: "https://www.sefaz.pe.gov.br/Publicacoes/Manuais%20de%20Duvidas%20Tributrias%20%20Informativos%20Fiscai/REMESSA%20PARA%20CONSERTO.pdf",
      },
    ],
  },
];
