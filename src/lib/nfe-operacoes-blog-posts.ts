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
    title: "Nota fiscal de devolução: erro aqui perde o ICMS",
    seoTitle: "Nota fiscal de devolução: como emitir sem perder ICMS | EmitaGo",
    excerpt:
      "Cliente devolveu a mercadoria e a nota de venda já circulou? Cancelar não pode: emita a nota fiscal de devolução finalidade 4, CFOP 1.202/5.202, espelhando a nota original — ou o ICMS da venda fica perdido. Passo a passo completo.",
    date: "11 Dec 2026",
    updatedAt: "28 Dec 2026",
    readMin: 8,
    image: "/images/blog/nfe-danfe.svg",
    imageWidth: 1200,
    imageHeight: 675,
    imageAlt: "Ilustração de DANFE da nota fiscal de devolução",
    author: "Equipe EmitaGo",
    content: [
      {
        type: "paragraph",
        text: "A mercadoria voltou e a nota de venda já circulou? Não cancele: o caminho é a nota fiscal de devolução, finalidade 4, referenciando a chave da nota original e espelhando itens, valores e impostos — é ela que anula a operação e recupera o ICMS destacado. Cliente desistiu, produto com defeito, quantidade errada, compra que não serviu: neste guia você vê a diferença entre devolução e cancelamento, quem emite em cada situação, os CFOPs 1.202/2.202 e 5.202/6.202 e o passo a passo. Se a mercadoria saiu sem ser venda, o tema é outro: veja o guia de [nota fiscal de remessa](https://www.emitago.com.br/blog/nota-fiscal-de-remessa-como-emitir). Se o cliente nem aceitou receber, veja [recusa de mercadoria na entrega](https://www.emitago.com.br/blog/recusa-de-mercadoria-na-entrega-nfe-2027). Para emitir sem erro, conheça a [solução de NF-e](https://www.emitago.com.br/solucoes/nfe) do EmitaGo por R$ 60,00 por CNPJ/mês (R$ 40,00 acima de 5 CNPJs): veja os [planos](https://www.emitago.com.br/planos) ou chame no [WhatsApp](https://wa.me/5554991193146?text=Ol%C3%A1%2C%20quero%20emitir%20nota%20fiscal%20de%20devolu%C3%A7%C3%A3o%20no%20EmitaGo.).",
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
          "Recusa no ato da entrega: se o cliente recusa a mercadoria na porta, sem aceitá-la, não é devolução finalidade 4 — a entrega nunca aconteceu. A partir de 01/01/2027 o retorno usa nota de crédito tipo 03 ou 06, ou nota de débito tipo 09 na recusa parcial de contribuinte do ICMS (Ajuste SINIEF 49/2025). Veja o guia de [recusa de mercadoria na entrega](https://www.emitago.com.br/blog/recusa-de-mercadoria-na-entrega-nfe-2027).",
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
        text: "No EmitaGo, a nota de devolução sai a partir da nota original, com finalidade, CFOP e referência certos, em segundos — no computador, no celular ou na maquininha. E o mesmo sistema cuida de toda a sua emissão: NF-e, NFC-e, NFS-e, CT-e, MDF-e e CIOT, a partir de R$ 60 por CNPJ/mês, sem fidelidade e com suporte humano das 7h à meia-noite. Conheça a [solução de NF-e](https://www.emitago.com.br/solucoes/nfe), veja os [planos](https://www.emitago.com.br/planos) e chame a equipe no [WhatsApp](https://wa.me/5554991193146?text=Ol%C3%A1%2C%20quero%20emitir%20nota%20fiscal%20de%20devolu%C3%A7%C3%A3o%20no%20EmitaGo.) para emitir sem dor de cabeça.",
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
  {
    slug: "remessa-para-industrializacao-cfop-5901-retorno",
    category: "Notas Fiscais",
    title: "Remessa para industrialização: CFOP 5.901 e retorno",
    seoTitle: "Remessa para industrialização: CFOP 5.901 | EmitaGo",
    excerpt:
      "Remessa para industrialização por encomenda usa CFOP 5.901/6.901, retorno 5.902/6.902 e cobrança do industrializador no 5.124/6.124. Veja o passo a passo, o prazo de retorno e os erros que fazem o ICMS ser cobrado.",
    date: "21 Dec 2026",
    updatedAt: "21 Dec 2026",
    readMin: 7,
    image: "/images/blog/nfe-cfop.svg",
    imageWidth: 1200,
    imageHeight: 675,
    imageAlt: "Ilustração sobre CFOP na remessa para industrialização por encomenda",
    author: "Equipe EmitaGo",
    content: [
      {
        type: "paragraph",
        text: "Você manda matéria-prima para outra empresa pintar, montar, beneficiar ou transformar — e o produto volta pronto para você vender. Qual nota acompanha a ida, qual acompanha a volta e onde entra a cobrança de quem industrializou? A remessa para industrialização por encomenda é uma NF-e modelo 55 de saída com CFOP 5.901 dentro do estado ou 6.901 para outro estado, em regra com ICMS suspenso. No retorno, o industrializador emite uma única NF-e com duas linhas fiscais: 5.902/6.902 para os insumos que você enviou e 5.124/6.124 para a mão de obra e o material dele. Este guia mostra o ciclo completo, o prazo para o produto voltar e o que acontece com insumo não usado, sobra e perda. Para os outros tipos de remessa, veja o guia geral de [nota fiscal de remessa](https://www.emitago.com.br/blog/nota-fiscal-de-remessa-como-emitir).",
      },
      { type: "quote", text: "Na industrialização por encomenda, o insumo não muda de dono: ele sai com 5.901 e volta com 5.902, pelo mesmo valor. Quem cobra pelo serviço é o 5.124." },
      { type: "heading", text: "O ciclo da industrialização nos CFOPs certos" },
      {
        type: "paragraph",
        text: "A tabela oficial de CFOP (Anexo II do Convênio SINIEF s/nº de 1970, na redação do Ajuste SINIEF 03/2024) tem códigos próprios para cada ponta da operação. O primeiro dígito indica o destino: 5 é dentro do estado, 6 é para outro estado, e 1 e 2 são as entradas correspondentes:",
      },
      {
        type: "list",
        items: [
          "5.901 / 6.901 — Remessa para industrialização por encomenda: quem é dono do insumo (autor da encomenda) emite ao mandar a matéria-prima para o industrializador.",
          "1.901 / 2.901 — Entrada para industrialização por encomenda: o industrializador registra a entrada dos insumos recebidos.",
          "5.902 / 6.902 — Retorno de mercadoria utilizada na industrialização por encomenda: o industrializador devolve, no papel, os insumos incorporados ao produto final, pelo mesmo valor da remessa.",
          "5.124 / 6.124 — Industrialização efetuada para outra empresa: o industrializador cobra a mão de obra e as mercadorias dele empregadas no processo (inclusive energia e combustíveis, quando for o caso).",
          "1.902 / 2.902 e 1.124 / 2.124 — o autor da encomenda registra a volta dos insumos e a industrialização cobrada.",
          "5.903 / 6.903 — Retorno de mercadoria recebida para industrialização e não aplicada no processo: é o insumo que sobrou sem uso e volta como veio.",
        ],
      },
      {
        type: "paragraph",
        text: "Detalhe que evita rejeição e cobrança indevida: o retorno não são duas notas separadas por obrigação. A regra, confirmada nas respostas de consulta da SEFAZ-SP, é uma única NF-e de retorno com linhas separadas por CFOP — 5.124 para o que o industrializador cobra e 5.902 para os insumos do encomendante. Se o seu sistema emitir duas notas, confira com o contador se a UF aceita; o desenho fiscal esperado é a nota única com os dois CFOPs.",
      },
      { type: "heading", text: "Passo a passo da remessa (ida)" },
      {
        type: "list",
        items: [
          "Natureza da operação: \"Remessa para industrialização por encomenda\", com CFOP 5.901 (mesmo estado) ou 6.901 (outro estado) item a item.",
          "Destinatário: o industrializador, com CNPJ, inscrição estadual e endereço completos — é ele quem vai lançar a entrada 1.901/2.901.",
          "Produtos: os insumos que estão saindo de verdade, com descrição, NCM, quantidade, unidade e valor real de custo/estoque. Valor zerado ou simbólico quebra a conferência do retorno, que precisa fechar pelo mesmo valor.",
          "Impostos: em regra sem destaque de ICMS, porque a saída fica com o imposto suspenso, condicionado ao retorno no prazo. Informe o CST/CSOSN compatível com a suspensão e a observação do fundamento legal da sua UF nos dados complementares, quando a legislação estadual exigir.",
          "Dados complementares: número do pedido, da ordem de serviço ou do contrato, e o prazo previsto de retorno. Isso amarra a remessa à encomenda e facilita a fiscalização dos dois lados.",
          "Transporte: transportador e placa quando houver; CT-e e MDF-e quando a operação exigir documento de transporte e manifesto.",
        ],
      },
      {
        type: "paragraph",
        text: "Pré-condição importante: o regime pressupõe que o autor da encomenda seja contribuinte do ICMS e forneça todas — ou pelo menos as principais — matérias-primas do processo. Se quem \"encomenda\" não manda insumo nenhum e só compra o produto pronto, não é industrialização por encomenda: é compra e venda, com CFOP de venda e imposto normal. Usar 5.901 para disfarçar venda é o erro que mais gera autuação nessa operação.",
      },
      { type: "heading", text: "Passo a passo do retorno (volta)" },
      {
        type: "list",
        items: [
          "O industrializador emite uma única NF-e em nome do autor da encomenda, referenciando a chave da NF-e de remessa original.",
          "Linha 5.902/6.902: os insumos recebidos e incorporados ao produto final, nas quantidades e pelo mesmo valor da remessa, sem destaque de ICMS (suspensão).",
          "Linha 5.124/6.124: o valor cobrado pela industrialização — mão de obra mais mercadorias do próprio industrializador empregadas. Aqui o ICMS é cobrado quando devido; em operação interna em alguns estados, como São Paulo, a parcela da mão de obra pode ter diferimento para a saída seguinte do encomendante (Portaria CAT 22/2007). Confira a regra da UF dos dois estabelecimentos.",
          "Insumo não aplicado: volta em linha 5.903/6.903, também sem destaque. Sobra do processo (retalho, resíduo aproveitável) retorna como outra saída, CFOP 5.949/6.949, conforme a orientação da SEFAZ-SP.",
          "O autor da encomenda lança as entradas 1.902/2.902 e 1.124/2.124, baixa o estoque de insumos em poder de terceiros e dá entrada no produto acabado pelo custo total: insumos mais industrialização.",
        ],
      },
      { type: "heading", text: "Qual é o prazo para o produto voltar?" },
      {
        type: "paragraph",
        text: "A suspensão do ICMS é condicionada ao retorno — real ou simbólico — dentro do prazo da legislação estadual, e esse prazo não é igual no Brasil inteiro. Em São Paulo, o artigo 409 do RICMS/2000 fixa 180 dias contados da saída, prorrogáveis a critério do fisco por igual período, com uma segunda prorrogação excepcional de mais 180 dias. Outros estados trabalham com prazos diferentes (Pernambuco, por exemplo, prevê até 360 dias no seu manual de remessa para industrialização). Antes de remeter, confirme o prazo e a forma de prorrogação no regulamento da UF de origem — e peça a prorrogação antes de o prazo vencer, não depois.",
      },
      {
        type: "paragraph",
        text: "Se o prazo estourar sem retorno real ou simbólico, a suspensão cai: o autor da encomenda deve o ICMS da saída original, com atualização monetária e acréscimos legais, recolhido por nota complementar ao industrializador (em SP, artigo 410 do RICMS/2000). Ou seja: controlar a data de cada remessa em aberto não é burocracia, é o que mantém o imposto suspenso.",
      },
      { type: "heading", text: "E se o produto pronto for direto para o cliente?" },
      {
        type: "paragraph",
        text: "Existe o retorno simbólico: o produto acabado não volta fisicamente para o encomendante, mas a operação se encerra no papel dentro do prazo. No desenho paulista (artigo 408 do RICMS/2000), o autor da encomenda emite a nota de venda ao adquirente final (CFOP 5.101/6.101), o industrializador emite a nota que acompanha o transporte até esse adquirente por conta e ordem do encomendante, e emite também o retorno simbólico ao encomendante com 5.124 e 5.902. Quando o insumo foi comprado pelo encomendante e entregue pelo fornecedor direto no industrializador, sem transitar pelo encomendante, os códigos mudam para a família por conta e ordem: remessa simbólica 5.924/6.924, retorno 5.925/6.925 e industrialização 5.125/6.125. É a variação que mais pede ajuda do contador — monte o desenho com ele antes da primeira operação, porque cada UF detalha o procedimento.",
      },
      { type: "heading", text: "Perda de insumo no processo: como documentar" },
      {
        type: "paragraph",
        text: "Perda inerente ao processo (evaporação, apara normal, quebra esperada) não se contabiliza à parte: o insumo perdido retorna incluído no total do 5.902/6.902. Perda não inerente — roubo, dano, erro que destruiu material — precisa aparecer discriminada e quantificada na NF-e de retorno, em linha 5.949/6.949, e o encomendante, ao receber simbolicamente essa quantidade, emite nota de baixa de estoque por perda (CFOP 5.927), sem destaque, com estorno de crédito quando for o caso. Esconder perda fora do normal dentro do 5.902 é o que transforma um problema operacional em problema fiscal.",
      },
      { type: "heading", text: "Erros mais comuns na remessa para industrialização" },
      {
        type: "list",
        items: [
          "Usar CFOP de venda (5.101/5.102) na remessa e pagar ICMS que estava suspenso — ou o contrário: usar 5.901 numa venda de verdade.",
          "Valor dos insumos zerado, simbólico ou diferente no retorno: o 5.902 precisa fechar com o valor que saiu no 5.901.",
          "Cobrar a mão de obra em NFS-e de serviço quando a operação é industrialização por conta de terceiro sujeita ao ICMS: a cobrança vai na própria NF-e de retorno, no 5.124/6.124.",
          "Esquecer o insumo não usado: o que não foi aplicado volta no 5.903/6.903, não some do estoque em poder de terceiros.",
          "Perder o prazo de retorno sem pedir prorrogação: a suspensão cai e o ICMS da saída passa a ser devido com acréscimos.",
          "Não referenciar a chave da NF-e de remessa na nota de retorno, quebrando o vínculo que a fiscalização usa para conferir o ciclo.",
        ],
      },
      { type: "heading", text: "Perguntas frequentes" },
      {
        type: "paragraph",
        text: "Remessa para industrialização paga imposto? Na ida e no retorno dos insumos, em regra não: o ICMS fica suspenso, desde que o produto retorne (real ou simbolicamente) dentro do prazo estadual. O imposto aparece na cobrança do industrializador (5.124/6.124, quando devido) e na venda do produto acabado pelo encomendante. O IPI segue regra própria do Regulamento do IPI, com suspensão nas hipóteses previstas e exceções por produto — confirme o enquadramento com o contador.",
      },
      {
        type: "paragraph",
        text: "Qual CFOP uso se o industrializador fica em outro estado? O mesmo código com o primeiro dígito 6: remessa 6.901, retorno dos insumos 6.902, industrialização cobrada 6.124 e insumo não aplicado 6.903. As entradas correspondentes começam com 2.",
      },
      {
        type: "paragraph",
        text: "Posso mandar insumo para industrializar sem nota, só com romaneio? Não. A mercadoria em trânsito precisa da NF-e de remessa autorizada; romaneio e ordem de serviço complementam, mas não substituem o documento fiscal — sem ele, a carga fica irregular e o retorno não tem como ser vinculado.",
      },
      { type: "heading", text: "Remessa para industrialização no EmitaGo" },
      {
        type: "paragraph",
        text: "No EmitaGo, a NF-e de remessa para industrialização e a nota de retorno saem com natureza, CFOP e referência certos em segundos — no computador, no celular ou na maquininha, junto com a nota de venda do produto acabado. O mesmo sistema emite NF-e, NFC-e, NFS-e, CT-e, MDF-e e CIOT por R$ 60,00 por CNPJ/mês (R$ 40,00 por CNPJ acima de 5 CNPJs), sem fidelidade e com suporte humano das 07h às 00h. Conheça a [solução de NF-e](https://www.emitago.com.br/solucoes/nfe), veja os [planos](https://www.emitago.com.br/planos) e chame a equipe no [WhatsApp](https://wa.me/5554991193146?text=Ol%C3%A1%2C%20quero%20emitir%20nota%20de%20remessa%20para%20industrializa%C3%A7%C3%A3o%20no%20EmitaGo.) para começar a emitir hoje.",
      },
      { type: "heading", text: "Fontes oficiais para conferir" },
      {
        type: "source",
        label: "SEFAZ-SP — Resposta à Consulta 25399/2022 (CFOPs 5.901, 5.902, 5.124, 5.903 e 5.949 na industrialização por conta de terceiro)",
        href: "https://legislacao.fazenda.sp.gov.br/Paginas/RC25399_2022.aspx",
      },
      {
        type: "source",
        label: "SEFAZ-SP — Resposta à Consulta 25279/2022 (prazo de 180 dias, perda de insumos e retorno)",
        href: "https://legislacao.fazenda.sp.gov.br/Paginas/RC25279_2022.aspx",
      },
      {
        type: "source",
        label: "SEFAZ-PE — Manual de remessa para industrialização (suspensão, CFOPs e prazo de retorno)",
        href: "https://www.sefaz.pe.gov.br/Publicacoes/Novo%20regulamento%20ICMS/Informativos%20a%20partir%20de%2001.10.2017/REMESSA%20PARA%20INDUSTRIALIZA%c3%87%c3%83O.pdf",
      },
    ],
  },
  {
    slug: "recusa-de-mercadoria-na-entrega-nfe-2027",
    category: "Notas Fiscais",
    title: "Recusou a mercadoria? Nova NF-e obrigatória em 2027",
    seoTitle: "Recusa de mercadoria na entrega: NF-e em 2027 | EmitaGo",
    excerpt:
      "Cliente recusou a mercadoria na entrega ou não foi localizado? A partir de 01/01/2027 o retorno exige NF-e de crédito tipo 03 ou 06 — ou débito tipo 09. Veja quem emite em cada caso, sem cancelar a nota original.",
    date: "28 Dec 2026",
    updatedAt: "28 Dec 2026",
    readMin: 7,
    image: "/images/blog/nfe-danfe.svg",
    imageWidth: 1200,
    imageHeight: 675,
    imageAlt: "Ilustração de DANFE da NF-e de retorno por recusa de mercadoria na entrega",
    author: "Equipe EmitaGo",
    content: [
      {
        type: "paragraph",
        text: "O caminhão voltou com a carga: o cliente recusou a mercadoria na porta ou simplesmente não foi localizado na tentativa de entrega. E agora — cancela a NF-e de venda, emite devolução ou não emite nada? A resposta muda em 01/01/2027: o procedimento do Ajuste SINIEF 49/2025, que já produz efeitos desde 03/08/2026, passa a ser obrigatório para os contribuintes. Na recusa total ou na não localização, quem vendeu emite NF-e de entrada com finalidade 5 (nota de crédito), tipo 03. Na recusa parcial, depende de quem comprou: se não é contribuinte do ICMS, quem vendeu emite nota de crédito tipo 06; se é contribuinte, o próprio comprador emite NF-e de saída com finalidade 6 (nota de débito), tipo 09. Cancelar a nota original não é o caminho: a mercadoria circulou. Neste guia você vê os três cenários, os campos que a norma já define e os eventos que acompanham o retorno. Se o cliente aceitou a mercadoria e só depois devolveu, o caso é outro: veja o guia de [nota fiscal de devolução](https://www.emitago.com.br/blog/nota-fiscal-de-devolucao-como-emitir). E se o seu emissor atual não tem nota de crédito e de débito, conheça a [solução de NF-e](https://www.emitago.com.br/solucoes/nfe) do EmitaGo, por R$ 60,00 por CNPJ/mês (R$ 40,00 por CNPJ acima de 5 CNPJs): veja os [planos](https://www.emitago.com.br/planos) ou chame no [WhatsApp](https://wa.me/5554991193146?text=Ol%C3%A1%2C%20quero%20emitir%20NF-e%20de%20retorno%20por%20recusa%20no%20EmitaGo.).",
      },
      { type: "quote", text: "Recusa na entrega não é devolução nem cancelamento: a partir de 01/01/2027, o retorno tem nota própria — crédito 03, crédito 06 ou débito 09, conforme o caso." },
      { type: "heading", text: "Recusa, devolução e cancelamento: três coisas diferentes" },
      {
        type: "list",
        items: [
          "Cancelamento: só antes da circulação da mercadoria e, em regra, em até 24 horas da autorização. Se a carga saiu e voltou recusada, a operação existiu — a nota original não pode ser cancelada.",
          "Devolução (finalidade 4): o cliente recebeu a mercadoria, aceitou a entrega e depois devolveu — defeito, desistência, quantidade errada. É a nota que espelha a venda original.",
          "Recusa na entrega: o cliente não aceitou receber, total ou parcialmente, ou não foi localizado. O retorno é documentado pelas notas de crédito e de débito do Ajuste SINIEF 49/2025, criadas para os ajustes de IBS e CBS e adaptadas ao ICMS.",
        ],
      },
      {
        type: "paragraph",
        text: "A confusão entre os três é o erro mais comum — e o mais caro: cancelar nota de mercadoria que circulou, ou emitir devolução finalidade 4 para uma recusa, deixa estoque, imposto e documento sem bater. A regra da recusa mudou duas vezes em 2026: o Ajuste SINIEF 8/2026 unificou o procedimento no remetente, e o Ajuste SINIEF 34/2026, publicado em 14/09/2026, restabeleceu a distinção entre destinatário contribuinte e não contribuinte do ICMS na recusa parcial. O tipo 09 da nota de débito entrou no leiaute em produção em 14/12/2026, pela Nota Técnica 2025.002 v1.60. Ou seja: quem configurou o sistema no meio do ano precisa conferir de novo antes de janeiro.",
      },
      { type: "heading", text: "Quem emite a nota em cada cenário" },
      {
        type: "list",
        items: [
          "Recusa total ou destinatário não localizado: quem vendeu (remetente da NF-e original) emite NF-e de entrada para anular toda a operação — finalidade 5, nota de crédito tipo 03 (retorno por recusa total na entrega ou por não localização do destinatário).",
          "Recusa parcial de quem não é contribuinte do ICMS (consumidor final, por exemplo): quem vendeu emite NF-e de entrada só dos itens recusados — finalidade 5, nota de crédito tipo 06 (retorno por recusa parcial na entrega).",
          "Recusa parcial de contribuinte do ICMS: quem comprou (destinatário da nota original) emite NF-e de saída dos itens recusados — finalidade 6, nota de débito tipo 09 (retorno por recusa parcial na entrega). Aqui muda até quem assina a nota: não é o vendedor.",
        ],
      },
      {
        type: "paragraph",
        text: "A SEFAZ-SP confirmou esse desenho na Resposta à Consulta Tributária 33716/2026: na recusa total, o remetente emite a NF-e de entrada com as adaptações técnicas do Ajuste SINIEF 49/2025; na parcial, o procedimento muda conforme o destinatário seja ou não contribuinte do ICMS, e a observância é obrigatória a partir de 01/01/2027. Para quem vende para empresa contribuinte, isso significa alinhar o processo com o cliente e com a transportadora antes da primeira recusa de janeiro — a nota do retorno parcial não sai mais da sua mão.",
      },
      { type: "heading", text: "Os campos que a norma já define" },
      {
        type: "list",
        items: [
          "Finalidade e tipo: finNFe 5 com tpNFCredito 03 (recusa total/não localização) ou 06 (parcial de não contribuinte); finNFe 6 com tpNFDebito 09 (parcial de contribuinte).",
          "Natureza da operação: \"Retorno por Recusa ou não localização\" nas notas de crédito 03 e 06; \"Retorno por Recusa Parcial\" na nota de débito 09. Copie o texto como a norma define.",
          "Referência à nota original: na recusa total, a chave de acesso da NF-e de saída vai no campo de NF-e referenciada; na parcial, os itens recusados são referenciados item a item, no grupo de documento referenciado.",
          "Itens: somente o que foi recusado ou não entregue, com os dados da nota original — é isso que anula a operação na medida certa, sem sobra.",
          "Destinatário da nota de crédito: o mesmo destinatário da NF-e de saída original, mesmo sendo uma nota de entrada de quem vendeu.",
          "ICMS: destaque quando houver, para desfazer o débito da venda na parte que voltou. O CFOP do item nas notas de crédito 03 e 06 é de devolução de mercadoria (ou 1.949/2.949, conforme a validação da SEFAZ) — confirme o código da sua operação com o contador.",
        ],
      },
      { type: "heading", text: "Os eventos que acompanham o retorno" },
      {
        type: "paragraph",
        text: "A nota nova não anda sozinha. Na recusa total ou na não localização, o destinatário da NF-e original registra o evento \"Operação não Realizada\" ou \"Desconhecimento da Operação\", conforme o caso, e o responsável pelo transporte registra o evento \"Insucesso na Entrega\" da NF-e (ou do CT-e, quando houver conhecimento de transporte). É esse conjunto — nota de retorno mais eventos — que conta a história completa para o fisco: vendeu, tentou entregar, não entregou, voltou. Sem os eventos, a operação original continua parecendo uma venda comum no sistema da SEFAZ.",
      },
      { type: "heading", text: "Passo a passo quando a carga voltar recusada" },
      {
        type: "list",
        items: [
          "Não cancele a NF-e original: a mercadoria circulou e o cancelamento não se aplica.",
          "Classifique o caso: recusa total, não localização ou recusa parcial — e, se parcial, confira se o destinatário é contribuinte do ICMS.",
          "Emita (ou cobre do cliente, na parcial de contribuinte) a nota certa: crédito 03, crédito 06 ou débito 09, referenciando a chave e os itens da nota original.",
          "Confira natureza da operação, destinatário e destaque do ICMS antes de transmitir — são os campos que a norma define e a SEFAZ valida.",
          "Registre os eventos: operação não realizada ou desconhecimento pelo destinatário, insucesso na entrega pelo transportador.",
          "Baixe o estoque e o financeiro só com a nota de retorno autorizada em mãos — é ela o lastro do crédito e da entrada da mercadoria.",
        ],
      },
      { type: "heading", text: "Perguntas frequentes" },
      {
        type: "paragraph",
        text: "Posso só anotar a recusa no verso do DANFE e pronto? Esse era o procedimento antigo, somado à nota de entrada de quem vendeu. Com o Ajuste SINIEF 49/2025 obrigatório a partir de 01/01/2027, o retorno passa a usar as finalidades 5 e 6 com os tipos 03, 06 e 09, além dos eventos eletrônicos. A anotação do motivo continua útil como prova comercial, mas não substitui a nota.",
      },
      {
        type: "paragraph",
        text: "E se a venda foi para consumidor final e ele recusou tudo? É recusa total: quem vendeu emite a nota de crédito tipo 03, de entrada, referenciando a nota original — que pode ser até uma NFC-e do próprio emitente, na mesma UF, conforme a validação do leiaute. Consumidor não emite nota de retorno.",
      },
      {
        type: "paragraph",
        text: "Meu emissor não mostra nota de crédito tipo 06 nem débito tipo 09. E agora? Os tipos são novos no leiaute (o 09 entrou em produção em 14/12/2026) e nem todo sistema já liberou todos. Antes de janeiro, teste a emissão em homologação; se o sistema não tiver os tipos, é hora de trocar de emissor — a obrigação é sua, não do software.",
      },
      { type: "heading", text: "Retorno por recusa no EmitaGo" },
      {
        type: "paragraph",
        text: "No EmitaGo, a NF-e sai com finalidade, tipo, natureza da operação e referência certos em segundos — no computador, no celular ou na maquininha, junto com NFC-e, NFS-e, CT-e, MDF-e e CIOT no mesmo sistema, por R$ 60,00 por CNPJ/mês (R$ 40,00 por CNPJ acima de 5 CNPJs), sem fidelidade e com suporte humano das 07h às 00h. Contador com vários clientes entra na parceria white-label, com painel multi-CNPJ e a logo do escritório. Conheça a [solução de NF-e](https://www.emitago.com.br/solucoes/nfe), veja os [planos](https://www.emitago.com.br/planos) e chame a equipe no [WhatsApp](https://wa.me/5554991193146?text=Ol%C3%A1%2C%20quero%20emitir%20NF-e%20de%20retorno%20por%20recusa%20no%20EmitaGo.) para entrar em 2027 emitindo do jeito que a norma pede.",
      },
      { type: "heading", text: "Fontes oficiais para conferir" },
      {
        type: "source",
        label: "Receita Estadual do RS — Destinatário não localizado ou recusa da entrega: o que fazer (Ajuste SINIEF 49/2025, cláusula quinta)",
        href: "https://atendimento.receita.rs.gov.br/nao-foi-possivel-localizar-o-destinatario-ou-ele-recusou-a-entrega-da-mercadoria-o-que-devo-fazer-nesta-situacao",
      },
      {
        type: "source",
        label: "SEFAZ-SP — Resposta à Consulta Tributária 33716/2026 (recusa total e parcial, obrigatoriedade em 01/01/2027)",
        href: "https://legislacao.fazenda.sp.gov.br/Paginas/RC33716_2026.aspx",
      },
    ],
  },
]
