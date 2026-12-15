import type { BlogPost } from "./blog-posts";

export const nfceBlogPosts: BlogPost[] = [
  {
    slug: "como-cancelar-nfce-prazo-30-minutos",
    category: "Notas Fiscais",
    title: "Como cancelar NFC-e: prazo de 30 minutos",
    seoTitle: "Como cancelar NFC-e: prazo de 30 minutos | EmitaGo",
    excerpt:
      "A NFC-e só pode ser cancelada em até 30 minutos após a autorização, e apenas se a mercadoria não saiu da loja. Veja o passo a passo, a exceção de 168 horas e o que fazer quando o prazo já passou.",
    date: "15 Dec 2026",
    updatedAt: "15 Dec 2026",
    readMin: 7,
    image: "/images/blog/ibs-cbs-nfce-varejo.svg",
    imageWidth: 1200,
    imageHeight: 675,
    imageAlt: "Ilustração sobre NFC-e no varejo e cancelamento no PDV",
    author: "Equipe EmitaGo",
    content: [
      {
        type: "paragraph",
        text: "Errou um item, o cliente desistiu na fila ou a venda saiu em duplicidade: dá para cancelar a NFC-e? Dá, mas o relógio é curto. Pela regra nacional do Ajuste SINIEF 19/2016 (cláusula décima quinta), o emitente pode solicitar o cancelamento da NFC-e modelo 65 em prazo não superior a 30 minutos, contados do momento em que foi concedida a Autorização de Uso — e somente se a mercadoria ainda não saiu do estabelecimento. Cada estado pode reduzir esse prazo, nunca ampliar a regra geral. Passou dos 30 minutos, o cancelamento comum é recusado pela SEFAZ, em geral com a rejeição 501 (prazo de cancelamento superior ao previsto na legislação). Este guia mostra como cancelar dentro do prazo, a exceção de 168 horas para nota duplicada em contingência e os caminhos quando o prazo já estourou.",
      },
      { type: "quote", text: "Na NFC-e, cancelar é decisão de minutos: 30 minutos da autorização e mercadoria ainda na loja. Depois disso, o caminho muda de nome — devolução, estorno ou denúncia espontânea." },
      { type: "heading", text: "Qual o prazo para cancelar uma NFC-e?" },
      {
        type: "paragraph",
        text: "O prazo máximo é de 30 minutos após a autorização de uso, conforme a cláusula décima quinta do Ajuste SINIEF 19/2016, que institui a NFC-e. Atenção a três detalhes que derrubam muita gente no caixa: o prazo conta da autorização pela SEFAZ, não do fechamento da venda nem da impressão do cupom; a mercadoria não pode ter saído da loja — se o cliente já levou o produto, não é mais caso de cancelamento; e a sua UF pode ter prazo menor que 30 minutos, então confirme a regra do seu estado com a contabilidade. A NFC-e cancelada deve ser escriturada sem valores monetários.",
      },
      {
        type: "list",
        items: [
          "Até 30 minutos da autorização, sem saída da mercadoria: cancelamento comum, pelo evento de cancelamento no sistema emissor.",
          "Até 168 horas (7 dias): só no cancelamento por substituição, quando outra NFC-e em contingência acobertou a mesma venda (detalhes abaixo).",
          "Depois disso: não há cancelamento pelo botão. O caminho passa a ser devolução/estorno da venda ou regularização junto à SEFAZ do estado.",
          "Carta de correção não existe para NFC-e: erro em nota autorizada não se corrige com CC-e — dentro do prazo, cancela e emite de novo.",
        ],
      },
      { type: "heading", text: "Como cancelar a NFC-e passo a passo" },
      {
        type: "list",
        items: [
          "Localize a venda no PDV ou no emissor e confirme que a NFC-e está autorizada — nota rejeitada não tem validade e não precisa ser cancelada: corrija o dado e emita novamente.",
          "Confira o relógio: ainda faltam minutos dentro dos 30 da autorização? E a mercadoria continua na loja?",
          "Use a função Cancelar da nota e escreva a justificativa com no mínimo 15 caracteres, descrevendo o motivo real (desistência do cliente, item lançado em duplicidade, valor errado).",
          "Envie o evento de cancelamento e aguarde o retorno da SEFAZ: só considere cancelada quando o protocolo de cancelamento voltar autorizado.",
          "Se a venda continua valendo com valores corrigidos, emita uma nova NFC-e — não existe cancelamento parcial de item: cancela a nota inteira e emite outra.",
          "Guarde o XML da NFC-e e do evento de cancelamento junto aos demais documentos fiscais do período.",
        ],
      },
      { type: "heading", text: "NFC-e em contingência duplicou: cancelamento por substituição em 168 horas" },
      {
        type: "paragraph",
        text: "Existe uma exceção importante, criada para o cenário de contingência: a loja emite a NFC-e, não recebe retorno da SEFAZ, emite outra em contingência off-line para a mesma venda — e depois descobre que as duas foram autorizadas. Nesse caso, a cláusula décima quinta-A do Ajuste SINIEF 19/2016 permite o cancelamento por substituição em até 168 horas da autorização: cancela-se a NFC-e duplicada que não acobertou a operação, referenciando a chave de acesso da NFC-e de contingência que ficou valendo. É um evento próprio (cancelamento por substituição), não um prazo maior para desistência de compra. Se a sua operação vive caindo em contingência, veja também o guia de [NFC-e em contingência: o que fazer sem internet](https://www.emitago.com.br/blog/nfce-em-contingencia-o-que-fazer-sem-internet).",
      },
      {
        type: "paragraph",
        text: "Detalhe prático da contingência off-line: a NFC-e emitida sem internet primeiro precisa ser transmitida e autorizada (em regra, até o primeiro dia útil seguinte à emissão). Só depois da autorização é que o evento de cancelamento pode ser enviado, dentro dos 30 minutos contados dessa autorização — que pode ser bem depois da hora da venda.",
      },
      { type: "heading", text: "Passou dos 30 minutos: o que fazer" },
      {
        type: "paragraph",
        text: "Estourado o prazo, insistir no botão só gera rejeição. O caminho certo depende do que aconteceu de verdade:",
      },
      {
        type: "list",
        items: [
          "Cliente devolveu o produto ou a venda foi desfeita depois da saída: registre a devolução/estorno conforme a regra da sua UF — em muitos estados, com NF-e de entrada/devolução referenciando a NFC-e original. A NFC-e continua existindo; o que neutraliza a operação é o documento de devolução, com o estoque e o financeiro ajustados no sistema.",
          "A operação nunca existiu (nota de teste, duplicidade fora da hipótese de substituição, erro de sistema): não há cancelamento extemporâneo automático na regra nacional. A orientação das SEFAZ é protocolar denúncia espontânea/regularização e aguardar a orientação do fisco — em São Paulo, por exemplo, pelo SIPET; em Minas Gerais, a SEFAZ informa que o cancelamento extemporâneo não está regulamentado e o caminho é a denúncia espontânea na Administração Fazendária.",
          "Erro em um item com a venda mantida: fora do prazo, não se edita a NFC-e. Avalie com a contabilidade se o caso se resolve com devolução e nova venda, para não pagar imposto sobre valor que não entrou.",
          "Número pulado na sequência: isso não é cancelamento, é inutilização de numeração, solicitada até o décimo dia do mês seguinte quando há quebra de sequência.",
        ],
      },
      { type: "heading", text: "Erros que mais custam caro no cancelamento de NFC-e" },
      {
        type: "list",
        items: [
          "Deixar para cancelar no fechamento do caixa: os 30 minutos já passaram e a venda errada entra na apuração do mês.",
          "Cancelar no sistema de vendas sem enviar o evento à SEFAZ: para o fisco, a NFC-e continua autorizada e valendo.",
          "Tentar carta de correção em NFC-e: o documento não admite CC-e; o caminho é cancelar (no prazo) e reemitir.",
          "Excluir a venda do PDV achando que isso apaga a nota: o XML autorizado permanece na SEFAZ e na escrituração.",
          "Emitir NFC-e de teste em produção para treinar a equipe: teste se faz em ambiente de homologação; em produção, vira regularização com denúncia espontânea.",
          "Não treinar o caixa para agir nos primeiros minutos: desistência e erro de lançamento se resolvem na hora, não no fim do turno.",
        ],
      },
      { type: "heading", text: "Perguntas frequentes sobre cancelar NFC-e" },
      { type: "heading", text: "Posso cancelar NFC-e depois de 30 minutos?" },
      {
        type: "paragraph",
        text: "Pelo cancelamento comum, não: a SEFAZ recusa, em geral com a rejeição 501. As saídas são o cancelamento por substituição em até 168 horas (só para duplicidade com contingência), a devolução/estorno quando a venda foi desfeita, ou a regularização por denúncia espontânea quando a operação não existiu, conforme o procedimento da sua UF.",
      },
      { type: "heading", text: "Dá para cancelar só um item da NFC-e?" },
      {
        type: "paragraph",
        text: "Não existe cancelamento parcial. Dentro dos 30 minutos e com a mercadoria na loja, cancela-se a NFC-e inteira e emite-se outra com os itens e valores certos. Fora do prazo, o ajuste é feito pela devolução do item, conforme a regra do estado.",
      },
      { type: "heading", text: "NFC-e rejeitada precisa ser cancelada?" },
      {
        type: "paragraph",
        text: "Não. Nota rejeitada não foi autorizada e não tem validade fiscal: corrija o dado apontado na mensagem de rejeição e transmita novamente, sem prazo de cancelamento envolvido.",
      },
      { type: "heading", text: "Cliente pediu NF-e no lugar da NFC-e, e agora?" },
      {
        type: "paragraph",
        text: "Se ainda estiver dentro dos 30 minutos e a mercadoria não saiu, cancele a NFC-e e emita a NF-e modelo 55 da operação. Fora do prazo, não emita a NF-e por cima sem orientação da contabilidade, para não documentar a mesma venda duas vezes.",
      },
      { type: "heading", text: "Cancelar e reemitir NFC-e no EmitaGo" },
      {
        type: "paragraph",
        text: "No EmitaGo, a NFC-e do varejo sai no PDV — computador, celular ou maquininha Smart POS — e o cancelamento dentro do prazo é feito na própria nota, com o evento enviado à SEFAZ e o protocolo guardado. O mesmo sistema emite NF-e, NFC-e, NFS-e, CT-e, MDF-e e CIOT por R$ 60,00 por CNPJ/mês (R$ 40,00 por CNPJ acima de 5 CNPJs), sem fidelidade e com suporte humano das 07h às 00h — a gente cadastra sua empresa e você só emite. Conheça a [solução de NFC-e](https://www.emitago.com.br/solucoes/nfce), veja os [planos](https://www.emitago.com.br/planos) e chame a equipe no [WhatsApp](https://wa.me/5554991193146?text=Ol%C3%A1%2C%20quero%20emitir%20e%20cancelar%20NFC-e%20no%20EmitaGo.) para emitir no caixa sem travar.",
      },
      { type: "heading", text: "Fontes oficiais para conferir" },
      {
        type: "source",
        label: "SEFAZ-MG (SPED) — Cancelamento de NFC-e: 30 minutos, substituição em 168 horas e denúncia espontânea",
        href: "https://portalsped.fazenda.mg.gov.br/spedmg/nfce/Cancelamento/",
      },
      {
        type: "source",
        label: "SEFAZ-SP — Resposta à Consulta Tributária 30118/2024: prazo de 30 minutos e regularização via SIPET",
        href: "https://legislacao.fazenda.sp.gov.br/Paginas/RC30118_2024.aspx",
      },
      {
        type: "source",
        label: "SEFAZ-MG (SPED) — Perguntas frequentes NFC-e: carta de correção vedada e inutilização de numeração",
        href: "https://portalsped.fazenda.mg.gov.br/spedmg/nfce/Perguntas-Frequentes/respostas_ii/index.html",
      },
    ],
  },
];
