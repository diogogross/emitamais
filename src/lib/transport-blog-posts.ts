import type { BlogPost } from "./blog-posts";
import mdfeFrotaImage from "../assets/blog/mdfe-frota.jpg";
import cteTransporteImage from "../assets/blog/cte-transporte.jpg";

// Conteúdo editorial focado nas dúvidas que cresceram após a ampliação das regras do CIOT em 2026.
export const transportBlogPosts: BlogPost[] = [
  {
    slug: "ciot-carga-fracionada-varios-contratantes",
    category: "Transporte",
    title: "CIOT carga fracionada: 1 código p/ vários clientes?",
    seoTitle: "CIOT carga fracionada: 1 código p/ vários clientes? | EmitaGo",
    excerpt: "Vários clientes no mesmo caminhão não pedem um CIOT por entrega: na carga fracionada, um único código cobre todo o percurso. Veja quando usar, quem gera e o erro que vira multa de R$ 10.500.",
    date: "02 Jan 2027",
    updatedAt: "02 Jan 2027",
    readMin: 6,
    image: cteTransporteImage,
    imageWidth: 1200,
    imageHeight: 800,
    imageAlt: "Caminhão com carga fracionada de vários clientes, CIOT único da viagem",
    author: "Equipe EmitaGo",
    content: [
      { type: "paragraph", text: "“Precisa de CIOT na carga fracionada?” e “um CIOT serve para várias entregas?” são as perguntas de quem junta encomenda de vários clientes no mesmo caminhão e, desde 24 de maio de 2026, descobriu que toda operação de transporte rodoviário remunerado de cargas precisa do código da ANTT — inclusive a fracionada. A resposta curta: sim, precisa; mas não é um código por cliente nem por entrega. Na carga fracionada, o responsável pelo cadastramento pode gerar um único CIOT abrangendo todo o percurso, do ponto inicial ao destino final, conforme o art. 19 da Portaria SUROC nº 6/2026, com a redação da Portaria SUROC nº 16/2026. O que define a modalidade não é o tamanho da carga: é ter mais de um contratante na mesma operação. Classificar errado, gerar depois da saída ou rodar sem código expõe a operação à multa de R$ 10.500 por operação. Se a sua transportadora emite CT-e, MDF-e e CIOT toda semana, o EmitaGo faz os três no mesmo fluxo por R$ 60,00 por CNPJ/mês (R$ 40,00 por CNPJ acima de 5 CNPJs), com o CIOT pelo módulo próprio a R$ 1,50 por emissão, separado do plano: veja a [solução de CIOT](https://www.emitago.com.br/solucoes/ciot), os [planos](https://www.emitago.com.br/planos) e chame no [WhatsApp](https://wa.me/5554991193146?text=Ol%C3%A1%2C%20quero%20emitir%20CIOT%20de%20carga%20fracionada%20no%20EmitaGo.)." },
      { type: "quote", text: "Fracionada não é sinônimo de dispensa: vários contratantes, um único CIOT para a viagem inteira — gerado antes de o caminhão sair." },
      { type: "heading", text: "O que é carga fracionada para o CIOT" },
      { type: "paragraph", text: "Para fins de geração do CIOT, a Portaria SUROC nº 6/2026, alterada pela Portaria SUROC nº 16/2026, classifica a operação em três tipos: carga lotação, carga fracionada e TAC-Agregado. O critério é o número de contratantes. Um único contratante é carga lotação — inclusive quando há vários pontos de coleta ou de entrega, desde que não seja TAC-Agregado. Mais de um contratante na mesma operação é carga fracionada. Repare no que isso muda na prática: a transportadora que coleta em cinco clientes e entrega em oito cidades, tudo contratado por um único embarcador, cadastra como lotação; já a que monta a viagem com frete de três empresas diferentes cadastra como fracionada, mesmo que o caminhão saia meio vazio. Quem classifica pelo peso ou pelo número de entregas erra o tipo — e tipo errado contamina prazo de cancelamento, retificação e a conferência do piso mínimo." },
      { type: "heading", text: "Um único CIOT cobre a viagem inteira" },
      { type: "paragraph", text: "Na fracionada, o art. 19 da Portaria SUROC nº 6/2026 permite gerar um único CIOT com as informações da operação abrangendo todo o percurso, do ponto inicial ao destino final. Não é um código por contratante, por CT-e ou por parada. O que continua sendo por operação é o veículo: cada CIOT corresponde a uma operação com um veículo automotor principal — dividiu a carga em dois caminhões, são duas operações e dois códigos. E o código precisa nascer antes do início da viagem, com contratantes, contratado, veículo, carga, origem, destino, valor do frete e forma de pagamento. Gerar depois que o caminhão já rodou não regulariza o trecho feito sem registro: a obrigação é prévia, e é justamente a ausência do código que a fiscalização procura." },
      { type: "heading", text: "Quem gera o CIOT da fracionada" },
      { type: "paragraph", text: "A regra de quem gera não muda com a modalidade; ela depende de quem faz o transporte. Se quem roda é transportador autônomo de cargas (TAC) ou TAC equiparado — empresa com até três veículos automotores de carga no RNTRC e cooperativas —, quem gera é quem contratou, por instituição de pagamento autorizada pela ANTT. Se quem roda é transportadora com mais de três veículos, com frota própria, ela mesma registra a operação, direto na integração da ANTT ou por instituição autorizada. Na subcontratação, acompanha o elo que põe o caminhão na estrada: transportadora que repassa a viagem a um autônomo gera o código; a que repassa a outra transportadora maior deixa o registro com quem de fato transporta. O passo a passo completo está no guia [como emitir o CIOT e vincular ao MDF-e](https://www.emitago.com.br/blog/como-emitir-ciot-e-vincular-ao-mdfe)." },
      { type: "heading", text: "Piso mínimo: na fracionada, em regra, não se aplica" },
      { type: "paragraph", text: "Aqui está a diferença que mais confunde: o piso mínimo de frete da Política Nacional de Pisos Mínimos vale para a carga lotação. Segundo as Perguntas Frequentes da ANTT, a carga fracionada pode exigir o registro por CIOT, mas, em regra, não se sujeita ao piso mínimo da Resolução ANTT nº 5.867/2020. Isso não significa frete livre de regra: o valor declarado continua registrado na operação, o prazo de quitação do frete segue o teto de 30 dias úteis e a falta do código continua multável. E atenção ao inverso: operação de um contratante só, cadastrada como fracionada para fugir da validação do piso, é classificação errada — na lotação, frete abaixo do piso bloqueia a geração do CIOT, como mostra o guia da [calculadora ANTT de piso mínimo](https://www.emitago.com.br/blog/calculadora-antt-piso-minimo-frete-como-calcular)." },
      { type: "heading", text: "CIOT fracionada e MDF-e: o vínculo continua" },
      { type: "paragraph", text: "O CIOT não substitui CT-e, MDF-e nem nota fiscal — é o registro regulatório da operação na ANTT. Quando houver MDF-e aplicável, o código deve ser informado e vinculado ao manifesto da viagem. Desde 23 de novembro de 2026, manifesto rodoviário de prestador de serviço de transporte sem o CIOT volta com a [rejeição 684](https://www.emitago.com.br/blog/rejeicao-684-mdfe-ciot-devera-ser-informado). Na fracionada com vários CT-e no mesmo manifesto, o vínculo é o do CIOT único da operação: confira se contratantes, origem, destino e valor batem entre o código, os CT-e e o manifesto antes de transmitir, porque divergência entre os três é o que a fiscalização eletrônica cruza primeiro." },
      { type: "heading", text: "Prazos da fracionada: cancelar, retificar e encerrar" },
      { type: "list", items: [
        "Período da operação: entre início e término, no máximo 90 dias — a rota com várias entregas precisa caber nesse teto já no cadastramento.",
        "Cancelamento: só até 24 horas antes da data de início da operação. Viagem que já começou se resolve encerrando, não cancelando — o detalhe está no guia [como cancelar CIOT](https://www.emitago.com.br/blog/como-cancelar-ciot-prazo-24-horas).",
        "Retificação: a carga fracionada pode ser retificada até a data de encerramento da operação.",
        "Encerramento: em até 5 dias da data prevista para o término; sem o encerramento manual, o sistema encerra automaticamente depois desse prazo. Não use o automático como rotina: encerrar logo após a última entrega mantém o cadastro limpo para a próxima viagem.",
        "Troca de veículo no meio da rota: não reaproveita o mesmo CIOT — mudança do veículo exige o registro de uma nova operação."
      ] },
      { type: "heading", text: "Erros que viram multa na fracionada" },
      { type: "list", items: [
        "Achar que fracionada está dispensada porque não tem piso mínimo: a dispensa é do piso, não do registro. Sem CIOT, a multa é de R$ 10.500 por operação — veja [quem paga a multa do CIOT](https://www.emitago.com.br/blog/multa-do-ciot-quem-paga-e-como-evitar).",
        "Gerar um CIOT por cliente ou por entrega, multiplicando custo e divergência: na fracionada, um único código cobre todo o percurso.",
        "Cadastrar como fracionada a viagem de um contratante só com várias entregas: pelo critério da ANTT, isso é lotação, com validação de piso.",
        "Deixar para gerar depois da saída ou na primeira parada: o registro é prévio ao início da operação.",
        "Esquecer o vínculo no MDF-e e descobrir na rejeição 684 com o caminhão carregado.",
        "Não encerrar e empilhar operações abertas no mesmo veículo, travando a rotina da próxima semana."
      ] },
      { type: "heading", text: "Como emitir sem travar a expedição" },
      { type: "paragraph", text: "Na prática, a fracionada bem feita é cadastro pronto antes da coleta: RNTRC do transportador ativo, veículo vinculado, contratantes identificados com CPF ou CNPJ, origem e destino da rota, natureza e peso da carga, valor do frete e forma de pagamento. Com isso, o código sai em minutos, entra no MDF-e e a viagem roda. É esse fluxo — CT-e de cada cliente, manifesto da viagem e CIOT único da operação — que o EmitaGo organiza no mesmo sistema, por R$ 60,00 por CNPJ/mês (R$ 40,00 acima de 5 CNPJs) e CIOT a R$ 1,50 por emissão: compare nos [planos](https://www.emitago.com.br/planos) ou peça uma demonstração no [WhatsApp](https://wa.me/5554991193146?text=Ol%C3%A1%2C%20quero%20emitir%20CIOT%20de%20carga%20fracionada%20no%20EmitaGo.). Contador ou assessoria com vários clientes transportadores? A parceria white-label sai a R$ 40,00 por CNPJ acima de 5 CNPJs — chame no mesmo WhatsApp e peça a parceria." },
      { type: "heading", text: "Perguntas frequentes sobre CIOT na carga fracionada" },
      { type: "heading", text: "Precisa de CIOT na carga fracionada?" },
      { type: "paragraph", text: "Sim. Desde 24 de maio de 2026, toda operação de transporte rodoviário remunerado de cargas deve ser registrada por CIOT, e a carga fracionada é um dos três tipos de operação previstos na Portaria SUROC nº 6/2026. A exceção conhecida é do piso mínimo, que em regra não se aplica à fracionada — o registro, sim." },
      { type: "heading", text: "Um CIOT serve para várias entregas e vários clientes?" },
      { type: "paragraph", text: "Serve. Na carga fracionada, um único CIOT pode abranger todo o percurso, do ponto inicial ao destino final, com os vários contratantes da operação. O limite é o veículo: cada operação tem um veículo automotor principal, então carga dividida em dois caminhões pede dois códigos." },
      { type: "heading", text: "Um cliente só, com várias entregas: é fracionada?" },
      { type: "paragraph", text: "Não. Pela Portaria SUROC nº 16/2026, operação com um único contratante é carga lotação, inclusive com múltiplos pontos de origem ou destino. Fracionada é quando há mais de um contratante na mesma operação." },
      { type: "heading", text: "Qual é a multa de rodar sem CIOT na fracionada?" },
      { type: "paragraph", text: "R$ 10.500 por operação, aplicada a quem tinha a obrigação de registrar — contratante, subcontratante ou transportadora, conforme quem devia gerar o código. O guia [multa do CIOT: quem paga e como evitar](https://www.emitago.com.br/blog/multa-do-ciot-quem-paga-e-como-evitar) detalha cada situação." },
      { type: "heading", text: "O CIOT da fracionada encerra sozinho?" },
      { type: "paragraph", text: "Sim: sem encerramento manual em até 5 dias da data prevista para o término, o sistema encerra automaticamente. Mesmo assim, encerre logo após a última entrega para não acumular operação aberta no veículo." },
      { type: "heading", text: "Fontes oficiais" },
      { type: "source", label: "ANTT — Perguntas Frequentes do CIOT", href: "https://www.gov.br/antt/pt-br/assuntos/cargas/ciot-para-todos-1/perguntas-frequentes" },
      { type: "source", label: "ANTT — CIOT Para Todos", href: "https://www.gov.br/antt/pt-br/assuntos/cargas/ciot-para-todos-1" },
      { type: "source", label: "Portaria SUROC nº 16/2026 (altera a Portaria SUROC nº 6/2026)", href: "https://www.in.gov.br/web/dou/-/portaria-suroc-n-16-de-20-de-maio-de-2026-706922614" }
    ]
  },
  {
    slug: "mdfe-carga-lotacao-rejeicoes-301-302-726",
    category: "Transporte",
    title: "MDF-e carga lotação: rejeições 301, 302 e 726 travam",
    seoTitle: "MDF-e carga lotação: rejeições 301, 302 e 726 | EmitaGo",
    excerpt: "Um único CT-e ou NF-e no manifesto e a SEFAZ cobra NCM, pagamento do frete e locais da carga lotação. Veja o que preencher para sair das rejeições 301, 302 e 726 sem segurar o caminhão.",
    date: "01 Jan 2027",
    updatedAt: "01 Jan 2027",
    readMin: 7,
    image: mdfeFrotaImage,
    imageWidth: 1200,
    imageHeight: 800,
    imageAlt: "Caminhão de carga lotação em rodovia, MDF-e com um único documento",
    author: "Equipe EmitaGo",
    content: [
      { type: "paragraph", text: "“MDF-e carga lotação” é a busca de quem montou o manifesto com um único CT-e ou uma única NF-e, transmitiu e recebeu rejeição em vez de autorização — caminhão carregado, motorista esperando e a SEFAZ pedindo campo que ontem ninguém preenchia. A resposta curta: no modal rodoviário, manifesto com um só documento fiscal vinculado é tratado como carga lotação pelas regras de validação, e aí três informações viram obrigatórias: o NCM do produto predominante, as informações de pagamento do frete e o grupo da carga lotação com os locais de carregamento e descarregamento. Faltou uma, volta rejeição 301, 302 ou 726. Não é erro do seu cadastro nem instabilidade: é validação automática, e se resolve preenchendo o campo certo e retransmitindo o mesmo manifesto. Se você emite MDF-e todo dia e quer esses campos no mesmo fluxo da emissão, conheça o [emissor de MDF-e](https://www.emitago.com.br/solucoes/mdfe) do EmitaGo por R$ 60,00 por CNPJ/mês (R$ 40,00 por CNPJ acima de 5 CNPJs), veja os [planos](https://www.emitago.com.br/planos) e chame a equipe no [WhatsApp](https://wa.me/5554991193146?text=Ol%C3%A1%2C%20quero%20emitir%20MDF-e%20de%20carga%20lota%C3%A7%C3%A3o%20no%20EmitaGo.) — o CIOT, quando a operação exige, sai pelo módulo próprio a R$ 1,50 por emissão, separado do plano." },
      { type: "quote", text: "Um documento só no manifesto muda a regra do jogo: a SEFAZ passa a cobrar NCM, pagamento e locais da lotação. Preencha os três antes de transmitir e o caminhão não espera no pátio." },
      { type: "heading", text: "O que é carga lotação no MDF-e" },
      { type: "paragraph", text: "No transporte, carga lotação é a viagem dedicada a um único contratante ou destinatário, em que o veículo segue direto da origem ao destino sem coletar nem entregar carga de outros clientes no caminho — diferente da carga fracionada, que junta vários fretes e várias entregas no mesmo caminhão. Para a validação do MDF-e modelo 58, o critério prático é ainda mais simples e é ele que dispara as rejeições: modal rodoviário com apenas um documento fiscal eletrônico vinculado no grupo de documentos (um CT-e ou uma NF-e). Repare que o critério não é o tamanho da carga nem o peso: um caminhão meio vazio com uma única NF-e cai na regra, e um caminhão lotado com dez NF-e de entregas diferentes, não. É por isso que a rejeição pega de surpresa quem faz viagem dedicada para um cliente só: o manifesto parece o mais simples da semana e é justamente ele que cobra campo extra." },
      { type: "heading", text: "Quem cai na regra: tipo de emitente importa" },
      { type: "paragraph", text: "As validações da Nota Técnica 2025.001 do MDF-e, em produção desde 6 de outubro de 2025 conforme o Portal do MDF-e e a ANTT, alcançam o emitente rodoviário que é prestador de serviço de transporte (tpEmit igual a 1), o transportador que emitirá CT-e globalizado (tpEmit igual a 3) e o transportador de carga própria que informa o tipo de transportador (tpEmit igual a 2 com tpTransp preenchido — ETC, TAC ou CTC). Traduzindo: transportadora que emite CT-e, transportadora que vai globalizar as NF-e depois e empresa que leva a própria mercadoria contratando autônomo ou com frota identificada como transportador. Se o seu manifesto tem dois ou mais documentos vinculados, essas três cobranças específicas da lotação não são disparadas — o que não dispensa os demais campos do manifesto, como veículo, condutor, municípios de carregamento e descarregamento e, no transporte remunerado para terceiros, o CIOT vinculado, cuja falta gera a [rejeição 684 no MDF-e](https://www.emitago.com.br/blog/rejeicao-684-mdfe-ciot-devera-ser-informado)." },
      { type: "heading", text: "Rejeição 301: o NCM do produto predominante" },
      { type: "paragraph", text: "A rejeição 301 diz: “O NCM do produto predominante da carga lotação deve ser informado”. O grupo do produto predominante já faz parte do manifesto rodoviário do prestador de transporte — descrição do produto principal, tipo de carga e, quando houver, GTIN. Na lotação, o NCM desse produto também passa a ser obrigatório. Qual NCM usar? O do item predominante da carga, ou seja, o produto de maior relevância no documento vinculado — em geral o de maior peso ou valor na NF-e ou no CT-e. Mesmo que o NCM já esteja na nota, ele precisa ir também no manifesto: a validação lê o campo do MDF-e, não o da NF-e. Erro comum é deixar o cadastro do produto sem NCM e tentar preencher na pressa com código genérico: além de segurar a autorização se o código for inválido, NCM errado contamina a fiscalização eletrônica da ANTT, que cruza produto, rota e pagamento para conferir o piso mínimo do frete. Mantenha o NCM certo no cadastro dos produtos que costumam ser o item principal das viagens dedicadas." },
      { type: "heading", text: "Rejeição 302: as informações de pagamento do frete" },
      { type: "paragraph", text: "A rejeição 302 diz: “As informações de pagamento devem ser informadas para carga lotação”. É o grupo de pagamento do manifesto, que registra quem contratou o transporte e quanto vale o contrato: nome e documento do contratante, componentes do pagamento (vale-pedágio, impostos e taxas, despesas, frete e outros), valor total do contrato e a forma de pagamento — à vista ou a prazo, com adiantamento e parcelas quando houver. Três conferências evitam a segunda rejeição seguida: a soma dos componentes precisa fechar com o valor total do contrato; no pagamento a prazo, adiantamento mais parcelas também precisam somar o total; e valor de contrato zerado ou simbólico não é atalho, porque esse dado alimenta a fiscalização do piso mínimo — frete declarado abaixo do piso é problema com a ANTT, não só com a SEFAZ. Quando a contratação é de transportador autônomo de cargas ou equiparado, entram ainda os dados bancários do pagamento e o CIOT da operação, como a própria ANTT orienta. O passo a passo de gerar e vincular o código está no guia [como emitir o CIOT e vincular ao MDF-e](https://www.emitago.com.br/blog/como-emitir-ciot-e-vincular-ao-mdfe)." },
      { type: "heading", text: "Rejeição 726: o grupo da carga lotação e os locais" },
      { type: "paragraph", text: "A rejeição 726 diz: “O grupo de informações da carga lotação deve ser informado”. Esse grupo fica dentro das informações do produto predominante e pede os dois locais reais da viagem: o local de carregamento e o local de descarregamento, identificados pelo CEP ou pelas coordenadas de latitude e longitude. Atenção à diferença que confunde muita operação: município de carregamento e de descarregamento do manifesto são uma coisa; o local exato da lotação, com CEP, é outra — é ele que permite à ANTT calcular a distância da rota e conferir o piso mínimo daquela viagem específica. CEP genérico da cidade, CEP da transportadora no lugar do embarcador ou CEP trocado entre origem e destino distorcem a distância e podem gerar problema na fiscalização mesmo com o manifesto autorizado. Cadastre os CEPs de coleta e entrega junto com o pedido de transporte, antes de o caminhão encostar na doca." },
      { type: "heading", text: "Como resolver as três rejeições, na ordem" },
      { type: "list", items: [
        "Confirme o diagnóstico: manifesto rodoviário com um único CT-e ou NF-e vinculado. Se tem dois ou mais documentos e mesmo assim rejeitou, o problema é outro campo — leia a mensagem inteira antes de mexer.",
        "Preencha o NCM do produto predominante com o código do item principal do documento vinculado (rejeição 301).",
        "Informe o pagamento completo: contratante, componentes somando o valor do contrato, forma de pagamento e, a prazo, adiantamento e parcelas fechando o total (rejeição 302). Contratou autônomo ou equiparado? Dados bancários e CIOT entram junto.",
        "Informe os locais de carregamento e descarregamento da lotação, com os CEPs reais de coleta e entrega (rejeição 726).",
        "Retransmita o mesmo manifesto corrigido. Rejeição não é documento autorizado: não precisa cancelar nada, não gera número perdido e não exige manifesto novo — corrige e envia de novo.",
        "Autorizou? Guarde o protocolo, viaje com o DAMDFE e encerre o manifesto ao fim do descarregamento. Manifesto de lotação esquecido em aberto trava a próxima emissão da placa e, depois de 30 dias, a do CNPJ inteiro — o fechamento está no guia [como emitir e encerrar o manifesto de carga](https://www.emitago.com.br/blog/mdfe-como-emitir-e-encerrar-manifesto)."
      ]},
      { type: "heading", text: "Erros que mantêm a rejeição (ou criam outra)" },
      { type: "list", items: [
        "Dividir a viagem em dois manifestos para “fugir” da lotação: além de não resolver, manifesto duplicado para a mesma placa e UF de descarregamento gera as rejeições de manifesto não encerrado. Um MDF-e distinto é por UF de descarregamento, não por documento.",
        "Preencher o pagamento com valor diferente do contrato real para fechar a soma: o dado vai para a fiscalização do piso mínimo e divergência vira autuação, não atalho.",
        "Usar o CEP da matriz da transportadora como local de carregamento quando a coleta é no embarcador: distância errada, piso conferido errado.",
        "Esquecer o CIOT achando que pagamento informado substitui o código: são obrigações diferentes. No transporte rodoviário remunerado para terceiros, manifesto sem CIOT volta com a rejeição 684 desde 23 de novembro de 2026.",
        "Cancelar o manifesto rejeitado: documento rejeitado não foi autorizado, não existe para cancelar. Corrija os campos e retransmita; cancelamento, com prazo de 24 horas, é só para manifesto autorizado que não devia existir, como mostra o guia [como cancelar MDF-e: 24h ou o erro trava a frota](https://www.emitago.com.br/blog/como-cancelar-mdfe-prazo-24-horas)."
      ]},
      { type: "heading", text: "Perguntas frequentes sobre MDF-e de carga lotação" },
      { type: "heading", text: "Carga lotação é só quando o caminhão vai cheio?" },
      { type: "paragraph", text: "Não. Para a validação do MDF-e, o que dispara as cobranças é o manifesto rodoviário com um único documento fiscal vinculado, seja um CT-e ou uma NF-e, nos perfis de emitente alcançados pela Nota Técnica 2025.001. Caminhão com meia carga e uma nota só cai na regra; caminhão cheio com várias notas de entregas diferentes, não." },
      { type: "heading", text: "Com dois documentos no manifesto, preciso preencher esses campos?" },
      { type: "paragraph", text: "As três cobranças específicas da lotação — NCM do produto predominante, pagamento e grupo com os locais — são disparadas pelo documento único. Com dois ou mais documentos vinculados, elas não são exigidas por essa regra. Os demais campos do manifesto continuam obrigatórios, e contratar autônomo continua exigindo dados bancários e CIOT." },
      { type: "heading", text: "Qual NCM informo se a nota tem vários itens?" },
      { type: "paragraph", text: "O NCM do produto predominante, o item de maior relevância da carga — na prática, o de maior peso ou valor no documento vinculado. É esse produto que a fiscalização usa para identificar a mercadoria principal da viagem." },
      { type: "heading", text: "O valor do pagamento precisa ser igual ao do CT-e?" },
      { type: "paragraph", text: "O grupo de pagamento registra o contrato de transporte daquela viagem: contratante, componentes e valor total precisam refletir o que foi contratado e fechar entre si. Declarar valor menor para “passar” expõe a empresa à fiscalização do piso mínimo do frete, que cruza justamente pagamento, produto e distância da lotação." },
      { type: "heading", text: "Rejeitou 301, 302 ou 726: preciso emitir um MDF-e novo?" },
      { type: "paragraph", text: "Não. Manifesto rejeitado não foi autorizado e não precisa ser cancelado. Complete os campos que faltam no mesmo manifesto e retransmita. Só depois de autorizado é que valem os prazos de cancelamento em 24 horas e o encerramento ao fim da viagem." },
      { type: "paragraph", text: "Fontes oficiais consultadas em 01/01/2027: Nota Técnica MDF-e 2025.001 (Portal do MDF-e, produção desde 06/10/2025) e orientação da ANTT sobre os dados obrigatórios na carga lotação — NCM do produto predominante, informações de pagamento e, para TAC ou equiparado, dados bancários e CIOT; Ajuste SINIEF nº 21/2010, cláusula terceira (um MDF-e distinto por UF de descarregamento, redação do Ajuste SINIEF nº 5/2026 com efeitos desde 01/06/2026)." },
      { type: "paragraph", text: "No EmitaGo, sua transportadora emite CT-e, CT-e OS e MDF-e de forma ilimitada no mês ativo do CNPJ, com cancelamento e encerramento no mesmo fluxo — e o CIOT pelo módulo próprio, a R$ 1,50 por emissão, separado do plano. O plano custa R$ 60,00 por CNPJ/mês (R$ 40,00 por CNPJ acima de 5 CNPJs), sem fidelidade e com suporte humano das 07h às 00h: a gente cadastra sua empresa, você confere os dados fiscais e já emite. É contador ou assessoria com clientes transportadores? A parceria white-label sai a R$ 40,00 por CNPJ acima de 5 CNPJs, com painel multi-CNPJ e a sua logo. Conheça o [emissor de MDF-e](https://www.emitago.com.br/solucoes/mdfe), veja os [planos](https://www.emitago.com.br/planos) e chame a equipe no [WhatsApp](https://wa.me/5554991193146?text=Ol%C3%A1%2C%20quero%20emitir%20MDF-e%20de%20carga%20lota%C3%A7%C3%A3o%20no%20EmitaGo.) para liberar seu acesso e tirar a dúvida da sua operação." }
    ]
  },
  {
    slug: "carta-de-correcao-cte-o-que-pode-corrigir",
    category: "Transporte",
    title: "Carta de correção CT-e: 1 clique e o cancelamento morre",
    seoTitle: "Carta de correção CT-e: 1 clique e o cancelamento morre | EmitaGo",
    excerpt: "Errou um campo do CT-e? A carta de correção resolve o erro simples, mas depois dela o CT-e nunca mais cancela (rejeição 523). Veja o que pode corrigir, o que é proibido e a ordem certa antes das 168h.",
    date: "31 Dec 2026",
    updatedAt: "31 Dec 2026",
    readMin: 7,
    image: cteTransporteImage,
    imageWidth: 1200,
    imageHeight: 800,
    imageAlt: "Caminhão de transporte de cargas em rodovia, carta de correção do CT-e",
    author: "Equipe EmitaGo",
    content: [
      { type: "paragraph", text: "“O que pode ser corrigido na carta de correção do CT-e?” e “posso corrigir o valor do frete ou o tomador?” são as perguntas de quem autorizou o conhecimento, viu o erro e quer resolver sem refazer a viagem no papel. A resposta curta: a Carta de Correção Eletrônica (CC-e) corrige erro de preenchimento que não muda valor, imposto, as partes nem a data — observação errada, endereço de entrega digitado torto, dado complementar esquecido. Valor do frete, tomador trocado e data errada ela não corrige, por proibição expressa da norma. E tem a trava que pega muita transportadora: depois que a CC-e é emitida, aquele CT-e não pode mais ser cancelado, nem dentro das 168 horas — o pedido volta com a rejeição 523. Ou seja: corrija por reflexo um erro que exigia cancelar e você fecha a única porta que ainda estava aberta. Se você emite CT-e todo dia e quer esse evento no mesmo fluxo da emissão, conheça o [emissor de CT-e](https://www.emitago.com.br/solucoes/cte) do EmitaGo por R$ 60,00 por CNPJ/mês (R$ 40,00 por CNPJ acima de 5 CNPJs), veja os [planos](https://www.emitago.com.br/planos) e chame a equipe no [WhatsApp](https://wa.me/5554991193146?text=Ol%C3%A1%2C%20quero%20emitir%20CT-e%20e%20carta%20de%20corre%C3%A7%C3%A3o%20no%20EmitaGo.) — o CIOT, quando a operação exige, sai pelo módulo próprio a R$ 1,50 por emissão, separado do plano." },
      { type: "quote", text: "Carta de correção corrige o campo, mas mata o cancelamento. Decida primeiro se o caso é de cancelar — o prazo de 168 horas corre, o da carta não." },
      { type: "heading", text: "O que é a carta de correção do CT-e" },
      { type: "paragraph", text: "A CC-e é um evento vinculado ao CT-e já autorizado, previsto na cláusula décima sexta do Ajuste SINIEF nº 09/2007: depois da Autorização de Uso, o emitente pode sanar erros em campos específicos do CT-e por meio de Carta de Correção Eletrônica transmitida à administração tributária da sua unidade federada. Ela não gera um CT-e novo, não muda o número nem a chave de acesso e não apaga o documento original: a correção fica registrada junto à chave, campo a campo — no leiaute do evento (código 110110, Manual de Orientação do Contribuinte do CT-e, versão 4.00), cada correção informa o grupo alterado, o campo alterado e o valor correto. Quem consulta o CT-e vê o original e a carta ao lado. Por isso a carta só existe para CT-e autorizado: documento cancelado ou denegado não recebe correção, porque não há prestação válida para corrigir." },
      { type: "heading", text: "O que a carta de correção NÃO pode corrigir" },
      { type: "paragraph", text: "O limite está no art. 58-B do Convênio SINIEF nº 06/89, que disciplina a carta de correção nos documentos de transporte. O erro não pode estar relacionado com três grupos:" },
      { type: "list", items: [
        "As variáveis que determinam o valor do imposto: base de cálculo, alíquota, diferença de preço, quantidade e valor da prestação. Traduzindo para a rotina: valor do frete errado, pedágio esquecido no total, ICMS calculado sobre base errada — nada disso cabe na carta.",
        "Dados cadastrais que impliquem mudança do emitente, do tomador, do remetente ou do destinatário. Trocar o CNPJ de quem paga o frete, por exemplo, é trocar o tomador: proibido na CC-e, mesmo que tenha sido “só um dígito”.",
        "A data de emissão ou de saída. CT-e autorizado com data errada não se acerta por carta de correção."
      ]},
      { type: "paragraph", text: "Se o seu erro cai em um desses três grupos, emitir a carta não resolve e ainda cria a trava do cancelamento. O caminho muda conforme o erro — cancelar, complementar ou substituir — e está detalhado mais abaixo, com os prazos de 168 horas e de 45/60 dias." },
      { type: "heading", text: "O que pode corrigir: exemplos da rotina da transportadora" },
      { type: "paragraph", text: "Fora das três vedações, a carta serve para o erro de preenchimento que não altera imposto, partes nem data. Os casos mais comuns:" },
      { type: "list", items: [
        "Observações e dados complementares: número do pedido, referência interna, instrução de entrega ou informação adicional digitada errada ou esquecida.",
        "Endereço de entrega ou de coleta com erro de digitação — rua, número, bairro, CEP — desde que continue sendo o mesmo destinatário ou remetente, no mesmo município. Se o endereço certo é de outro estabelecimento, com outro CNPJ, já é troca de parte e a carta não serve.",
        "Erro de grafia em nome ou razão social de remetente, destinatário ou tomador, sem trocar a pessoa ou a empresa. Corrigir a grafia pode; trocar quem é, não.",
        "Descrição da carga com erro de digitação ou detalhe faltando, sem mudar quantidade, peso que determine valor, nem a natureza do que foi transportado.",
        "CFOP e natureza da prestação apenas quando a troca não muda o imposto nem o crédito de quem toma o serviço — esse é campo de fronteira: antes de corrigir CFOP por carta, confirme com o contador, porque CFOP que muda tributação cai na primeira vedação do art. 58-B."
      ]},
      { type: "paragraph", text: "Repare no padrão: a carta conserta como o dado foi escrito, nunca quanto custa, quem paga ou quando aconteceu. Se a correção muda qualquer uma dessas três coisas, ela está fora da CC-e." },
      { type: "heading", text: "Qual é o prazo da carta de correção do CT-e?" },
      { type: "paragraph", text: "A norma nacional do CT-e não fixa prazo para a CC-e: a cláusula décima sexta do Ajuste SINIEF nº 09/2007 não traz limite de dias, diferente do cancelamento, que tem as 168 horas. Não confunda com os 720 horas (30 dias) que aparecem em textos sobre a carta de correção da NF-e — para o CT-e, esse número não está na regra nacional. O que existe é limite de quantidade: a sequência do evento vai de 1 a 20, ou seja, o mesmo CT-e aceita até 20 cartas de correção; acima disso, o pedido volta com a rejeição 636, prevista no MOC 4.00. Como cada unidade federada pode ter procedimentos próprios de comprovação do erro, confirme na SEFAZ do seu domicílio fiscal se há exigência local antes de deixar a correção para depois — e, na prática, corrija assim que o erro aparecer: documento errado circulando é o que trava faturamento e gera discussão com o tomador." },
      { type: "heading", text: "A trava: depois da carta, o CT-e nunca mais cancela" },
      { type: "paragraph", text: "Este é o ponto que mais custa caro. O § 7º da cláusula décima quarta do Ajuste SINIEF nº 09/2007 é direto: caso tenha sido emitida Carta de Correção Eletrônica relativa a determinado CT-e, este não poderá ser cancelado. Não importa se ainda faltam dias para as 168 horas ou se a viagem nem começou: o pedido de cancelamento volta com a rejeição 523 (“existe carta de correção”). É a trava mais cara das que barram o cancelamento porque é a única que a própria equipe cria sem perceber — o operador vê um dado errado, emite a CC-e por reflexo para “resolver rápido” e só depois descobre que o erro era de valor ou de tomador, caso de cancelar e reemitir. A ordem certa é a contrária do instinto: primeiro decida se o caso é de cancelamento, porque ele tem prazo curto; a carta, sem prazo nacional, pode esperar essa decisão. O passo a passo completo do cancelamento está no guia [como cancelar CT-e: 168h ou o erro trava a viagem](https://www.emitago.com.br/blog/como-cancelar-cte-prazo-168-horas)." },
      { type: "heading", text: "Como emitir a carta de correção passo a passo" },
      { type: "list", items: [
        "Confirme que o CT-e está autorizado e que o erro não cai nas três vedações do art. 58-B: valor/imposto, troca de emitente, tomador, remetente ou destinatário, e data de emissão ou saída.",
        "Decida antes se o caso não é de cancelamento: se o documento não devia existir e ainda está dentro das 168 horas sem a prestação iniciada, cancele — depois da carta, essa opção some.",
        "No emissor, localize o CT-e pela chave de acesso e escolha a carta de correção (evento 110110), informando para cada correção o grupo, o campo e o valor correto. Junte todas as correções conhecidas em uma carta só, em vez de gastar sequências à toa.",
        "Transmita assinado com o certificado digital da empresa e guarde o protocolo de homologação do evento junto ao XML do CT-e.",
        "Avise tomador, remetente e destinatário da correção e, se a carga ainda vai sair com manifesto, confira se o MDF-e vinculado continua coerente com o CT-e corrigido — manifesto esquecido ou divergente é outra trava conhecida da operação."
      ]},
      { type: "heading", text: "Erro que a carta não resolve: qual saída usar" },
      { type: "list", items: [
        "Documento que não devia existir, duplicidade ou viagem que não vai acontecer, transporte não iniciado: cancele em até 168 horas da autorização. Passou disso, o pedido volta com a rejeição 220.",
        "Valor cobrado a menos: CT-e complementar, referenciando o original, só com a diferença.",
        "Valor cobrado a mais ou tomador informado errado, com a prestação realizada: o tomador registra o evento de prestação de serviço em desacordo em até 45 dias da autorização e a transportadora emite um único CT-e de substituição em até 60 dias (cláusulas décima sétima e décima sétima-A do Ajuste SINIEF nº 09/2007). Sem o evento do tomador, não há substituto — e o substituto, uma vez autorizado, também não pode ser cancelado.",
        "Erro de data de emissão ou saída: a carta não corrige e a substituição trata de valor e tomador; é caso para avaliar com o contador e a SEFAZ da UF antes de qualquer evento, em vez de tentar a CC-e e travar o cancelamento."
      ]},
      { type: "heading", text: "Perguntas frequentes sobre carta de correção de CT-e" },
      { type: "heading", text: "Posso corrigir o tomador do CT-e com carta de correção?" },
      { type: "paragraph", text: "Não. Trocar o tomador — inclusive corrigir um CNPJ digitado errado — é mudança de parte, vedada pelo art. 58-B, II, do Convênio SINIEF nº 06/89. Se ainda está dentro das 168 horas e o transporte não começou, cancele e reemita; se a prestação já aconteceu, o caminho é o desacordo de quem constou como tomador em 45 dias e o CT-e de substituição em 60 dias." },
      { type: "heading", text: "Posso corrigir o valor do frete na carta de correção?" },
      { type: "paragraph", text: "Não. Valor da prestação, base de cálculo e alíquota são variáveis do imposto e estão fora da CC-e. Cobrou a menos, emita CT-e complementar; cobrou a mais, o caminho é desacordo do tomador em 45 dias e substituição em 60 dias." },
      { type: "heading", text: "Quantas cartas de correção um CT-e aceita?" },
      { type: "paragraph", text: "Até 20. A sequência do evento de carta de correção vai de 1 a 20 no MOC 4.00 do CT-e; a vigésima primeira volta com a rejeição 636. Por isso vale juntar todas as correções conhecidas em uma carta só." },
      { type: "heading", text: "Emiti a carta de correção e agora quero cancelar o CT-e. Dá?" },
      { type: "paragraph", text: "Não dá. Havendo CC-e para o CT-e, o cancelamento é vedado pelo § 7º da cláusula décima quarta do Ajuste SINIEF nº 09/2007 e o pedido volta com a rejeição 523, mesmo dentro das 168 horas. Restam as saídas de complementar ou substituir, conforme o erro." },
      { type: "heading", text: "A carta de correção vale para o CT-e OS modelo 67?" },
      { type: "paragraph", text: "Vale: o evento de carta de correção (110110) está previsto no MOC para os documentos do projeto CT-e, incluindo o CT-e OS do fretamento de passageiros, com as mesmas vedações — nada de valor, troca de partes ou data. Para emitir o documento do zero, veja [como emitir CT-e OS no fretamento, passo a passo](https://www.emitago.com.br/blog/como-emitir-cte-os-fretamento-passo-a-passo)." },
      { type: "paragraph", text: "Fontes oficiais consultadas em 31/12/2026: Ajuste SINIEF nº 09/2007, cláusulas décima quarta (§ 7º), décima sexta, décima sétima e décima sétima-A (CONFAZ); Convênio SINIEF nº 06/89, art. 58-B; Manual de Orientação do Contribuinte do CT-e, versão 4.00, evento de carta de correção 110110 e rejeições 523 e 636 (Portal do CT-e)." },
      { type: "paragraph", text: "No EmitaGo, sua transportadora emite CT-e, CT-e OS e MDF-e de forma ilimitada no mês ativo do CNPJ, com os eventos de cancelamento e carta de correção no mesmo fluxo — e o CIOT pelo módulo próprio, a R$ 1,50 por emissão, separado do plano. O plano custa R$ 60,00 por CNPJ/mês (R$ 40,00 por CNPJ acima de 5 CNPJs), sem fidelidade e com suporte humano das 07h às 00h: a gente cadastra sua empresa, você confere os dados fiscais e já emite. É contador ou assessoria com clientes transportadores? A parceria white-label sai a R$ 40,00 por CNPJ acima de 5 CNPJs, com painel multi-CNPJ e a sua logo. Conheça o [emissor de CT-e](https://www.emitago.com.br/solucoes/cte), veja os [planos](https://www.emitago.com.br/planos) e chame a equipe no [WhatsApp](https://wa.me/5554991193146?text=Ol%C3%A1%2C%20quero%20emitir%20CT-e%20e%20carta%20de%20corre%C3%A7%C3%A3o%20no%20EmitaGo.) para liberar seu acesso e tirar a dúvida da sua operação." }
    ]
  },
  {
    slug: "prazo-pagamento-frete-30-dias-uteis-multa-10500",
    category: "Transporte",
    title: "Frete em 60 dias? Multa de R$ 10.500 desde novembro",
    seoTitle: "Frete em 60 dias? Multa de R$ 10.500 desde novembro | EmitaGo",
    excerpt: "Pagar o frete em 60 dias virou infração: desde 5 de novembro de 2026 o teto é 30 dias úteis, até para contrato antigo. Veja quem responde, a multa de R$ 10.500 e como comprovar a quitação no CIOT.",
    date: "26 Dec 2026",
    updatedAt: "26 Dec 2026",
    readMin: 7,
    image: mdfeFrotaImage,
    imageWidth: 1200,
    imageHeight: 800,
    imageAlt: "Caminhão de transporte de cargas em rodovia, pagamento do frete e CIOT",
    author: "Equipe EmitaGo",
    content: [
      { type: "paragraph", text: "“Qual é o prazo máximo para pagar o frete?” e “a transportadora pode pagar o caminhoneiro em 60 dias?” são as perguntas que tomaram o lugar do combinado antigo de 45, 60 ou 90 dias. A resposta curta: não pode mais. O prazo de quitação do frete pelo contratante não pode passar de 30 dias úteis — é o § 12 do art. 7º da Lei nº 13.703/2018, incluído pela Lei nº 15.485, de 5 de agosto de 2026. E não é regra só para contrato novo: desde 5 de novembro de 2026, encerrada a adaptação de 90 dias, o teto vale também para as operações feitas com base em contratos antigos, mesmo sem aditivo assinado, como esclareceu a ANTT no Comunicado Geral SUROC nº 1/2026. Quem não quita integralmente no prazo deve o valor atualizado, fica sujeito à multa de R$ 10.500, à indenização ao transportador e pode sofrer restrição para realizar novas operações. Neste guia você vê quem responde, como contar o prazo e como comprovar o pagamento enquanto o campo próprio do CIOT não existe. Para gerar o código da operação, veja antes [como emitir o CIOT e vincular ao MDF-e](https://www.emitago.com.br/blog/como-emitir-ciot-e-vincular-ao-mdfe)." },
      { type: "heading", text: "Exemplo prático (revisão editorial EmitaGo)" },
      { type: "list", items: ["Frete contratado hoje: pague em até 30 dias úteis; atrasar gera multa de R$ 10.500 mais valor atualizado.", "Confira na fonte oficial citada nesta matéria antes de decidir: prazo e regra mudam por estado, município e regime.", "Guarde XML, protocolo e comprovante: é o que prova a operação em fiscalização."] },
      { type: "quote", text: "Frete em 60 dias não é mais condição comercial: é descumprimento de lei. O teto é 30 dias úteis, vale para contrato antigo desde 5 de novembro de 2026 e a multa prevista é de R$ 10.500." },
      { type: "heading", text: "Qual é o prazo máximo para pagar o frete?" },
      { type: "paragraph", text: "Trinta dias úteis. O § 12 do art. 7º da Lei nº 13.703/2018, na redação da Lei nº 15.485/2026, diz que o prazo de quitação do frete pelo contratante de serviço de transporte rodoviário remunerado de cargas não poderá exceder 30 dias úteis, devendo constar no CIOT a forma e o prazo pactuados. Na conta do calendário, 30 dias úteis são cerca de seis semanas — algo entre 42 e 44 dias corridos, conforme fins de semana e feriados do período. Ou seja: o “60 dias” que muita transportadora e embarcador tratavam como padrão já nasce acima do teto, e o “45 dias corridos” também pode estourar, dependendo do mês. A conferência certa é em dias úteis, operação por operação." },
      { type: "heading", text: "Vale para autônomo, transportadora e cooperativa?" },
      { type: "paragraph", text: "Vale para todos. Segundo a ANTT, o frete deve ser quitado em até 30 dias úteis independentemente da categoria do transportador contratado — transportador autônomo de cargas (TAC), TAC equiparado, empresa de transporte rodoviário de cargas (ETC) ou cooperativa. E vale nos dois lados da cadeia: na contratação direta, quando o embarcador contrata a transportadora ou o autônomo, e na subcontratação, quando a transportadora repassa a viagem para outro transportador. Nesse segundo caso, quem responde pelo prazo perante o subcontratado é a transportadora que subcontratou — não adianta alegar que o embarcador ainda não pagou ela. Cada elo da cadeia tem o seu próprio relógio de 30 dias úteis." },
      { type: "list", items: [
        "Embarcador contrata TAC ou TAC equiparado: o embarcador quita em até 30 dias úteis e registra forma e prazo no CIOT, que ele mesmo emite via instituição de pagamento.",
        "Embarcador contrata transportadora (ETC): o embarcador quita em até 30 dias úteis para a transportadora.",
        "Transportadora subcontrata TAC, equiparado ou outra ETC: a transportadora subcontratante quita em até 30 dias úteis para quem rodou, mesmo se o cliente dela pagar depois.",
        "Contrato antigo, anterior a agosto de 2026: desde 5 de novembro de 2026 o teto alcança as operações executadas com base nele, ainda que sem adequação formalizada — ressalvadas as operações já concluídas e os direitos adquiridos."
      ] },
      { type: "heading", text: "Desde quando a regra vale — e o contrato antigo?" },
      { type: "paragraph", text: "A Lei nº 15.485/2026 foi publicada em 6 de agosto de 2026 e o teto passou a valer desde logo para as contratações celebradas a partir dessa data. Para os contratos que já estavam em execução, a lei deu 90 dias de adaptação. Esse prazo terminou em 4 de novembro de 2026 e, a partir de 5 de novembro, conforme o Comunicado Geral SUROC nº 1/2026 da ANTT, o limite de 30 dias úteis também deve ser observado nas operações executadas com fundamento nos contratos anteriores, ainda que não tenha sido formalizada a adequação. Na prática: cláusula de 60 ou 90 dias em contrato antigo não protege mais ninguém nas operações novas — ela precisa ser renegociada para dentro do teto, e enquanto não for, quem paga fora do prazo responde mesmo assim." },
      { type: "heading", text: "O que acontece se pagar o frete fora do prazo?" },
      { type: "paragraph", text: "O § 11 do art. 7º da Lei nº 13.703/2018, também incluído pela Lei nº 15.485/2026, prevê que o descumprimento da obrigação de quitação integral do frete sujeita o contratante responsável ao pagamento do valor devido, atualizado, sem prejuízo da multa prevista no § 7º — R$ 10.500 —, da indenização devida ao transportador, podendo ainda haver restrição à realização de operações de transporte, nos termos definidos pela ANTT. A ANTT ressalva que a multa observa os pressupostos legais e regulamentares para a sua aplicação, então não trate o valor como automático em todo atraso de um dia — mas também não conte com tolerância: é a mesma multa de rodar sem CIOT, que detalhamos no artigo sobre a [multa do CIOT](https://www.emitago.com.br/blog/multa-do-ciot-quem-paga-e-como-evitar). Para quem contrata muito, o risco se multiplica operação a operação, além da indenização e do valor atualizado." },
      { type: "heading", text: "A forma e o prazo têm que constar no CIOT?" },
      { type: "paragraph", text: "Têm — a lei manda registrar no CIOT a forma e o prazo pactuados para a quitação do frete. O problema prático: a ANTT informou, no comunicado de novembro de 2026, que as funcionalidades específicas para esse registro ainda não estão disponíveis no sistema atual, e que o novo modelo de CIOT será disciplinado por regulamentação própria. Até lá, permanecem os procedimentos vigentes no que forem compatíveis — e a ausência do campo não afasta a obrigação de pagar dentro do prazo legal. A quitação pode ser comprovada por meios documentais idôneos: comprovantes de liquidação financeira, contratos, documentos fiscais e de transporte, extratos e relatórios de instituições de pagamento. Tradução para a rotina: guarde contrato com o prazo dentro do teto, CT-e, CIOT, MDF-e e o comprovante de cada pagamento amarrados por operação — é esse pacote que responde a uma fiscalização." },
      { type: "heading", text: "A partir de quando contam os 30 dias úteis?" },
      { type: "paragraph", text: "Aqui está o ponto que a lei não amarrou: o § 12 fixa o teto, mas não define expressamente o termo inicial da contagem — entrega da carga, emissão do CT-e ou entrega do comprovante são os marcos discutidos, e a ANTT ainda não disciplinou esse detalhe no comunicado de novembro. Enquanto não houver regulamentação, a conduta segura é dupla: deixar o marco inicial escrito no contrato ou na ordem de coleta e contar o prazo pelo marco mais cedo entre os plausíveis, para nunca depender da interpretação mais favorável. Quem programa o pagamento para o último dia útil contando do marco mais tarde está apostando a multa de R$ 10.500 numa dúvida que a própria lei deixou aberta." },
      { type: "heading", text: "Dá para antecipar o frete a prazo?" },
      { type: "paragraph", text: "Dá, com teto de custo. O § 14 do art. 7º permite que o valor do frete contratado para pagamento a prazo seja antecipado à ETC, ao TAC ou ao TAC equiparado, inclusive por cessão de direitos creditórios ou antecipação de recebíveis, desde que o custo efetivo total da operação não exceda 300% da taxa do CDI, proporcional ao prazo antecipado, vedada cobrança acima disso. Ou seja: antecipar é permitido e pode ser a saída para o fluxo de caixa do transportador, mas transformar a antecipação em desconto abusivo sobre o frete esbarra nesse limite — e não substitui a obrigação do contratante de quitar dentro dos 30 dias úteis." },
      { type: "heading", text: "Como ajustar a operação sem travar o caixa" },
      { type: "list", items: [
        "Renegocie as condições acima do teto: 45, 60 e 90 dias precisam virar, no máximo, 30 dias úteis — em contrato novo e em aditivo dos contratos antigos que continuam rodando.",
        "Amarre o prazo à operação: forma e prazo de quitação combinados antes da viagem, junto com a geração do CIOT e a emissão do CT-e e do MDF-e, para o financeiro enxergar o vencimento desde o embarque.",
        "Monte o pacote de comprovação por operação: contrato ou ordem, CIOT, CT-e, MDF-e e comprovante de liquidação — é o que a ANTT aceita enquanto o campo do CIOT não existe.",
        "Não confunda os relógios: vale-pedágio é antecipado até o embarque e fica fora do frete; a quitação do frete tem o teto de 30 dias úteis. São obrigações diferentes, com multas diferentes.",
        "Se o cliente paga você em prazo maior, o problema é de capital de giro, não de repasse: a subcontratação tem o teto próprio e a antecipação de recebíveis tem custo limitado a 300% do CDI."
      ] },
      { type: "heading", text: "Perguntas frequentes sobre o prazo de pagamento do frete" },
      { type: "heading", text: "A transportadora pode pagar o caminhoneiro em 60 dias?" },
      { type: "paragraph", text: "Não. Desde a Lei nº 15.485/2026, o prazo de quitação do frete não pode exceder 30 dias úteis, inclusive na subcontratação de autônomo. Condição de 60 dias está acima do teto legal e expõe quem contratou à multa de R$ 10.500, ao valor atualizado e à indenização ao transportador." },
      { type: "heading", text: "O teto de 30 dias úteis vale para contrato antigo?" },
      { type: "paragraph", text: "Vale. As contratações novas seguem o teto desde 6 de agosto de 2026 e, encerrada a adaptação de 90 dias, desde 5 de novembro de 2026 ele alcança também as operações executadas com base em contratos anteriores, mesmo sem aditivo — ressalvadas as operações já concluídas e os direitos adquiridos, segundo a ANTT." },
      { type: "heading", text: "30 dias úteis são quantos dias corridos?" },
      { type: "paragraph", text: "Cerca de seis semanas: entre 42 e 44 dias corridos, dependendo dos fins de semana e feriados do período. Por isso, condição expressa em dias corridos precisa ser convertida e conferida operação a operação — 45 dias corridos pode passar do teto." },
      { type: "heading", text: "Se o campo do CIOT ainda não existe, a obrigação vale?" },
      { type: "paragraph", text: "Vale. A ANTT esclareceu que as funcionalidades para registrar forma e prazo no CIOT ainda não estão disponíveis e que o novo modelo será regulamentado, mas a ausência do campo não afasta a obrigação de pagar no prazo. A comprovação, por enquanto, é documental: contratos, documentos fiscais e de transporte e comprovantes de pagamento." },
      { type: "heading", text: "Qual é a multa por atrasar o pagamento do frete?" },
      { type: "paragraph", text: "Quem não quita integralmente no prazo deve o valor atualizado, fica sujeito à multa de R$ 10.500 prevista no § 7º do art. 7º da Lei nº 13.703/2018, à indenização ao transportador e a possível restrição para realizar novas operações, nos termos definidos pela ANTT." },
      { type: "heading", text: "CIOT, CT-e e MDF-e no mesmo fluxo, sem multa" },
      { type: "paragraph", text: "Prazo de pagamento dentro da lei começa com a operação registrada certo: CIOT gerado antes da viagem, vinculado ao MDF-e para não voltar com a [rejeição 684](https://www.emitago.com.br/blog/rejeicao-684-mdfe-ciot-devera-ser-informado), e CT-e emitido no mesmo sistema. No EmitaGo, o módulo CIOT custa R$ 1,50 por emissão, à parte do plano de R$ 60,00 por CNPJ/mês (R$ 40,00 por CNPJ acima de 5 CNPJs), que inclui CT-e e MDF-e ilimitados no mês ativo, sem fidelidade e com suporte humano das 07h às 00h: a gente cadastra sua empresa, você confere os dados fiscais e já emite. Conheça a [solução de CIOT](https://www.emitago.com.br/solucoes/ciot), veja os [planos](https://www.emitago.com.br/planos) e chame a equipe no [WhatsApp](https://wa.me/5554991193146?text=Ol%C3%A1%2C%20quero%20emitir%20CIOT%2C%20CT-e%20e%20MDF-e%20no%20EmitaGo.) para liberar seu acesso." },
      { type: "heading", text: "Fontes oficiais para consulta" },
      { type: "source", label: "ANTT — esclarece prazo de 30 dias úteis para pagamento do frete (Comunicado Geral SUROC nº 1/2026)", href: "https://www.gov.br/antt/pt-br/assuntos/ultimas-noticias-antt/antt-esclarece-prazo-de-30-dias-uteis-para-pagamento-do-frete-apos-fim-da-adaptacao-dos-contratos-anteriores" },
      { type: "source", label: "Presidência da República — Lei nº 15.485, de 5 de agosto de 2026 (altera a Lei nº 13.703/2018)", href: "https://portaldalegislacao.presidencia.gov.br/ccivil_03/_ato2023-2026/2026/lei/l15485.htm" }
    ]
  },
  {
    slug: "como-cancelar-mdfe-prazo-24-horas",
    category: "Transporte",
    title: "Como cancelar MDF-e: 24h ou o erro trava a frota",
    seoTitle: "Como cancelar MDF-e: 24h ou o erro trava a frota | EmitaGo",
    excerpt: "MDF-e errado? Você só tem 24 horas da autorização — e só antes de o caminhão sair. Passou disso, o pedido volta com a rejeição 220 e o caminho vira encerrar. Veja o passo a passo.",
    date: "25 Dec 2026",
    updatedAt: "25 Dec 2026",
    readMin: 7,
    image: mdfeFrotaImage,
    imageWidth: 1200,
    imageHeight: 800,
    imageAlt: "Caminhão de transporte de cargas em rodovia, manifesto MDF-e da viagem",
    author: "Equipe EmitaGo",
    content: [
      { type: "paragraph", text: "“Qual é o prazo para cancelar um MDF-e?” e “posso cancelar depois de 24 horas?” são as perguntas que aparecem quando o manifesto saiu errado, a viagem caiu ou o veículo trocou — e a carga está esperando no pátio. A resposta curta, sem rodeio: você tem até 24 horas contadas da Autorização de Uso do MDF-e, e só se o transporte ainda não tiver começado. Passou disso, ou o caminhão já saiu, o cancelamento simples não é mais aceito: o pedido volta com a rejeição 220 e o caminho passa a ser encerrar o manifesto — ou, em casos específicos, pedir o cancelamento extemporâneo à SEFAZ do seu estado. Manifesto errado esquecido em aberto não é inofensivo: ele trava a próxima emissão da placa e, depois de 30 dias, a emissão do CNPJ inteiro. Neste guia você vê a regra, as travas que barram o cancelamento mesmo dentro do prazo e o passo a passo de cada saída. Se o seu caso é emitir do zero, veja antes [como emitir e encerrar o MDF-e](https://www.emitago.com.br/blog/mdfe-como-emitir-e-encerrar-manifesto)." },
      { type: "heading", text: "Exemplo prático (revisão editorial EmitaGo)" },
      { type: "list", items: ["MDF-e emitido e carga não saiu: cancele dentro de 24h; depois do prazo, encerre conforme a regra para liberar a frota.", "Confira na fonte oficial citada nesta matéria antes de decidir: prazo e regra mudam por estado, município e regime.", "Guarde XML, protocolo e comprovante: é o que prova a operação em fiscalização."] },
      { type: "quote", text: "Cancelar MDF-e tem duas condições ao mesmo tempo: dentro das 24 horas da autorização e com o transporte ainda não iniciado. Faltou uma, o pedido volta rejeitado — e manifesto aberto esquecido trava a frota." },
      { type: "heading", text: "Qual é o prazo para cancelar um MDF-e?" },
      { type: "paragraph", text: "O prazo é de 24 horas corridas, incluindo fins de semana e feriados. A regra está na cláusula décima terceira do Ajuste SINIEF nº 21/2010, na redação dada pelo Ajuste SINIEF nº 12/2013: após a concessão da Autorização de Uso, o emitente pode solicitar o cancelamento do MDF-e em prazo não superior a 24 horas, contado do momento em que a autorização foi concedida, desde que não tenha iniciado o transporte." },
      { type: "paragraph", text: "Dois detalhes decidem a maioria dos casos. Primeiro: a contagem começa na Autorização de Uso — o momento em que a SEFAZ devolve o protocolo — e não na data de início da viagem que você informou no manifesto. Segundo: as duas condições se somam. Um MDF-e autorizado há 10 minutos, mas com a carga já em viagem, não pode ser cancelado; e um MDF-e de viagem que nunca saiu, mas autorizado ontem de manhã, também não. Fora do prazo, o pedido volta com a rejeição 220 (“MDF-e autorizado há mais de 24 horas”), prevista no Manual de Orientação do Contribuinte do MDF-e. E atenção à confusão mais comum: 24 horas é o prazo de cancelamento, não de encerramento — encerrar não tem esse relógio, como você vê mais abaixo." },
      { type: "heading", text: "O que impede o cancelamento mesmo dentro das 24 horas" },
      { type: "paragraph", text: "Mesmo dentro do prazo e sem a viagem ter começado, o evento de cancelamento passa por validações automáticas. As travas mais comuns são:" },
      { type: "list", items: [
        "Circulação já registrada (rejeição 219): se o veículo passou por posto fiscal e o fisco registrou a passagem, o transporte é considerado iniciado e o cancelamento é recusado, mesmo que tenham passado só algumas horas da autorização.",
        "MDF-e já encerrado (rejeição 609): manifesto encerrado não volta a ser cancelável. Se a equipe encerrou por reflexo um manifesto que devia ser cancelado, a porta do cancelamento fechou — confira a situação antes de transmitir qualquer evento.",
        "MDF-e já cancelado (rejeição 218): pedido duplicado sobre manifesto que já foi cancelado. Consulte a situação pela chave de acesso antes de tentar de novo.",
        "Carregamento posterior com inclusão de documento em outro município (rejeição 710): manifesto que já recebeu inclusão de documento fiscal eletrônico em outro município de carregamento não se cancela pelo caminho simples."
      ]},
      { type: "paragraph", text: "Existe ainda o efeito em cadeia sobre os documentos da viagem: enquanto houver MDF-e autorizado relacionando um CT-e, esse CT-e não pode ser cancelado (rejeição 528 no CT-e). A ordem é de fora para dentro — primeiro o manifesto, depois o conhecimento. O prazo e as travas do outro lado estão no guia de [como cancelar CT-e em 168 horas](https://www.emitago.com.br/blog/como-cancelar-cte-prazo-168-horas)." },
      { type: "heading", text: "Como cancelar o MDF-e passo a passo" },
      { type: "list", items: [
        "Confira as duas condições: autorização há menos de 24 horas e transporte ainda não iniciado, sem registro de passagem. Se uma das duas falhar, não insista no cancelamento — vá direto para o encerramento ou para o pedido extemporâneo.",
        "No seu emissor, localize o MDF-e autorizado e escolha a opção de cancelar — o cancelamento é um evento (110111) transmitido à SEFAZ que autorizou o manifesto, não uma exclusão no sistema. Cada pedido corresponde a um único MDF-e: manifesto por UF de descarregamento se cancela um a um.",
        "Informe a justificativa do cancelamento (duplicidade, viagem não realizada, veículo ou motorista errado) e transmita com o certificado digital da empresa.",
        "Aguarde a homologação do evento e guarde o protocolo: o MDF-e passa à situação de cancelado e continua consultável pela chave de acesso — ele não some da base da SEFAZ.",
        "Se a viagem ainda vai acontecer, emita um novo MDF-e com os dados corretos antes do início do transporte, com o CIOT vinculado quando a operação exigir — manifesto sem CIOT volta com a [rejeição 684](https://www.emitago.com.br/blog/rejeicao-684-mdfe-ciot-devera-ser-informado). Não reutilize o número do manifesto cancelado e não tente “descancelar”: cancelamento homologado não se desfaz."
      ]},
      { type: "heading", text: "Passou das 24 horas: encerrar é o caminho normal" },
      { type: "paragraph", text: "Perdeu o prazo ou a viagem já aconteceu? O caminho normal deixa de ser cancelar e passa a ser encerrar. A cláusula décima quarta do Ajuste SINIEF nº 21/2010 define o encerramento como o fim da vigência do manifesto e lista quando ele deve ser registrado: ao término do último descarregamento descrito no documento; quando houver transbordo, redespacho, subcontratação ou substituição do veículo ou do contêiner; na retenção imprevista e parcial da carga; e na inclusão de novas mercadorias para a mesma UF de descarregamento. Se a viagem simplesmente não aconteceu, o manifesto também precisa ser fechado — encerrando, você libera a placa e o CNPJ para a próxima emissão." },
      { type: "paragraph", text: "O encerramento é o evento 110112: você informa a data real do fim da viagem, a UF e o código IBGE do município onde o descarregamento terminou, e guarda o retorno homologado. Não existe prazo de 24 horas para encerrar — mas deixar para depois custa caro. Manifesto não encerrado gera rejeições automáticas na próxima emissão: a 611, quando existe MDF-e aberto para a mesma placa, tipo de emitente e UF de descarregamento; a 662, para a mesma placa no sentido oposto da viagem; a 462, para manifesto da placa aberto há mais de 5 dias em rota curta; e a 686, a mais cara, quando qualquer manifesto do emitente está aberto há mais de 30 dias — essa não prende um caminhão, prende a emissão da frota inteira. O passo a passo do fechamento está no guia de [como encerrar o manifesto de carga e consultar o MDF-e](https://www.emitago.com.br/blog/manifesto-de-carga-encerramento-e-consulta)." },
      { type: "heading", text: "E o cancelamento extemporâneo, fora do prazo?" },
      { type: "paragraph", text: "Ele existe, mas não é direito garantido do emitente: o § 1º da cláusula décima terceira do Ajuste SINIEF nº 21/2010 diz que, a critério de cada unidade federada, o pedido de cancelamento pode ser recepcionado de forma extemporânea. Na prática, você pede à SEFAZ do seu estado a liberação do prazo, justificando o erro — em Minas Gerais, por exemplo, o pedido é registrado no SIARE e, liberado, você transmite o cancelamento pelo emissor; outros estados têm procedimento próprio, em geral exigindo que a operação não tenha ocorrido, sem registro de passagem e com o manifesto ainda na situação de autorizado, não encerrado. Trate o extemporâneo como exceção para erro grave, não como rotina: para a operação do dia a dia, o caminho garantido depois das 24 horas é encerrar e emitir um manifesto novo e correto." },
      { type: "heading", text: "Cancelar, encerrar ou emitir novo: qual saída para cada caso" },
      { type: "list", items: [
        "Manifesto emitido por engano, duplicado ou com veículo/motorista errado, caminhão ainda no pátio e menos de 24 horas da autorização: cancele e emita um novo correto.",
        "Viagem realizada e última descarga feita: encerre o MDF-e com a data e o município reais do fim da viagem.",
        "Transbordo, redespacho, subcontratação, troca de veículo ou inclusão de mercadoria para a mesma UF: encerre o manifesto atual e emita um novo para o trecho seguinte.",
        "Viagem que não aconteceu e prazo de 24 horas já vencido: encerre para liberar a placa; cancelamento só via pedido extemporâneo à SEFAZ, se o seu estado aceitar e a operação não tiver ocorrido.",
        "Erro só no motorista ou em documento da carga, com a viagem em andamento: use os eventos de inclusão de motorista e de documento fiscal eletrônico, sem cancelar nem encerrar o manifesto."
      ]},
      { type: "heading", text: "Perguntas frequentes sobre cancelar MDF-e" },
      { type: "heading", text: "Posso cancelar um MDF-e depois de 24 horas?" },
      { type: "paragraph", text: "Pela regra nacional, não: o pedido fora das 24 horas volta com a rejeição 220. Restam encerrar o manifesto — o caminho normal, que libera a placa e o CNPJ — ou pedir o cancelamento extemporâneo à SEFAZ do seu estado, que pode ou não aceitar, em geral apenas quando a operação não ocorreu e não há registro de passagem." },
      { type: "heading", text: "Qual é o prazo para encerrar um MDF-e?" },
      { type: "paragraph", text: "Não há um prazo em horas para o encerramento: a norma manda encerrar ao término do último descarregamento e nas demais hipóteses da cláusula décima quarta. O que existe são as travas automáticas do manifesto esquecido em aberto — rejeições 611 e 662 de imediato, 462 a partir de 5 dias e 686 a partir de 30 dias, esta última travando a emissão do emitente inteiro." },
      { type: "heading", text: "O que acontece se não encerrar o MDF-e?" },
      { type: "paragraph", text: "O manifesto continua aberto na SEFAZ e passa a bloquear as próximas emissões: primeiro a da mesma placa para a mesma UF de descarregamento (611) ou no sentido oposto (662), depois a da placa em rota curta após 5 dias (462) e, após 30 dias, qualquer emissão do CNPJ ou CPF do emitente (686). A solução é sempre localizar o manifesto aberto e encerrar — o encerramento atrasado continua possível e libera a emissão." },
      { type: "heading", text: "Cancelei o MDF-e errado e a viagem vai acontecer. E agora?" },
      { type: "paragraph", text: "Emita um novo MDF-e com os dados corretos antes do início do transporte, vinculando os CT-e ou NF-e da carga e o CIOT quando exigido. O manifesto cancelado não pode ser “descancelado” nem ter o número reutilizado, e o DAMDFE válido é o do novo documento autorizado." },
      { type: "heading", text: "O MDF-e cancelado some da SEFAZ?" },
      { type: "paragraph", text: "Não some. O cancelamento é um evento homologado: o manifesto passa à situação de cancelado, continua consultável pela chave de acesso e o protocolo deve ser guardado com os demais documentos fiscais da operação." },
      { type: "heading", text: "Emita, cancele e encerre MDF-e no mesmo sistema" },
      { type: "paragraph", text: "No EmitaGo, sua transportadora emite MDF-e e CT-e de forma ilimitada no mês ativo do CNPJ, com os eventos de cancelamento e encerramento no mesmo fluxo — e o CIOT pelo módulo próprio, a R$ 1,50 por emissão, já vinculado ao manifesto para não cair na rejeição 684. O plano custa R$ 60,00 por CNPJ/mês (R$ 40,00 por CNPJ acima de 5 CNPJs), sem fidelidade e com suporte humano das 07h às 00h: a gente cadastra sua empresa, você confere os dados fiscais e já emite. Conheça o [emissor de MDF-e](https://www.emitago.com.br/solucoes/mdfe), veja os [planos](https://www.emitago.com.br/planos) e chame a equipe no [WhatsApp](https://wa.me/5554991193146?text=Ol%C3%A1%2C%20quero%20emitir%2C%20cancelar%20e%20encerrar%20MDF-e%20no%20EmitaGo.) para liberar seu acesso e tirar a dúvida da sua operação." },
      { type: "heading", text: "Fontes oficiais para consulta" },
      { type: "source", label: "SEFAZ-MG / Portal SPED — MDF-e: eventos de cancelamento (24 horas) e encerramento", href: "https://portalsped.fazenda.mg.gov.br/spedmg/mdfe/Eventos" },
      { type: "source", label: "Governo de Minas Gerais — cancelar extemporaneamente documentos fiscais eletrônicos (NF-e, MDF-e, CT-e e CT-e OS)", href: "https://www.mg.gov.br/servico/cancelar-extemporaneamente-documentos-fiscais-eletronicos-nf-e-mdf-e-ct-e-e-ct-e-os?page=4%2C0" },
      { type: "source", label: "Portal Nacional do MDF-e — manuais, notas técnicas e consulta de não encerrados", href: "https://www.mdfe.fazenda.gov.br/" }
    ]
  },
  {
    slug: "como-cancelar-cte-prazo-168-horas",
    category: "Transporte",
    title: "Como cancelar CT-e: 168h ou o erro trava a viagem",
    seoTitle: "Como cancelar CT-e: 168h ou o erro trava a viagem | EmitaGo",
    excerpt: "CT-e errado? Você só tem 168 horas da autorização — e só antes de o caminhão sair. Veja as travas que barram o cancelamento e a saída em 45/60 dias se o prazo passou.",
    date: "24 Dec 2026",
    updatedAt: "24 Dec 2026",
    readMin: 7,
    image: cteTransporteImage,
    imageWidth: 1200,
    imageHeight: 800,
    imageAlt: "Caminhão de transporte de cargas em rodovia, documento CT-e da viagem",
    author: "Equipe EmitaGo",
    content: [
      { type: "paragraph", text: "“Qual é o prazo para cancelar um CT-e?” e “posso cancelar depois de 7 dias?” são as perguntas que aparecem quando o documento saiu errado e a carga está esperando. A resposta curta, sem rodeio: você tem até 168 horas (7 dias corridos) contadas da Autorização de Uso — e só se a prestação do serviço de transporte ainda não tiver começado. Passou disso, ou o caminhão já saiu, o cancelamento simples não é mais aceito e o pedido volta com a rejeição 220. A saída então muda de nome e de prazo: evento de desacordo do tomador em até 45 dias e CT-e de substituição em até 60 dias. Neste guia você vê a regra, as travas que barram o cancelamento mesmo dentro do prazo e o passo a passo de cada caminho. Se o seu caso é emitir do zero, veja antes [como emitir CT-e na transportadora, passo a passo](https://www.emitago.com.br/blog/como-emitir-cte-transportadora-passo-a-passo)." },
      { type: "quote", text: "Cancelar CT-e tem duas condições ao mesmo tempo: dentro das 168 horas da autorização e com o transporte ainda não iniciado. Faltou uma, o pedido volta rejeitado." },
      { type: "heading", text: "Qual é o prazo para cancelar um CT-e?" },
      { type: "paragraph", text: "O prazo é de 168 horas, o equivalente a 7 dias corridos, incluindo fins de semana e feriados. A regra está na cláusula décima quarta do Ajuste SINIEF nº 09/2007, com a redação dada pelo Ajuste SINIEF nº 14/2012: após a concessão da Autorização de Uso, o emitente pode solicitar o cancelamento do CT-e em prazo não superior a 168 horas, desde que não tenha iniciado a prestação do serviço de transporte." },
      { type: "paragraph", text: "Dois detalhes decidem a maioria dos casos. Primeiro: a contagem começa na Autorização de Uso — o momento em que a SEFAZ devolve o protocolo — e não na data de emissão que você digitou no documento. Segundo: as duas condições se somam. Um CT-e autorizado há 10 minutos, mas com a carga já em viagem, não pode ser cancelado; e um CT-e de viagem que nunca saiu, mas autorizado há 8 dias, também não. Fora do prazo, o pedido volta com a rejeição 220 (“CT-e autorizado há mais de 7 dias (168 horas)”), prevista no Manual de Orientação do Contribuinte do CT-e, versão 4.00." },
      { type: "heading", text: "O que impede o cancelamento mesmo dentro das 168 horas" },
      { type: "paragraph", text: "Mesmo dentro do prazo e sem a viagem ter começado, o evento de cancelamento passa por validações automáticas. As travas mais comuns são:" },
      { type: "list", items: [
        "Carta de Correção Eletrônica já emitida (rejeição 523): se houve CC-e para aquele CT-e, ele não pode mais ser cancelado — é o § 7º da cláusula décima quarta. É a trava mais cara, porque a própria equipe a cria: corrigiu por reflexo um erro que exigia cancelar, e a porta fechou. Decida primeiro se o caso é de cancelamento; a carta de correção não tem o prazo curto das 168 horas.",
        "MDF-e autorizado relacionando o CT-e (rejeição 528): cancele o manifesto primeiro e só depois peça o cancelamento do CT-e — a ordem é de fora para dentro. Manifesto já encerrado significa viagem realizada: aí o transporte já aconteceu e cancelar deixou de ser opção.",
        "Comprovante de entrega autorizado (rejeição 862): cancele o comprovante antes de cancelar o CT-e.",
        "CT-e complementar autorizado associado ao original (rejeição 660) ou CT-e de substituição já emitido para ele (rejeição 576): documento que já gerou complementar ou substituto não volta para a fila do cancelamento simples — e o próprio substituto também não pode ser cancelado.",
        "Circulação verificada ou prestação já iniciada (rejeição 219): se o transporte começou, o fato gerador ocorreu e o caminho deixa de ser cancelamento."
      ]},
      { type: "heading", text: "Como cancelar o CT-e passo a passo" },
      { type: "list", items: [
        "Confira as duas condições: autorização há menos de 168 horas e transporte ainda não iniciado. Se houver MDF-e vinculado ainda não encerrado, cancele o manifesto antes.",
        "No seu emissor, localize o CT-e autorizado e escolha a opção de cancelar — o cancelamento é um evento (110111) transmitido à SEFAZ que autorizou o documento, não uma exclusão no sistema. Cada pedido corresponde a um único CT-e.",
        "Informe a justificativa do cancelamento (duplicidade, viagem não realizada, erro de emissão) e transmita com o certificado digital da empresa.",
        "Aguarde a homologação do evento e guarde o protocolo: o CT-e passa à situação de cancelado e continua consultável pela chave de acesso — ele não some da base da SEFAZ.",
        "Avise tomador, remetente e destinatário e, se a viagem ainda vai acontecer, emita um novo CT-e com os dados corretos. Não reutilize o número do documento cancelado e não tente “descancelar”: cancelamento homologado não se desfaz."
      ]},
      { type: "paragraph", text: "O mesmo prazo vale para o CT-e OS modelo 67, do fretamento de passageiros: cancelamento em até 168 horas da autorização, antes de iniciar a prestação. O passo a passo de emissão está no guia de [como emitir CT-e OS no fretamento](https://www.emitago.com.br/blog/como-emitir-cte-os-fretamento-passo-a-passo). E se o erro foi no documento da subcontratada, confira o preenchimento no [modelo de contra CT-e campo a campo](https://www.emitago.com.br/blog/modelo-contra-cte-como-preencher) antes de emitir o novo." },
      { type: "heading", text: "Passou das 168 horas: desacordo em 45 dias e substituição em 60" },
      { type: "paragraph", text: "Perdeu o prazo ou a viagem já aconteceu e o CT-e saiu com erro de valor ou de tomador? Esqueça o antigo CT-e de anulação: ele foi eliminado pelo Ajuste SINIEF nº 31/2022, e o Manual do CT-e 4.00 já nasceu sem ele. O caminho atual, na cláusula décima sétima do Ajuste SINIEF nº 09/2007, é outro: para erro devidamente comprovado, sem descaracterizar a prestação, o tomador registra o evento de prestação de serviço em desacordo com o informado no CT-e em até 45 dias da autorização do documento errado, e depois a transportadora emite um único CT-e de substituição, referenciando o original, autorizado em até 60 dias da mesma data. Para a troca de tomador informado indevidamente, a cláusula décima sétima-A traz os mesmos prazos de 45 e 60 dias, com o desacordo registrado por quem constou como tomador no documento original." },
      { type: "paragraph", text: "Guarde três cuidados: cada CT-e com erro admite um único substituto, e ele não pode ser cancelado depois — revise duas vezes antes de transmitir; a substituição não serve para erro que a carta de correção ou o CT-e complementar resolvem (valor cobrado a menos, por exemplo, é complementar); e cada unidade federada pode exigir a comprovação do erro do seu jeito. Existe ainda a possibilidade de cancelamento extemporâneo, mas ela depende de cada UF aceitar o pedido fora do prazo (§ 8º da cláusula décima quarta) — não conte com isso como regra: trate os 45/60 dias como o caminho garantido e confirme o procedimento na SEFAZ do seu domicílio fiscal antes de o prazo vencer, não depois." },
      { type: "heading", text: "Cancelar, corrigir ou substituir: qual saída para cada erro" },
      { type: "list", items: [
        "Viagem não vai acontecer, duplicidade ou documento que não devia existir, transporte não iniciado: cancele em até 168 horas.",
        "Erro em campo que não muda valor, partes nem data da prestação: carta de correção eletrônica — lembrando que, depois dela, o CT-e não pode mais ser cancelado.",
        "Valor cobrado a menos: CT-e complementar, referenciando o original.",
        "Valor cobrado a mais ou tomador errado, com a prestação realizada: desacordo do tomador em 45 dias e CT-e de substituição em 60 dias. Sem evento do tomador, não há substituto."
      ]},
      { type: "heading", text: "Perguntas frequentes sobre cancelar CT-e" },
      { type: "heading", text: "Posso cancelar um CT-e depois de 7 dias?" },
      { type: "paragraph", text: "Pela regra nacional, não: o pedido fora das 168 horas volta com a rejeição 220. Restam o cancelamento extemporâneo, se a sua UF aceitar (§ 8º da cláusula décima quarta do Ajuste SINIEF nº 09/2007), ou o procedimento de desacordo e substituição em 45/60 dias, quando há erro comprovado de valor ou tomador." },
      { type: "heading", text: "Emiti carta de correção e agora quero cancelar. Dá?" },
      { type: "paragraph", text: "Não. Havendo Carta de Correção Eletrônica para o CT-e, o cancelamento é vedado pelo § 7º da cláusula décima quarta e o pedido volta com a rejeição 523. Por isso a ordem importa: primeiro decida se o caso é de cancelar (prazo curto), só depois pense em corrigir." },
      { type: "heading", text: "Ainda existe CT-e de anulação?" },
      { type: "paragraph", text: "Não. O procedimento de anulação foi eliminado pelo Ajuste SINIEF nº 31/2022. Quem procura “anular e substituir” em texto antigo está lendo regra vencida: hoje é evento de desacordo do tomador em até 45 dias e um único CT-e substituto em até 60 dias." },
      { type: "heading", text: "O CT-e cancelado some da SEFAZ?" },
      { type: "paragraph", text: "Não some. O cancelamento é um evento homologado: o documento passa à situação de cancelado, continua consultável pela chave de acesso e o protocolo deve ser guardado com os demais documentos fiscais da operação." },
      { type: "heading", text: "Cancelei o CT-e errado e a viagem vai acontecer. E agora?" },
      { type: "paragraph", text: "Emita um novo CT-e com os dados corretos antes do início do transporte e vincule ao MDF-e da viagem. O documento cancelado não pode ser “descancelado” nem ter o número reutilizado." },
      { type: "heading", text: "Emita, cancele e substitua CT-e no mesmo sistema" },
      { type: "paragraph", text: "No EmitaGo, sua transportadora emite CT-e, CT-e OS e MDF-e de forma ilimitada no mês ativo do CNPJ, com os eventos de cancelamento e carta de correção no mesmo fluxo — e o CIOT pelo módulo próprio, a R$ 1,50 por emissão. O plano custa R$ 60,00 por CNPJ/mês (R$ 40,00 por CNPJ acima de 5 CNPJs), sem fidelidade e com suporte humano das 07h às 00h: a gente cadastra sua empresa, você confere os dados fiscais e já emite. Conheça o [emissor de CT-e](https://www.emitago.com.br/solucoes/cte), veja os [planos](https://www.emitago.com.br/planos) e chame a equipe no [WhatsApp](https://wa.me/5554991193146?text=Ol%C3%A1%2C%20quero%20emitir%20e%20cancelar%20CT-e%20no%20EmitaGo.) para liberar seu acesso e tirar a dúvida da sua operação." },
      { type: "heading", text: "Fontes oficiais para consulta" },
      { type: "source", label: "Portal do CT-e (SEFAZ) — perguntas frequentes: condições e prazos de cancelamento e carta de correção", href: "https://www.cte.fazenda.gov.br/PORTAL/perguntasFrequentes.aspx?tipoConteudo=HC%2Fiuy94%2FRk%3D" },
      { type: "source", label: "CONFAZ — Manual de Orientação do Contribuinte do CT-e, versão 4.00 (rejeições do cancelamento e eliminação do CT-e de anulação)", href: "https://www.confaz.fazenda.gov.br/legislacao/arquivo-manuais/a41-moc_cte_visaogeral_v4-00-anexo-viii.pdf" },
      { type: "source", label: "Receita Estadual do RS — qual é o procedimento para corrigir erros de preenchimento no CT-e", href: "https://atendimento.receita.rs.gov.br/qual-e-o-procedimento-para-corrigir-erros-de-preenchimento-no-ct-e" }
    ]
  },
  {
    slug: "como-cancelar-ciot-prazo-24-horas",
    category: "Transporte",
    title: "Cancelar CIOT: faltam menos de 24h? Não cancela mais",
    seoTitle: "Cancelar CIOT: faltam menos de 24h? Não cancela mais | EmitaGo",
    excerpt: "Cancelar CIOT só até 24 horas ANTES do início da viagem — depois disso o sistema recusa e o caminho é encerrar. Veja o prazo da ANTT, o encerramento em 5 dias e o que fazer se o prazo já passou.",
    date: "19 Dec 2026",
    updatedAt: "26 Dec 2026",
    readMin: 7,
    image: mdfeFrotaImage,
    imageWidth: 1200,
    imageHeight: 800,
    imageAlt: "Caminhões de uma frota de transporte rodoviário de cargas",
    author: "Equipe EmitaGo",
    content: [
      { type: "paragraph", text: "“É possível cancelar o CIOT?” e “qual o prazo para cancelamento de CIOT?” são as perguntas que mais aparecem no Google quando a viagem cai, o cliente desiste ou o dado saiu errado. A resposta curta: sim, dá para cancelar — mas o prazo é curto e corre contra você. Na carga lotação e na carga fracionada, o cancelamento só é admitido até 24 horas antes da data de início da operação de transporte, conforme os arts. 18 e 20 da Portaria SUROC nº 6/2026 da ANTT, em vigor desde 24 de maio de 2026. Passou disso, o caminho deixa de ser cancelar e passa a ser encerrar. Neste guia você vê a diferença entre cancelar, encerrar e retificar, os prazos de cada tipo de operação e o que fazer quando o sistema recusa o cancelamento. Para gerar o código do zero, veja antes [como emitir o CIOT e vincular ao MDF-e](https://www.emitago.com.br/blog/como-emitir-ciot-e-vincular-ao-mdfe) — e confira também o [prazo de pagamento do frete de 30 dias úteis](https://www.emitago.com.br/blog/prazo-pagamento-frete-30-dias-uteis-multa-10500), que virou multa de R$ 10.500. No EmitaGo, o CIOT sai pelo módulo próprio a R$ 1,50 por emissão, no plano de R$ 60,00 por CNPJ/mês (R$ 40,00 acima de 5 CNPJs): veja a [solução de CIOT](https://www.emitago.com.br/solucoes/ciot) e os [planos](https://www.emitago.com.br/planos)." },
      { type: "heading", text: "Exemplo prático (revisão editorial EmitaGo)" },
      { type: "list", items: ["Viagem cancelada faltando menos de 24h: o CIOT não cancela mais pela regra; registre o motivo e fale com a contratante.", "Confira na fonte oficial citada nesta matéria antes de decidir: prazo e regra mudam por estado, município e regime.", "Guarde XML, protocolo e comprovante: é o que prova a operação em fiscalização."] },
      { type: "quote", text: "Cancelar é para a viagem que não vai acontecer, até 24 horas antes do início. Viagem realizada se encerra — cancelamento não apaga operação que aconteceu." },
      { type: "heading", text: "Cancelar, encerrar ou retificar o CIOT: qual usar" },
      { type: "list", items: [
        "Cancelar: a operação declarada não será realizada — cliente desistiu, carga cancelada, contratação desfeita. O motivo do cancelamento precisa ser informado ao sistema, como orienta a ANTT nas perguntas frequentes do CIOT.",
        "Encerrar: a operação foi realizada e chegou ao fim. Você declara que o transporte terminou, com os dados que o sistema pede para aquele tipo de operação.",
        "Retificar: algum dado mudou e a operação continua valendo — mas atenção, porque nem todo tipo de CIOT aceita retificação, como você vê abaixo."
      ]},
      { type: "paragraph", text: "A confusão mais comum é tentar cancelar uma viagem que já rodou para “limpar” o registro. Não funciona e não deve ser feito: se o transporte aconteceu, o procedimento correto é o encerramento. O CIOT é o registro regulatório da operação perante a ANTT; ele não substitui CT-e, MDF-e nem nota fiscal, e o histórico dele é o que a fiscalização cruza depois." },
      { type: "heading", text: "Prazo para cancelar o CIOT: 24 horas antes do início" },
      { type: "paragraph", text: "A Portaria SUROC nº 6/2026, com a redação da Portaria SUROC nº 16/2026, fixa o mesmo prazo para os dois tipos mais comuns de operação. Na carga lotação (art. 18) e na carga fracionada (art. 20), o cadastro pode ser cancelado em até 24 horas antes da data de início da operação de transporte. Ou seja: se a viagem está marcada para segunda às 8h, o cancelamento precisa entrar até domingo às 8h. Deixou para a manhã da viagem, o sistema recusa." },
      { type: "paragraph", text: "Há ainda duas travas expressas na portaria: não se admite cancelamento depois de expirado o prazo de encerramento da operação, nem nas hipóteses de consulta decorrente de fiscalização, auditoria ou outra restrição legal. Na prática, se a ANTT já consultou aquela operação numa fiscalização, não há cancelamento — o registro fica como está e a empresa responde pelo que declarou." },
      { type: "heading", text: "Tem prazo para encerrar o CIOT? Sim: 5 dias" },
      { type: "paragraph", text: "Na carga lotação e na carga fracionada, o encerramento deve ser feito em até 5 dias contados da data prevista para o término da operação. Se ninguém encerrar nesse prazo, o encerramento acontece automaticamente. Isso responde outra pergunta frequente do Google — “o CIOT encerra automaticamente?”: sim, nessas duas modalidades, depois dos 5 dias. Mas não conte com o automático como rotina: encerrar na mão, logo após a entrega, mantém o cadastro limpo para a próxima operação e evita divergência entre a data real do fim da viagem e a data prevista no registro." },
      { type: "paragraph", text: "Lembre que o período entre início e término da operação não pode passar de 90 dias na lotação e na fracionada. Viagem longa ou fracionada com várias entregas precisa caber nesse teto já no cadastramento — um único CIOT pode abranger todo o percurso da fracionada, do ponto inicial ao destino final." },
      { type: "heading", text: "E no TAC-Agregado, como cancela e encerra?" },
      { type: "paragraph", text: "O TAC-Agregado tem regras próprias: o veículo fica vinculado ao contratante com exclusividade por no mínimo 10 e no máximo 30 dias, contados da geração do CIOT, e durante a vigência não pode ser vinculado a outro CIOT — salvo nova operação com o mesmo contratante, o mesmo TAC e o mesmo veículo, no limite de 2 CIOT simultâneos. A portaria não traz um prazo de cancelamento para o TAC-Agregado como traz para lotação e fracionada; o fechamento dele é pelo encerramento: o contratante tem 30 dias, contados do fim do prazo de vinculação, para completar as informações e encerrar o cadastro." },
      { type: "paragraph", text: "Se esse encerramento não for feito, o CIOT fica na situação Pendente e o contratante fica impedido de registrar novo CIOT de TAC-Agregado com o mesmo contratado. Persistindo a pendência por mais de 30 dias, o bloqueio alcança novos CIOT de TAC-Agregado com qualquer transportador, até regularizar. A retificação do TAC-Agregado, por sua vez, pode ser feita em até 30 dias contados da data informada para o término da operação." },
      { type: "heading", text: "Dá para retificar o CIOT quando um dado saiu errado?" },
      { type: "list", items: [
        "Carga lotação: não pode ser retificada. Errou dado essencial antes da viagem? O caminho é cancelar dentro do prazo de 24 horas e gerar um novo CIOT com os dados corretos.",
        "Carga fracionada: pode ser retificada até a data de encerramento da operação.",
        "TAC-Agregado: retificação em até 30 dias contados da data de término informada.",
        "Mudou o veículo da operação, em qualquer tipo: a troca de veículo exige novo cadastramento de operação — o CIOT é daquela operação, com aqueles veículos, não um código genérico da empresa."
      ]},
      { type: "paragraph", text: "Cuidado com o atalho de “ajustar” o registro para fugir da fiscalização: gerar CIOT com dados divergentes dos da efetiva contratação, com intuito de burlar a fiscalização, é infração de R$ 10.500 por operação, a mesma multa de rodar sem registro. O detalhe de quem paga está no artigo sobre a [multa do CIOT](https://www.emitago.com.br/blog/multa-do-ciot-quem-paga-e-como-evitar)." },
      { type: "heading", text: "Como cancelar o CIOT na prática, passo a passo" },
      { type: "list", items: [
        "Confira o relógio primeiro: faltam mais de 24 horas para o início previsto da operação? Se não faltam, o cancelamento já não é o caminho — prepare o encerramento ao fim da viagem.",
        "Abra o mesmo canal onde o CIOT foi gerado: a instituição de pagamento autorizada pela ANTT, no caso de contratação de TAC ou TAC equiparado, ou a integração com a ANTT/instituição autorizada, na frota própria. É lá que o evento de cancelamento é transmitido.",
        "Localize a operação pelo número do CIOT e escolha a ação de cancelamento, informando o motivo de forma objetiva: viagem cancelada pelo cliente, contratação desfeita, dado cadastrado em duplicidade.",
        "Confirme o retorno do sistema antes de considerar o CIOT cancelado. Se houver MDF-e já emitido com esse código vinculado, trate o manifesto também — CIOT cancelado com manifesto ativo é divergência pronta para a fiscalização.",
        "Se a viagem for remarcada, gere um novo CIOT para a nova data, antes do novo início, e informe o código novo no MDF-e correspondente. Desde 23 de novembro de 2026, manifesto rodoviário sem o CIOT informado volta com a rejeição 684 — veja [como resolver a rejeição 684 no MDF-e](https://www.emitago.com.br/blog/rejeicao-684-mdfe-ciot-devera-ser-informado)."
      ]},
      { type: "heading", text: "O prazo de 24 horas passou: o que fazer" },
      { type: "paragraph", text: "Se a viagem não aconteceu, mas o prazo de cancelamento já venceu, não tente forçar o cancelamento nem gerar outro registro por cima para “compensar”. Mantenha os comprovantes de que a operação não foi realizada — comunicação do cliente, ordem de coleta cancelada, ausência de CT-e e de MDF-e daquela viagem — e encerre o cadastro no prazo de encerramento, ou deixe o encerramento automático ocorrer após os 5 dias. Se a viagem aconteceu, encerre normalmente ao término: é o encerramento que declara a operação concluída. Em qualquer caso, dado declarado errado de propósito continua sendo o problema grave; divergência honesta, documentada e encerrada no prazo é outra conversa com a fiscalização." },
      { type: "heading", text: "Perguntas frequentes sobre cancelar e encerrar CIOT" },
      { type: "heading", text: "É possível cancelar o CIOT depois que a viagem começou?" },
      { type: "paragraph", text: "Na carga lotação e na fracionada, não: o prazo da Portaria SUROC nº 6/2026 é de até 24 horas antes da data de início da operação. Viagem iniciada ou realizada se resolve com o encerramento ao término, não com cancelamento." },
      { type: "heading", text: "O CIOT encerra automaticamente se eu não encerrar?" },
      { type: "paragraph", text: "Na carga lotação e na carga fracionada, sim: passados 5 dias da data prevista para o término sem o encerramento manual, o sistema encerra sozinho. No TAC-Agregado é diferente: sem encerramento no prazo de 30 dias após o fim da vinculação, o CIOT fica Pendente e bloqueia novos registros de TAC-Agregado até regularizar." },
      { type: "heading", text: "Cancelar o CIOT custa alguma coisa?" },
      { type: "paragraph", text: "O cadastramento da operação e a geração do CIOT na ANTT são gratuitos, e o cancelamento é um evento do mesmo registro. No EmitaGo, o módulo CIOT custa R$ 1,50 por emissão, cobrado à parte do plano de R$ 60,00 por CNPJ/mês (R$ 40,00 por CNPJ acima de 5 CNPJs), que já inclui CT-e e MDF-e ilimitados no mês ativo." },
      { type: "heading", text: "Preciso cancelar o MDF-e junto com o CIOT?" },
      { type: "paragraph", text: "Se o manifesto já foi autorizado com aquele CIOT vinculado e a viagem caiu, sim: trate os dois documentos, porque o CIOT informado no MDF-e é parte da obrigação — deixar de vincular o código ao manifesto é infração própria de R$ 10.500. O ciclo completo de emissão e encerramento está no guia [como emitir e encerrar o MDF-e](https://www.emitago.com.br/blog/mdfe-como-emitir-e-encerrar-manifesto)." },
      { type: "heading", text: "Emita CIOT, CT-e e MDF-e no mesmo sistema" },
      { type: "paragraph", text: "No EmitaGo, sua transportadora emite CT-e e MDF-e de forma ilimitada no mês ativo do CNPJ e gera o CIOT pelo módulo próprio, a R$ 1,50 por emissão, já vinculado ao manifesto — sem planilha de prazos paralela. O plano custa R$ 60,00 por CNPJ/mês (R$ 40,00 por CNPJ acima de 5 CNPJs), sem fidelidade e com suporte humano das 07h às 00h: a gente cadastra sua empresa, você confere os dados fiscais e já emite. Conheça a [solução de CIOT](https://www.emitago.com.br/solucoes/ciot), veja os [planos](https://www.emitago.com.br/planos) e chame a equipe no [WhatsApp](https://wa.me/5554991193146?text=Ol%C3%A1%2C%20preciso%20cancelar%20ou%20encerrar%20um%20CIOT%20e%20quero%20emitir%20CIOT%2C%20CT-e%20e%20MDF-e%20no%20EmitaGo.) para liberar o módulo CIOT e tirar a dúvida da sua operação." },
      { type: "heading", text: "Fontes oficiais para consulta" },
      { type: "source", label: "ANTT — Portaria SUROC nº 6/2026 (redação da nº 16/2026): prazos de cancelamento, encerramento e retificação do CIOT", href: "https://anttlegis.antt.gov.br/action/TematicaAction.php?acao=abrirVinculos&cotematica=24965313&cod_menu=7144&cod_modulo=421" },
      { type: "source", label: "ANTT — Perguntas frequentes do CIOT", href: "https://www.gov.br/antt/pt-br/assuntos/cargas/ciot-para-todos-1/perguntas-frequentes" },
      { type: "source", label: "ANTT — Resolução nº 5.862/2019 (redação da Resolução nº 6.078/2026): CIOT informado e vinculado ao MDF-e", href: "https://anttlegis.antt.gov.br/action/TematicaAction.php?acao=abrirVinculos&cotematica=7672790&cod_menu=7144&cod_modulo=421" }
    ]
  },
  {
    slug: "rejeicao-684-mdfe-ciot-devera-ser-informado",
    category: "Transporte",
    title: "Rejeição 684 no MDF-e: CIOT deverá ser informado",
    seoTitle: "Rejeição 684 no MDF-e: CIOT deverá ser informado | EmitaGo",
    excerpt: "MDF-e voltou com a rejeição 684, CIOT deverá ser informado? Veja quem cai na regra desde 23/11/2026, como gerar e vincular o CIOT e retransmitir sem travar a viagem.",
    date: "18 Dec 2026",
    updatedAt: "18 Dec 2026",
    readMin: 7,
    image: mdfeFrotaImage,
    imageWidth: 1200,
    imageHeight: 800,
    imageAlt: "Caminhões de uma frota de transporte rodoviário de cargas",
    author: "Equipe EmitaGo",
    content: [
      { type: "paragraph", text: "O MDF-e voltou com a rejeição 684 — “CIOT deverá ser informado” — e o caminhão ficou esperando no pátio? Desde 23 de novembro de 2026, a SEFAZ recusa em produção o manifesto rodoviário enviado sem o grupo do CIOT nos casos previstos na Nota Técnica MDF-e 2026.001, que aplica o Ajuste SINIEF nº 3/2026. Não é erro de digitação nem instabilidade: é validação automática. A correção é gerar (ou localizar) o CIOT daquela operação, informar o código no MDF-e e transmitir de novo. Neste guia você vê exatamente quem cai na regra, o passo a passo para destravar e os erros que fazem a 684 voltar mesmo depois de “preencher o CIOT”. Para gerar o código do zero, veja antes [como emitir o CIOT e vincular ao MDF-e](https://www.emitago.com.br/blog/como-emitir-ciot-e-vincular-ao-mdfe)." },
      { type: "quote", text: "Rejeição 684 não se cancela: manifesto rejeitado nunca foi autorizado. Gere o CIOT da operação, informe no MDF-e e retransmita." },
      { type: "heading", text: "O que significa a rejeição 684 no MDF-e" },
      { type: "paragraph", text: "A 684 confere uma coisa só: se o grupo de informações do CIOT está presente no MDF-e rodoviário quando a operação exige o registro. Ela não confere o valor do frete — o piso mínimo é conferido antes, na geração do CIOT na ANTT. O campo do CIOT já existia no leiaute do manifesto; o que mudou em 2026 foi a obrigação de preenchê-lo, primeiro no Ajuste SINIEF nº 3/2026 e depois na validação eletrônica da Nota Técnica 2026.001, em homologação desde 21 de setembro de 2026 e em produção desde 23 de novembro de 2026. Do lado da ANTT, a Resolução nº 5.862/2019, com a redação da Resolução nº 6.078/2026, determina no art. 1º-C que o CIOT seja informado e vinculado ao MDF-e da operação correspondente." },
      { type: "paragraph", text: "Atenção à mensagem completa que o seu sistema mostra, porque o código 684 aparece com duas redações: “CIOT deverá ser informado”, a regra nova da Nota Técnica 2026.001, e “CIOT obrigatório para RNTRC informado”, ligada ao RNTRC informado no manifesto. Nos dois casos o conserto é o mesmo — CIOT da operação informado no manifesto —, mas a segunda redação é a pista de que o RNTRC do emitente ou do proprietário do veículo está no XML sem o grupo do CIOT acompanhando." },
      { type: "heading", text: "Quem cai na rejeição 684: o tipo de emitente decide" },
      { type: "paragraph", text: "A validação olha o modal e o tipo de emitente (tpEmit) do MDF-e. Ela vale só para o modal rodoviário e dispara quando o grupo do CIOT está ausente e o emitente é:" },
      { type: "list", items: [
        "Tipo 1 — Prestador de serviço de transporte: a transportadora que emite CT-e. Todo MDF-e rodoviário dela precisa do CIOT informado.",
        "Tipo 3 — Transportador que emitirá CT-e globalizado: também precisa do CIOT em todo manifesto rodoviário.",
        "Tipo 2 — Transportador de carga própria, quando o tipo de transportador (tpTransp: ETC, TAC ou CTC) está informado no manifesto — é o sinal de que há transportador contratado na operação, como carga própria em caminhão de terceiro."
      ]},
      { type: "paragraph", text: "E quem não cai: carga própria em veículo próprio, sem frete pago a terceiro e sem tipo de transportador informado, não gera CIOT, porque não há transporte remunerado — o MDF-e pode continuar obrigatório por outras regras, mas a 684 não é o problema dele. Os modais aquaviário, aéreo e ferroviário também ficam fora desta validação. Se a sua operação é remunerada e de terceiros, não tente “escapar” trocando o tipo de emitente: além de a rejeição poder voltar por outro caminho, rodar sem o registro expõe a empresa à multa de R$ 10.500 por operação — o detalhe está no artigo sobre a [multa do CIOT](https://www.emitago.com.br/blog/multa-do-ciot-quem-paga-e-como-evitar)." },
      { type: "heading", text: "Como resolver a rejeição 684 passo a passo" },
      { type: "list", items: [
        "Confirme que a operação exige CIOT: há frete remunerado e carga de terceiros, ou veículo de outro CPF/CNPJ na viagem? Se sim, exige — e o código precisa existir antes do manifesto.",
        "Defina quem gera: contratou TAC ou TAC equiparado, quem gera é o contratante (ou subcontratante), por instituição de pagamento autorizada pela ANTT; transportadora com frota própria, sem subcontratar autônomo, registra a própria operação. Se o CIOT é de outra empresa, peça o número antes de transmitir — não depois da rejeição.",
        "Confira o frete contra o piso mínimo antes de gerar: na carga lotação, valor abaixo do piso aplicável bloqueia o cadastramento na ANTT e o CIOT simplesmente não sai — sem código, não há o que informar no manifesto.",
        "Gere o CIOT com os dados reais da viagem: contratante, transportador com RNTRC ativo, veículo, origem, destino, carga, valor e forma de pagamento do frete. Dado divergente da contratação real é infração própria, também de R$ 10.500.",
        "Informe o CIOT no grupo próprio do MDF-e, com o código da operação e o CPF ou CNPJ de quem gerou, conferindo se contratante, transportador e veículo batem com os do registro.",
        "Retransmita o manifesto corrigido. Como o rejeitado nunca foi autorizado, não há nada para cancelar: corrija e envie de novo, e só libere a viagem com o MDF-e autorizado e o DAMDFE emitido."
      ]},
      { type: "heading", text: "Preenchi o CIOT e a 684 voltou: o que conferir" },
      { type: "list", items: [
        "CIOT de outra operação: o código tem de ser o daquela viagem — contratante, veículo e trajeto correspondentes. Reaproveitar código de viagem anterior não vincula a operação e pode caracterizar dado divergente.",
        "Só o CPF/CNPJ de quem gerou, sem o número: a validação da SEFAZ pode até aceitar o grupo assim, mas a ANTT exige o CIOT informado e vinculado ao manifesto. Passar na rejeição não encerra a obrigação — informe o código completo.",
        "Sistema que não manda o grupo: se o CIOT está preenchido na tela e a 684 persiste, o emissor pode não estar incluindo o grupo no XML. Peça um teste em homologação ao fornecedor — a regra roda lá também — antes de mexer em cadastro ou trocar de operadora.",
        "RNTRC ou veículo divergente: transportador inativo no RNTRC ou veículo fora da frota registrada trava a geração do CIOT antes mesmo do manifesto. Confira o cadastro na ANTT.",
        "Módulo CIOT bloqueado no sistema: no EmitaGo, o CIOT é módulo à parte, a R$ 1,50 por emissão, separado do plano. Se ele não estiver liberado para o CNPJ ou o saldo tiver acabado, a geração não conclui — chame a equipe no WhatsApp para liberar, em vez de tentar sair sem o código."
      ]},
      { type: "paragraph", text: "Um cuidado final: não fique retransmitindo o mesmo manifesto rejeitado dezenas de vezes sem corrigir nada. Rejeições repetidas em sequência podem levar a SEFAZ a responder por consumo indevido e bloquear temporariamente os envios da empresa — corrija primeiro, transmita uma vez." },
      { type: "heading", text: "A ordem que evita a 684 em toda viagem" },
      { type: "paragraph", text: "Quem adotou o fluxo fixo parou de ver a 684: primeiro o CT-e, com frete, partes e carga corretos; depois o CIOT, registrado com os dados da operação; por último o MDF-e, já com o código informado. Gerar o CIOT só depois da rejeição custa o tempo do motorista parado e da carga esperando. E no fim da viagem, feche os dois: encerre o MDF-e ao término do último descarregamento e encerre o CIOT no prazo da ANTT — manifesto esquecido em aberto trava a próxima emissão por outras rejeições. O ciclo completo está no guia [como emitir e encerrar o MDF-e](https://www.emitago.com.br/blog/mdfe-como-emitir-e-encerrar-manifesto)." },
      { type: "heading", text: "Perguntas frequentes sobre a rejeição 684" },
      { type: "heading", text: "O que fazer quando o MDF-e está com status de rejeição?" },
      { type: "paragraph", text: "Leia o código e a mensagem da rejeição, corrija a causa no manifesto e retransmita. Documento rejeitado não foi autorizado, não vale para acompanhar a carga e não precisa ser cancelado. No caso da 684, a causa é a ausência do CIOT informado numa operação que exige o registro." },
      { type: "heading", text: "Carga própria também toma rejeição 684?" },
      { type: "paragraph", text: "Só quando o manifesto de carga própria (tipo de emitente 2) informa o tipo de transportador — situação típica de carga própria em caminhão de terceiro. Carga própria em veículo próprio, sem frete a terceiro, não gera CIOT e não cai nesta validação." },
      { type: "heading", text: "Posso emitir o MDF-e agora e informar o CIOT depois?" },
      { type: "paragraph", text: "Não nos casos da regra: sem o grupo do CIOT, o manifesto rodoviário de prestador de serviço, de CT-e globalizado ou de carga própria com transportador informado volta rejeitado em produção desde 23 de novembro de 2026. O CIOT vem antes do MDF-e, sempre." },
      { type: "heading", text: "Quanto custa gerar o CIOT para destravar o manifesto?" },
      { type: "paragraph", text: "O cadastramento da operação e a geração do CIOT na ANTT são gratuitos. No EmitaGo, o módulo CIOT custa R$ 1,50 por emissão, cobrado à parte do plano de R$ 60,00 por CNPJ/mês (R$ 40,00 por CNPJ acima de 5 CNPJs), que já inclui CT-e e MDF-e ilimitados no mês ativo. Uma única multa de R$ 10.500 por operar sem o registro paga milhares de emissões." },
      { type: "heading", text: "Emita MDF-e e CIOT no mesmo sistema, sem travar na 684" },
      { type: "paragraph", text: "No EmitaGo, sua transportadora emite MDF-e e CT-e de forma ilimitada no mês ativo do CNPJ e gera o CIOT pelo módulo próprio, a R$ 1,50 por emissão, já vinculado ao manifesto. O plano custa R$ 60,00 por CNPJ/mês (R$ 40,00 por CNPJ acima de 5 CNPJs), sem fidelidade e com suporte humano das 07h às 00h: a gente cadastra sua empresa, você confere os dados fiscais e já emite. Conheça o [emissor de MDF-e](https://www.emitago.com.br/solucoes/mdfe), veja os [planos](https://www.emitago.com.br/planos) e chame a equipe no [WhatsApp](https://wa.me/5554991193146?text=Ol%C3%A1%2C%20meu%20MDF-e%20voltou%20com%20a%20rejei%C3%A7%C3%A3o%20684%20e%20quero%20emitir%20MDF-e%20e%20CIOT%20no%20EmitaGo.) para liberar o módulo CIOT e tirar a dúvida da sua operação." },
      { type: "heading", text: "Fontes oficiais para consulta" },
      { type: "source", label: "ANTT — Resolução nº 5.862/2019 (redação da Resolução nº 6.078/2026): CIOT informado e vinculado ao MDF-e", href: "https://anttlegis.antt.gov.br/action/TematicaAction.php?acao=abrirVinculos&cotematica=7672790&cod_menu=7144&cod_modulo=421" },
      { type: "source", label: "ANTT — Perguntas frequentes do CIOT", href: "https://www.gov.br/antt/pt-br/assuntos/cargas/ciot-para-todos-1/perguntas-frequentes" },
      { type: "source", label: "Portal Nacional do MDF-e — notas técnicas do manifesto", href: "https://www.mdfe.fazenda.gov.br/" }
    ]
  },
  {
    slug: "multa-do-ciot-quem-paga-e-como-evitar",
    category: "Transporte",
    title: "Multa do CIOT: R$ 10.500 por operação, quem paga",
    seoTitle: "Multa do CIOT: R$ 10.500 por operação, quem paga | EmitaGo",
    excerpt: "O que acontece se não emitir o CIOT: multa de R$ 10.500 por operação, quem paga em cada caso, as outras penalidades do pagamento de frete e como evitar.",
    date: "12 Dec 2026",
    updatedAt: "12 Dec 2026",
    readMin: 7,
    image: mdfeFrotaImage,
    imageWidth: 1200,
    imageHeight: 800,
    imageAlt: "Caminhões de uma frota de transporte rodoviário de cargas",
    author: "Equipe EmitaGo",
    content: [
      { type: "paragraph", text: "“O que acontece se eu não emitir o CIOT?” é a pergunta que mais aparece quando o assunto é a multa do CIOT — e a resposta é direta: desde 24 de maio de 2026, toda operação de transporte rodoviário remunerado de cargas precisa ser registrada pelo CIOT (Código Identificador da Operação de Transporte) antes da viagem, e deixar de registrar custa R$ 10.500 por operação. A regra está na Resolução ANTT nº 5.862/2019, com a redação dada pela Resolução ANTT nº 6.078/2026, e a obrigação também entrou na lei: a Lei nº 15.485/2026 reescreveu o art. 7º da Lei nº 13.703/2018 prevendo a mesma multa de R$ 10.500 para quem descumprir. Neste artigo você vê quais situações geram a multa, quem paga em cada caso e o checklist para nunca recebê-la. Para o panorama da obrigatoriedade, veja o guia [CIOT para Todos em 2026](https://www.emitago.com.br/blog/ciot-para-todos-2026-o-que-mudou)." },
      { type: "quote", text: "A multa do CIOT é de R$ 10.500 por operação — e pagar a multa não dispensa o registro: a penalidade não elide o cumprimento da obrigação." },
      { type: "heading", text: "Quais situações geram a multa de R$ 10.500 do CIOT" },
      { type: "paragraph", text: "O art. 19 da Resolução ANTT nº 5.862/2019 lista três infrações com multa fixa de R$ 10.500, que valem tanto para o contratante ou subcontratante de transportador autônomo (TAC ou TAC equiparado) quanto para a empresa de transporte (ETC) que realiza a operação:" },
      { type: "list", items: [
        "Deixar de cadastrar a operação de transporte — ou seja, rodar sem CIOT: multa de R$ 10.500.",
        "Gerar CIOT com dados divergentes dos da efetiva contratação do frete, com intuito de burlar a fiscalização: multa de R$ 10.500.",
        "Deixar de cadastrar o CIOT no MDF-e da operação: multa de R$ 10.500 — mesmo que o código exista, se ele não estiver vinculado ao manifesto, a infração está caracterizada."
      ]},
      { type: "paragraph", text: "Repare que são infrações diferentes: uma mesma viagem pode acumular mais de uma autuação se, por exemplo, a operação não foi registrada e o manifesto saiu sem o código. E na prática há um bloqueio anterior à multa: desde 23 de novembro de 2026, a SEFAZ rejeita o MDF-e rodoviário sem o CIOT informado quando a operação exige o registro (rejeição 684, da Nota Técnica MDF-e 2026.001). Ou seja, sem CIOT o caminhão muitas vezes nem sai do pátio — o passo a passo está no guia [como emitir o CIOT e vincular ao MDF-e](https://www.emitago.com.br/blog/como-emitir-ciot-e-vincular-ao-mdfe)." },
      { type: "heading", text: "Quem paga a multa do CIOT: contratante, transportadora ou motorista?" },
      { type: "paragraph", text: "Paga quem tinha a obrigação de registrar a operação, e isso depende de quem transporta:" },
      { type: "list", items: [
        "Contratou TAC ou TAC equiparado (autônomo ou transportadora com até três veículos no RNTRC, além das cooperativas): quem registra — e responde pela multa — é o contratante, ou o subcontratante quando houver subcontratação.",
        "Transportadora (ETC) levando a carga com frota própria, sem subcontratar autônomo: a própria transportadora que realiza a operação é a responsável pelo registro e pela multa.",
        "Se o contratante ou subcontratante não for identificado, o consignatário e o proprietário da carga respondem solidariamente pelas infrações do contratante, resguardado o direito de indicar, comprovadamente, quem contratou o transporte.",
        "O motorista empregado não é o responsável pelo registro: a obrigação é de quem contrata ou de quem transporta como empresa, não de quem está ao volante."
      ]},
      { type: "paragraph", text: "Dois detalhes que pegam muita gente: pagar o frete por depósito ou Pix sem cadastrar a operação não impede a aplicação das penalidades — o pagamento não substitui o registro. E, em caso de reincidência, a nova penalidade é acrescida de 50% do valor da última penalidade aplicada em definitivo, até o limite legal de R$ 10.500." },
      { type: "heading", text: "Outras multas ligadas ao CIOT e ao pagamento do frete" },
      { type: "paragraph", text: "Além dos R$ 10.500 do registro, a mesma resolução prevê penalidades para o pagamento do frete ao TAC ou TAC equiparado, calculadas sobre o valor do frete:" },
      { type: "list", items: [
        "Desviar o pagamento do frete em proveito próprio ou de terceiro diverso do contratado, ou fazer qualquer deságio no frete: multa de 100% do valor do frete, entre R$ 550 e R$ 10.500.",
        "Pagar o frete de forma diversa da prevista na regulamentação, ou desrespeitar a escolha do meio de pagamento pelo transportador: multa de 50% do valor de cada frete irregular, entre R$ 550 e R$ 10.500.",
        "Comercializar carta-frete ou meio de pagamento similar para remunerar o TAC ou TAC equiparado: multa de R$ 10.500 por ocorrência — a carta-frete é vedada."
      ]},
      { type: "heading", text: "Como evitar a multa do CIOT: checklist antes de cada viagem" },
      { type: "list", items: [
        "Gere o CIOT antes do início da viagem, pelo canal do seu caso: instituição de pagamento autorizada pela ANTT na contratação de TAC/equiparado, ou integração com a ANTT/instituição autorizada na frota própria.",
        "Confira os dados do registro contra a contratação real: contratante, transportador com RNTRC ativo, placas dos veículos, origem, destino, datas e valor do frete — dado divergente para burlar a fiscalização é a segunda infração de R$ 10.500.",
        "Na carga lotação, respeite o piso mínimo de frete: valor abaixo do piso bloqueia o registro e o CIOT nem é gerado. Se precisar conferir, use a [calculadora do piso mínimo da ANTT](https://www.emitago.com.br/blog/calculadora-antt-piso-minimo-frete-como-calcular).",
        "Informe e vincule o CIOT ao MDF-e da mesma viagem antes de transmitir o manifesto — código gerado e esquecido fora do MDF-e também multa.",
        "Trocou o veículo da operação? Faça um novo cadastramento: o CIOT é da operação com aqueles veículos, não um código genérico da empresa.",
        "Viagem que não vai acontecer: cancele o CIOT até 24 horas antes do início previsto. Viagem realizada: encerre em até cinco dias após o término previsto — cancelamento não serve para apagar operação que aconteceu."
      ]},
      { type: "heading", text: "Perguntas frequentes sobre a multa do CIOT" },
      { type: "heading", text: "A multa de R$ 10.500 é por operação ou por mês?" },
      { type: "paragraph", text: "Por operação e por infração. Cada viagem sem registro, cada CIOT com dados divergentes para burlar a fiscalização e cada MDF-e sem o código vinculado são autuações próprias — uma transportadora que roda várias viagens sem CIOT acumula várias multas de R$ 10.500." },
      { type: "heading", text: "Paguei o frete via Pix, sem CIOT. Estou livre da multa?" },
      { type: "paragraph", text: "Não. A resolução é expressa: o pagamento do frete por depósito em conta sem o cadastramento da operação não impede a aplicação das penalidades. O CIOT é o registro da operação na ANTT; o meio de pagamento é outra obrigação, que não substitui o registro." },
      { type: "heading", text: "Carga própria, em veículo próprio, também gera multa sem CIOT?" },
      { type: "paragraph", text: "Não, porque não há transporte remunerado: quem leva a própria mercadoria em veículo próprio, sem pagar frete a terceiro, não gera CIOT. A multa mira a operação de transporte rodoviário de cargas por conta de terceiros e mediante remuneração sem o registro." },
      { type: "heading", text: "Quanto custa emitir o CIOT para não correr esse risco?" },
      { type: "paragraph", text: "O cadastramento da operação e a geração do CIOT na ANTT são gratuitos. No EmitaGo, o módulo CIOT custa R$ 1,50 por emissão, cobrado à parte do plano de R$ 60,00 por CNPJ/mês (R$ 40,00 por CNPJ acima de 5 CNPJs), que já inclui emissão ilimitada de CT-e e MDF-e no mês ativo, sem fidelidade. Comparando: uma única multa de R$ 10.500 paga milhares de emissões de CIOT." },
      { type: "heading", text: "Emita CIOT, CT-e e MDF-e no mesmo sistema" },
      { type: "paragraph", text: "No EmitaGo, sua transportadora gera o CIOT pelo módulo próprio, a R$ 1,50 por emissão, e emite CT-e e MDF-e de forma ilimitada no mês ativo do CNPJ, por R$ 60,00 por CNPJ/mês (R$ 40,00 por CNPJ acima de 5 CNPJs), sem fidelidade e com suporte humano das 07h às 00h. Conheça o [emissor de CIOT](https://www.emitago.com.br/solucoes/ciot), veja os [planos](https://www.emitago.com.br/planos) e chame a equipe no [WhatsApp](https://wa.me/5554991193146?text=Ol%C3%A1%2C%20quero%20emitir%20CIOT%2C%20CT-e%20e%20MDF-e%20no%20EmitaGo%20sem%20risco%20de%20multa.) para liberar o módulo e tirar a dúvida da sua operação." },
      { type: "heading", text: "Fontes oficiais para consulta" },
      { type: "source", label: "ANTT — Resolução nº 5.862/2019 (redação da Resolução nº 6.078/2026): cadastro do CIOT e penalidades", href: "https://anttlegis.antt.gov.br/action/TematicaAction.php?acao=abrirVinculos&cotematica=7672790&cod_menu=7144&cod_modulo=421" },
      { type: "source", label: "ANTT — CIOT para Todos: orientações e legislação", href: "https://www.gov.br/antt/pt-br/assuntos/cargas/ciot-para-todos-1/codigo-identificador-da-operacao-de-transporte-ciot" },
      { type: "source", label: "Lei nº 15.485, de 5 de agosto de 2026 — obrigatoriedade do CIOT e multa", href: "https://portaldalegislacao.presidencia.gov.br/ccivil_03/_ato2023-2026/2026/lei/l15485.htm" }
    ]
  },
  {
    slug: "como-emitir-ciot-e-vincular-ao-mdfe",
    category: "Transporte",
    title: "Como emitir CIOT e vincular ao MDF-e sem a rejeição 684",
    seoTitle: "Como emitir CIOT e vincular ao MDF-e sem a rejeição 684 | EmitaGo",
    excerpt: "Sem CIOT vinculado, o MDF-e volta com a rejeição 684 e operar sem o registro custa multa de R$ 10.500 por operação. Veja como emitir o CIOT antes da viagem e vincular ao manifesto — no EmitaGo, R$ 1,50 por emissão.",
    date: "11 Dec 2026",
    updatedAt: "25 Dec 2026",
    readMin: 8,
    image: mdfeFrotaImage,
    imageWidth: 1200,
    imageHeight: 800,
    imageAlt: "Caminhões de uma frota de transporte rodoviário de cargas",
    author: "Equipe EmitaGo",
    content: [
      { type: "paragraph", text: "“Como emitir o CIOT?” virou a pergunta que decide se o caminhão sai do pátio. Desde 24 de maio de 2026, o CIOT (Código Identificador da Operação de Transporte) é obrigatório, em regra, para toda operação de transporte rodoviário remunerado de cargas — não só na contratação de autônomo. E desde 23 de novembro de 2026 a SEFAZ rejeita o MDF-e rodoviário sem o CIOT informado quando a operação exige o registro: é a rejeição 684, da Nota Técnica MDF-e 2026.001. Neste guia você vê quem deve gerar o código, o passo a passo antes da viagem, como vincular ao manifesto e o que fazer se o módulo CIOT aparecer bloqueado no seu sistema. Para o panorama da mudança, veja também o guia sobre o [CIOT para Todos em 2026](https://www.emitago.com.br/blog/ciot-para-todos-2026-o-que-mudou)." },
      { type: "quote", text: "A ordem é esta: primeiro gera o CIOT, depois emite o MDF-e com o código vinculado — e só então a viagem começa." },
      { type: "heading", text: "Quando o CIOT é obrigatório e quem deve emitir" },
      { type: "paragraph", text: "A regra geral, da Resolução ANTT nº 6.078/2026 e da Portaria SUROC nº 6/2026, é o registro de toda operação de transporte rodoviário remunerado de cargas, antes do início da viagem. Quem gera depende de quem transporta:" },
      { type: "list", items: [
        "Contratou transportador autônomo (TAC) ou TAC equiparado: quem gera é o contratante — ou o subcontratante, quando houver — por meio de instituição de pagamento autorizada pela ANTT.",
        "Transportadora (ETC) levando a carga com frota própria, sem subcontratar autônomo: a própria transportadora registra a operação, por integração com a ANTT ou via instituição de pagamento autorizada.",
        "Carga própria, em veículo próprio e sem frete pago a terceiro: não há transporte remunerado, então não há CIOT.",
        "Exceções previstas na regulamentação: operações com veículos não emplacados e transporte de cargas especiais, nos termos da Portaria SUROC nº 6/2026."
      ]},
      { type: "paragraph", text: "O descumprimento gera multa de R$ 10.500 por operação, que pode alcançar contratante, subcontratante e transportadora. Na prática, o custo maior é outro: sem CIOT, o MDF-e volta rejeitado e a carga não sai." },
      { type: "heading", text: "Passo a passo: como emitir o CIOT antes da viagem" },
      { type: "list", items: [
        "Defina o tipo da operação: carga lotação (um contratante), carga fracionada (vários) ou TAC-agregado.",
        "Separe os dados do contratante e do transportador, com RNTRC ativo de quem vai efetivamente transportar.",
        "Informe o veículo principal da operação (e os implementos, no caso de cavalo-trator), origem, destino e as datas de início e término previsto.",
        "Informe o valor do frete e a forma e o prazo de pagamento — na carga lotação, valor abaixo do piso mínimo de frete bloqueia o registro e o CIOT não é gerado.",
        "Gere o código pelo canal autorizado para o seu caso e confira o retorno: o CIOT só vale depois que a ANTT recebe as informações obrigatórias da operação.",
        "Guarde o código gerado: ele vai informado e vinculado ao MDF-e da mesma viagem."
      ]},
      { type: "heading", text: "Como vincular o CIOT ao MDF-e e emitir o manifesto" },
      { type: "paragraph", text: "Com o CIOT em mãos, monte o MDF-e (modelo 58) da viagem: tipo de emitente, os CT-e ou NF-e da carga, veículo, condutor, UF de carregamento, percurso e UF de descarregamento — um manifesto para cada UF de descarregamento. Informe o CIOT no grupo próprio do manifesto, confira se contratante, transportador e veículo batem com os do registro na ANTT e transmita à SEFAZ. Só com o MDF-e autorizado você emite o DAMDFE que acompanha a carga. Se voltar a rejeição 684, o manifesto foi transmitido sem CIOT (ou sem o vínculo) numa operação que exige o registro: gere ou localize o código, vincule e transmita de novo. O passo a passo completo do manifesto está no guia [como emitir e encerrar o MDF-e](https://www.emitago.com.br/blog/mdfe-como-emitir-e-encerrar-manifesto)." },
      { type: "heading", text: "Módulo CIOT bloqueado no sistema: o que conferir" },
      { type: "paragraph", text: "Se o módulo CIOT aparece bloqueado ou a geração não conclui, confira nesta ordem antes de tentar de novo:" },
      { type: "list", items: [
        "O módulo está liberado para o seu CNPJ? No EmitaGo, o CIOT é um módulo cobrado à parte: R$ 1,50 por emissão, separado do plano de R$ 60,00 por CNPJ/mês. Se ele não foi contratado ou o saldo acabou, a geração fica bloqueada — chame a equipe no WhatsApp para liberar.",
        "O plano do CNPJ está ativo no mês? Sem CNPJ ativo, a emissão dos documentos também para.",
        "O RNTRC do transportador está ativo e o veículo informado está na frota registrada? Transportador inativo ou veículo fora do cadastro trava o registro.",
        "O valor do frete respeita o piso mínimo? Na carga lotação, frete abaixo do piso bloqueia a geração na ANTT, em qualquer sistema.",
        "Os dados da operação estão completos e coerentes — contratante, transportador, veículo, origem, destino, valor e forma de pagamento?"
      ]},
      { type: "paragraph", text: "Um esclarecimento importante: o cadastramento da operação e a geração do CIOT na ANTT são gratuitos. Os R$ 1,50 por emissão são a cobrança do módulo CIOT do EmitaGo pelo serviço dentro da plataforma — não é uma taxa da ANTT. E não tente “resolver” saindo sem o código: sem CIOT vinculado, o MDF-e é rejeitado (684) e a operação fica sujeita à multa de R$ 10.500." },
      { type: "heading", text: "Encerramento: feche o MDF-e e o CIOT no fim da viagem" },
      { type: "paragraph", text: "Viagem terminada, dois fechamentos. O MDF-e deve ser encerrado ao término do último descarregamento — e também em transbordo, redespacho, subcontratação, troca de veículo ou retenção imprevista de parte da carga (Ajuste SINIEF 21/2010, cláusula décima quarta). Manifesto esquecido em aberto trava a próxima emissão: existe rejeição para novo MDF-e com outro não encerrado para a mesma placa e para manifesto aberto há mais de 30 dias. Já o cancelamento do MDF-e só cabe em até 24 horas da autorização e antes de o transporte começar. Do lado do CIOT, o cancelamento da operação pode ser feito até 24 horas antes do início da viagem, e o encerramento deve ocorrer em até cinco dias após o término previsto, conforme as regras operacionais da ANTT." },
      { type: "heading", text: "Perguntas frequentes" },
      { type: "heading", text: "Preciso de CIOT para emitir MDF-e de carga própria?" },
      { type: "paragraph", text: "Não. Quem transporta a própria mercadoria em veículo próprio, sem pagar frete a terceiro, não faz transporte remunerado e não gera CIOT — mas pode continuar obrigado ao MDF-e nas situações previstas no Ajuste SINIEF 21/2010. A rejeição 684 mira o manifesto de operação que exige o registro do CIOT." },
      { type: "heading", text: "O CIOT substitui o CT-e ou o MDF-e?" },
      { type: "paragraph", text: "Não. O CT-e documenta o serviço de transporte, o MDF-e reúne os documentos da viagem e o CIOT identifica a operação registrada na ANTT. São três peças diferentes da mesma viagem, e o CIOT deve ser informado e vinculado ao MDF-e correspondente." },
      { type: "heading", text: "Quanto custa emitir CIOT no EmitaGo?" },
      { type: "paragraph", text: "O módulo CIOT custa R$ 1,50 por emissão, cobrado à parte. O plano principal é R$ 60,00 por CNPJ ativo por mês — e R$ 40,00 por CNPJ acima de 5 CNPJs — com emissão ilimitada de CT-e e MDF-e no mês pago, sem fidelidade." },
      { type: "heading", text: "Emita CIOT, CT-e e MDF-e no mesmo sistema" },
      { type: "paragraph", text: "No EmitaGo, sua transportadora emite CT-e e MDF-e de forma ilimitada no mês ativo do CNPJ e gera o CIOT pelo módulo próprio, a R$ 1,50 por emissão. O plano custa R$ 60,00 por CNPJ/mês (R$ 40,00 por CNPJ acima de 5 CNPJs), sem fidelidade e com suporte humano das 07h às 00h. Conheça o [emissor de CIOT](https://www.emitago.com.br/solucoes/ciot) e o [emissor de MDF-e](https://www.emitago.com.br/solucoes/mdfe), veja os [planos](https://www.emitago.com.br/planos) e chame a equipe no [WhatsApp](https://wa.me/5554991193146?text=Ol%C3%A1%2C%20quero%20emitir%20CIOT%2C%20CT-e%20e%20MDF-e%20no%20EmitaGo.) para liberar o módulo CIOT e tirar a dúvida da sua operação." },
      { type: "heading", text: "Fontes oficiais para consulta" },
      { type: "source", label: "ANTT — CIOT para Todos: orientações e legislação", href: "https://www.gov.br/antt/pt-br/assuntos/cargas/ciot-para-todos-1/codigo-identificador-da-operacao-de-transporte-ciot" },
      { type: "source", label: "ANTT — Novas regras do CIOT entram em vigor em 24/05/2026", href: "https://www.gov.br/antt/pt-br/assuntos/ultimas-noticias/ciot-para-todos-novas-regras-entram-em-vigor-neste-domingo-24-as-18h" },
      { type: "source", label: "Portal Nacional do MDF-e", href: "https://www.mdfe.fazenda.gov.br/" }
    ]
  },
  {
    slug: "ciot-para-todos-2026-o-que-mudou",
    category: "Transporte",
    title: "CIOT para Todos em 2026: o que mudou e quem precisa emitir",
    seoTitle: "CIOT para todos em 2026: quem precisa e a multa de R$ 10.500 | EmitaGo",
    excerpt: "Desde 2026 o CIOT vale para muito mais operações e o MDF-e pode ser rejeitado sem vínculo. Veja quem gera, quando gerar e como evitar a multa por viagem.",
    date: "18 Nov 2026",
    updatedAt: "21 Nov 2026",
    readMin: 9,
    image: mdfeFrotaImage,
    imageWidth: 1200,
    imageHeight: 800,
    imageAlt: "Frota de caminhões em uma estrada",
    author: "Equipe EmitaGo",
    content: [
      { type: "paragraph", text: "O CIOT ganhou ainda mais importância na rotina do transporte rodoviário de cargas em 2026. A ANTT ampliou o registro das operações remuneradas e publicou orientações específicas para geração, retificação, cancelamento e encerramento. Por isso, transportadoras, embarcadores e contratantes precisam revisar seus processos antes de iniciar cada viagem." },
      { type: "heading", text: "O que é CIOT?" },
      { type: "paragraph", text: "CIOT é o Código Identificador da Operação de Transporte. Ele identifica o registro de uma operação de transporte rodoviário remunerado de cargas e reúne dados como contratante, transportador, veículo, carga, origem, destino e valores do frete. Não substitui CT-e, MDF-e, nota fiscal ou contrato de transporte." },
      { type: "heading", text: "O que mudou em 2026?" },
      { type: "paragraph", text: "A Resolução ANTT nº 6.078/2026 ampliou o registro para operações de transporte rodoviário remunerado de cargas, observadas as exceções regulamentares. Embora a comunicação inicial tenha indicado 24 de maio de 2026, a Lei nº 15.485/2026 e a Resolução ANTT nº 6.090/2026 estabeleceram 18 de setembro de 2026 como marco para a obrigatoriedade prevista nos §§ 15 e 16 do art. 7º da Lei nº 13.703/2018. Na prática, confira a regulamentação vigente e as exceções aplicáveis antes de iniciar cada operação." },
      { type: "heading", text: "Quem é responsável por gerar o CIOT?" },
      { type: "list", items: [
        "Quando há contratação ou subcontratação de TAC ou TAC equiparado, a responsabilidade segue as regras específicas do contratante ou subcontratante e deve observar o uso de instituição de pagamento habilitada e autorizada.",
        "Quando não há contratação de TAC ou TAC equiparado, a ETC que efetivamente realiza o transporte é responsável pelo registro, conforme os meios admitidos pela regulamentação.",
        "Em situações de delegação permitida, o acordo entre as partes não elimina automaticamente as responsabilidades legais do contratante."
      ] },
      { type: "heading", text: "CIOT é obrigatório sempre que existe CT-e ou MDF-e?" },
      { type: "paragraph", text: "A emissão de CT-e ou MDF-e, isoladamente, não define a obrigação. O ponto central é verificar se existe transporte rodoviário remunerado de cargas por conta de terceiros e se a operação se enquadra nas regras e exceções vigentes. A ANTT esclarece que a análise deve considerar a natureza real da operação." },
      { type: "heading", text: "Como o CIOT se relaciona com CT-e e manifesto de carga (MDF-e)?" },
      { type: "paragraph", text: "Os documentos têm funções diferentes e complementares. O CT-e documenta a prestação de serviço de transporte; o MDF-e reúne os documentos fiscais vinculados à viagem, conforme o caso; e o CIOT identifica a operação de transporte registrada perante a ANTT. A regulamentação determina que o CIOT seja informado e vinculado ao MDF-e da operação correspondente, quando aplicável." },
      { type: "heading", text: "Checklist antes de iniciar a viagem" },
      { type: "list", items: [
        "Identifique quem contratou e quem efetivamente realizará o transporte.",
        "Confira o enquadramento do transportador e se existe contratação ou subcontratação de TAC ou TAC equiparado.",
        "Valide os dados de contratante, transportador, veículo, carga, origem, destino e valores.",
        "Confira o piso mínimo de frete quando aplicável.",
        "Gere ou confirme o CIOT antes do início da operação, quando exigido.",
        "Confira o vínculo do CIOT ao MDF-e e mantenha os documentos da viagem organizados."
      ] },
      { type: "heading", text: "Como o EmitaGo ajuda a transportadora" },
      { type: "paragraph", text: "O EmitaGo reúne emissão de CT-e e MDF-e e recursos para CIOT, além de calculadora da ANTT para apoiar a conferência do frete. A emissão de CT-e e MDF-e é ilimitada no mês ativo do CNPJ. O EmitaGo também oferece recursos relacionados ao CIOT. Consulte a equipe para confirmar a disponibilidade e as condições aplicáveis à sua operação. O plano principal custa R$ 60,00 por CNPJ ativo em cada mês de uso, com pagamento antecipado, emissão ilimitada no mês pago e sem fidelidade, sem fidelidade." },
      { type: "heading", text: "Perguntas frequentes" },
      { type: "heading", text: "A geração do CIOT tem custo?" },
      { type: "paragraph", text: "Não. A ANTT determina que o cadastramento da operação, com geração e recebimento do CIOT, seja gratuito. Instituições de Pagamento podem cobrar por serviços adicionais, mas não pela geração do CIOT em si. A assinatura do plano EmitaGo é uma contratação separada de acesso e uso da plataforma fiscal, não uma taxa oficial por CIOT." },
      { type: "heading", text: "O CIOT substitui o MDF-e?" },
      { type: "paragraph", text: "Não. São registros diferentes. O CIOT identifica a operação de transporte e deve ser informado e vinculado ao MDF-e correspondente quando aplicável." },
      { type: "heading", text: "Posso emitir CT-e e MDF-e ilimitados no EmitaGo?" },
      { type: "paragraph", text: "Sim. A emissão de CT-e e MDF-e é ilimitada durante o mês em que o CNPJ estiver ativo no EmitaGo. O EmitaGo também oferece recursos relacionados ao CIOT." },
      { type: "heading", text: "Fontes oficiais" },
      { type: "source", label: "ANTT — CIOT Para Todos: orientações e legislação", href: "https://www.gov.br/antt/pt-br/assuntos/cargas/ciot-para-todos-1/codigo-identificador-da-operacao-de-transporte-ciot" },
      { type: "source", label: "ANTT — Perguntas frequentes sobre CIOT", href: "https://www.gov.br/antt/pt-br/assuntos/cargas/ciot-para-todos-1/perguntas-frequentes" },
      { type: "source", label: "Lei nº 15.485/2026", href: "https://anttlegis.antt.gov.br/action/ActionDatalegis.php?acao=abrirTextoAto&cod_menu=7145&cod_modulo=420&numeroAto=00015485&orgao=NI&seqAto=000&tipo=LEI&valorAno=2026" }
    ]
  },
  {
    slug: "como-emitir-cte-transportadora-passo-a-passo",
    category: "Transporte",
    title: "Como emitir CT-e: passo a passo para transportadoras",
    seoTitle: "Como emitir CT-e: passo a passo para transportadoras | EmitaGo",
    excerpt: "Passo a passo para emitir o CT-e: dados do tomador, remetente e destinatário, CFOP, tributação e transmissão à SEFAZ — e o que conferir quando o CT-e volta rejeitado ou precisa de MDF-e.",
    date: "18 Nov 2026",
    updatedAt: "10 Dec 2026",
    readMin: 8,
    image: cteTransporteImage,
    imageWidth: 1200,
    imageHeight: 800,
    imageAlt: "Caminhão de transporte rodoviário em uma estrada",
    author: "Equipe EmitaGo",
    content: [
      { type: "paragraph", text: "O Conhecimento de Transporte Eletrônico (CT-e) registra prestações de serviço de transporte de cargas. Para emitir corretamente, a transportadora precisa reunir os dados dos participantes, da carga, do percurso, dos valores e da tributação antes de transmitir o documento à SEFAZ." },
      { type: "quote", text: "O CT-e só vale depois da autorização: transmitiu, leu o retorno e conferiu o protocolo — só então a prestação está documentada." },
      { type: "heading", text: "Quais informações separar antes da emissão?" },
      { type: "list", items: ["Dados do emitente e do tomador do serviço.", "Remetente, destinatário e expedidor, quando aplicáveis.", "Municípios de início e fim da prestação.", "Documentos fiscais que acompanham a carga.", "Descrição, valores e características da prestação.", "Informações fiscais e tributárias validadas com a contabilidade."] },
      { type: "heading", text: "Passo a passo para emitir CT-e" },
      { type: "list", items: ["Configure o cadastro da transportadora e o certificado digital exigido.", "Selecione o tipo de serviço e informe os participantes da operação.", "Preencha origem, destino, carga, valores e documentos relacionados.", "Revise CFOP, natureza da prestação e tributação com o responsável fiscal.", "Assine e transmita o CT-e à SEFAZ.", "Aguarde o retorno e confira se o documento foi autorizado antes de considerar a emissão concluída."] },
      { type: "heading", text: "CT-e autorizado, rejeitado ou pendente: confira o status" },
      { type: "paragraph", text: "O envio não significa autorização automática. Leia o retorno da SEFAZ, corrija eventuais rejeições com base na regra indicada e confirme o protocolo de autorização. Mantenha o XML e os documentos auxiliares organizados para a operação e para a contabilidade." },
      { type: "heading", text: "Qual a diferença entre CT-e e MDF-e?" },
      { type: "paragraph", text: "O CT-e documenta a prestação do serviço de transporte. O MDF-e reúne documentos fiscais vinculados à viagem e informações do veículo e do percurso, conforme a operação. Um não substitui o outro." },
      { type: "heading", text: "E o CIOT, quando devo considerar?" },
      { type: "paragraph", text: "O CIOT possui regras próprias e sua obrigatoriedade depende da operação de transporte rodoviário remunerado e das exceções aplicáveis. A responsabilidade pela geração também varia conforme a contratação. Não conclua que a emissão do CT-e, sozinha, resolve o CIOT: confira as orientações atuais da ANTT." },
      { type: "heading", text: "CT-e em 2027: o que muda com IBS e CBS" },
      { type: "paragraph", text: "A Nota Técnica CT-e 2026.004 (v1.01) cria o campo vPrestLiq, com o valor líquido da prestação sem tributos, e ajusta o total do documento para somar IBS e CBS a partir de 2027. A implantação em produção está prevista para 14 de dezembro de 2026. Na prática, revise os parâmetros fiscais com o contador e use o leiaute vigente. Veja o guia sobre [CT-e, IBS e CBS em 2027 para transportadoras](https://www.emitago.com.br/blog/cte-ibs-cbs-2027-transportadoras)." },
      { type: "heading", text: "Emita CT-e e MDF-e em um único sistema" },
      { type: "paragraph", text: "O EmitaGo oferece emissão online de CT-e, CT-e OS e MDF-e, com emissão ilimitada desses documentos no mês ativo do CNPJ. O plano custa R$ 60,00 por CNPJ ativo em cada mês de uso, com pagamento antecipado, emissão ilimitada no mês pago e sem fidelidade. O EmitaGo também oferece recursos relacionados ao CIOT. Conheça o [emissor de CT-e](https://www.emitago.com.br/solucoes/cte) e confirme os detalhes da sua operação." },
      { type: "heading", text: "Perguntas frequentes" },
      { type: "heading", text: "Quanto tempo leva para o CT-e ser autorizado?" },
      { type: "paragraph", text: "A autorização depende do ambiente da SEFAZ. Em condições normais o retorno é rápido, mas o documento só está válido após o protocolo de autorização — não considere a emissão concluída só porque os dados foram enviados." },
      { type: "heading", text: "O que fazer se o CT-e for rejeitado?" },
      { type: "paragraph", text: "Leia o código e a mensagem de retorno, corrija a causa indicada — cadastro, CFOP, tributação ou dados da prestação — e transmita novamente. Não altere dados só para passar na validação: valide o tratamento fiscal com o contador." },
      { type: "heading", text: "Todo CT-e precisa de MDF-e junto?" },
      { type: "paragraph", text: "Não necessariamente. O MDF-e reúne os documentos da viagem quando a operação exige o manifesto. Confira se a sua operação precisa de MDF-e e, quando precisar, vincule o CT-e ao manifesto correspondente." },
      { type: "source", label: "Portal do CT-e — documentação e orientações", href: "https://www.cte.fazenda.gov.br/" },
      { type: "source", label: "ANTT — Perguntas frequentes sobre CIOT", href: "https://www.gov.br/antt/pt-br/assuntos/cargas/ciot-para-todos-1/perguntas-frequentes" }
    ]
  },
  {
    slug: "mdfe-como-emitir-e-encerrar-manifesto",
    category: "Transporte",
    title: "Como emitir MDF-e: sem encerrar, a frota trava em 30 dias",
    seoTitle: "Como emitir MDF-e: sem encerrar, a frota trava em 30 dias | EmitaGo",
    excerpt: "Como emitir o MDF-e passo a passo e encerrar no fim da viagem: manifesto esquecido em aberto trava a placa na hora e, em 30 dias, a emissão do CNPJ inteiro (rejeição 686). Emissão ilimitada por R$ 60/CNPJ/mês.",
    date: "18 Nov 2026",
    updatedAt: "25 Dec 2026",
    readMin: 8,
    image: "https://images.unsplash.com/photo-1591768793355-74d04bb6608f?auto=format&fit=crop&w=1200&q=80",
    imageWidth: 1200,
    imageHeight: 798,
    imageAlt: "Frota de caminhões em pátio de transportadora",
    author: "Equipe EmitaGo",
    content: [
      { type: "paragraph", text: "Como emitir o MDF-e sem travar a viagem? Monte o manifesto com os CT-e ou NF-e da carga, veículo, motorista, percurso e o CIOT vinculado quando a operação exigir, transmita à SEFAZ e só saia com a Autorização de Uso e o DAMDFE. E feche o ciclo: manifesto não encerrado bloqueia a próxima emissão da placa (rejeição 611) e, aberto há mais de 30 dias, trava a emissão do CNPJ inteiro (rejeição 686). Errou o manifesto já autorizado? Você só tem 24 horas para cancelar — veja [como cancelar MDF-e em 24 horas](https://www.emitago.com.br/blog/como-cancelar-mdfe-prazo-24-horas). No EmitaGo, o [emissor de MDF-e](https://www.emitago.com.br/solucoes/mdfe) é ilimitado no mês ativo por R$ 60,00 por CNPJ/mês (R$ 40,00 acima de 5 CNPJs): veja os [planos](https://www.emitago.com.br/planos)." },
      { type: "quote", text: "Sem CIOT informado quando exigido, o MDF-e rodoviário é rejeitado (código 684). Confira o CIOT antes de transmitir o manifesto." },
      { type: "heading", text: "O que conferir antes de montar o MDF-e?" },
      { type: "list", items: ["CT-e ou NF-e relacionados à viagem, conforme o tipo de operação.", "Dados do emitente e do responsável pelo transporte.", "Veículo, reboques e condutor, conforme aplicável.", "UF de carregamento, percurso e destino.", "Informações de carga e demais campos exigidos pelo leiaute vigente.", "CIOT da operação, quando exigido e aplicável."] },
      { type: "heading", text: "Como emitir manifesto de carga (MDF-e) passo a passo" },
      { type: "list", items: ["Selecione o tipo de emitente e a operação.", "Inclua os documentos fiscais que serão transportados.", "Informe veículo, motorista e percurso.", "Confira os dados e transmita o manifesto ao ambiente autorizador.", "Aguarde a autorização e disponibilize o DAMDFE para acompanhar a carga, conforme as regras."] },
      { type: "heading", text: "Por que o encerramento do MDF-e é importante?" },
      { type: "paragraph", text: "O encerramento informa ao ambiente fiscal que a viagem foi concluída. Deixar manifestos abertos após o término pode gerar inconsistências operacionais e dificuldades para iniciar novas viagens com os mesmos dados. Faça o encerramento no momento correto, observando as regras e eventos aplicáveis." },
      { type: "heading", text: "CIOT e MDF-e: qual é o vínculo?" },
      { type: "paragraph", text: "CIOT e MDF-e (manifesto de carga) têm funções diferentes. Quando o CIOT for exigido para a operação, ele deve ser informado e vinculado ao MDF-e correspondente conforme a regulamentação. Verifique também quem é o responsável pela geração, pois isso depende da relação contratual e do tipo de transportador." },
      { type: "heading", text: "Rejeição 684: MDF-e sem CIOT" },
      { type: "paragraph", text: "Desde 23 de novembro de 2026, a SEFAZ rejeita o MDF-e rodoviário sem CIOT informado quando a operação exige o registro (código 684, Nota Técnica MDF-e 2026.001). Na prática: antes de transmitir o manifesto, confirme se a operação precisa de CIOT, quem é o responsável pela geração e se o código está vinculado ao MDF-e. Veja o guia completo sobre [CIOT para Todos em 2026](https://www.emitago.com.br/blog/ciot-para-todos-2026-o-que-mudou)." },
      { type: "heading", text: "Emissão ilimitada de MDF-e (manifesto de carga) no EmitaGo" },
      { type: "paragraph", text: "Com o EmitaGo, sua transportadora pode emitir CT-e e MDF-e de forma ilimitada durante o mês ativo do CNPJ. O plano é pré-pago, custa R$ 60,00 por CNPJ ativo em cada mês de uso, com pagamento antecipado, emissão ilimitada no mês pago e sem fidelidade. O EmitaGo também oferece recursos relacionados ao CIOT. Conheça o [emissor de MDF-e](https://www.emitago.com.br/solucoes/mdfe) e o [emissor de CT-e](https://www.emitago.com.br/solucoes/cte) do EmitaGo e consulte a equipe para confirmar a disponibilidade conforme sua operação." },
      { type: "heading", text: "Perguntas frequentes" },
      { type: "heading", text: "Preciso de CIOT para emitir MDF-e?" },
      { type: "paragraph", text: "Quando a operação de transporte rodoviário remunerado exige o registro do CIOT, o código deve ser informado e vinculado ao MDF-e correspondente. Desde 23/11/2026, o MDF-e rodoviário sem CIOT é rejeitado com o código 684. Confira quem é o responsável pela geração conforme a contratação." },
      { type: "heading", text: "Quanto tempo tenho para encerrar o MDF-e?" },
      { type: "paragraph", text: "O encerramento deve ser registrado quando a viagem termina. Deixar manifestos abertos após o término gera inconsistências e pode dificultar novas viagens com os mesmos dados — encerre no momento correto, conforme as regras da operação." },
      { type: "heading", text: "O que é o DAMDFE?" },
      { type: "paragraph", text: "É o Documento Auxiliar do MDF-e, que acompanha a carga durante a viagem e permite consultar o manifesto. Ele não substitui o XML autorizado do MDF-e." },
      { type: "source", label: "Portal Nacional do MDF-e", href: "https://www.mdfe.fazenda.gov.br/" },
      { type: "source", label: "ANTT — CIOT Para Todos", href: "https://www.gov.br/antt/pt-br/assuntos/cargas/ciot-para-todos-1/codigo-identificador-da-operacao-de-transporte-ciot" }
    ]
  },
  {
    slug: "calculadora-antt-piso-minimo-frete-como-calcular",
    category: "Transporte",
    title: "Calculadora ANTT: como conferir o piso mínimo do frete",
    excerpt: "Entenda quais dados influenciam o cálculo do piso mínimo de frete e como usar a calculadora da ANTT como apoio antes de registrar a operação.",
    date: "18 Nov 2026",
    updatedAt: "18 Nov 2026",
    readMin: 6,
    image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1200&q=80",
    imageWidth: 1200,
    imageHeight: 800,
    imageAlt: "Interior da cabine de um caminhão em uma estrada",
    author: "Equipe EmitaGo",
    content: [
      { type: "paragraph", text: "A conferência do piso mínimo de frete faz parte da preparação de determinadas operações de transporte rodoviário remunerado de cargas. A calculadora da ANTT ajuda a estimar o valor mínimo conforme os parâmetros oficiais, mas o resultado depende dos dados informados e da tabela vigente." },
      { type: "heading", text: "Quais dados influenciam o cálculo?" },
      { type: "list", items: ["Distância e percurso considerados para a operação.", "Tipo de carga e classificação aplicável.", "Número de eixos e características do veículo.", "Coeficientes e valores vigentes publicados pela ANTT.", "Regras específicas e condições da contratação."] },
      { type: "heading", text: "Como conferir o frete antes da viagem" },
      { type: "list", items: ["Reúna os dados reais do transporte e do veículo.", "Consulte a tabela e a ferramenta oficial vigentes da ANTT.", "Informe corretamente distância, carga e configuração veicular.", "Compare o valor calculado com o frete negociado.", "Quando houver dúvida sobre enquadramento ou componentes do frete, valide com o responsável pela operação e consulte a regulamentação."] },
      { type: "heading", text: "A calculadora substitui o CIOT?" },
      { type: "paragraph", text: "Não. A calculadora é uma ferramenta de apoio para estimar o piso mínimo. O CIOT é o código que identifica a operação de transporte registrada perante a ANTT. A conferência do piso não substitui o registro nem as demais obrigações documentais." },
      { type: "heading", text: "Como o EmitaGo ajuda" },
      { type: "paragraph", text: "O EmitaGo disponibiliza calculadora da ANTT no sistema e reúne emissão ilimitada de CT-e e MDF-e durante o mês ativo do CNPJ. O EmitaGo também oferece recursos relacionados ao CIOT. O plano principal custa R$ 60,00 por CNPJ ativo em cada mês de uso, com pagamento antecipado, emissão ilimitada no mês pago e sem fidelidade, sem fidelidade." },
      { type: "source", label: "ANTT — Piso Mínimo de Frete", href: "https://www.gov.br/antt/pt-br/assuntos/cargas/politica-nacional-de-pisos-minimos-de-frete" },
      { type: "source", label: "ANTT — CIOT Para Todos", href: "https://www.gov.br/antt/pt-br/assuntos/cargas/ciot-para-todos-1/perguntas-frequentes" }
    ]
  }

  ,
  {
    slug: "manifesto-de-carga-o-que-e-para-que-serve", category: "Transporte",
    title: "Manifesto de carga: o que é, para que serve e quando emitir",
    excerpt: "Entenda o que é o manifesto de carga, sua relação com MDF-e, CT-e, NF-e e CIOT e quais informações devem acompanhar a viagem.",
    date: "18 Nov 2026", updatedAt: "18 Nov 2026", readMin: 7, image: mdfeFrotaImage, imageWidth: 1200, imageHeight: 800, imageAlt: "Frota de caminhões em pátio de transportadora", author: "Equipe EmitaGo",
    content: [
      { type: "paragraph", text: "Manifesto de carga é o nome usado no dia a dia por transportadoras e motoristas para falar do Manifesto Eletrônico de Documentos Fiscais (MDF-e). Esse documento fiscal eletrônico reúne informações dos documentos fiscais vinculados a uma viagem e dados do transporte, conforme o tipo de operação e as regras aplicáveis." },
      { type: "heading", text: "Manifesto de carga e MDF-e são a mesma coisa?" },
      { type: "paragraph", text: "No contexto da documentação fiscal eletrônica do transporte rodoviário, quando alguém procura por manifesto de carga, geralmente está se referindo ao MDF-e. A denominação oficial é Manifesto Eletrônico de Documentos Fiscais, modelo 58. Por isso, este guia utiliza as duas expressões: manifesto de carga, como termo popular de pesquisa, e MDF-e, como sigla oficial." },
      { type: "heading", text: "Para que serve o manifesto de carga?" },
      { type: "list", items: ["Reunir os documentos fiscais vinculados à viagem, conforme a operação.", "Identificar dados do veículo, condutor e percurso quando exigidos.", "Acompanhar a movimentação da carga durante o transporte.", "Registrar eventos fiscais, como encerramento da viagem.", "Informar o CIOT da operação quando houver obrigatoriedade e MDF-e aplicável."] },
      { type: "heading", text: "Qual a diferença entre manifesto, CT-e e NF-e?" },
      { type: "paragraph", text: "A NF-e documenta operações com mercadorias. O CT-e registra a prestação do serviço de transporte. O MDF-e, conhecido como manifesto de carga, reúne documentos e informações da viagem. São documentos diferentes e complementares, e a necessidade de cada um depende da operação e da legislação aplicável." },
      { type: "heading", text: "E qual é o papel do CIOT?" },
      { type: "paragraph", text: "O CIOT identifica o registro da operação de transporte perante a ANTT. Ele não substitui o manifesto de carga, o CT-e ou a nota fiscal. Quando houver MDF-e aplicável, o CIOT deve ser informado e vinculado ao manifesto correspondente, conforme as regras vigentes." },
      { type: "heading", text: "Emita manifesto de carga e CT-e no EmitaGo" },
      { type: "paragraph", text: "O EmitaGo oferece emissão online e ilimitada de CT-e e MDF-e (manifesto de carga) durante o mês ativo do CNPJ. O sistema também disponibiliza recursos de CIOT e calculadora da ANTT. O plano principal custa R$ 60,00 por CNPJ ativo em cada mês de uso, com pagamento antecipado, emissão ilimitada no mês pago e sem fidelidade, sem fidelidade. Consulte a equipe para confirmar a disponibilidade dos recursos de CIOT para sua operação." },
      { type: "source", label: "Portal Nacional do MDF-e", href: "https://www.mdfe.fazenda.gov.br/" },
      { type: "source", label: "ANTT — Perguntas frequentes sobre CIOT", href: "https://www.gov.br/antt/pt-br/assuntos/cargas/ciot-para-todos-1/perguntas-frequentes" }
    ]
  },
  {
    slug: "como-emitir-manifesto-de-carga-online", category: "Transporte",
    title: "Como emitir manifesto de carga online: passo a passo do MDF-e",
    seoTitle: "Como emitir MDF-e online: passo a passo e erros que travam a viagem | EmitaGo",
    excerpt: "Prepare CT-e/NF-e, veículo, motorista, percurso e CIOT antes de transmitir o MDF-e. Emissão ilimitada no mês pago por R$ 60/CNPJ, suporte 7h–00h.",
    date: "18 Nov 2026", updatedAt: "18 Nov 2026", readMin: 8, image: "https://images.unsplash.com/photo-1616401784845-180882ba9ba8?auto=format&fit=crop&w=1200&q=80", imageWidth: 1200, imageHeight: 800, imageAlt: "Pessoa trabalhando com notebook e documentos em um escritório", author: "Equipe EmitaGo",
    content: [
      { type: "paragraph", text: "Para emitir manifesto de carga online, a transportadora utiliza o MDF-e (Manifesto Eletrônico de Documentos Fiscais), documento fiscal eletrônico que organiza informações da viagem e os documentos vinculados à carga." },
      { type: "heading", text: "Antes de começar a emissão do manifesto" },
      { type: "list", items: ["Confira se a empresa está habilitada para emitir MDF-e.", "Tenha certificado digital válido e compatível com o emissor.", "Separe CT-e ou NF-e que serão vinculados, conforme o tipo de operação.", "Confira cadastro de veículo, reboques e motorista.", "Defina percurso e informações da carga.", "Verifique o CIOT quando exigido e aplicável."] },
      { type: "heading", text: "Passo a passo para emitir manifesto de carga" },
      { type: "list", items: ["Acesse o emissor de MDF-e e selecione a operação correta.", "Informe os documentos fiscais que acompanharão a viagem.", "Preencha dados do veículo, condutor e percurso.", "Revise as informações e valide os campos obrigatórios.", "Assine digitalmente e transmita o MDF-e ao ambiente autorizador.", "Aguarde o retorno e confirme a autorização antes de iniciar a viagem.", "Disponibilize o DAMDFE conforme as exigências da operação."] },
      { type: "heading", text: "O que fazer se o manifesto for rejeitado?" },
      { type: "paragraph", text: "Leia o código e a mensagem de rejeição retornados pelo ambiente autorizador. Confira cadastro, documentos vinculados, veículo, percurso e campos obrigatórios. Corrija a causa identificada e transmita novamente. Não considere o manifesto autorizado apenas porque os dados foram enviados." },
      { type: "heading", text: "Preciso informar CIOT no manifesto de carga?" },
      { type: "paragraph", text: "Quando a operação estiver sujeita ao CIOT e houver MDF-e aplicável, o código deve ser informado e vinculado ao manifesto correspondente conforme a regulamentação. A responsabilidade pela geração varia conforme a contratação e o enquadramento dos transportadores." },
      { type: "heading", text: "Emissão ilimitada de manifesto de carga no EmitaGo" },
      { type: "paragraph", text: "No EmitaGo, a emissão de MDF-e (manifesto de carga) e CT-e é ilimitada durante o mês ativo do CNPJ. O plano principal custa R$ 60,00 por CNPJ ativo em cada mês de uso, com pagamento antecipado, emissão ilimitada no mês pago e sem fidelidade, sem fidelidade. O sistema também oferece calculadora da ANTT e recursos de CIOT, consulte a equipe para conhecer a disponibilidade conforme sua operação." },
      { type: "source", label: "Portal Nacional do MDF-e", href: "https://www.mdfe.fazenda.gov.br/" },
      { type: "source", label: "Manual de Orientação do Contribuinte — MDF-e (CONFAZ)", href: "https://www.confaz.fazenda.gov.br/legislacao/arquivo-manuais/manual_mdfe_v3-00.pdf" }
    ]
  },
  {
    slug: "manifesto-de-carga-encerramento-e-consulta", category: "Transporte",
    title: "Como encerrar manifesto de carga e consultar o MDF-e",
    excerpt: "Saiba quando encerrar o manifesto de carga, por que o evento é importante e como consultar a situação do MDF-e após a viagem.",
    date: "18 Nov 2026", updatedAt: "18 Nov 2026", readMin: 6, image: "https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=1200&q=80", imageWidth: 1200, imageHeight: 801, imageAlt: "Ônibus rodoviário em uma estrada", author: "Equipe EmitaGo",
    content: [
      { type: "paragraph", text: "O encerramento do manifesto de carga é o evento que informa ao ambiente fiscal que a viagem vinculada ao MDF-e foi concluída. Depois de finalizar a operação, a transportadora deve conferir os dados e registrar o evento de encerramento no momento e nas condições previstos pela legislação." },
      { type: "heading", text: "Por que encerrar o MDF-e?" },
      { type: "list", items: ["Atualiza a situação fiscal do manifesto após a conclusão da viagem.", "Mantém o histórico da operação coerente com o transporte realizado.", "Ajuda a evitar manifestos que permanecem abertos indevidamente.", "Permite organizar a documentação para auditoria e consulta."] },
      { type: "heading", text: "Como encerrar manifesto de carga" },
      { type: "list", items: ["Localize o MDF-e autorizado correspondente à viagem.", "Confira se a operação foi concluída e se os dados estão corretos.", "Acesse a função de encerramento no emissor.", "Informe os dados solicitados e transmita o evento.", "Aguarde a confirmação do ambiente autorizador.", "Consulte a situação atualizada do MDF-e e guarde o protocolo."] },
      { type: "heading", text: "Como consultar um manifesto de carga?" },
      { type: "paragraph", text: "A consulta deve ser feita pelos canais oficiais ou pelo sistema emissor, utilizando a chave de acesso e os dados de identificação disponíveis. Confira autorização, eventos e situação atual do documento." },
      { type: "heading", text: "Controle seus manifestos no EmitaGo" },
      { type: "paragraph", text: "O EmitaGo reúne emissão online de CT-e e MDF-e (manifesto de carga), com emissão ilimitada durante o mês ativo do CNPJ, além de recursos de CIOT e calculadora da ANTT. O plano principal é pré-pago, por R$ 60,00 por CNPJ ativo em cada mês de uso, com pagamento antecipado, emissão ilimitada no mês pago e sem fidelidade, sem fidelidade." },
      { type: "source", label: "Portal Nacional do MDF-e", href: "https://www.mdfe.fazenda.gov.br/" }
    ]
  },
  {
    slug: "emissor-de-manifesto-de-carga-para-transportadora", category: "Transporte",
    title: "Emissor de manifesto de carga para transportadora: como escolher",
    seoTitle: "Emissor de manifesto de carga: como escolher | EmitaGo",
    excerpt: "Compare os recursos importantes em um emissor de manifesto de carga: MDF-e, CT-e, CIOT, calculadora ANTT, autorização e controle de viagens.",
    date: "18 Nov 2026", updatedAt: "18 Nov 2026", readMin: 7, image: "https://images.unsplash.com/photo-1633409361618-c73427e4e206?auto=format&fit=crop&w=1200&q=80", imageWidth: 1200, imageHeight: 1200, imageAlt: "Caminhão em uma estrada ao entardecer", author: "Equipe EmitaGo",
    content: [
      { type: "paragraph", text: "Um emissor de manifesto de carga é o sistema utilizado pela transportadora para preencher, assinar, transmitir e acompanhar o MDF-e. Ao escolher uma plataforma, vale avaliar também como ela se conecta à rotina de CT-e, CIOT, veículos, motoristas e documentos da viagem." },
      { type: "heading", text: "O que avaliar em um emissor de MDF-e?" },
      { type: "list", items: ["Emissão e acompanhamento de MDF-e (manifesto de carga).", "Integração com CT-e e documentos fiscais relacionados.", "Cadastro e reutilização de dados de veículos e motoristas.", "Consulta de autorização e eventos, inclusive encerramento.", "Recursos de CIOT e clareza sobre as condições comerciais.", "Calculadora da ANTT para apoiar a conferência do piso mínimo de frete.", "Acesso online e organização dos documentos para a equipe."] },
      { type: "heading", text: "Por que integrar CT-e e manifesto de carga?" },
      { type: "paragraph", text: "O CT-e registra a prestação do serviço de transporte, enquanto o MDF-e organiza os documentos e informações da viagem. Quando os dois fluxos estão na mesma plataforma, a equipe pode reduzir retrabalho na preparação da documentação." },
      { type: "heading", text: "CIOT e calculadora ANTT também importam" },
      { type: "paragraph", text: "O CIOT é um registro regulatório da operação perante a ANTT e deve ser vinculado ao MDF-e quando aplicável. A calculadora da ANTT apoia a conferência do piso mínimo de frete, mas não substitui o registro do CIOT." },
      { type: "heading", text: "O EmitaGo oferece recursos de CIOT?" },
      { type: "paragraph", text: "O plano principal do EmitaGo custa R$ 60,00 por CNPJ ativo em cada mês de uso, com pagamento antecipado, emissão ilimitada no mês pago e sem fidelidade, com emissão ilimitada de CT-e e MDF-e durante o mês pago, sem fidelidade. A plataforma também oferece calculadora da ANTT e recursos relacionados ao CIOT. Consulte a equipe para confirmar a disponibilidade conforme sua operação." },
      { type: "source", label: "Portal Nacional do MDF-e", href: "https://www.mdfe.fazenda.gov.br/" },
      { type: "source", label: "ANTT — Perguntas frequentes sobre CIOT", href: "https://www.gov.br/antt/pt-br/assuntos/cargas/ciot-para-todos-1/perguntas-frequentes" }
    ]
  },

  {
    slug: "cte-os-modelo-67",
    category: "Transporte",
    title: "CT-e OS modelo 67: guia para transporte de passageiros e outros serviços",
    seoTitle: "CT-e OS modelo 67: quando emitir e como funciona | EmitaGo",
    excerpt: "Quando emitir CT-e OS modelo 67? Veja as hipóteses (fretamento de pessoas, valores e excesso de bagagem), a diferença para o CT-e 57 e o credenciamento.",
    date: "18 Nov 2026",
    readMin: 8,
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80",
    imageWidth: 1200,
    imageHeight: 802,
    imageAlt: "Ônibus rodoviário utilizado no transporte de passageiros",
    author: "Equipe EmitaGo",
    content: [
      { type: "paragraph", text: "O Conhecimento de Transporte Eletrônico para Outros Serviços (CT-e OS), modelo 67, é um documento fiscal eletrônico destinado a determinadas prestações de transporte que não são documentadas pelo CT-e de cargas modelo 57. Seu uso mais conhecido é no transporte fretado de pessoas, mas a legislação também prevê hipóteses específicas para transporte de valores e excesso de bagagem." },
      { type: "image", src: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80", alt: "Ônibus rodoviário utilizado em transporte de passageiros", caption: "O CT-e OS modelo 67 é utilizado, entre outras hipóteses previstas na legislação, no transporte de pessoas por fretamento." },
      { type: "heading", text: "O que é CT-e OS modelo 67?" },
      { type: "paragraph", text: "É o Conhecimento de Transporte Eletrônico para Outros Serviços, emitido e armazenado digitalmente. A validade fiscal depende da assinatura digital do emitente e da autorização de uso concedida pela administração tributária. O documento substitui a Nota Fiscal de Serviço de Transporte, modelo 7, nas situações previstas nas normas aplicáveis." },
      { type: "heading", text: "Quando o CT-e OS deve ser emitido?" },
      { type: "list", items: [
        "Transporte intermunicipal, interestadual ou internacional de pessoas realizado por agência de viagem ou transportador, em veículo próprio ou afretado, conforme as condições legais.",
        "Transporte de valores, para reunir as prestações realizadas para cada tomador dentro do período de apuração, conforme a regra aplicável.",
        "Transporte de passageiros, para englobar os documentos de excesso de bagagem emitidos durante o mês, nas condições previstas na legislação."
      ]},
      { type: "heading", text: "CT-e modelo 57 e CT-e OS modelo 67: qual a diferença?" },
      { type: "paragraph", text: "O CT-e modelo 57 documenta prestações de serviço de transporte de cargas. Já o CT-e OS modelo 67 documenta outros serviços de transporte previstos na legislação, como fretamento de pessoas, além das hipóteses específicas de transporte de valores e excesso de bagagem. Escolher o modelo correto depende da natureza real da prestação, não apenas do tipo de veículo utilizado." },
      { type: "image", src: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=1200&q=80", alt: "Veículo de transporte coletivo de passageiros", caption: "Identifique a natureza do serviço e o enquadramento fiscal antes de selecionar o documento." },
      { type: "heading", text: "O que conferir antes de emitir" },
      { type: "list", items: [
        "Verifique se a empresa está regularmente inscrita e credenciada para emitir CT-e OS na unidade federada competente.",
        "Confirme se a atividade, o CNAE e as autorizações do órgão regulador atendem à operação realizada.",
        "Revise os dados do emitente, tomador, percurso, modalidade e informações específicas do fretamento, quando aplicáveis.",
        "Utilize certificado digital válido e confira o leiaute técnico vigente.",
        "Transmita o documento e aguarde a autorização de uso antes de considerar a emissão concluída."
      ]},
      { type: "heading", text: "O que é DACTE OS?" },
      { type: "paragraph", text: "O DACTE OS é a representação auxiliar do CT-e OS. Ele contém informações que permitem identificar e consultar o documento eletrônico e, no transporte de pessoas por fretamento, deve acompanhar a prestação conforme as regras aplicáveis. O DACTE OS não substitui o XML autorizado: mantenha o documento eletrônico e os protocolos organizados." },
      { type: "heading", text: "Como funciona o credenciamento?" },
      { type: "paragraph", text: "O credenciamento e os documentos exigidos variam conforme a unidade federada e a atividade. No Rio Grande do Sul, por exemplo, a Receita Estadual informa que o transporte de pessoas por fretamento exige cadastro como transportador de pessoas perante o DAER, ANTT ou METROPLAN, conforme o caso, antes da liberação fiscal. Consulte sempre a SEFAZ e o órgão regulador competente no seu estado." },
      { type: "heading", text: "Como o EmitaGo pode ajudar" },
      { type: "paragraph", text: "O EmitaGo reúne recursos de emissão de documentos de transporte em uma plataforma online. Consulte a equipe para confirmar a disponibilidade do fluxo de CT-e OS para o enquadramento, estado e operação da sua empresa antes de iniciar a emissão." },
      { type: "heading", text: "Fontes oficiais para consulta" },
      { type: "source", label: "SEFAZ Paraná — Conhecimento de Transporte Eletrônico para Outros Serviços (CT-e OS)", href: "https://sped.fazenda.pr.gov.br/CTeOS/Pagina/Conhecimento-de-Transporte-Eletronico-para-Outros-Servicos-CT-e-OS" },
      { type: "source", label: "SEFAZ São Paulo — CT-e OS, hipóteses de utilização e credenciamento", href: "https://portal.fazenda.sp.gov.br/servicos/cte/Paginas/CT-e-OS.aspx" },
      { type: "source", label: "Receita Estadual do Rio Grande do Sul — credenciamento para CT-e ou CT-e OS", href: "https://atendimento.receita.rs.gov.br/carta-de-servicos/servicos?servico=1729" }
    ]
  },
  {
    slug: "como-emitir-cte-os-fretamento-passo-a-passo",
    category: "Transporte",
    title: "Como emitir CT-e OS: fretamento passo a passo",
    seoTitle: "Como emitir CT-e OS: fretamento passo a passo | EmitaGo",
    excerpt: "Vai fazer fretamento de passageiros, transporte de valores ou cobrar excesso de bagagem? Veja o passo a passo do CT-e OS modelo 67: TAF, tipo de fretamento, DACTE OS e o que conferir antes de transmitir.",
    date: "10 Dec 2026",
    updatedAt: "10 Dec 2026",
    readMin: 8,
    image: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=1200&q=80",
    imageWidth: 1200,
    imageHeight: 800,
    imageAlt: "Veículo de transporte coletivo de passageiros",
    author: "Equipe EmitaGo",
    content: [
      { type: "paragraph", text: "“Como emitir CT-e OS?” é a dúvida de quem faz fretamento de passageiros, transporte de valores ou cobra excesso de bagagem — e a resposta começa antes da tela de emissão: o CT-e OS modelo 67 só sai se a empresa estiver credenciada na SEFAZ e com os dados do fretamento em mãos. Neste passo a passo, você vê o que separar antes de emitir, como preencher cada campo do modelo 67 e o que conferir depois da transmissão — sem confundir com o CT-e de cargas, modelo 57. Se você ainda não conhece as hipóteses do documento, veja o guia sobre o [CT-e OS modelo 67](https://www.emitago.com.br/blog/cte-os-modelo-67)." },
      { type: "heading", text: "Antes de emitir: o que você precisa ter" },
      { type: "list", items: [
        "Credenciamento para emitir CT-e OS na SEFAZ do seu estado — as regras e os documentos exigidos variam por UF.",
        "Certificado digital A1 ou A3 válido, instalado no emissor.",
        "O Termo de Autorização de Fretamento (TAF), com 12 dígitos, ou o Número do Registro Estadual, com 25 dígitos — é obrigatório informar um dos dois.",
        "Tomador do serviço cadastrado, com CPF ou CNPJ e município.",
        "CFOP da operação e tributação validados com a contabilidade."
      ]},
      { type: "heading", text: "Passo a passo para emitir o CT-e OS de fretamento" },
      { type: "list", items: [
        "No emissor, abra um novo CT-e e selecione o modelo 67 (CT-e OS).",
        "Em Tipo do Serviço, escolha Transporte de Pessoas — no modelo 67 só existem três tipos: transporte de pessoas, transporte de valores e excesso de bagagem.",
        "Informe o tomador do serviço (quem contratou o fretamento) e os locais de início e término da prestação (UF e município).",
        "Preencha o CFOP conforme a operação, a forma de pagamento e o valor do serviço, com a tributação de ICMS aplicável.",
        "Na aba do CT-e OS, informe o TAF ou o Registro Estadual e o tipo de fretamento: eventual ou contínuo. No fretamento eventual, informe também a data e a hora da viagem.",
        "Descreva o serviço prestado em até 30 caracteres — é o limite do campo na SEFAZ — e informe a quantidade, por exemplo o número de passageiros.",
        "Confira todos os dados, assine com o certificado digital e transmita à SEFAZ.",
        "Aguarde o retorno e só considere a emissão concluída após a autorização (status 100). Depois, emita o DACTE OS para acompanhar a prestação."
      ]},
      { type: "image", src: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80", alt: "Ônibus rodoviário utilizado em transporte de passageiros", caption: "No fretamento, o CT-e OS documenta a prestação contratada — e o DACTE OS acompanha a viagem." },
      { type: "heading", text: "Fretamento eventual ou contínuo: qual informar?" },
      { type: "paragraph", text: "No fretamento eventual, cada viagem é uma contratação — por isso o CT-e OS pede a data e a hora da viagem. É o caso típico de excursão, evento ou traslado de um dia. No fretamento contínuo, o transporte se repete por contrato — transporte escolar, de funcionários ou de equipes — e o documento segue o contrato e o período combinado. Informar o tipo errado não é só um detalhe de cadastro: o campo alimenta a validação da SEFAZ e a fiscalização na estrada." },
      { type: "heading", text: "Transporte de valores e excesso de bagagem: quando um CT-e OS engloba vários serviços" },
      { type: "paragraph", text: "Nas outras duas hipóteses do modelo 67, a regra é diferente: em vez de um documento por prestação, o CT-e OS pode englobar as prestações de um período. No transporte de valores, a emissão pode ser quinzenal ou mensal, sempre dentro do mês da prestação — e a empresa deve manter o Extrato de Faturamento correspondente a cada CT-e OS à disposição do Fisco. No excesso de bagagem, um CT-e OS emitido no fim do período de apuração engloba os documentos de Excesso de Bagagem do período. As regras detalhadas variam por estado: confirme o período e o procedimento com a contabilidade antes de adotar o englobamento." },
      { type: "heading", text: "O que é o DACTE OS e quando ele acompanha a viagem" },
      { type: "paragraph", text: "O DACTE OS é o documento auxiliar do CT-e OS: ele resume o documento eletrônico e permite consultar e conferir a prestação. No transporte de pessoas por fretamento, ele deve acompanhar a prestação conforme as regras aplicáveis. Guarde o XML autorizado e o protocolo junto com o DACTE OS — o documento auxiliar não substitui o XML." },
      { type: "heading", text: "O CT-e OS voltou rejeitado ou precisa ser cancelado?" },
      { type: "paragraph", text: "Se a SEFAZ devolver o documento, leia o código e a mensagem de retorno antes de qualquer coisa: a causa costuma estar no cadastro, no CFOP, na tributação ou em um campo obrigatório do fretamento, como o TAF. Corrija a causa indicada e transmita novamente — não altere dados só para passar na validação. Se o serviço não foi prestado, o cancelamento pode ser feito em até 168 horas (7 dias) após a autorização. Depois desse prazo, ou com o serviço já prestado, o caminho é outro: converse com a contabilidade sobre a correção cabível." },
      { type: "heading", text: "Perguntas frequentes" },
      { type: "heading", text: "Fretamento de van para eventos precisa de CT-e OS?" },
      { type: "paragraph", text: "Sim. O fretamento de van ou ônibus para transporte intermunicipal ou interestadual de pessoas é uma prestação de transporte tributada pelo ICMS e exige CT-e OS modelo 67. Dentro de um mesmo município, a prestação costuma ser documentada pela NFS-e (ISS) — confirme o enquadramento com a contabilidade e a SEFAZ do seu estado." },
      { type: "heading", text: "Transporte regular de passageiros por linha usa CT-e OS?" },
      { type: "paragraph", text: "Não. O transporte regular de passageiros por linhas (rodoviário, ferroviário ou aquaviário) usa o Bilhete de Passagem Eletrônico (BP-e). O CT-e OS é para o fretamento e as demais hipóteses do modelo 67." },
      { type: "heading", text: "CT-e OS precisa de MDF-e junto?" },
      { type: "paragraph", text: "Não necessariamente. O MDF-e reúne os documentos da viagem quando a operação exige o manifesto. Confira se a sua operação precisa de MDF-e e, quando precisar, vincule o CT-e OS ao manifesto correspondente." },
      { type: "heading", text: "Emita CT-e OS no EmitaGo" },
      { type: "paragraph", text: "O EmitaGo emite CT-e OS modelo 67 online, junto com CT-e, MDF-e e os demais documentos de transporte — com emissão ilimitada no mês ativo do CNPJ. O plano custa R$ 60,00 por CNPJ ativo por mês, e R$ 40,00 por CNPJ acima de 5 CNPJs, sem fidelidade e com suporte humano das 07h às 00h. Conheça o [emissor de CT-e OS](https://www.emitago.com.br/solucoes/cte-os), veja os [planos](https://www.emitago.com.br/planos) e chame a equipe no WhatsApp pelo site para confirmar a disponibilidade do fluxo para o seu estado e a sua operação." },
      { type: "heading", text: "Fontes oficiais para consulta" },
      { type: "source", label: "SEFAZ Paraná — Conhecimento de Transporte Eletrônico para Outros Serviços (CT-e OS)", href: "https://sped.fazenda.pr.gov.br/CTeOS/Pagina/Conhecimento-de-Transporte-Eletronico-para-Outros-Servicos-CT-e-OS" },
      { type: "source", label: "SEFAZ São Paulo — CT-e OS, hipóteses de utilização e credenciamento", href: "https://portal.fazenda.sp.gov.br/servicos/cte/Paginas/CT-e-OS.aspx" },
      { type: "source", label: "Portal do CT-e — documentação e orientações", href: "https://www.cte.fazenda.gov.br/" }
    ]
  },
{
  "slug": "cte-subcontratacao-cbs-2027-o-que-muda",
  "category": "Transporte",
  "title": "Contra CT-e (CT-e de subcontratação) em 2027: CBS e crédito para transportadoras",
  "seoTitle": "Contra CT-e em 2027: quem emite para não perder crédito de CBS | EmitaGo",
  "excerpt": "Na subcontratação, o documento certo decide o crédito de CBS em 2027. Veja quem emite, o que conferir no CT-e e como preparar a transportadora.",
  "date": "27 Nov 2026",
  "updatedAt": "27 Nov 2026",
  "readMin": 8,
  image: cteTransporteImage,
  imageWidth: 1200,
  imageHeight: 800,
  imageAlt: "Caminhão de transporte rodoviário em uma estrada",
  "author": "Equipe EmitaGo",
  "content": [
    {
      "type": "paragraph",
      "text": "A partir de 2027, a CBS inicia uma nova etapa da Reforma Tributária do consumo. Para transportadoras que contratam outras empresas para executar fretes, surge uma dúvida prática: como documentar o serviço adquirido e reunir os documentos necessários para a análise de créditos tributários?"
    },
    {
      "type": "paragraph",
      "text": "O assunto é importante, mas é preciso separar a regra de crédito da regra estadual de emissão do CT-e. Não se deve afirmar que toda subcontratada, em qualquer estado, estará automaticamente obrigada a emitir um CT-e próprio apenas por causa da CBS."
    },
    {
      "type": "heading",
      "text": "O que é CT-e de subcontratação?"
    },
    {
      "type": "paragraph",
      "text": "Na subcontratação, a transportadora A assume perante o cliente o transporte integral e contrata a transportadora B para executar o percurso desde a origem. A empresa A continua responsável perante seu cliente; B realiza o serviço contratado por A."
    },
    {
      "type": "paragraph",
      "text": "O CT-e da transportadora principal documenta a prestação assumida perante o cliente. Quando a subcontratada emite CT-e próprio, ele documenta a prestação entre B e A, com os dados e referências exigidos pela legislação e pelo leiaute aplicável. No uso comercial, esse documento é frequentemente chamado de Contra CT-e; o termo técnico é CT-e de subcontratação. A obrigação ou dispensa de emissão depende da legislação estadual e da operação concreta."
    },
    {
      "type": "heading",
      "text": "Por que o documento pode ser importante para o crédito de CBS?"
    },
    {
      "type": "paragraph",
      "text": "O art. 47 da Lei Complementar nº 214/2025 prevê que o contribuinte sujeito ao regime regular poderá apropriar créditos de IBS e CBS nas aquisições, observadas as condições legais. A comprovação da operação por documento fiscal eletrônico idôneo é uma das exigências. Por isso, a contratante deve organizar os documentos que comprovam o serviço de transporte adquirido."
    },
    {
      "type": "paragraph",
      "text": "O crédito não é automático para toda empresa nem em qualquer operação. O regime tributário do adquirente, o enquadramento do serviço e o cumprimento das condições legais devem ser analisados pelo setor fiscal e pelo contador."
    },
    {
      "type": "heading",
      "text": "A subcontratada será obrigada a emitir CT-e em todos os estados?"
    },
    {
      "type": "paragraph",
      "text": "A regra de emissão ou dispensa deve ser conferida na legislação estadual e na situação concreta. No Rio Grande do Sul, a Receita Estadual informa que a subcontratada fica dispensada de emitir CT-e; se optar pela emissão, deve utilizar o tipo de serviço de subcontratação, informar a transportadora contratante como tomadora e referenciar o CT-e anterior conforme a orientação oficial."
    },
    {
      "type": "paragraph",
      "text": "Em outras UFs, consulte a SEFAZ competente. Também diferencie subcontratação total de redespacho, pois são operações distintas."
    },
    {
      "type": "heading",
      "text": "O que muda no CT-e com a NT 2026.004 v1.01?"
    },
    {
      "type": "paragraph",
      "text": "A Nota Técnica CT-e 2026.004 v1.01 cria o campo vPrestLiq para informar o valor líquido da prestação sem tributos e ajusta o total do documento. A partir de 2027, vTotDFe soma vTPrest aos valores de IBS e CBS. A versão 1.01 retirou a orientação anterior de incluir IBS e CBS em vTPrest. A implantação em produção está prevista para 14 de dezembro de 2026."
    },
    {
      "type": "heading",
      "text": "Como se preparar"
    },
    {
      "type": "list",
      "items": [
        "Mapeie os fretes executados por subcontratadas e os estados de início das prestações.",
        "Confirme com a contabilidade se a subcontratada deve ou pode emitir CT-e.",
        "Combine o envio do XML autorizado e a referência correta ao CT-e da contratante.",
        "Revise regime tributário e classificação fiscal com o contador.",
        "Atualize o sistema emissor e teste o leiaute técnico vigente."
      ]
    },
    {
      "type": "heading",
      "text": "Contra CT-e: emissão do CT-e de subcontratação com EmitaGo"
    },
    {
      "type": "paragraph",
      "text": "O EmitaGo oferece emissão online de CT-e, incluindo CT-e de subcontratação — conheça o [emissor de CT-e](https://www.emitago.com.br/solucoes/cte). A plataforma ajuda a organizar a rotina fiscal de transporte; o enquadramento tributário e a obrigação de emissão devem ser confirmados conforme a operação e a legislação aplicável."
    },
    {
      "type": "heading",
      "text": "Fontes oficiais"
    },
    {
      "type": "source",
      "label": "Lei Complementar nº 214/2025 — art. 47",
      "href": "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm"
    },
    {
      "type": "source",
      "label": "Receita Estadual do RS — CT-e na subcontratação",
      "href": "https://atendimento.receita.rs.gov.br/como-emitir-ct-e-no-caso-de-subcontratacao"
    },
    {
      "type": "source",
      "label": "Portal Nacional do CT-e — Nota Técnica 2026.004 v1.01",
      "href": "https://www.cte.fazenda.gov.br/portal/exibirArquivo.aspx?conteudo=urai6j7wfLM%3D"
    },
    {
      "type": "source",
      "label": "Portal Nacional do CT-e — cronograma de implantação",
      "href": "https://www.cte.fazenda.gov.br/portal/informe.aspx?informe=183"
    }
  ]
},
{
  "slug": "subcontratada-ct-e-cbs-credito-2027",
  "category": "Transporte",
  "title": "Subcontratada precisa emitir CT-e em 2027 para a contratante aproveitar crédito de CBS?",
  "seoTitle": "Subcontratada e o crédito de CBS no CT-e | EmitaGo",
  "excerpt": "Veja por que a documentação fiscal da subcontratação importa na apuração de créditos e quais condições precisam ser observadas em 2027.",
  "date": "27 Nov 2026",
  "updatedAt": "27 Nov 2026",
  "readMin": 7,
  image: cteTransporteImage,
  imageWidth: 1200,
  imageHeight: 800,
  imageAlt: "Caminhão de transporte rodoviário em uma estrada",
  "author": "Equipe EmitaGo",
  "content": [
    {
      "type": "paragraph",
      "text": "Uma dúvida frequente é se, a partir de 1º de janeiro de 2027, toda transportadora subcontratada terá que emitir CT-e para que a contratante aproveite crédito de CBS. A resposta exige separar a regra de crédito tributário da regra estadual de emissão do conhecimento de transporte."
    },
    {
      "type": "heading",
      "text": "O que diz a lei sobre crédito de CBS?"
    },
    {
      "type": "paragraph",
      "text": "O art. 47 da Lei Complementar nº 214/2025 prevê crédito de IBS e CBS para contribuintes sujeitos ao regime regular, conforme as condições legais. A apropriação depende da comprovação da operação por documento fiscal eletrônico idôneo e de outras condições previstas na lei."
    },
    {
      "type": "paragraph",
      "text": "Isso torna essencial que a contratante tenha documentação adequada para comprovar o serviço adquirido. Mas um CT-e, isoladamente, não garante o crédito nem torna todas as empresas sujeitas ao mesmo tratamento."
    },
    {
      "type": "heading",
      "text": "Qual é o papel do CT-e da subcontratada?"
    },
    {
      "type": "paragraph",
      "text": "Quando emitido, o CT-e da subcontratada documenta a prestação que ela realizou para a transportadora contratante. Pode ser relevante para registrar a aquisição, reconciliar o valor pago e fornecer ao setor fiscal o documento necessário para analisar a operação."
    },
    {
      "type": "paragraph",
      "text": "A contratante deve receber e guardar o XML autorizado, verificar sua validade e conferir os dados com o contrato, o pagamento e o CT-e da prestação principal."
    },
    {
      "type": "heading",
      "text": "A regra é igual em todo o Brasil?"
    },
    {
      "type": "paragraph",
      "text": "Não presuma que sim. Os procedimentos de emissão e dispensa dependem da legislação estadual e da operação. No RS, a Receita Estadual informa que a subcontratada fica dispensada de emitir CT-e, mas pode optar pela emissão, observando o tipo de serviço, a tomadora e a referência ao documento anterior."
    },
    {
      "type": "paragraph",
      "text": "A empresa deve confirmar com seu contador e com a SEFAZ competente como conciliar a documentação necessária à análise de crédito com a regra estadual de emissão."
    },
    {
      "type": "heading",
      "text": "E quando o prestador é TAC?"
    },
    {
      "type": "paragraph",
      "text": "A NT CT-e 2026.004 v1.01 prevê evento de apropriação de crédito presumido pelo tomador do serviço prestado por Transportador Autônomo de Cargas (TAC). Esse procedimento é específico e não deve ser confundido com uma obrigação geral de todas as transportadoras subcontratadas."
    },
    {
      "type": "heading",
      "text": "Checklist para contratante e subcontratada"
    },
    {
      "type": "list",
      "items": [
        "Identifique o regime tributário de ambas as empresas.",
        "Confirme se a subcontratada deve emitir CT-e ou se há dispensa estadual.",
        "Se emitir, valide o tipo de serviço e a referência ao CT-e da contratante.",
        "Defina quem recebe, confere e arquiva o XML autorizado.",
        "Analise com o contador as condições de crédito aplicáveis."
      ]
    },
    {
      "type": "heading",
      "text": "Conclusão"
    },
    {
      "type": "paragraph",
      "text": "A CBS aumenta a importância da organização documental na cadeia de transporte. A contratante deve solicitar e guardar os documentos necessários à comprovação da aquisição, mas a obrigação de emissão do CT-e da subcontratada deve ser verificada por estado e operação — não presumida como universal. Para organizar a emissão, conheça o [emissor de CT-e](https://www.emitago.com.br/solucoes/cte) do EmitaGo."
    },
    {
      "type": "heading",
      "text": "Fontes oficiais"
    },
    {
      "type": "source",
      "label": "Lei Complementar nº 214/2025 — art. 47",
      "href": "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm"
    },
    {
      "type": "source",
      "label": "Receita Estadual do RS — procedimento na subcontratação",
      "href": "https://atendimento.receita.rs.gov.br/como-emitir-ct-e-no-caso-de-subcontratacao"
    },
    {
      "type": "source",
      "label": "Portal Nacional do CT-e — NT 2026.004 v1.01",
      "href": "https://www.cte.fazenda.gov.br/portal/exibirArquivo.aspx?conteudo=urai6j7wfLM%3D"
    }
  ]
},
{
  "slug": "como-emitir-cte-subcontratacao-transportadora-2027",
  "category": "Transporte",
  "title": "Como emitir CT-e de subcontratação: dados e cuidados para 2027",
  "seoTitle": "Como emitir CT-e de subcontratação | EmitaGo",
  "excerpt": "Passo a passo para transportadoras subcontratadas que precisam emitir CT-e, informar a contratante e referenciar o documento anterior.",
  "date": "27 Nov 2026",
  "updatedAt": "27 Nov 2026",
  "readMin": 7,
  image: cteTransporteImage,
  imageWidth: 1200,
  imageHeight: 800,
  imageAlt: "Caminhão de transporte rodoviário em uma estrada",
  "author": "Equipe EmitaGo",
  "content": [
    {
      "type": "paragraph",
      "text": "O CT-e de subcontratação documenta a prestação de transporte executada por uma empresa contratada por outra. Antes de emitir, confirme se a operação é subcontratação total, redespacho ou prestação independente, pois cada situação pode exigir um tipo de serviço diferente."
    },
      { type: "heading", text: "Exemplo prático (revisão editorial EmitaGo)" },
      { type: "list", items: ["Transportadora contratou outra para o trecho: quem emite o CT-e de subcontratação é a subcontratada, referenciando o CT-e original.", "Confira na fonte oficial citada nesta matéria antes de decidir: prazo e regra mudam por estado, município e regime.", "Guarde XML, protocolo e comprovante: é o que prova a operação em fiscalização."] },
    {
      "type": "heading",
      "text": "1. Confirme a relação contratual"
    },
    {
      "type": "paragraph",
      "text": "Na subcontratação, a transportadora principal assume perante o cliente o transporte integral e contrata outra empresa para executar o percurso desde a origem. Guarde contrato, pedido de frete ou registro que demonstre quem contratou e quem é responsável pelo pagamento."
    },
    {
      "type": "heading",
      "text": "2. Confira se a emissão é obrigatória ou facultativa"
    },
    {
      "type": "paragraph",
      "text": "A regra depende da legislação aplicável. No RS, a Receita Estadual informa que a subcontratada fica dispensada de emitir CT-e, mas pode optar pela emissão. Em outras UFs, consulte a SEFAZ local antes de definir o procedimento."
    },
    {
      "type": "heading",
      "text": "3. Selecione o tipo de serviço correto"
    },
    {
      "type": "paragraph",
      "text": "Quando a subcontratada emitir CT-e de subcontratação, a orientação do RS indica CT-e modelo 57 com tpServ=1 (Subcontratação). Não confunda com tpServ=2 (Redespacho) ou tpServ=3 (Redespacho Intermediário). Siga o leiaute vigente e a regra estadual."
    },
    {
      "type": "heading",
      "text": "4. Informe a contratante e o documento anterior"
    },
    {
      "type": "list",
      "items": [
        "Informe como tomadora a transportadora que contratou a subcontratada, conforme contrato e regra aplicável.",
        "Referencie no grupo docAnt o CT-e da transportadora contratante, quando exigido.",
        "Confira a chave de acesso e os participantes antes de transmitir.",
        "Valide CFOP e tratamento tributário com a contabilidade; não copie automaticamente o procedimento de outra UF."
      ]
    },
    {
      "type": "heading",
      "text": "5. Revise os campos de IBS e CBS"
    },
    {
      "type": "paragraph",
      "text": "A NT CT-e 2026.004 v1.01 atualiza campos e validações. vPrestLiq informa o valor líquido da prestação sem tributos. A partir de 2027, vTotDFe soma vTPrest aos valores de IBS e CBS. Use a versão técnica atual e os parâmetros fiscais definidos com o contador."
    },
    {
      "type": "heading",
      "text": "6. Transmita, valide e entregue o XML"
    },
    {
      "type": "list",
      "items": [
        "Assine com o certificado digital adequado.",
        "Transmita à SEFAZ e aguarde a autorização.",
        "Corrija rejeições conforme a regra retornada.",
        "Depois da autorização, entregue o XML à contratante e mantenha o arquivo guardado."
      ]
    },
    {
      "type": "heading",
      "text": "Erros que podem atrasar a emissão"
    },
    {
      "type": "list",
      "items": [
        "Confundir subcontratação com redespacho.",
        "Informar tomador incorreto.",
        "Deixar passar muito tempo e perder a janela técnica de referência do CT-e anterior.",
        "Preencher IBS/CBS sem validar o enquadramento.",
        "Enviar somente DACTE quando a contratante precisa do XML autorizado."
      ]
    },
    {
      "type": "heading",
      "text": "Emita CT-e de subcontratação com EmitaGo"
    },
    {
      "type": "paragraph",
      "text": "O EmitaGo oferece emissão online de CT-e, incluindo operações de subcontratação — veja o [emissor de CT-e](https://www.emitago.com.br/solucoes/cte). A plataforma ajuda a organizar os dados e a rotina de emissão; confirme com seu contador o enquadramento fiscal e a regra estadual aplicável."
    },
    {
      "type": "heading",
      "text": "Fontes oficiais"
    },
    {
      "type": "source",
      "label": "Receita Estadual do RS — como emitir CT-e na subcontratação",
      "href": "https://atendimento.receita.rs.gov.br/como-emitir-ct-e-no-caso-de-subcontratacao"
    },
    {
      "type": "source",
      "label": "Portal Nacional do CT-e — NT 2026.004 v1.01",
      "href": "https://www.cte.fazenda.gov.br/portal/exibirArquivo.aspx?conteudo=urai6j7wfLM%3D"
    },
    {
      "type": "source",
      "label": "Portal Nacional do CT-e — perguntas frequentes",
      "href": "https://www.cte.fazenda.gov.br/portal/perguntasFrequentes.aspx"
    }
  ]
},
{
  "slug": "ibs-cbs-ct-e-subcontratacao-valor-liquido-2027",
  "category": "Transporte",
  "title": "CBS no CT-e de subcontratação: valor do frete, documento e crédito em 2027",
  "seoTitle": "CBS no CT-e de subcontratação: frete e crédito | EmitaGo",
  "excerpt": "Entenda o valor líquido da prestação, o total do CT-e com IBS e CBS e como comparar valores entre a transportadora contratante e a subcontratada.",
  "date": "27 Nov 2026",
  "updatedAt": "27 Nov 2026",
  "readMin": 7,
  image: cteTransporteImage,
  imageWidth: 1200,
  imageHeight: 800,
  imageAlt: "Caminhão de transporte rodoviário em uma estrada",
  "author": "Equipe EmitaGo",
  "content": [
    {
      "type": "paragraph",
      "text": "A Reforma Tributária muda a forma de apresentar e conferir valores nos documentos fiscais de transporte. Na subcontratação, é importante separar o preço do serviço, os tributos e o valor total do documento para que as empresas não comparem números com significados diferentes."
    },
    {
      "type": "heading",
      "text": "O que a NT CT-e 2026.004 v1.01 atualiza?"
    },
    {
      "type": "paragraph",
      "text": "A versão 1.01 cria o campo vPrestLiq, que representa o valor líquido total da prestação sem tributos. O campo é opcional. A nota também ajusta a regra do total geral do documento fiscal eletrônico."
    },
    {
      "type": "heading",
      "text": "Como será calculado o total do documento em 2027?"
    },
    {
      "type": "paragraph",
      "text": "Segundo a NT 2026.004 v1.01, a partir de 2027 vTotDFe deve corresponder ao valor da prestação informado em vTPrest somado aos totais de IBS e CBS. A versão 1.01 retirou a orientação anterior de incluir IBS e CBS na composição de vTPrest. Não use exemplos de versões anteriores sem conferir a atualização."
    },
    {
      "type": "heading",
      "text": "Por que o valor líquido ajuda na subcontratação?"
    },
    {
      "type": "paragraph",
      "text": "A transportadora principal pode comparar o valor cobrado do cliente com o valor pago à subcontratada para analisar custo e margem. Com os campos de tributos e valor líquido, a comparação deve evitar misturar o preço do serviço com o total do documento. Como vPrestLiq é opcional, confirme sua disponibilidade no sistema e combine o preenchimento com os parceiros."
    },
    {
      "type": "heading",
      "text": "Documento fiscal e crédito de CBS"
    },
    {
      "type": "paragraph",
      "text": "O art. 47 da LC 214/2025 condiciona o crédito de IBS e CBS, para contribuintes do regime regular, às condições legais e à comprovação por documento fiscal eletrônico idôneo. O CT-e é importante para documentar o serviço, mas o crédito deve ser analisado conforme o regime da contratante e o tratamento da operação."
    },
    {
      "type": "heading",
      "text": "Atenção ao TAC"
    },
    {
      "type": "paragraph",
      "text": "A NT também prevê evento de apropriação de crédito presumido pelo tomador do serviço prestado por TAC. Esse mecanismo específico deve ser analisado separadamente da emissão de CT-e entre duas transportadoras."
    },
    {
      "type": "heading",
      "text": "Checklist para revisar o sistema"
    },
    {
      "type": "list",
      "items": [
        "Confirme que o sistema utiliza a NT CT-e 2026.004 v1.01.",
        "Revise vTPrest e vTotDFe conforme a versão vigente.",
        "Confira o campo vPrestLiq e se o sistema permite informá-lo.",
        "Valide grupos IBS/CBS, cClassTrib e alíquotas com a contabilidade.",
        "Teste em homologação e confira o XML autorizado."
      ]
    },
    {
      "type": "heading",
      "text": "Prazo de implantação"
    },
    {
      "type": "paragraph",
      "text": "O Portal Nacional do CT-e informou a implantação em produção da NT 2026.004 v1.01 para 14 de dezembro de 2026. Acompanhe os avisos oficiais, pois cronogramas técnicos podem ser atualizados."
    },
    {
      "type": "heading",
      "text": "Fontes oficiais"
    },
    {
      "type": "source",
      "label": "Portal Nacional do CT-e — Nota Técnica 2026.004 v1.01",
      "href": "https://www.cte.fazenda.gov.br/portal/exibirArquivo.aspx?conteudo=urai6j7wfLM%3D"
    },
    {
      "type": "source",
      "label": "Lei Complementar nº 214/2025 — art. 47",
      "href": "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm"
    },
    {
      "type": "source",
      "label": "Portal Nacional do CT-e — cronograma",
      "href": "https://www.cte.fazenda.gov.br/portal/informe.aspx?informe=183"
    }
  ]
},
{
  "slug": "checklist-transportadora-subcontratacao-cbs-2027",
  "category": "Transporte",
  "title": "Checklist 2027: como transportadoras devem se preparar para CT-e de subcontratação e CBS",
  "seoTitle": "Checklist 2027: CT-e de subcontratação e CBS | EmitaGo",
  "excerpt": "Organize contratos, emissão de CT-e, recebimento de XML e conferência de crédito para a nova etapa tributária de 2027.",
  "date": "27 Nov 2026",
  "updatedAt": "27 Nov 2026",
  "readMin": 6,
  image: cteTransporteImage,
  imageWidth: 1200,
  imageHeight: 800,
  imageAlt: "Caminhão de transporte rodoviário em uma estrada",
  "author": "Equipe EmitaGo",
  "content": [
    {
      "type": "paragraph",
      "text": "A entrada da CBS em 2027 exige que transportadoras revisem contratação de fretes, emissão de CT-e e guarda de documentos. Na subcontratação, a preparação deve envolver a empresa contratante e quem executa o transporte."
    },
    {
      "type": "heading",
      "text": "1. Mapeie a cadeia de transporte"
    },
    {
      "type": "list",
      "items": [
        "Liste os clientes e os fretes contratados.",
        "Identifique as prestações executadas por subcontratadas e os estados de início.",
        "Separe subcontratação total, redespacho e prestação independente.",
        "Registre quem é responsável pelo pagamento em cada contrato."
      ]
    },
    {
      "type": "heading",
      "text": "2. Revise a regra de emissão de CT-e"
    },
    {
      "type": "paragraph",
      "text": "Confirme, estado por estado, se a subcontratada está dispensada ou deve emitir CT-e e quais dados precisa informar. No RS, a Receita Estadual orienta que a subcontratada pode optar por emitir CT-e de subcontratação, informando a contratante como tomadora e referenciando o CT-e anterior. Não aplique automaticamente essa regra a outras UFs."
    },
    {
      "type": "heading",
      "text": "3. Padronize a entrega do XML"
    },
    {
      "type": "list",
      "items": [
        "Defina quando a subcontratada enviará o XML autorizado.",
        "Confira a chave do CT-e anterior quando a referência for necessária.",
        "Verifique validade e autorização e compare com contrato e pagamento.",
        "Armazene o XML pelo prazo fiscal aplicável."
      ]
    },
    {
      "type": "heading",
      "text": "4. Prepare a análise de crédito de CBS"
    },
    {
      "type": "paragraph",
      "text": "O crédito depende das condições legais e do regime tributário do adquirente. O setor fiscal deve identificar quais aquisições podem gerar crédito e quais documentos comprovam a operação. Não trate a emissão de CT-e como garantia automática de crédito."
    },
    {
      "type": "heading",
      "text": "5. Atualize o emissor e teste o leiaute"
    },
    {
      "type": "paragraph",
      "text": "A NT CT-e 2026.004 v1.01 inclui vPrestLiq, ajusta o total do documento e atualiza regras técnicas relacionadas ao IBS e à CBS. A implantação em produção está prevista para 14 de dezembro de 2026. Teste em homologação antes de iniciar a emissão com as novas regras."
    },
    {
      "type": "heading",
      "text": "6. Alinhe equipe e parceiros"
    },
    {
      "type": "list",
      "items": [
        "Oriente o financeiro sobre valor líquido e total do documento.",
        "Treine o fiscal para conferir XML e classificação tributária.",
        "Atualize contratos e procedimentos com apoio jurídico e contábil.",
        "Defina um canal para tratar rejeições e correções antes do fechamento do frete."
      ]
    },
    {
      "type": "heading",
      "text": "7. Use um sistema preparado para transporte"
    },
    {
      "type": "paragraph",
      "text": "O EmitaGo oferece emissão online de CT-e, CT-e OS e MDF-e, incluindo CT-e de subcontratação. Conheça a solução para organizar a rotina fiscal e confirme com a equipe os recursos disponíveis para seu fluxo."
    },
    {
      "type": "heading",
      "text": "Resumo"
    },
    {
      "type": "paragraph",
      "text": "Não espere a virada do ano para descobrir que o XML não chega, que a referência ao CT-e anterior está incorreta ou que o sistema precisa de atualização. Mapeie a operação, confirme a regra estadual, alinhe a documentação e teste o leiaute oficial."
    },
    {
      "type": "heading",
      "text": "Fontes oficiais"
    },
    {
      "type": "source",
      "label": "Receita Estadual do RS — subcontratação e emissão de CT-e",
      "href": "https://atendimento.receita.rs.gov.br/como-emitir-ct-e-no-caso-de-subcontratacao"
    },
    {
      "type": "source",
      "label": "Portal Nacional do CT-e — NT 2026.004 v1.01",
      "href": "https://www.cte.fazenda.gov.br/portal/exibirArquivo.aspx?conteudo=urai6j7wfLM%3D"
    },
    {
      "type": "source",
      "label": "Lei Complementar nº 214/2025",
      "href": "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm"
    }
  ]
}
];
