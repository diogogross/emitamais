import type { BlogPost } from "./blog-posts";

export const nfceBlogPosts: BlogPost[] = [
  {
    slug: "inutilizar-numeracao-nfce-prazo-10-janeiro-2027",
    category: "Notas Fiscais",
    title: "Inutilizar NFC-e: prazo 10/01/2027 ou vira contingência",
    seoTitle: "Inutilizar NFC-e: prazo 10/01/2027 | EmitaGo",
    excerpt:
      "Pulou número na NFC-e em dezembro? Inutilize até 10/01/2027: a partir do dia 11, a quebra vira documento em contingência não transmitido. Em AC, BA e SP o pedido acabou — veja a exceção e o passo a passo.",
    date: "29 Dec 2026",
    updatedAt: "29 Dec 2026",
    readMin: 7,
    image: "/images/blog/ibs-cbs-nfce-varejo.svg",
    imageWidth: 1200,
    imageHeight: 675,
    imageAlt: "Ilustração sobre NFC-e no varejo e fechamento de numeração no caixa",
    author: "Equipe EmitaGo",
    content: [
      {
        type: "paragraph",
        text: "Resposta direta: se a sequência da NFC-e pulou um número em dezembro de 2026, peça a inutilização desse número até 10 de janeiro de 2027 — é o prazo da cláusula décima sexta do Ajuste SINIEF 19/2016, que institui a NFC-e modelo 65. Não deixe para depois: constatada a quebra a partir do 11º dia do mês seguinte sem a inutilização, a numeração do intervalo é tratada como documento emitido em contingência e não transmitido. A exceção nova: no Acre, na Bahia e em São Paulo o pedido de inutilização deixou de se aplicar desde 1º de novembro de 2026 (Ajuste SINIEF 38/2026). Para fechar o mês sem buraco na numeração, veja o [sistema de emissão de NFC-e](https://www.emitago.com.br/solucoes/nfce) e os [planos de R$ 60,00/CNPJ/mês](https://www.emitago.com.br/planos) — ou chame no [WhatsApp](https://wa.me/5554991193146?text=Ol%C3%A1%2C%20quero%20emitir%20NFC-e%20no%20caixa%20sem%20travar%20a%20numera%C3%A7%C3%A3o.) e a gente confere com você.",
      },
      { type: "quote", text: "Número pulado em dezembro tem data para resolver: até 10/01/2027. No dia 11, o buraco na sequência vira contingência não transmitida — menos em AC, BA e SP, onde o pedido acabou." },
      { type: "heading", text: "O que é inutilizar a numeração da NFC-e" },
      {
        type: "paragraph",
        text: "A numeração da NFC-e é sequencial, por estabelecimento e por série. Quando um número é pulado — o caixa travou, a venda foi desfeita antes da autorização, o sistema trocou de série ou um teste consumiu o número — aquele número nunca virou nota, mas a sequência ficou com um buraco. Inutilizar é avisar oficialmente à SEFAZ, pelo Pedido de Inutilização de Número da NFC-e assinado com certificado digital ICP-Brasil do CNPJ, que aqueles números não foram e não serão usados. Quando a SEFAZ homologa, devolve o protocolo da inutilização (status 102, inutilização de número homologado), que deve ficar guardado com o fechamento do mês e ser enviado à contabilidade.",
      },
      { type: "heading", text: "Prazo: números de dezembro vencem em 10/01/2027" },
      {
        type: "list",
        items: [
          "Regra geral (Ajuste SINIEF 19/2016, cláusula décima sexta): pedir a inutilização até o décimo dia do mês subsequente à quebra de sequência. Número pulado em dezembro de 2026: até 10 de janeiro de 2027.",
          "Consequência do atraso: a partir do 11º dia do mês seguinte, quebra de sequência sem inutilização é tratada como documento emitido em contingência e não transmitido — ou seja, para o fisco, parece venda feita sem nota transmitida, e a regularização fica bem mais trabalhosa.",
          "O pedido informa ano, CNPJ, modelo 65, série, número inicial e final da faixa e uma justificativa (de 15 a 255 caracteres). Se algum número da faixa já foi utilizado, o pedido inteiro é recusado (rejeição 241) — confira a faixa antes de enviar.",
          "Não espere o dia 10: gere o relatório de numeração de dezembro no dia 31 ou na primeira manhã útil de janeiro, identifique os intervalos faltando e o motivo de cada um (rejeição, queda do sistema, teste, troca de série).",
        ],
      },
      { type: "heading", text: "AC, BA e SP: o pedido acabou e volta rejeição 998" },
      {
        type: "paragraph",
        text: "A mudança mais recente pega quem tem loja ou filial em três estados: o Ajuste SINIEF 38/2026 acrescentou o § 6º à cláusula décima sexta do Ajuste SINIEF 19/2016 e afastou o pedido de inutilização de NFC-e no Acre, na Bahia e em São Paulo, com efeitos desde 1º de novembro de 2026. Na parte técnica, a Nota Técnica 2023.002, versão 1.02, desativou o serviço nesses estados: desde 11 de novembro de 2026, o pedido enviado para AC, BA ou SP volta com a rejeição 998 (serviço desativado) ou erro de acesso. Se a sua loja é de um desses estados e o sistema disparar inutilização automática no fechamento, o erro não é da sua operação — é a regra nova: não peça a inutilização, siga a sequência a partir do número seguinte e mantenha a escrituração com a numeração efetivamente utilizada. Nos demais estados, nada mudou: a inutilização continua exigida até o dia 10 do mês seguinte.",
      },
      { type: "heading", text: "O que NÃO se inutiliza: rejeitada, autorizada e contingência" },
      {
        type: "list",
        items: [
          "NFC-e rejeitada pela SEFAZ não queima o número: corrija o erro e reenvie com o mesmo número. Inutilizar número de nota rejeitada que ainda pode ser corrigida cria buraco à toa.",
          "NFC-e autorizada não se inutiliza: se a venda não aconteceu e a mercadoria ainda está na loja, o caminho é o cancelamento em até 30 minutos da autorização — veja [como cancelar NFC-e: prazo de 30 minutos](https://www.emitago.com.br/blog/como-cancelar-nfce-prazo-30-minutos).",
          "NFC-e emitida em contingência off-line precisa ser transmitida, em regra até o primeiro dia útil seguinte, e não inutilizada — o roteiro está em [NFC-e em contingência: o que fazer sem internet](https://www.emitago.com.br/blog/nfce-em-contingencia-o-que-fazer-sem-internet). Só vira caso de inutilização o número que nunca virou documento.",
          "Troca de sistema no meio do mês: o emissor novo continua a mesma série do número seguinte ao último autorizado, ou abre outra série combinada com o contador. Recomeçar a numeração do zero na mesma série gera duplicidade e rejeição.",
        ],
      },
      { type: "heading", text: "Passo a passo do fechamento de dezembro" },
      {
        type: "list",
        items: [
          "1. Gere o relatório de NFC-e de dezembro por série e procure intervalos faltando na sequência.",
          "2. Para cada intervalo, descubra o motivo: nota rejeitada e corrigida (número reaproveitado), contingência transmitida, teste, queda de energia ou de sistema.",
          "3. Se a loja é de AC, BA ou SP: não peça inutilização (rejeição 998 desde 11/11/2026); registre os intervalos e avise a contabilidade.",
          "4. Nos demais estados: peça a inutilização de cada faixa não utilizada até 10/01/2027, com justificativa real e certificado digital válido.",
          "5. Guarde o protocolo de homologação (status 102) de cada pedido junto ao fechamento e envie a lista para a contabilidade antes da escrituração.",
          "6. Se algum pedido voltar com rejeição 241, algum número da faixa já foi usado: revise o intervalo número a número em vez de repetir o mesmo pedido.",
        ],
      },
      { type: "heading", text: "Perguntas frequentes sobre inutilização de NFC-e" },
      { type: "heading", text: "Qual o prazo para inutilizar número de NFC-e pulado em dezembro?" },
      {
        type: "paragraph",
        text: "Até 10 de janeiro de 2027, pela regra do décimo dia do mês subsequente (Ajuste SINIEF 19/2016, cláusula décima sexta). A partir do dia 11, a quebra sem inutilização é tratada como documento em contingência não transmitido. A exceção é AC, BA e SP, onde o pedido não se aplica desde 01/11/2026.",
      },
      { type: "heading", text: "Minha loja é de São Paulo e o sistema deu rejeição 998. E agora?" },
      {
        type: "paragraph",
        text: "É o comportamento esperado desde 11/11/2026: a SEFAZ de SP (e as de AC e BA) desativou o serviço de inutilização pela NT 2023.002 v1.02, na esteira do Ajuste SINIEF 38/2026. Não tente de novo nem trate como erro da loja: siga a numeração a partir do número seguinte, escriture o que foi efetivamente emitido e peça ao suporte do emissor para desligar a inutilização automática nessas filiais.",
      },
      { type: "heading", text: "Nota rejeitada precisa inutilizar o número?" },
      {
        type: "paragraph",
        text: "Não. Nota rejeitada não foi autorizada e não consome o número: corrija o dado apontado na rejeição e reenvie. Inutilização é só para número que nunca virou documento e não será usado.",
      },
      { type: "heading", text: "Posso inutilizar uma NFC-e já autorizada?" },
      {
        type: "paragraph",
        text: "Não. Documento autorizado se cancela (em regra, até 30 minutos da autorização e sem saída da mercadoria) ou se regulariza pelos caminhos de devolução/estorno quando o prazo passou. Inutilizar faixa com número já utilizado volta com a rejeição 241.",
      },
      { type: "heading", text: "Fechar dezembro sem buraco na numeração" },
      {
        type: "paragraph",
        text: "No EmitaGo, a NFC-e sai no computador, celular ou maquininha Smart POS, com a numeração controlada por série e o cancelamento dentro do prazo na própria nota — e o mesmo sistema emite NF-e, NFS-e, CT-e, MDF-e e CIOT por R$ 60,00 por CNPJ/mês (R$ 40,00 por CNPJ acima de 5 CNPJs, na parceria white-label para contadores e assessorias), pré-pago, sem fidelidade e com suporte humano das 07h às 00h. Conheça a [solução de NFC-e](https://www.emitago.com.br/solucoes/nfce), veja os [planos](https://www.emitago.com.br/planos) e chame a equipe no [WhatsApp](https://wa.me/5554991193146?text=Ol%C3%A1%2C%20quero%20emitir%20NFC-e%20no%20caixa%20sem%20travar%20a%20numera%C3%A7%C3%A3o.) para entrar em janeiro com o caixa em ordem.",
      },
      { type: "heading", text: "Fontes para conferir" },
      {
        type: "source",
        label: "CONFAZ — Ajuste SINIEF 19/2016 (NFC-e modelo 65), cláusulas décima primeira e décima sexta, texto consolidado",
        href: "https://www.confaz.fazenda.gov.br/legislacao/ajustes/2016/AJ_019_16",
      },
      {
        type: "source",
        label: "CONFAZ — Ajustes SINIEF 38/2026 e 40/2026: pedido de inutilização não se aplica a AC, BA e SP desde 01/11/2026 (Despacho 42/2026)",
        href: "https://www.confaz.fazenda.gov.br/legislacao/ajustes/2026",
      },
      {
        type: "source",
        label: "Portal da Nota Fiscal Eletrônica — NT 2023.002 v1.02: desativação do serviço de inutilização em AC, BA e SP (rejeição 998)",
        href: "https://www.nfe.fazenda.gov.br/portal/listaConteudo.aspx?tipoConteudo=ndIjl+iEFdE=",
      },
    ],
  },
  {
    slug: "nfe-referenciando-nfce-rejeicao-679",
    category: "Notas Fiscais",
    title: "NF-e referenciando NFC-e: rejeição 679 desde 14/12",
    seoTitle: "NF-e referenciando NFC-e: rejeição 679 | EmitaGo",
    excerpt:
      "Desde 14/12/2026 a SEFAZ rejeita a NF-e de venda que referencia a NFC-e (rejeições 679 e 375). Veja o que fazer quando o cliente pede nota no CNPJ depois do cupom e como não travar o caixa.",
    date: "22 Dec 2026",
    updatedAt: "22 Dec 2026",
    readMin: 7,
    image: "/images/blog/ibs-cbs-nfce-varejo.svg",
    imageWidth: 1200,
    imageHeight: 675,
    imageAlt: "Ilustração sobre NFC-e no varejo e NF-e pedida no caixa",
    author: "Equipe EmitaGo",
    content: [
      {
        type: "paragraph",
        text: "O cliente comprou, o cupom saiu e só depois ele lembrou: “preciso da nota no CNPJ da empresa”. Durante anos, muita loja resolvia emitindo uma NF-e de saída referenciando a chave da NFC-e — em vários estados, com o CFOP 5.929 ou 6.929, o lançamento relativo a cupom fiscal. Esse caminho fechou. Desde 14 de dezembro de 2026, a SEFAZ rejeita a NF-e de venda que faz referência a uma NFC-e: na tela aparece a rejeição 679 (chave de acesso referenciada com modelo inválido) e, no CFOP 5.929/6.929, a rejeição 375. A decisão entre NFC-e e NF-e agora precisa acontecer antes de fechar a venda. Este guia explica a regra, as exceções que continuam valendo e o roteiro de caixa para atender o cliente sem documentar a mesma venda duas vezes.",
      },
      { type: "quote", text: "Uma venda, um documento: desde 14/12/2026, quem precisa de NF-e no CNPJ tem de receber a NF-e no ato da venda — depois que a NFC-e saiu, não há conversão." },
      { type: "heading", text: "O que mudou em 14 de dezembro de 2026" },
      {
        type: "paragraph",
        text: "A vedação foi criada pelo Ajuste SINIEF nº 32/2025, do CONFAZ, que incluiu na norma da NF-e (Ajuste SINIEF nº 7/2005) a proibição de emitir NF-e de saída fazendo referência a uma NFC-e, excetuada a NF-e complementar. O início dos efeitos foi adiado algumas vezes ao longo de 2026; a data que vale é a fixada pelo Ajuste SINIEF nº 29/2026: 14 de dezembro de 2026. Quem aplica a regra na autorização é a Nota Técnica 2026.002, versão 1.11, publicada no Portal da Nota Fiscal Eletrônica, que levou três regras de validação para produção nessa data. Como é regra nacional de validação, vale em todos os estados: trocar de sistema ou tentar de novo não destrava — nota rejeitada não existe, não foi autorizada e não deve ser tratada como nota emitida.",
      },
      {
        type: "list",
        items: [
          "Rejeição 679 — regra BA02-35: NF-e de saída (tpNF = 1), fora das finalidades complementar e devolução, que referencia na chave (refNFe) uma NFC-e modelo 65, um CF-e modelo 59 (cupom do SAT) ou uma NF-e com DANFE Simplificado Tipo 2 (tpImp = 6).",
          "Rejeição 679 — regra VC02-40: a mesma vedação quando a referência vai dentro do item, no grupo de documentos referenciados; ficam fora, além de complementar e devolução, as notas de débito dos tipos 03 e 04.",
          "Rejeição 375 — regra I08-180: NF-e com CFOP 5.929 ou 6.929 que referencia uma NFC-e. Era exatamente o procedimento antigo de “transformar o cupom em nota” — e nessa regra não há exceção por finalidade.",
        ],
      },
      { type: "heading", text: "O que continua permitido: complementar e devolução" },
      {
        type: "paragraph",
        text: "A vedação mira a NF-e de venda que tenta substituir ou consolidar o cupom. Duas finalidades continuam podendo referenciar a NFC-e: a NF-e complementar, para acertar valor ou imposto de um documento já emitido, e a NF-e de devolução, quando a mercadoria vendida com NFC-e volta para a loja e é preciso registrar a entrada ou o retorno. Repare no limite: complementar não é um atalho para trocar o destinatário do cupom pelo CNPJ do cliente, e devolução exige a mercadoria de volta — usar essas finalidades para “converter” a venda é documentar errado e o problema aparece na escrituração. Na dúvida sobre o enquadramento, confirme com a contabilidade antes de emitir.",
      },
      { type: "heading", text: "Cliente pediu nota no CNPJ: roteiro de caixa" },
      {
        type: "list",
        items: [
          "Antes de registrar a venda, pergunte: “a nota vai no CPF ou no CNPJ da empresa?”. É a pergunta que evita quase todo o problema — treine a equipe e, se ajudar, deixe o lembrete ao lado do PDV.",
          "Se for CNPJ e o cliente precisa da nota para a empresa (despesa, crédito, reembolso): emita direto a NF-e modelo 55, com os dados cadastrais completos do destinatário, e não emita NFC-e para a mesma venda. Para não travar o balcão, a NF-e pode sair com o DANFE Simplificado Tipo 2, impressão enxuta parecida com a do cupom, pensada para a venda presencial — veja o guia do [DANFE simplificado: o que é e quando usar](https://www.emitago.com.br/blog/danfe-simplificado-o-que-e-quando-usar).",
          "Se for consumidor final sem exigência de NF-e: siga com a NFC-e normalmente, com CPF quando o cliente pedir ou quando a regra da operação exigir a identificação.",
          "Cliente recorrente de empresa: deixe o cadastro pronto (CNPJ, inscrição estadual, endereço) para a NF-e sair em segundos na próxima compra, sem fila esperando digitação.",
        ],
      },
      { type: "heading", text: "E se a NFC-e já saiu?" },
      {
        type: "paragraph",
        text: "Depende do relógio. Se a NFC-e foi autorizada há poucos minutos e a mercadoria ainda não saiu da loja, o caminho é cancelar a NFC-e dentro do prazo — em regra, até 30 minutos da autorização, conforme a cláusula décima quinta do Ajuste SINIEF 19/2016, e a sua UF pode ter prazo menor — e emitir a NF-e da operação. O passo a passo está no guia [como cancelar NFC-e: prazo de 30 minutos](https://www.emitago.com.br/blog/como-cancelar-nfce-prazo-30-minutos). Passado o prazo, ou com a mercadoria já fora da loja, não há conversão: a NFC-e é o documento daquela venda, e emitir uma NF-e por cima, sem referência ou com referência, documenta a mesma operação duas vezes. Nesse caso, entregue ao cliente a cópia do cupom (DANFE NFC-e e XML, se ele precisar) e combine com a contabilidade qualquer regularização excepcional — nunca emita a segunda nota por conta própria para “resolver” no balcão.",
      },
      {
        type: "paragraph",
        text: "Um esclarecimento que evita confusão: informar o CNPJ do comprador na própria NFC-e continua permitido. A proibição que chegou a ser prevista para 2026 foi revogada pelo Ajuste SINIEF nº 12/2026, em abril, antes de entrar em vigor. O que a regra nova veda é outra coisa: emitir uma segunda nota, a NF-e de saída, referenciando o cupom já emitido. Se o cliente aceita a NFC-e identificada com o CNPJ, a venda segue no caixa sem troca de documento; se ele precisa da NF-e modelo 55, ela tem de nascer no lugar da NFC-e, não depois dela.",
      },
      { type: "heading", text: "Revise o sistema e as rotinas da loja" },
      {
        type: "list",
        items: [
          "Desative rotinas de “nota sobre cupom”, consolidação de cupons no fim do dia ou do mês e qualquer botão que gere NF-e referenciando NFC-e: desde 14/12 elas só produzem rejeição 679 ou 375.",
          "Confira se o emissor está atualizado para a NT 2026.002 v1.11 e se ele avisa a rejeição na hora, com o motivo — rejeição escondida vira venda sem nota descoberta no fechamento do mês.",
          "Se a loja vende para empresa com frequência, deixe a NF-e (inclusive com DANFE Simplificado Tipo 2) a um clique no mesmo PDV da NFC-e, para a troca de documento não depender de outro computador ou de outra pessoa.",
          "Oriente quem compra para a empresa: peça a NF-e na hora da compra. Depois que o cupom sai e o prazo de cancelamento passa, nem a loja nem o sistema conseguem “trocar” o documento.",
          "Guarde o texto da rejeição quando ela aparecer e mostre à contabilidade ou ao suporte do emissor: o código (679 ou 375) já diz que o problema é a referência ao cupom, não cadastro nem certificado.",
        ],
      },
      { type: "heading", text: "Perguntas frequentes sobre NF-e referenciando NFC-e" },
      { type: "heading", text: "Posso emitir NF-e referenciando a NFC-e depois da venda?" },
      {
        type: "paragraph",
        text: "Não. Desde 14/12/2026 a SEFAZ rejeita a NF-e de saída que referencia NFC-e, CF-e do SAT ou NF-e com DANFE Simplificado Tipo 2 (rejeição 679; com CFOP 5.929/6.929, rejeição 375). As exceções são a NF-e complementar e a de devolução, que não servem para trocar o documento da venda.",
      },
      { type: "heading", text: "O cliente pediu nota no CNPJ e o cupom já saiu. E agora?" },
      {
        type: "paragraph",
        text: "Se ainda estiver dentro do prazo de cancelamento da NFC-e (em regra 30 minutos da autorização) e a mercadoria não saiu, cancele a NFC-e e emita a NF-e. Fora disso, a NFC-e continua sendo a nota da operação: entregue a cópia do cupom e não emita uma segunda nota sem orientação da contabilidade.",
      },
      { type: "heading", text: "Posso colocar o CNPJ do cliente na NFC-e?" },
      {
        type: "paragraph",
        text: "Pode. A proibição de NFC-e para destinatário com CNPJ foi revogada pelo Ajuste SINIEF nº 12/2026 antes de valer. O que não pode é emitir depois uma NF-e de saída referenciando essa NFC-e.",
      },
      { type: "heading", text: "A rejeição 679 é erro do meu sistema?" },
      {
        type: "paragraph",
        text: "Não é defeito: é a regra de validação BA02-35 (e VC02-40, na referência por item) da NT 2026.002 v1.11 barrando a referência a documento de varejo. Corrigir é mudar o processo — emitir a NF-e direto na venda — e não insistir na transmissão.",
      },
      { type: "heading", text: "NFC-e e NF-e no mesmo caixa, sem travar a fila" },
      {
        type: "paragraph",
        text: "No EmitaGo, a NFC-e do varejo e a NF-e para o cliente empresa saem do mesmo lugar — computador, celular ou maquininha Smart POS — para a decisão do caixa ser só escolher o documento certo antes de fechar a venda, com o cancelamento da NFC-e dentro do prazo feito na própria nota quando o cliente troca de ideia. O mesmo sistema emite NF-e, NFC-e, NFS-e, CT-e, MDF-e e CIOT por R$ 60,00 por CNPJ/mês (R$ 40,00 por CNPJ acima de 5 CNPJs), sem fidelidade e com suporte humano das 07h às 00h — a gente cadastra sua empresa e você só emite. Conheça a [solução de NFC-e](https://www.emitago.com.br/solucoes/nfce) e a [solução de NF-e](https://www.emitago.com.br/solucoes/nfe), veja os [planos](https://www.emitago.com.br/planos) e chame a equipe no [WhatsApp](https://wa.me/5554991193146?text=Ol%C3%A1%2C%20quero%20emitir%20NFC-e%20e%20NF-e%20no%20mesmo%20caixa%20com%20o%20EmitaGo.) para não travar a fila quando o cliente pedir nota no CNPJ.",
      },
      { type: "heading", text: "Fontes para conferir" },
      {
        type: "source",
        label: "Portal da Nota Fiscal Eletrônica (SVRS) — NT 2026.002: vedação à NF-e de saída que referencia NFC-e ou CF-e, exceto complementar",
        href: "https://dfe-portal.svrs.rs.gov.br/Nfe/Busca?palavraschave=2026",
      },
      {
        type: "source",
        label: "Diário Oficial da União — Ato Técnico Conjunto RFB/SUFIS/CGIBS nº 8/2026: NT 2026.002 versão 1.11 aprovada",
        href: "https://www.in.gov.br/web/dou/-/ato-tecnico-conjunto-rfb/sufis/cgibs/diretoria-executiva-n-8-de-29-de-setembro-de-2026-736014957",
      },
      {
        type: "source",
        label: "NT 2026.002 v1.11: regras I08-180, BA02-35 e VC02-40 em produção em 14/12/2026 (rejeições 375 e 679)",
        href: "https://migrate.info/blog/brasil/nt-2026-002-v1-11-regras-14-dezembro",
      },
    ],
  },
  {
    slug: "como-cancelar-nfce-prazo-30-minutos",
    category: "Notas Fiscais",
    title: "Cancelar NFC-e: passou de 30 minutos, a SEFAZ recusa (rejeição 501)",
    seoTitle: "Cancelar NFC-e: 30 minutos ou rejeição 501 | EmitaGo",
    excerpt:
      "Errou a NFC-e? Você tem 30 minutos da autorização — e só com a mercadoria ainda na loja. Depois, a SEFAZ recusa com a rejeição 501. Veja o passo a passo, a exceção de 168 horas e a saída quando o prazo estourou.",
    date: "15 Dec 2026",
    updatedAt: "26 Dec 2026",
    readMin: 7,
    image: "/images/blog/ibs-cbs-nfce-varejo.svg",
    imageWidth: 1200,
    imageHeight: 675,
    imageAlt: "Ilustração sobre NFC-e no varejo e cancelamento no PDV",
    author: "Equipe EmitaGo",
    content: [
      {
        type: "paragraph",
        text: "Errou um item, o cliente desistiu na fila ou a venda saiu em duplicidade: dá para cancelar a NFC-e? Dá, mas o relógio é curto. Pela regra nacional do Ajuste SINIEF 19/2016 (cláusula décima quinta), o emitente pode solicitar o cancelamento da NFC-e modelo 65 em prazo não superior a 30 minutos, contados do momento em que foi concedida a Autorização de Uso — e somente se a mercadoria ainda não saiu do estabelecimento. Cada estado pode reduzir esse prazo, nunca ampliar a regra geral. Passou dos 30 minutos, o cancelamento comum é recusado pela SEFAZ, em geral com a rejeição 501 (prazo de cancelamento superior ao previsto na legislação). Este guia mostra como cancelar dentro do prazo, a exceção de 168 horas para nota duplicada em contingência e os caminhos quando o prazo já estourou. No caixa, velocidade é o que salva: veja o [emissor de NFC-e da EmitaGo](https://www.emitago.com.br/solucoes/nfce) — [R$ 60,00 por CNPJ/mês](https://www.emitago.com.br/planos), pré-pago, sem fidelidade.",
      },
      { type: "heading", text: "Exemplo prático (revisão editorial EmitaGo)" },
      { type: "list", items: ["NFC-e errada percebida em 10 minutos: cancele dentro dos 30 minutos; depois, só com justificativa e regra da SEFAZ do estado.", "Confira na fonte oficial citada nesta matéria antes de decidir: prazo e regra mudam por estado, município e regime.", "Guarde XML, protocolo e comprovante: é o que prova a operação em fiscalização."] },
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
