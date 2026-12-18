export type SolutionPage = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  h1: string;
  intro: string;
  benefits: string[];
  audience: string[];
  steps: string[];
  faq: { question: string; answer: string }[];
  relatedSlugs: string[];
};

export const solutionPages: SolutionPage[] = [
  {
    slug: "nfe",
    title: "Sistema de emissão de NF-e — Nota Fiscal Eletrônica",
    seoTitle: "Sistema de Emissão de NF-e Online R$ 60/mês | EmitaGo",
    description: "Sistema de emissão de NF-e modelo 55 online por R$ 60/CNPJ/mês: a gente cadastra sua empresa, você só emite. DANFE e XML, pré-pago, sem fidelidade, suporte humano 07h–00h.",
    h1: "Sistema de emissão de NF-e online para sua empresa",
    intro: "Procurando um sistema de emissão de NF-e? Tenha um emissor de NF-e online para a rotina de venda de produtos da sua empresa. Emita Nota Fiscal Eletrônica modelo 55 pelo navegador, organize clientes, produtos e informações tributárias, transmita o documento à SEFAZ e mantenha DANFE e XML disponíveis para a operação e a contabilidade.",
    benefits: ["Emissão de NF-e modelo 55 pelo navegador", "Cadastro de produtos, clientes e informações tributárias", "Geração e acesso ao DANFE em PDF e ao XML da NF-e", "Acesso online por computador, tablet e celular compatíveis", "Assinatura digital e transmissão à SEFAZ conforme a configuração fiscal da empresa"],
    audience: ["Comércio e distribuição", "Indústrias", "Empresas do Simples Nacional", "Escritórios contábeis e operações multiempresa"],
    steps: ["Cadastre a empresa e configure os dados fiscais.", "Cadastre produtos, clientes e regras tributárias.", "Preencha a operação e assine a NFe com o certificado digital.", "Transmita à SEFAZ e acompanhe a autorização.", "Baixe ou envie DANFE e XML ao destinatário."],
    faq: [
      { question: "Qual o melhor sistema para emissão de NF-e?", answer: "Depende da sua operação: compare preço por CNPJ, emissão ilimitada, DANFE e XML, suporte humano e facilidade de cadastro. O EmitaGo custa R$ 60/CNPJ/mês até 5 CNPJs (R$ 40 acima de 5), pré-pago, sem fidelidade, com suporte humano das 07h à meia-noite — e a gente cadastra sua empresa, você só emite." },
      { question: "Qual sistema gratuito posso usar para emitir NF-e?", answer: "Existem emissores gratuitos com limites de notas, recursos ou suporte. Se você emite com frequência, compare o custo total: no EmitaGo, o mês pago tem emissão ilimitada por R$ 60/CNPJ, sem fidelidade." },
      { question: "O que é NF-e modelo 55?", answer: "A Nota Fiscal Eletrônica (NF-e), modelo 55, é o documento fiscal digital utilizado para registrar operações com mercadorias, como vendas de produtos." },
      { question: "Como emitir NF-e online pelo EmitaGo?", answer: "Cadastre a empresa, configure os dados fiscais, informe produtos e cliente, preencha a operação e assine digitalmente o documento para transmissão à SEFAZ. A autorização depende da validação fiscal e do ambiente autorizador." },
      { question: "O emissor de NF-e gera DANFE e XML?", answer: "O EmitaGo disponibiliza a rotina de emissão de NF-e com geração de DANFE e XML para consulta, envio ao destinatário e organização contábil." },
      { question: "Preciso de certificado digital para emitir NF-e?", answer: "Em regra, a emissão de NF-e exige assinatura digital do emitente por certificado compatível com a operação e com as exigências fiscais aplicáveis." },
      { question: "O que é um emissor de NF-e online?", answer: "É um sistema pela internet usado para preencher, assinar digitalmente e transmitir a Nota Fiscal Eletrônica modelo 55 à SEFAZ. Depois da autorização, o contribuinte deve manter o XML e disponibilizar o DANFE conforme a operação." },
      { question: "Como emitir NF-e de produto pela internet?", answer: "Configure os dados fiscais da empresa, cadastre produtos e clientes, confira NCM, CFOP, CST ou CSOSN e demais informações da operação, assine o documento e transmita à SEFAZ. A NF-e só está autorizada após o retorno de autorização do Fisco." },
      { question: "O EmitaGo transmite a NF-e para a SEFAZ e gera DANFE e XML?", answer: "O EmitaGo oferece fluxo de emissão de NF-e com transmissão à SEFAZ e disponibilização de DANFE e XML, conforme a configuração fiscal e a disponibilidade do ambiente autorizador." },
      { question: "Como escolher um emissor de NF-e para minha empresa?", answer: "Compare o fluxo de cadastro de produtos e clientes, configuração fiscal, assinatura digital, transmissão à SEFAZ, consulta de autorização, geração de DANFE e XML, suporte e custo por CNPJ. Confirme também se o sistema atende ao tipo de operação e ao regime tributário da empresa." },
      { question: "Qual a diferença entre um emissor gratuito e um sistema emissor de NF-e?", answer: "A diferença depende dos recursos oferecidos. Ao comparar, avalie cadastro de produtos e clientes, regras fiscais, transmissão, consulta de autorização, geração de DANFE e XML, suporte, organização de documentos e custo total da operação." },
            { question: "Quanto custa emitir NF-e pelo EmitaGo?", answer: "O EmitaGo custa R$ 60,00 por CNPJ ativo/mês para até 5 CNPJs e R$ 40,00 por CNPJ ativo/mês acima de 5 CNPJs. O pagamento é antecipado; no mês pago, a emissão é ilimitada para aquele CNPJ, sem fidelidade." },
      { question: "O EmitaGo emite NF-e para MEI?", answer: "O MEI pode emitir NF-e conforme a atividade, o estado e o credenciamento aplicáveis. Confirme com a contabilidade se a sua operação permite a emissão e quais dados fiscais são necessários." },
      { question: "O que acontece se a SEFAZ estiver fora do ar?", answer: "A autorização da NF-e depende do ambiente autorizador da SEFAZ. Durante uma indisponibilidade, o sistema exibe o retorno recebido e você acompanha a situação da nota — sem prometer autorização enquanto o ambiente estiver indisponível." },
      { question: "O sistema de emissão de NF-e do EmitaGo funciona no celular?", answer: "Sim. Você emite NF-e pelo navegador no computador ou no celular, sem instalar programa. O mesmo sistema emite NFC-e, NFS-e, CT-e e MDF-e no mesmo painel multi-CNPJ." }
    ],
    relatedSlugs: ["como-emitir-nfe-passo-a-passo-2027", "nfe-produto-mei-loja-virtual", "nfe-passo-a-passo", "rejeicao-1115-ibs-cbs-nao-informado", "rejeicao-nfe-como-identificar-e-corrigir", "xml-nfe-o-que-e-como-baixar-e-guardar", "danfe-nfe-o-que-e-para-que-serve-e-como-consultar", "cfop-na-nfe-o-que-e-como-escolher", "nota-fiscal-devolucao-como-emitir-nfe", "carta-correcao-eletronica", "cancelamento-nfe"]
  },
  {
    slug: "nfce",
    title: "Sistema de emissão de NFC-e — Nota Fiscal de Consumidor",
    seoTitle: "Sistema de Emissão de NFC-e p/ Varejo R$ 60/mês | EmitaGo",
    description: "Sistema de emissão de NFC-e modelo 65: emita no PDV online por R$ 60/CNPJ/mês. Cupom fiscal com QR Code, Smart POS Android e emissão ilimitada.",
    h1: "Sistema de emissão de NFC-e para cupom fiscal no varejo",
    intro: "Procurando um sistema de emissão de NFC-e? A NFC-e (Nota Fiscal de Consumidor Eletrônica, modelo 65) documenta vendas de mercadorias no varejo ao consumidor. Com o EmitaGo, organize a venda no PDV online e conecte a rotina comercial à emissão fiscal, conforme a configuração da empresa e as regras da SEFAZ do seu estado.",
    benefits: ["PDV online integrado à emissão de NFC-e modelo 65", "Registro organizado das vendas de balcão", "Documento fiscal com QR Code para consulta do consumidor, após autorização", "Cadastro de produtos, preços e informações fiscais", "Uso em computador e Smart POS Android compatível, após confirmação do equipamento"],
    audience: ["Lojas e varejistas", "Mercados e minimercados", "Comércios de venda presencial", "Operações de balcão que precisam de PDV com emissão fiscal"],
    steps: ["Confirme o credenciamento e os requisitos fiscais aplicáveis à sua empresa e UF.", "Configure os dados da empresa e o ambiente de emissão no sistema.", "Cadastre produtos, preços e informações tributárias com apoio da contabilidade.", "Registre a venda no PDV e transmita a NFC-e para autorização.", "Após a autorização, disponibilize o DANFE NFC-e ao consumidor e mantenha os documentos fiscais organizados."],
    faq: [
      { question: "Qual o melhor sistema para emissão de NFC-e?", answer: "Para o varejo, compare PDV integrado, cupom com QR Code, contingência, uso no celular/maquininha e suporte. O EmitaGo reúne PDV e emissão de NFC-e por R$ 60/CNPJ/mês, pré-pago e sem fidelidade, com suporte humano 07h–00h." },
      { question: "O que é NFC-e modelo 65?", answer: "É a Nota Fiscal de Consumidor Eletrônica usada para documentar operações de venda de mercadorias no varejo, conforme as regras fiscais aplicáveis." },
      { question: "NFC-e é a mesma coisa que NF-e?", answer: "Não. A NFC-e modelo 65 é voltada principalmente às vendas no varejo ao consumidor. A NF-e modelo 55 atende outras operações, como vendas entre empresas e operações previstas na legislação." },
      { question: "O que preciso para emitir NFC-e?", answer: "Em geral, é necessário estar habilitado pela SEFAZ da UF, configurar os dados fiscais da empresa e providenciar os requisitos técnicos aplicáveis, como certificado digital e código de segurança do contribuinte (CSC), quando exigidos. Confirme as regras do seu estado e com a contabilidade." },
      { question: "A NFC-e substituiu o SAT em todo o Brasil?", answer: "A transição de documentos e equipamentos antigos depende da legislação estadual. Em São Paulo, a NFC-e passou a ser obrigatória no varejo em 1º de janeiro de 2026, substituindo o CF-e-SAT e outros documentos indicados pela SEFAZ-SP. Consulte sempre a regra da sua UF." },
      { question: "O EmitaGo funciona em qualquer Smart POS?", answer: "Não necessariamente. A compatibilidade depende do modelo, do sistema operacional e da configuração. Confirme o equipamento com a equipe antes de contratar." },
      { question: "Quanto custa o EmitaGo para emitir NFC-e?", answer: "O plano custa R$ 60,00 por CNPJ ativo por mês para até 5 CNPJs e R$ 40,00 por CNPJ ativo por mês para empresas com mais de 5 CNPJs. O mês de uso é pré-pago, sem fidelidade; confirme as condições vigentes antes da contratação." },
      { question: "A NFC-e funciona sem internet?", answer: "A NFC-e prevê o modo de contingência para emissão sem conexão, com transmissão posterior conforme as regras da SEFAZ do estado. Veja o guia sobre NFC-e em contingência no blog do EmitaGo." },
      { question: "O EmitaGo emite NFC-e na maquininha?", answer: "O EmitaGo funciona em Smart POS Android compatível, conforme o modelo e a configuração — confirme o equipamento com a equipe antes de contratar. O PDV online também emite NFC-e pelo computador." }
    ],
    relatedSlugs: ["nfce-varejo", "nfce-em-contingencia-o-que-fazer-sem-internet", "como-emitir-nfce-na-smart-pos", "ibs-cbs-nfce-varejo-pdv-2027", "nfe-passo-a-passo"]
  },
  {
    slug: "pdv-smart-pos",
    title: "Sistema PDV mobile com NFC-e — Celular e Smart POS",
    seoTitle: "Sistema PDV Mobile com NFC-e R$ 60/mês | EmitaGo",
    description: "Sistema PDV mobile com emissão de NFC-e no celular, computador ou Smart POS (maquininha) por R$ 60/CNPJ/mês. Venda e cupom fiscal no mesmo fluxo, pré-pago e sem fidelidade.",
    h1: "Sistema PDV mobile com emissão de NFC-e no celular",
    intro: "Procurando um sistema de PDV mobile com emissão de NFC-e? Transforme o celular ou a maquininha Smart POS no caixa do seu comércio: registre a venda e emita a NFC-e no mesmo fluxo, sem computador no balcão. O PDV mobile do EmitaGo também roda no computador, para quem prefere a tela grande. Confirme a compatibilidade do seu equipamento antes de contratar. Não cobramos taxa de implementação.",
    benefits: [
      "PDV mobile no celular: venda e emita NFC-e de onde estiver",
      "PDV na maquininha Smart POS Android compatível, após confirmação do modelo",
      "Fluxo de vendas e documentos fiscais centralizados",
      "Gestão de produtos e informações fiscais conforme os recursos disponíveis",
      "Preço pré-pago por CNPJ ativo, sem fidelidade e sem taxa de implementação"
    ],
    audience: [
      "Lojas e varejistas",
      "Mercados e minimercados",
      "Restaurantes e operações de balcão, conforme compatibilidade fiscal",
      "Comércios que buscam integrar venda e emissão de NFC-e"
    ],
    steps: [
      "Confirme a compatibilidade do equipamento Smart POS e da operação fiscal.",
      "Configure a empresa e o ambiente de emissão.",
      "Cadastre produtos, preços e informações fiscais necessárias.",
      "Registre a venda no PDV e emita a NFC-e conforme a configuração disponível.",
      "Acompanhe os documentos e a rotina de vendas no sistema."
    ],
    faq: [
      { question: "Qual o melhor sistema de PDV mobile com NFC-e?", answer: "Compare emissão de NFC-e no próprio aparelho, compatibilidade com sua maquininha, contingência e suporte. O PDV mobile do EmitaGo roda no celular, no computador e em Smart POS Android compatível, por R$ 60/CNPJ/mês, sem fidelidade e sem taxa de implementação." },
      { question: "O EmitaGo funciona em qualquer Smart POS?", answer: "A compatibilidade depende do equipamento, do sistema operacional e da configuração da operação. Confirme o modelo com a equipe antes de contratar." },
      { question: "O PDV permite emitir NFC-e?", answer: "O EmitaGo oferece recursos de PDV integrados à emissão de NFC-e, conforme a configuração fiscal e a disponibilidade da integração." },
      { question: "Quanto custa o PDV com NFC-e?", answer: "O preço é R$ 60,00 por CNPJ ativo/mês para até 5 CNPJs e R$ 40,00 por CNPJ ativo/mês para empresas com mais de 5 CNPJs. O mês de uso é pré-pago, sem fidelidade; consulte as condições vigentes. Não cobramos taxa de implementação." },
      { question: "Há taxa de implementação para usar o PDV ou Smart POS?", answer: "Não cobramos taxa de implementação. Antes de contratar, confirme com a equipe a compatibilidade do modelo Smart POS e a configuração necessária para sua operação." },
      { question: "O PDV mobile funciona no celular?", answer: "Sim. O PDV do EmitaGo roda no navegador do celular, no computador e em Smart POS Android compatível. Você registra a venda e emite a NFC-e no mesmo aparelho, sem precisar de um computador no balcão." },
      { question: "Preciso comprar uma maquininha nova?", answer: "Não necessariamente. Se você já tem um Smart POS Android, confirme o modelo com a equipe para verificar a compatibilidade. Sem maquininha, o PDV mobile funciona direto no celular." }
    ],
    relatedSlugs: ["como-emitir-nfce-na-smart-pos", "nfce-varejo", "nfce-em-contingencia-o-que-fazer-sem-internet", "ibs-cbs-nfce-varejo-pdv-2027"]
  },
  {
    slug: "nfse",
    title: "Sistema de emissão de NFS-e — Nota Fiscal de Serviço",
    seoTitle: "Sistema de Emissão de NFS-e Online R$ 60/mês | EmitaGo",
    description: "Sistema de emissão de NFS-e online por R$ 60/CNPJ/mês no padrão nacional e municipal: a gente cadastra sua empresa, você só emite. Pré-pago, sem fidelidade, suporte 07h–00h.",
    h1: "Sistema de emissão de NFS-e online para empresas",
    intro: "Procurando um sistema de emissão de NFS-e? Emita nota fiscal de serviço eletrônica (NFS-e) pela internet e organize a rotina fiscal da sua empresa em um só lugar. Com o EmitaGo, você cadastra clientes, tomadores e serviços, prepara os dados da prestação e acompanha o histórico dos documentos. A plataforma possui integração com prefeituras de todo o Brasil, conforme a cobertura disponível. Antes de contratar, confirme se atendemos seu município, enquadramento e padrão de emissão — municipal ou nacional.",
    benefits: ["Emissão de nota fiscal de serviço (NFS-e) online pelo navegador", "Integração com prefeituras de todo o Brasil, conforme cobertura e padrão disponível", "Cadastro e organização de clientes e tomadores de serviço", "Cadastro de serviços para agilizar o preenchimento das notas", "Histórico das notas emitidas para consulta e organização contábil", "Acesso pelo computador, tablet e celular compatíveis"],
    audience: ["Prestadores de serviços em geral", "Empresas de tecnologia, software e consultoria", "Clínicas, agências e profissionais liberais", "Micro e pequenas empresas", "Escritórios contábeis que acompanham vários CNPJs"],
    steps: ["Cadastre a empresa e informe os dados fiscais e municipais necessários.", "Confirme o município e o padrão de emissão disponível para o seu CNPJ.", "Cadastre os serviços e configure as informações fiscais com apoio da contabilidade.", "Informe o tomador e os detalhes da prestação antes de transmitir a NFS-e.", "Acompanhe o retorno da emissão e mantenha os documentos organizados para consulta."],
    faq: [
      { question: "Qual o melhor sistema para emissão de NFS-e?", answer: "Compare atendimento ao seu município e ao padrão nacional, cadastro de tomadores e serviços, suporte e preço por CNPJ. O EmitaGo emite NFS-e no padrão nacional e municipal por R$ 60/CNPJ/mês, pré-pago, sem fidelidade, com suporte humano 07h–00h." },
      { question: "O que é NFS-e e para que serve?", answer: "A Nota Fiscal de Serviço Eletrônica (NFS-e) é o documento fiscal que registra a prestação de serviços. Ela reúne dados do prestador, do tomador, da atividade e dos valores, conforme as regras aplicáveis." },
      { question: "Como emitir nota fiscal de serviço online?", answer: "Em geral, é preciso cadastrar a empresa, conferir os dados municipais, configurar os serviços e as informações fiscais, informar o tomador e os detalhes da prestação e transmitir a nota pelo ambiente integrado disponível para o município ou padrão nacional." },
      { question: "A NFS-e nacional é obrigatória para empresas do Simples Nacional?", answer: "Desde 1º de novembro de 2026, microempresas e empresas de pequeno porte optantes pelo Simples Nacional devem emitir NFS-e pelo padrão nacional, via Emissor Web ou API, nas prestações sujeitas à emissão. Confirme se a integração disponível atende ao seu enquadramento e operação antes de contratar." },
      { question: "Como emitir NFS-e online pelo EmitaGo?", answer: "Cadastre a empresa e os dados municipais, configure os serviços e as informações fiscais, informe o tomador e os detalhes da prestação e transmita a nota pelo fluxo integrado disponível para o município." },
      { question: "Como escolher um emissor de NFS-e para minha empresa?", answer: "Antes de contratar, confirme se o emissor atende ao município e ao padrão nacional ou municipal aplicável à sua empresa. Avalie também cadastro de serviços e tomadores, transmissão, consulta de status, armazenamento dos documentos, suporte e preço por CNPJ." },
      { question: "O EmitaGo atende empresas de qualquer município?", answer: "O EmitaGo possui integração com prefeituras de todo o Brasil, mas a disponibilidade depende da cidade, do padrão de integração e das regras aplicáveis à empresa. Consulte a equipe para confirmar seu município e sua operação antes de contratar." },
      { question: "Como saber se a integração atende meu município?", answer: "Informe à equipe o município, o CNPJ e o enquadramento da empresa. Assim é possível verificar a cobertura, o padrão de emissão aplicável e a disponibilidade para sua operação." },
      { question: "MEI e pequenas empresas podem emitir NFS-e pelo sistema?", answer: "A possibilidade depende da atividade, do enquadramento da empresa e das regras do município ou do ambiente nacional aplicável. Confirme a configuração necessária para seu CNPJ." },
      { question: "Quanto custa o emissor de NFS-e?", answer: "O EmitaGo custa R$ 60,00 por CNPJ/mês para até 5 CNPJs e R$ 40,00 por CNPJ/mês acima de 5 CNPJs. O pagamento é antecipado por mês de uso; no mês pago, a emissão é ilimitada para aquele CNPJ, sem fidelidade." },
      { question: "O EmitaGo emite NFS-e pelo padrão nacional?", answer: "Sim. O EmitaGo trabalha com o padrão nacional da NFS-e, obrigatório desde 01/11/2026 para ME e EPP do Simples Nacional, além das integrações municipais conforme a cobertura. Confirme o município e o padrão aplicável ao seu CNPJ antes de contratar." },
      { question: "MEI pode emitir NFS-e pelo EmitaGo?", answer: "Depende da atividade, do município e do padrão nacional aplicável. O MEI emite NFS-e pelo Emissor Nacional ou por sistema integrado conforme as regras — confirme a configuração necessária para o seu CNPJ." },
      { question: "O que é preciso para começar a emitir NFS-e?", answer: "Cadastro da empresa, dados municipais, serviços configurados e informações fiscais validadas com a contabilidade. Depois é só informar o tomador e transmitir a nota." }
    ],
    relatedSlugs: ["nfse-mei-2027-como-emitir", "emissao-nfse-empresas-padrao-nacional", "como-cancelar-nfse-prazo-e-substituicao", "nfse-nacional-ibs-cbs-simples-2027", "nfse-servicos"]
  },
  {
    slug: "nfpe",
    title: "NFPe — Nota Fiscal do Produtor Rural",
    seoTitle: "NFP-e online: nota fiscal do produtor rural | EmitaGo",
    description: "Emissor de NFP-e para produtor rural, conforme operação e regras estaduais. Pré-pago: R$ 60,00 por CNPJ/mês até 5 CNPJs e R$ 40,00 acima de 5.",
    h1: "NFPe online para o produtor rural",
    intro: "Centralize a emissão e a organização dos documentos fiscais da produção rural, com acesso online e rotina simplificada. A NFP-e é a nota fiscal do produtor rural: documenta a comercialização da produção — grãos, hortifrúti, leite, gado e outros produtos do campo — conforme as regras e o modelo definidos pela SEFAZ de cada estado.",
    benefits: ["Emissão online de NFP-e, conforme as regras estaduais", "Cadastro de produtos e operações da produção rural", "Organização dos documentos fiscais e do XML", "Acesso por navegador, no computador ou no celular", "Histórico de notas para consulta e organização contábil", "Preço pré-pago por CNPJ ativo, sem fidelidade"],
    audience: ["Produtores rurais", "Agricultores e pecuaristas", "Agricultura familiar", "Pequenas propriedades rurais", "Operações de comercialização da produção rural", "Contadores que atendem produtores rurais"],
    steps: ["Cadastre os dados do produtor e a inscrição estadual de produtor, quando exigida.", "Configure produtos e informações fiscais com apoio da contabilidade.", "Informe os dados da operação: destinatário, produtos, quantidades e valores.", "Confira os dados fiscais antes de transmitir o documento.", "Emita e acompanhe o retorno do ambiente autorizador.", "Mantenha os documentos organizados para consulta e para a contabilidade."],
    faq: [
      { question: "O que é NFP-e?", answer: "NFP-e é a Nota Fiscal do Produtor Eletrônica, utilizada em operações relacionadas ao produtor rural, como a comercialização da produção agropecuária, conforme as regras fiscais aplicáveis." },
      { question: "Quem pode emitir NFP-e?", answer: "O produtor rural, conforme as regras da SEFAZ do seu estado. Em geral, é necessária inscrição estadual de produtor e credenciamento para emissão. Confirme os requisitos da sua UF e com a contabilidade antes de contratar." },
      { question: "Qual a diferença entre NFP-e e NF-e?", answer: "A NF-e modelo 55 é o documento fiscal eletrônico geral para operações com mercadorias. A NFP-e é a nota fiscal do produtor rural, com regras, modelo e credenciamento definidos pela SEFAZ de cada estado — por isso, o fluxo exato varia conforme a UF." },
      { question: "O que é contra-nota e quando ela aparece?", answer: "Quando uma empresa compra a produção de um produtor rural, é comum a emissão de uma NF-e de entrada pelo comprador — a chamada contra-nota. As regras variam por estado e operação. Veja o guia sobre contra-nota do produtor rural no blog do EmitaGo." },
      { question: "Preciso de certificado digital para emitir NFP-e?", answer: "Em regra, a emissão de documentos fiscais eletrônicos exige assinatura digital por certificado compatível com a operação e com as exigências fiscais aplicáveis. Confirme os requisitos do seu estado e com a contabilidade." },
      { question: "A NFP-e gera DANFE e XML?", answer: "Como nos demais documentos fiscais eletrônicos, a NFP-e autorizada possui XML e documento auxiliar para consulta e arquivo. Confira com a equipe os recursos disponíveis para a sua operação e estado." },
      { question: "Posso acessar o sistema pelo celular?", answer: "O EmitaGo é uma plataforma online e responsiva, permitindo acesso por dispositivos compatíveis." },
      { question: "A emissão depende das regras do estado?", answer: "Sim. Documentos fiscais do produtor rural podem seguir regras e integrações específicas de cada estado." },
      { question: "Quanto custa emitir NFP-e pelo EmitaGo?", answer: "O EmitaGo custa R$ 60,00 por CNPJ ativo/mês para até 5 CNPJs e R$ 40,00 por CNPJ ativo/mês acima de 5 CNPJs. O pagamento é antecipado; no mês pago, a emissão é ilimitada para aquele CNPJ, sem fidelidade." }
    ],
    relatedSlugs: ["nota-fiscal-produtor-rural-rs-2027", "contra-nota-produtor-rural-rs-como-emitir", "nfe-passo-a-passo", "rejeicao-nfe-como-identificar-e-corrigir"]
  },
  {
    slug: "cte",
    title: "Sistema de emissão de CT-e e CT-e OS",
    seoTitle: "Sistema de Emissão de CT-e Online R$ 60/mês | EmitaGo",
    description: "Sistema de emissão de CT-e e contra-CT-e online por R$ 60/CNPJ/mês: emissão ilimitada no mês pago, MDF-e incluso e CIOT a R$ 1,50 por emissão. Sem fidelidade.",
    h1: "Sistema de emissão de CT-e online para transportadoras",
    intro: "Procurando um sistema de emissão de CT-e? Centralize a emissão de CT-e e CT-e OS, organize os dados da prestação e conecte a rotina com MDF-e e CIOT. No EmitaGo, CT-e e MDF-e têm emissão ilimitada no mês ativo do CNPJ, e a plataforma também oferece recursos relacionados ao CIOT. Não cobramos taxa de implementação.",
    benefits: ["Emissão online de CT-e e CT-e OS", "Emissão de CT-e de subcontratação (contra-CTe)", "CT-e e MDF-e ilimitados no mês ativo do CNPJ", "Cadastro de tomadores e participantes da prestação", "Integração operacional com MDF-e e rotinas de CIOT", "Calculadora da ANTT disponível no sistema", "Organização de documentos fiscais e acesso online para a equipe"],
    audience: ["Transportadoras e ETCs", "Transportadores de cargas", "Operadores logísticos", "Empresas que realizam transporte rodoviário remunerado"],
    steps: ["Cadastre a transportadora, os participantes e os dados necessários.", "Configure os dados fiscais e o certificado digital.", "Informe remetente, destinatário, tomador, percurso e valores.", "Revise a tributação e transmita o CT-e à SEFAZ.", "Acompanhe a autorização e organize a vinculação ao MDF-e quando aplicável."],
    faq: [
      { question: "Qual o melhor sistema para emissão de CT-e?", answer: "Para transportadora, compare CT-e e contra-CT-e ilimitados, MDF-e incluso, CIOT no mesmo sistema e suporte. No EmitaGo é R$ 60/CNPJ/mês com CT-e e MDF-e ilimitados no mês pago e CIOT a R$ 1,50 por emissão, sem fidelidade." },
      { question: "O que é CT-e?", answer: "O CT-e é o Conhecimento de Transporte Eletrônico, documento fiscal que registra prestações de serviço de transporte de cargas." },
      { question: "CT-e e MDF-e são a mesma coisa?", answer: "Não. O CT-e documenta a prestação do serviço de transporte; o MDF-e reúne documentos fiscais e informações relacionadas à viagem, conforme a operação." },
      { question: "O CT-e é ilimitado no EmitaGo?", answer: "Sim. A emissão de CT-e e MDF-e é ilimitada durante o mês em que o CNPJ estiver ativo no EmitaGo." },
      { question: "O EmitaGo também oferece CIOT?", answer: "Sim. O CIOT é emitido pelo EmitaGo a R$ 1,50 por emissão, cobrado à parte do plano de R$ 60/CNPJ/mês. Consulte a equipe para confirmar a disponibilidade para sua operação." },
      { question: "O sistema possui calculadora da ANTT?", answer: "Sim. O EmitaGo disponibiliza uma calculadora da ANTT para apoiar a conferência do piso mínimo de frete. A calculadora não substitui o registro do CIOT nem a consulta às regras oficiais." },
      { question: "Quanto custa o EmitaGo para transportadoras?", answer: "O plano custa R$ 60,00 por CNPJ ativo/mês para até 5 CNPJs e R$ 40,00 por CNPJ ativo/mês acima de 5 CNPJs, com pagamento antecipado. Inclui emissão ilimitada de CT-e e MDF-e durante o mês pago. O EmitaGo também oferece recursos relacionados ao CIOT. Não cobramos taxa de implementação." },
      { question: "Há taxa de implementação para começar?", answer: "Não. A contratação do EmitaGo não tem taxa de implementação. O plano é pré-pago por CNPJ ativo e mês de uso." },
      { question: "O EmitaGo emite CT-e de subcontratação (contra-CTe)?", answer: "Sim. O EmitaGo oferece emissão online de CT-e, incluindo o CT-e de subcontratação, conhecido como contra-CTe. O enquadramento e a obrigação de emissão dependem da operação e da legislação estadual — confirme com a contabilidade." },
      { question: "Todo CT-e precisa de MDF-e?", answer: "Nem sempre. O MDF-e é exigido conforme o tipo de operação e as regras aplicáveis. Quando a viagem exige manifesto, o CT-e é vinculado ao MDF-e correspondente." },
      { question: "O que muda no CT-e em 2027?", answer: "A Nota Técnica CT-e 2026.004 cria o campo vPrestLiq e ajusta o total do documento para IBS e CBS a partir de 2027, com implantação em produção prevista para 14/12/2026. Revise os parâmetros fiscais com o contador e use o leiaute vigente." }
    ],
    relatedSlugs: ["como-emitir-cte-transportadora-passo-a-passo", "contra-cte-o-que-e-quem-emite", "como-emitir-cte-subcontratacao-transportadora-2027", "ciot-para-todos-2026-o-que-mudou", "mdfe-como-emitir-e-encerrar-manifesto", "calculadora-antt-piso-minimo-frete-como-calcular", "manifesto-de-carga-o-que-e-para-que-serve", "como-emitir-manifesto-de-carga-online", "manifesto-de-carga-encerramento-e-consulta", "emissor-de-manifesto-de-carga-para-transportadora", "cte-transporte", "cte-os-modelo-67", "mdfe-frota"]
  },
  {
    slug: "mdfe",
    title: "Sistema de emissão de MDF-e — Manifesto de Carga",
    seoTitle: "Sistema de Emissão de MDF-e Online R$ 60/mês | EmitaGo",
    description: "Sistema de emissão de MDF-e online por R$ 60/CNPJ/mês: manifesto ilimitado no mês pago, com CT-e incluso, encerramento da viagem e CIOT a R$ 1,50 por emissão.",
    h1: "Sistema de emissão de MDF-e online para transportadoras",
    intro: "Procurando um sistema de emissão de MDF-e? Emita o manifesto de carga (MDF-e), vincule os documentos fiscais da viagem e acompanhe autorização e encerramento. O EmitaGo oferece emissão ilimitada de MDF-e e CT-e no mês ativo do CNPJ, calculadora da ANTT e recursos relacionados ao CIOT.",
    benefits: ["Emissão ilimitada de MDF-e e CT-e no mês ativo do CNPJ", "Vinculação de NF-e e CT-e conforme a operação", "Cadastro de veículos e condutores", "Organização de viagens e encerramento do manifesto", "Recursos relacionados ao CIOT", "Calculadora da ANTT integrada ao sistema"],
    audience: ["Transportadoras e ETCs", "Embarcadores", "Transportadores autônomos", "Empresas com frota própria"],
    steps: ["Selecione os documentos fiscais da viagem.", "Informe veículo, motorista, percurso e demais dados exigidos.", "Confira as informações do manifesto e o CIOT quando aplicável.", "Transmita o MDF-e e acompanhe a autorização.", "Encerre a viagem quando a operação terminar."],
    faq: [
      { question: "Qual o melhor sistema para emissão de MDF-e?", answer: "Compare manifesto ilimitado, CT-e incluso, encerramento da viagem, CIOT vinculado e suporte. No EmitaGo, MDF-e e CT-e são ilimitados no mês pago de R$ 60/CNPJ, com CIOT a R$ 1,50 por emissão e suporte humano 07h–00h." },
      { question: "Manifesto de carga e MDF-e são a mesma coisa?", answer: "No uso comum do transporte, manifesto de carga é a forma popular de se referir ao MDF-e — Manifesto Eletrônico de Documentos Fiscais, modelo 58." },
      { question: "O que é MDF-e?", answer: "O MDF-e é o Manifesto Eletrônico de Documentos Fiscais, documento fiscal eletrônico que reúne documentos e informações de uma operação de transporte, conforme as regras aplicáveis." },
      { question: "Posso vincular NF-e e CT-e no MDF-e?", answer: "Sim. Conforme o tipo de operação, o manifesto reúne os documentos fiscais correspondentes à viagem." },
      { question: "O manifesto de carga é ilimitado no EmitaGo?", answer: "Sim. A emissão de MDF-e (manifesto de carga) e CT-e é ilimitada durante o mês em que o CNPJ estiver ativo no EmitaGo." },
      { question: "Preciso encerrar o MDF-e?", answer: "O encerramento comunica ao ambiente fiscal o fim da viagem e deve ser realizado conforme o procedimento e o momento previstos para a operação." },
      { question: "O EmitaGo oferece recursos relacionados ao CIOT?", answer: "Sim. O CIOT é emitido pelo EmitaGo a R$ 1,50 por emissão, cobrado à parte do plano de R$ 60/CNPJ/mês. Consulte a equipe para confirmar a disponibilidade conforme sua operação." },
      { question: "O MDF-e precisa de CIOT?", answer: "Quando a operação exige o registro do CIOT, o código deve ser informado e vinculado ao MDF-e. Desde 23/11/2026, o MDF-e rodoviário sem CIOT é rejeitado com o código 684 (NT MDF-e 2026.001)." },
      { question: "Quanto custa emitir MDF-e pelo EmitaGo?", answer: "O EmitaGo custa R$ 60,00 por CNPJ ativo/mês para até 5 CNPJs e R$ 40,00 por CNPJ ativo/mês acima de 5 CNPJs. O pagamento é antecipado; no mês pago, a emissão de MDF-e e CT-e é ilimitada para aquele CNPJ, sem fidelidade." },
      { question: "Como encerrar o MDF-e?", answer: "O encerramento comunica ao ambiente fiscal o fim da viagem e deve ser feito quando a operação termina, pelo emissor. Veja o passo a passo no guia do blog sobre como emitir e encerrar o MDF-e." }
    ],
    relatedSlugs: ["mdfe-como-emitir-e-encerrar-manifesto", "como-emitir-ciot-e-vincular-ao-mdfe", "ciot-para-todos-2026-o-que-mudou", "manifesto-de-carga-o-que-e-para-que-serve", "como-emitir-manifesto-de-carga-online", "manifesto-de-carga-encerramento-e-consulta", "emissor-de-manifesto-de-carga-para-transportadora", "calculadora-antt-piso-minimo-frete-como-calcular", "cte-transporte", "mdfe-frota"]
  },
  {
    slug: "ciot",
    title: "Sistema de emissão de CIOT — Operações de Transporte",
    seoTitle: "Sistema de Emissão de CIOT Online R$ 1,50 | EmitaGo",
    description: "Sistema de emissão de CIOT online a R$ 1,50 por emissão, com CT-e e MDF-e ilimitados no plano de R$ 60/CNPJ/mês e piso mínimo de frete no mesmo sistema.",
    h1: "Sistema de emissão de CIOT online p/ transportadoras",
    intro: "Procurando um sistema de emissão de CIOT? Use o EmitaGo para organizar a rotina de CIOT junto aos documentos de transporte. O CIOT identifica o registro de uma operação rodoviária remunerada de cargas e deve ser gerado antes do início da operação quando exigido. Confira quem é responsável pelo cadastro, valide os dados do frete e consulte a equipe para confirmar quais recursos de CIOT estão disponíveis para o seu enquadramento e operação.",
    benefits: ["Recursos de CIOT integrados à rotina de transporte", "CT-e e MDF-e ilimitados no mês ativo do CNPJ", "Calculadora da ANTT para apoiar a conferência do piso mínimo de frete", "Organização de dados de transportadores, veículos e operações", "Documentos de transporte reunidos em uma plataforma online"],
    audience: ["Transportadoras e ETCs", "Embarcadores e contratantes", "Operadores logísticos", "Empresas que contratam transporte rodoviário remunerado"],
    steps: ["Identifique o tipo de operação e os participantes do transporte.", "Verifique quem é responsável pela geração do CIOT conforme a contratação.", "Confira dados do frete e o piso mínimo aplicável com apoio da calculadora da ANTT.", "Realize o registro do CIOT conforme o fluxo disponível e as regras vigentes.", "Informe e vincule o CIOT ao MDF-e correspondente quando aplicável."],
    faq: [
      { question: "Qual o melhor sistema para emissão de CIOT?", answer: "Compare preço por CIOT, vínculo com o MDF-e, conferência do piso mínimo e suporte. No EmitaGo, cada CIOT custa R$ 1,50, à parte do plano de R$ 60/CNPJ/mês que já inclui CT-e e MDF-e ilimitados no mês pago." },
      { question: "O que é CIOT?", answer: "CIOT é o Código Identificador da Operação de Transporte, utilizado para identificar o registro de uma operação de transporte rodoviário remunerado de cargas." },
      { question: "CIOT substitui CT-e ou MDF-e?", answer: "Não. O CT-e documenta a prestação de transporte, o MDF-e reúne documentos da viagem e o CIOT identifica o registro da operação perante a ANTT." },
      { question: "Quando o CIOT é obrigatório?", answer: "A partir de 18 de setembro de 2026, o registro por CIOT é obrigatório para operações de transporte rodoviário remunerado de cargas, observadas as exceções previstas na regulamentação. A obrigação depende da natureza da operação, não apenas da emissão de CT-e ou MDF-e." },
      { question: "Quem deve gerar o CIOT?", answer: "Quando há contratação de TAC ou TAC equiparado, o contratante ou subcontratante responsável deve gerar o CIOT por meio de Instituição de Pagamento autorizada. Quando uma ETC realiza diretamente o transporte sem TAC ou TAC equiparado, ela responde pelo registro e pode usar integração à ANTT ou Instituição de Pagamento, conforme as regras vigentes." },
      { question: "O EmitaGo oferece recursos relacionados ao CIOT?", answer: "Sim. Consulte a equipe para confirmar a disponibilidade dos recursos de CIOT conforme sua operação. O plano pré-pago custa R$ 60,00 por CNPJ/mês para até 5 CNPJs e R$ 40,00 por CNPJ/mês acima de 5, com emissão ilimitada de CT-e e MDF-e durante o mês pago." },
      { question: "A calculadora da ANTT gera o CIOT?", answer: "Não. A calculadora apoia a conferência do piso mínimo de frete. O registro e a geração do CIOT são procedimentos distintos e devem seguir os canais e requisitos autorizados pela ANTT." },
      { question: "A geração do CIOT tem custo?", answer: "Na EmitaGo, cada CIOT emitido custa R$ 1,50, cobrado à parte do plano de R$ 60 por CNPJ/mês — sem mensalidade de licença para CIOT. A ANTT não cobra taxa oficial pelo CIOT; o valor de R$ 1,50 é o custo do serviço de emissão no EmitaGo." },
      { question: "Quando devo gerar o CIOT?", answer: "O CIOT deve ser gerado antes do início da operação de transporte, conforme a regulamentação aplicável. Confira os dados do contratante, transportador, veículo, carga, origem, destino e valores antes de registrar a operação." }
    ],
    relatedSlugs: ["ciot-para-todos-2026-o-que-mudou", "calculadora-antt-piso-minimo-frete-como-calcular", "como-emitir-cte-transportadora-passo-a-passo", "mdfe-como-emitir-e-encerrar-manifesto", "cte-transporte", "mdfe-frota"]
  },
  {
    slug: "sistema-notas-fiscais",
    title: "Sistema de Notas Fiscais para Empresas",
    seoTitle: "Sistema de Notas Fiscais Online Multi-CNPJ | EmitaGo",
    description: "Emita NF-e, NFC-e, NFS-e, CT-e e MDF-e em um só painel multi-CNPJ por R$ 60/CNPJ/mês. Ideal para empresas e contadores.",
    h1: "Sistema de notas fiscais multi-CNPJ em um só painel",
    intro: "O EmitaGo é um sistema de emissão de notas fiscais pela internet para empresas que precisam organizar documentos de produtos, serviços, varejo e transporte. Emita NF-e, NFC-e, NFS-e, CT-e, CT-e OS, MDF-e e NFP-e, além de recursos relacionados ao CIOT, em uma plataforma online. A disponibilidade depende do documento, da operação, da configuração fiscal e da integração aplicável.",
    benefits: [
      "Emissão online de NF-e para operações com produtos",
      "NFC-e integrada à rotina de PDV para o varejo",
      "NFS-e com integração com prefeituras de todo o Brasil, conforme cobertura disponível",
      "Documentos de transporte como CT-e, CT-e OS e MDF-e, além de recursos relacionados ao CIOT",
      "Acesso pelo navegador em computador, tablet e celular compatíveis",
      "Gestão de múltiplos CNPJs no mesmo painel, com cobrança individual por CNPJ ativo",
      "Modelo pré-pago: R$ 60,00 por CNPJ/mês até 5 CNPJs e R$ 40,00 acima de 5, com emissão ilimitada no mês pago"
    ],
    audience: [
      "Comércio, lojas e distribuidores",
      "Prestadores de serviços",
      "Transportadoras e operações logísticas",
      "Indústrias e empresas com emissão recorrente",
      "Escritórios contábeis que acompanham vários CNPJs",
      "Produtores rurais, conforme a operação e as regras estaduais"
    ],
    steps: [
      "Converse com a equipe para confirmar se os documentos e as integrações atendem à sua operação.",
      "Cadastre a empresa e configure os dados fiscais e o certificado digital exigido.",
      "Organize produtos, serviços, clientes e informações tributárias.",
      "Preencha cada operação e transmita o documento ao ambiente autorizador correspondente.",
      "Acompanhe o retorno, consulte os documentos e compartilhe os arquivos com sua contabilidade."
    ],
    faq: [
      { question: "O que é um sistema de notas fiscais?", answer: "É um software utilizado para preencher, assinar quando exigido, transmitir e acompanhar documentos fiscais eletrônicos, como NF-e, NFC-e e NFS-e. Os recursos variam conforme o sistema, o documento e a operação." },
      { question: "Quais notas fiscais posso emitir pelo EmitaGo?", answer: "O EmitaGo oferece emissão de NF-e, NFC-e, NFS-e, CT-e, CT-e OS, MDF-e e NFP-e, além de recursos relacionados ao CIOT. A disponibilidade deve ser confirmada para o enquadramento e a operação da empresa." },
      { question: "O EmitaGo é um sistema de notas fiscais online?", answer: "Sim. O acesso é feito pela internet, pelo navegador, em computador, tablet ou celular compatíveis, sem instalar um programa tradicional no computador." },
      { question: "Quanto custa o sistema de notas fiscais EmitaGo?", answer: "O preço é R$ 60,00 por CNPJ ativo/mês para até 5 CNPJs e R$ 40,00 por CNPJ ativo/mês acima de 5 CNPJs. O pagamento é antecipado; no mês pago, a emissão é ilimitada para aquele CNPJ. Não há fidelidade." },
      { question: "Posso usar o mesmo painel para mais de uma empresa?", answer: "Sim. É possível gerenciar múltiplos CNPJs no mesmo painel. A cobrança é individual por CNPJ ativo em cada mês de uso." },
      { question: "O sistema atende empresas do Simples Nacional?", answer: "O sistema atende empresas de diferentes segmentos e enquadramentos, mas a configuração fiscal e a disponibilidade de cada documento dependem da operação e das regras aplicáveis. Confirme os detalhes com a equipe e com a contabilidade." },
      { question: "Como escolher entre um emissor gratuito e um sistema pago?", answer: "Compare os documentos atendidos, limites de emissão, cadastro de produtos e serviços, integração com SEFAZ ou município, armazenamento de XML e DANFE, suporte, recursos de PDV e custo total. A melhor opção depende do volume e da complexidade da operação." },
      { question: "O EmitaGo emite NFS-e em qualquer município?", answer: "O EmitaGo possui integração com prefeituras de todo o Brasil, mas a disponibilidade depende da cidade, do padrão de integração e das regras aplicáveis. Consulte a equipe para confirmar seu município." }
    ],
    relatedSlugs: ["nfe-passo-a-passo", "nfse-servicos", "nfce-varejo", "cte-transporte"]
  },

  {
    slug: "cte-os",
    title: "CT-e OS — Conhecimento de Transporte para Outros Serviços",
    seoTitle: "Emissor de CT-e OS Online Modelo 67 | EmitaGo",
    description: "Emita CT-e OS modelo 67 online por R$ 60/CNPJ/mês: fretamento de passageiros e outros serviços. Consulte a disponibilidade no seu estado.",
    h1: "Emissor de CT-e OS online modelo 67",
    intro: "Emita e organize o Conhecimento de Transporte Eletrônico para Outros Serviços (CT-e OS), modelo 67, em uma plataforma online. O documento atende hipóteses específicas como transporte de pessoas por fretamento, transporte de valores e excesso de bagagem, conforme a legislação e o credenciamento aplicáveis.",
    benefits: [
      "Rotina online para emissão e organização do CT-e OS modelo 67, conforme disponibilidade do fluxo para a operação",
      "Organização dos dados do emitente, tomador e prestação de transporte",
      "Acesso aos documentos fiscais e informações da emissão",
      "Apoio à rotina de transporte em conjunto com os demais documentos atendidos pela plataforma",
      "Atendimento para confirmar enquadramento, estado e disponibilidade antes da contratação"
    ],
    audience: [
      "Empresas de transporte de passageiros por fretamento",
      "Agências de viagem que realizam transporte de pessoas em veículo próprio ou afretado",
      "Transportadores de valores, nas hipóteses previstas na legislação",
      "Transportadores de passageiros que precisam documentar excesso de bagagem conforme as regras fiscais"
    ],
    steps: [
      "Confirme se a atividade da empresa e a prestação se enquadram nas hipóteses de emissão do CT-e OS modelo 67.",
      "Verifique inscrição estadual, credenciamento fiscal e autorizações exigidas pela unidade federada e pelo órgão regulador.",
      "Configure os dados do emitente, tomador, modalidade e informações específicas da prestação.",
      "Assine digitalmente e transmita o CT-e OS ao ambiente autorizador da SEFAZ.",
      "Aguarde a autorização, mantenha o XML e disponibilize o DACTE OS conforme a operação."
    ],
    faq: [
      { question: "O que é CT-e OS modelo 67?", answer: "É o Conhecimento de Transporte Eletrônico para Outros Serviços, documento fiscal digital utilizado nas hipóteses previstas na legislação, como transporte de pessoas por fretamento, transporte de valores e excesso de bagagem." },
      { question: "Qual a diferença entre CT-e e CT-e OS?", answer: "O CT-e modelo 57 documenta serviços de transporte de cargas. O CT-e OS modelo 67 documenta outros serviços de transporte previstos na legislação, como fretamento de pessoas." },
      { question: "Quem precisa emitir CT-e OS?", answer: "Agências de viagem ou transportadores que realizam determinadas prestações intermunicipais, interestaduais ou internacionais de pessoas em veículo próprio ou afretado; transportadores de valores nas condições legais; e transportadores de passageiros para registrar excesso de bagagem, conforme a legislação." },
      { question: "Toda empresa de fretamento pode emitir CT-e OS automaticamente?", answer: "Não. A emissão depende do enquadramento da atividade, da inscrição estadual, do credenciamento na SEFAZ e das autorizações ou cadastros exigidos pelo órgão regulador competente em cada estado." },
      { question: "O que é DACTE OS?", answer: "É o documento auxiliar que representa graficamente o CT-e OS e permite identificar e consultar o documento eletrônico. Ele não substitui o XML autorizado." },
      { question: "O EmitaGo está disponível para qualquer empresa emitir CT-e OS?", answer: "A disponibilidade depende do estado, do enquadramento fiscal e da operação. Consulte a equipe do EmitaGo para confirmar o atendimento antes de contratar." }
    ],
    relatedSlugs: ["cte-os-modelo-67", "cte-transporte"]
  },

];

export function getSolutionBySlug(slug: string) {
  return solutionPages.find((page) => page.slug === slug);
}
