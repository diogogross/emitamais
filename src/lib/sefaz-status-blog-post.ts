import type { BlogPost } from "./blog-posts";

export const sefazStatusBlogPosts: BlogPost[] = [
  {
    slug: "sefaz-fora-do-ar-o-que-fazer",
    category: "Notas Fiscais",
    title: "SEFAZ fora do ar hoje? Nota travada: não duplique, confira antes",
    seoTitle: "SEFAZ fora do ar hoje? Nota travada, não duplique | EmitaGo",
    excerpt: "Nota travada e cliente esperando? Antes de retransmitir e duplicar a NF-e, confira se a SEFAZ caiu mesmo: status oficial, contingência e passo a passo p/ NF-e, NFC-e e NFS-e.",
    date: "30 Nov 2026",
    updatedAt: "24 Dec 2026",
    readMin: 8,
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
    imageWidth: 1200,
    imageHeight: 800,
    imageAlt: "Placa de circuito eletrônico em close",
    author: "Equipe EmitaGo",
    content: [
      {
        type: "paragraph",
        text: "Quando uma nota fiscal não transmite, aparece uma mensagem de erro ou o sistema fica aguardando resposta, é comum pensar que a SEFAZ está fora do ar. Mas nem toda falha de emissão significa uma indisponibilidade do órgão autorizador. O problema também pode estar na internet, no certificado digital, nos dados fiscais, no próprio emissor ou em um serviço específico. Se a sua emissão trava toda semana, veja os [planos do EmitaGo](https://www.emitago.com.br/planos): NF-e, NFC-e e NFS-e ilimitadas por R$ 60,00/CNPJ/mês, suporte humano das 07h às 00h."
      },
      { type: "heading", text: "Exemplo prático (revisão editorial EmitaGo)" },
      { type: "list", items: ["SEFAZ instável às 10h: confira status, aguarde autorização da nota já enviada e só reemita se não houver protocolo — duplicar gera nota em dobro.", "Confira na fonte oficial citada nesta matéria antes de decidir: prazo e regra mudam por estado, município e regime.", "Guarde XML, protocolo e comprovante: é o que prova a operação em fiscalização."] },
      {
        type: "paragraph",
        text: "Antes de tentar transmitir várias vezes, vale identificar a origem da falha. Isso evita retrabalho e reduz o risco de repetir uma solicitação que já foi recebida pelo ambiente autorizador. Neste guia, veja onde consultar a disponibilidade oficial e quais cuidados tomar quando não consegue emitir NF-e, NFC-e ou CT-e."
      },
      {
        type: "heading",
        text: "Instabilidade de hoje (09/12/2026): Emissor Nacional da NFS-e"
      },
      {
        type: "paragraph",
        text: "Em 09/12/2026, o Emissor Nacional da NFS-e apresenta instabilidade geral: a pergunta sobre incidência do ISSQN ('Sim/Não') não pode ser selecionada e o campo de descrição do serviço fica travado, o que bloqueia a emissão de NFS-e por MEI. Foram registrados mais de 2 mil relatos de problema no dia, e a falha parece estar relacionada a uma correção aplicada ao portal em 08/12/2026. Enquanto a situação não normaliza, evite insistir na emissão completa: confira o status da tentativa antes de reenviar e acompanhe os canais oficiais."
      },
      {
        type: "heading",
        text: "Como saber se a SEFAZ está fora do ar?"
      },
      {
        type: "paragraph",
        text: "O primeiro passo é consultar o painel oficial de disponibilidade do documento fiscal que você está tentando emitir. A disponibilidade pode variar por estado, autorizador e serviço: a autorização, a consulta de protocolo e o registro de eventos, por exemplo, não são necessariamente o mesmo serviço."
      },
      {
        type: "list",
        items: [
          "NF-e: consulte o painel de disponibilidade do Portal Nacional da NF-e e localize o autorizador utilizado pela sua UF.",
          "CT-e e CT-e OS: consulte o painel próprio do Portal Nacional do CT-e, verificando o autorizador e o serviço de recepção correspondente.",
          "NFC-e: verifique a disponibilidade do autorizador estadual e as orientações específicas para NFC-e da sua UF.",
          "NFS-e: consulte o Portal Nacional da NFS-e e as informações da prefeitura. O ambiente e os serviços disponíveis dependem da implementação adotada pelo município."
        ]
      },
      {
        type: "paragraph",
        text: "Os painéis oficiais fazem verificações periódicas. Por isso, use o resultado como referência do serviço e do momento consultado, não como garantia de que toda a estrutura fiscal está funcionando ou indisponível. Se possível, confira novamente após alguns minutos e compare com a mensagem retornada pelo seu emissor."
      },
      {
        type: "heading",
        text: "Onde consultar a disponibilidade dos serviços fiscais"
      },
      {
        type: "paragraph",
        text: "Para NF-e, o Portal Nacional apresenta uma visão dos serviços por autorizador e informa a última verificação. Para CT-e, existe um painel próprio, também organizado por autorizador e serviço. Esses são os melhores pontos de partida para investigar uma falha de autorização de documentos de mercadorias e transporte."
      },
      {
        type: "paragraph",
        text: "Na NFS-e, a consulta exige atenção adicional. Cada prefeitura pode aderir e habilitar produtos diferentes do padrão nacional, ou manter integração com seu ambiente municipal. Consulte o portal nacional, a área de serviços da prefeitura e a orientação do seu município antes de concluir que a NFS-e nacional ou municipal está indisponível."
      },
      {
        type: "heading",
        text: "A SEFAZ está funcionando, mas a nota não transmite. O que pode ser?"
      },
      {
        type: "list",
        items: [
          "Conexão com a internet: teste outros sites e, se possível, outra rede confiável.",
          "Certificado digital: confira validade, instalação, seleção do certificado e acesso à chave privada.",
          "Cadastro ou configuração fiscal: revise CNPJ, inscrição estadual, ambiente, série, numeração e parâmetros da operação.",
          "Rejeição da SEFAZ: leia o código e a mensagem. Rejeição por dados incorretos não é a mesma coisa que indisponibilidade do serviço.",
          "Instabilidade do emissor: se o painel oficial estiver normal, mas apenas um sistema apresentar falha, procure o suporte do fornecedor e informe horário, documento e mensagem exibida."
        ]
      },
      {
        type: "heading",
        text: "O que fazer quando não consigo emitir nota fiscal"
      },
      {
        type: "list",
        items: [
          "Anote o horário da tentativa, o tipo de documento, a UF ou município e a mensagem completa do erro.",
          "Consulte o painel oficial correspondente ao documento e confirme qual autorizador atende sua operação.",
          "Verifique a conexão, o certificado digital e os dados da empresa e da operação.",
          "Se houve timeout ou falta de resposta, consulte a situação do documento ou do recibo antes de transmitir novamente.",
          "Se a falha persistir, abra um chamado com o suporte do emissor e envie as informações técnicas necessárias, sem compartilhar senha ou chave privada do certificado."
        ]
      },
      {
        type: "paragraph",
        text: "Uma mensagem de tempo esgotado não prova, sozinha, que a solicitação foi rejeitada ou que não chegou ao autorizador. Em fluxos assíncronos, a transmissão pode ter sido recebida e o resultado ainda depender de consulta posterior. Verifique o recibo, protocolo ou situação antes de repetir a operação."
      },
      {
        type: "heading",
        text: "Cuidado para não transmitir a mesma nota várias vezes"
      },
      {
        type: "paragraph",
        text: "Quando o sistema não recebe uma resposta, evite clicar repetidamente em transmitir ou criar outra nota com os mesmos dados sem antes conferir a situação da primeira tentativa. A solicitação pode ter sido processada mesmo que a resposta não tenha chegado ao seu computador. Consulte o status pelo recurso oficial ou pelo próprio emissor e siga a orientação do suporte."
      },
      {
        type: "paragraph",
        text: "Também é importante diferenciar uma rejeição de uma nota autorizada. Uma rejeição significa que aquela solicitação não recebeu autorização de uso. Já um documento autorizado exige tratamento próprio, conforme o caso, e não deve ser simplesmente recriado para contornar uma mensagem de erro."
      },
      {
        type: "heading",
        text: "Posso emitir nota fiscal em contingência?"
      },
      {
        type: "paragraph",
        text: "Alguns documentos fiscais possuem modalidades de contingência previstas em suas regras técnicas. Elas não são uma autorização genérica para continuar emitindo diante de qualquer erro. A modalidade disponível, os requisitos, a indicação no documento e os prazos para transmissão posterior dependem do modelo fiscal, da situação e da legislação aplicável."
      },
      {
        type: "paragraph",
        text: "Use contingência somente quando ela estiver prevista para a sua operação, disponível no sistema emissor e orientada pelo órgão competente. Em caso de dúvida, consulte a contabilidade e o suporte técnico. Não altere o modo de emissão nem informe que uma nota foi autorizada sem ter o retorno exigido."
      },
      {
        type: "heading",
        text: "A indisponibilidade da SEFAZ afeta todos os documentos fiscais?"
      },
      {
        type: "paragraph",
        text: "Não necessariamente. NF-e, NFC-e e CT-e podem utilizar autorizadores e serviços diferentes. Uma falha em um serviço ou ambiente não significa que todos os documentos fiscais estejam indisponíveis. A NFS-e, por sua vez, pode depender do ambiente nacional, da prefeitura ou da integração municipal utilizada."
      },
      {
        type: "paragraph",
        text: "Por isso, a consulta deve ser feita pelo documento e pelo ambiente corretos. Evite concluir que toda a emissão fiscal parou com base em uma única mensagem ou em um painel que não corresponde à sua operação."
      },
      {
        type: "heading",
        text: "Como reduzir o impacto de falhas na rotina fiscal"
      },
      {
        type: "list",
        items: [
          "Mantenha o certificado digital válido e monitore a data de vencimento.",
          "Revise cadastros de clientes, produtos, serviços e parâmetros fiscais antes dos horários de maior movimento.",
          "Tenha um procedimento interno para registrar erros, recibos e protocolos.",
          "Defina quem deve acionar o suporte e quem valida os procedimentos fiscais com a contabilidade.",
          "Mantenha os XMLs, protocolos e documentos auxiliares organizados e faça cópias de segurança.",
          "Conheça previamente as regras de contingência aplicáveis ao documento e à sua UF ou município."
        ]
      },
      {
        type: "heading",
        text: "Um emissor online resolve quando a SEFAZ está indisponível?"
      },
      {
        type: "paragraph",
        text: "Nenhum emissor consegue garantir autorização quando o serviço fiscal responsável está indisponível. O sistema emissor prepara, assina e transmite a solicitação, acompanha retornos e ajuda a organizar os documentos; a autorização depende do ambiente competente e das regras aplicáveis."
      },
      {
        type: "paragraph",
        text: "Um bom emissor deve ajudar a identificar mensagens, acompanhar o status das transmissões e manter o histórico acessível. Isso facilita a retomada da rotina quando o serviço volta, mas não substitui a SEFAZ, a prefeitura nem elimina a necessidade de conferir a situação de cada documento."
      },
      {
        type: "heading",
        text: "Como o EmitaGo pode ajudar na rotina de emissão"
      },
      {
        type: "paragraph",
        text: "O EmitaGo é uma plataforma online para emissão de documentos fiscais, com soluções para NF-e, NFC-e, NFS-e, CT-e, CT-e OS, MDF-e e NFP-e. Para notas de serviço, veja o [emissor de NFS-e](https://www.emitago.com.br/solucoes/nfs-e) e os [planos](https://www.emitago.com.br/planos) do EmitaGo. A empresa pode organizar a emissão em um único ambiente e consultar com a equipe a cobertura e os recursos adequados ao seu tipo de operação."
      },
      {
        type: "paragraph",
        text: "A plataforma não substitui os ambientes autorizadores e não promete transmitir documentos durante uma indisponibilidade da SEFAZ ou da prefeitura. A proposta é facilitar a rotina de emissão, consulta e organização, respeitando o retorno oficial de cada documento."
      },
      {
        type: "heading",
        text: "Organize a emissão depois que o serviço voltar"
      },
      {
        type: "paragraph",
        text: "Quando a autorização normalizar, retome as emissões consultando primeiro os documentos que ficaram sem resposta. Confira recibos e protocolos, trate rejeições individualmente e evite gerar novas notas para operações que já tenham documento autorizado. Uma fila de pendências e um histórico acessível ajudam a equipe a retomar o faturamento com mais segurança."
      },
      {
        type: "paragraph",
        text: "Se sua empresa busca centralizar a rotina de documentos fiscais, conheça o [EmitaGo — sistema online para emissão de notas fiscais](https://www.emitago.com.br/solucoes/sistema-notas-fiscais). A plataforma reúne soluções para NF-e, NFC-e, NFS-e, CT-e, CT-e OS, MDF-e e NFP-e, conforme os recursos disponíveis para cada operação. O EmitaGo não elimina a dependência da SEFAZ ou da prefeitura e não promete autorização durante uma indisponibilidade; ele pode ajudar a organizar a emissão, consultar retornos e acompanhar a rotina fiscal."
      },
      {
        type: "heading",
        text: "Conteúdos relacionados"
      },
      {
        type: "paragraph",
        text: "Leia também: [SEFAZ instável: como emitir nota fiscal e evitar retrabalho](https://www.emitago.com.br/blog/sefaz-instavel-como-emitir-nota-fiscal-sem-retrabalho) e [como organizar a emissão de notas fiscais e evitar atrasos](https://www.emitago.com.br/blog/organizar-emissao-notas-fiscais-evitar-atrasos)."
      },
      {
        type: "heading",
        text: "Perguntas frequentes"
      },
      {
        type: "heading",
        text: "Como saber se a SEFAZ está fora do ar hoje?"
      },
      {
        type: "paragraph",
        text: "Acesse o painel oficial de disponibilidade da NF-e ou do CT-e, conforme o documento, e confira o autorizador e o serviço correspondente. Para NFC-e, consulte também o portal da SEFAZ estadual. Para NFS-e, verifique o portal nacional e a prefeitura responsável."
      },
      {
        type: "heading",
        text: "O que significa emissor de nota fiscal fora do ar?"
      },
      {
        type: "paragraph",
        text: "Pode significar que o próprio sistema emissor está indisponível, que a conexão com o autorizador falhou ou que houve um problema local de internet, certificado ou configuração. Compare a mensagem do emissor com o painel oficial antes de identificar a causa."
      },
      {
        type: "heading",
        text: "Não consigo emitir nota fiscal. Devo tentar novamente?"
      },
      {
        type: "paragraph",
        text: "Primeiro confira se a tentativa anterior foi recebida. Se houve timeout, consulte o recibo ou a situação do documento antes de reenviar. Se o retorno for uma rejeição, corrija a informação indicada e siga o procedimento do emissor."
      },
      {
        type: "heading",
        text: "A NFS-e depende da SEFAZ estadual?"
      },
      {
        type: "paragraph",
        text: "Não em todos os casos. A NFS-e está relacionada aos serviços e pode utilizar o ambiente nacional ou sistemas municipais, conforme a adesão e a implementação da prefeitura. Consulte o portal da NFS-e e as orientações do município."
      },
      {
        type: "heading",
        text: "Fontes oficiais para consultar a disponibilidade"
      },
      {
        type: "source",
        label: "Portal Nacional da NF-e — consulta de disponibilidade dos serviços",
        href: "https://www.nfe.fazenda.gov.br/portal/disponibilidade.aspx"
      },
      {
        type: "source",
        label: "Portal Nacional do CT-e — consulta de disponibilidade dos serviços",
        href: "https://www.cte.fazenda.gov.br/portal/disponibilidade.aspx"
      },
      {
        type: "source",
        label: "Portal Nacional da NFS-e — produtos disponíveis e consulta por município",
        href: "https://www.gov.br/nfse/pt-br/municipios/produtos-disponiveis"
      },
      {
        type: "source",
        label: "Portal Nacional da NFS-e — portal e serviços disponíveis",
        href: "https://www.gov.br/nfse/pt-br/municipios/produtos-disponiveis/portal-nfs-e"
      }
    ]
  }
];
