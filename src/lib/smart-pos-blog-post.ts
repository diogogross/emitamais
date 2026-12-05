import type { BlogPost } from "./blog-posts";

export const smartPosBlogPosts: BlogPost[] = [
  {
    slug: "como-emitir-nfce-na-smart-pos",
    category: "Notas Fiscais",
    title: "Como emitir NFC-e na Smart POS: o que conferir antes de contratar",
    seoTitle: "Como emitir NFC-e na Smart POS | EmitaGo",
    excerpt: "Entenda a diferença entre uma maquininha tradicional e uma Smart POS Android e confira os requisitos para usar PDV e emitir NFC-e no equipamento.",
    date: "02 Dec 2026",
    updatedAt: "02 Dec 2026",
    readMin: 6,
    image: "/images/blog/ibs-cbs-nfce-varejo.svg",
    imageWidth: 1200,
    imageHeight: 675,
    imageAlt: "Ilustração sobre NFC-e no varejo e os novos campos de IBS e CBS",
    author: "Equipe EmitaGo",
    content: [
      {
        type: "paragraph",
        text: "Muitas empresas pesquisam como emitir NFC-e diretamente na máquina de cartão. Isso pode ser possível em equipamentos Smart POS compatíveis, mas não significa que qualquer terminal de pagamento aceite um aplicativo de PDV fiscal. A compatibilidade depende do modelo, do sistema operacional, da integração e da configuração da operação.",
      },
      {
        type: "heading",
        text: "Smart POS é igual a uma maquininha tradicional?",
      },
      {
        type: "paragraph",
        text: "Não necessariamente. Uma Smart POS costuma ter sistema operacional e recursos para executar aplicativos. Já uma maquininha tradicional pode funcionar apenas com o software de pagamento fornecido pelo adquirente. Por isso, antes de contratar um sistema de PDV com NFC-e, confirme se o modelo permite instalar e utilizar o aplicativo fiscal compatível.",
      },
      {
        type: "heading",
        text: "O que verificar antes de emitir NFC-e na máquina?",
      },
      {
        type: "list",
        items: [
          "Modelo exato do equipamento e versão do sistema operacional.",
          "Disponibilidade e autorização para instalar o aplicativo de PDV.",
          "Compatibilidade confirmada pelo fornecedor do sistema e do equipamento.",
          "Conexão estável com a internet para a rotina de emissão.",
          "Credenciamento da empresa e requisitos fiscais da SEFAZ da sua UF.",
          "Certificado digital, CSC e demais configurações exigidas para a NFC-e, conforme o estado e o enquadramento.",
          "Cadastro de produtos, preços e tributação revisado com a contabilidade.",
          "Como o pagamento e a emissão fiscal se comunicam: integração automática ou etapas separadas.",
        ],
      },
      {
        type: "heading",
        text: "Como funciona a emissão de NFC-e no PDV?",
      },
      {
        type: "paragraph",
        text: "Em uma operação compatível, a equipe registra os itens da venda no PDV, confere os dados fiscais e transmite a NFC-e para autorização. Após a autorização, o documento auxiliar com QR Code pode ser disponibilizado ao consumidor conforme o fluxo configurado. A integração com o pagamento deve ser confirmada para cada equipamento; não presuma que a venda e a emissão fiscal serão concluídas automaticamente em qualquer Smart POS.",
      },
      {
        type: "heading",
        text: "Passo a passo para escolher um PDV com Smart POS",
      },
      {
        type: "list",
        items: [
          "Informe ao fornecedor a marca, o modelo e a versão do sistema do equipamento.",
          "Confirme se o aplicativo de PDV e a emissão de NFC-e são compatíveis com esse modelo.",
          "Valide com a contabilidade os requisitos fiscais da empresa e da UF.",
          "Peça uma demonstração do fluxo de venda, pagamento e emissão antes de contratar.",
          "Confira os valores por CNPJ, o modelo de cobrança e se existe taxa de implementação.",
        ],
      },
      {
        type: "heading",
        text: "O EmitaGo funciona em qualquer Smart POS?",
      },
      {
        type: "paragraph",
        text: "Não. A compatibilidade depende do modelo, do sistema operacional e da configuração. Consulte a equipe do EmitaGo antes de contratar para confirmar se o equipamento atende à sua operação. Não cobramos taxa de implementação; o plano é pré-pago por CNPJ ativo e mês de uso.",
      },
      {
        type: "heading",
        text: "Perguntas frequentes",
      },
      {
        type: "heading",
        text: "Posso emitir NFC-e em qualquer máquina de cartão?",
      },
      {
        type: "paragraph",
        text: "Não. É necessário um equipamento compatível com o aplicativo de PDV e com o fluxo fiscal. Máquinas tradicionais e modelos Smart POS podem ter recursos diferentes.",
      },
      {
        type: "heading",
        text: "A NFC-e sai automaticamente quando o cliente paga?",
      },
      {
        type: "paragraph",
        text: "Isso depende da integração entre o PDV, o equipamento e o sistema de pagamento. Confirme o funcionamento no modelo específico antes de contratar.",
      },
      {
        type: "heading",
        text: "Existe taxa de implementação para usar o EmitaGo?",
      },
      {
        type: "paragraph",
        text: "Não. O EmitaGo não cobra taxa de implementação. O uso é pré-pago por CNPJ ativo e mês de uso, conforme os valores do plano.",
      },
    ],
  },
];
