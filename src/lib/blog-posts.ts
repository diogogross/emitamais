import { transportBlogPosts } from "./transport-blog-posts";
import { sefazStatusBlogPosts } from "./sefaz-status-blog-post";
import { smartPosBlogPosts } from "./smart-pos-blog-post";
import { contraCteBlogPosts } from "./contra-cte-blog-posts";
import { sefazSupportBlogPosts } from "./sefaz-support-blog-posts";
import { nfeOperacoesBlogPosts } from "./nfe-operacoes-blog-posts";
import { nfceBlogPosts } from "./nfce-blog-posts";
import { cnpjTecnicoBlogPosts } from "./cnpj-tecnico-blog-posts";
import { nfseBlogPosts } from "./nfse-blog-posts";
import { profissaoBlogPosts } from "./profissao-blog-posts";
import { noticiasBlogPosts } from "./noticias-blog-posts";

export type BlogSection =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] }
  | { type: "quote"; text: string; cite?: string }
  | { type: "image"; src: string; alt: string; caption?: string }
  | { type: "source"; label: string; href: string };

export type BlogPost = {
  slug: string;
  category: "Notas Fiscais" | "Transporte" | "Certificado Digital";
  title: string;
  seoTitle?: string;
  excerpt: string;
  date: string;
  updatedAt?: string;
  readMin: number;
  image: string;
  imageWidth?: number;
  imageHeight?: number;
  imageAlt?: string;
  author: string;
  content: BlogSection[];
};

export const blogPosts: BlogPost[] = [
  ...noticiasBlogPosts,
  ...transportBlogPosts,
  ...sefazStatusBlogPosts,
  ...smartPosBlogPosts,
  ...contraCteBlogPosts,
  ...sefazSupportBlogPosts,
  ...nfeOperacoesBlogPosts,
  ...nfceBlogPosts,
  ...cnpjTecnicoBlogPosts,
  ...nfseBlogPosts,
  ...profissaoBlogPosts,
  {
    slug: "como-instalar-certificado-digital-a1",
    category: "Certificado Digital",
    title: "Como instalar certificado digital A1 sem travar a nota",
    seoTitle: "Como instalar certificado digital A1 sem travar a nota | EmitaGo",
    excerpt:
      "Comprou o A1 e a nota não sai? Instale o arquivo .pfx no Windows ou direto no emissor, teste onde ele ficou e resolva senha errada e certificado que não aparece.",
    date: "27 Dec 2026",
    updatedAt: "27 Dec 2026",
    readMin: 7,
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80",
    imageWidth: 1200,
    imageHeight: 800,
    imageAlt: "Empresa instalando certificado digital A1 para emitir nota fiscal",
    author: "Equipe EmitaGo",
    content: [
      { type: "paragraph", text: "“Certificado digital A1 como instalar” é a consulta de certificado que mais aparece para a EmitaGo no Google — e a dor é conhecida: a empresa compra o certificado, recebe um arquivo .pfx, mas a nota continua sem sair. Na maioria dos casos não é defeito do certificado: ele foi instalado no lugar errado, no usuário errado do Windows, ou só no computador quando o emissor que assina a nota fica na nuvem. Neste passo a passo você instala o A1 no Windows, no Mac e direto no sistema emissor, confere onde ele ficou e testa se está funcionando — antes de travar a próxima venda." },
      { type: "heading", text: "Exemplo prático (revisão editorial EmitaGo)" },
      { type: "list", items: ["A1 instalado só no PC não emite na nuvem: instale/importe no emissor, teste a senha e confira a validade antes da primeira nota.", "Confira na fonte oficial citada nesta matéria antes de decidir: prazo e regra mudam por estado, município e regime.", "Guarde XML, protocolo e comprovante: é o que prova a operação em fiscalização."] },
      { type: "heading", text: "Antes de instalar: arquivo .pfx e senha na mão" },
      { type: "paragraph", text: "O certificado A1 é um arquivo (extensão .pfx ou .p12) protegido por senha, válido por 12 meses. Para instalar, você precisa de duas coisas: o arquivo original baixado na emissão e a senha criada naquele momento. Guarde os dois separados: o arquivo pode ficar numa pasta de backup, a senha num gerenciador de senhas — nunca no nome da pasta nem junto do arquivo." },
      { type: "paragraph", text: "Atenção a um ponto que pega muita gente: a senha do A1 não pode ser recuperada nem redefinida pela certificadora. Pelas regras da ICP-Brasil, a Autoridade Certificadora não mantém cópia da sua chave privada nem das suas senhas. Se você perdeu a senha e não tem o certificado instalado em nenhum computador, o caminho é emitir um certificado novo. Por isso, instalar certo e guardar backup hoje evita pagar outro certificado amanhã." },
      { type: "heading", text: "Como instalar o certificado A1 no Windows" },
      { type: "list", items: [
        "Salve o arquivo .pfx numa pasta do computador (fora da pasta de downloads e fora do e-mail) e dê dois cliques nele. Abre o Assistente para Importação de Certificados do Windows.",
        "Escolha “Usuário Atual” e clique em Avançar. Essa escolha importa: o certificado fica visível só para esse usuário do Windows. Se outra pessoa usa outro login no mesmo PC, ela não vai enxergar o certificado.",
        "Confira o caminho do arquivo e avance até a tela da senha. Digite a senha criada na emissão, respeitando maiúsculas e minúsculas.",
        "Na mesma tela aparece “Marcar esta chave como exportável”. Marque se você precisa gerar cópia de segurança ou levar o certificado para outro computador depois; não marque em computador compartilhado, porque quem usa aquela máquina poderia exportar uma cópia.",
        "Deixe o repositório em “Selecionar automaticamente” e avance. Se o Windows mostrar um aviso de segurança sobre instalar o certificado da autoridade certificadora, clique em Sim.",
        "Ao aparecer “A importação obteve êxito”, clique em OK, feche o navegador e abra de novo antes de testar em site que pede certificado, como o e-CAC.",
      ] },
      { type: "heading", text: "Como instalar o certificado A1 no Mac" },
      { type: "paragraph", text: "No Mac, abra o aplicativo Acesso às Chaves, vá em Arquivo > Importar Itens, selecione o arquivo .pfx ou .p12, escolha a chave de destino (login) e informe a senha do certificado quando o sistema pedir. Depois, confira se o nome da empresa ou do titular aparece na lista de certificados com a validade correta." },
      { type: "heading", text: "O erro mais comum: instalar no PC e emitir pela nuvem" },
      { type: "paragraph", text: "Se o seu emissor de notas roda na internet (sistema em nuvem, acessado pelo navegador), instalar o A1 só no Windows não resolve: quem assina a NF-e, a NFC-e, o CT-e ou o MDF-e é o servidor do emissor, não o seu computador. Nesse caso, o arquivo .pfx e a senha precisam ser cadastrados dentro do próprio sistema emissor, na tela de certificado da empresa. É lá que o sistema lê o titular e a validade e passa a assinar as notas sozinho." },
      { type: "paragraph", text: "Resumo prático: certificado instalado no Windows serve para e-CAC, assinatura de documentos e programas instalados no PC. Certificado cadastrado no emissor em nuvem serve para a nota sair. Muita empresa precisa dos dois lugares — e é exatamente essa confusão que faz a nota travar mesmo com o certificado pago e válido." },
      { type: "heading", text: "Onde fica o certificado instalado e como testar" },
      { type: "list", items: [
        "No Windows, aperte Windows + R, digite certmgr.msc e abra Pessoal > Certificados. Ali ficam os certificados do usuário atual, com titular, emissor e data de validade.",
        "Dê dois cliques no seu certificado: na aba Geral, confira o nome do titular (empresa ou pessoa física), o período de validade e, na parte de baixo, a informação de que você tem uma chave privada correspondente. Sem chave privada, o certificado aparece na lista mas não assina nada — reinstale pelo arquivo .pfx original.",
        "Na aba Caminho de Certificação, a cadeia deve ir do seu certificado até a AC Raiz da ICP-Brasil, sem aviso de erro.",
        "Teste de verdade: entre no e-CAC escolhendo “Seu certificado digital” ou assine um PDF de teste e confira no verificador oficial do ITI. Por fim, confira no emissor se titular e validade exibidos são os do certificado novo.",
      ] },
      { type: "heading", text: "Erros na instalação e como resolver" },
      { type: "list", items: [
        "“Senha incorreta”: quase sempre é a senha errada — a do arquivo .pfx é a criada na emissão, diferente da senha de revogação e da senha do sistema emissor. Confira maiúsculas, minúsculas e caracteres especiais. Se ninguém sabe a senha e não há instalação exportável em outro computador, é preciso emitir um certificado novo.",
        "Certificado não aparece no site ou no navegador: feche e reabra o navegador; confira se você está no mesmo usuário do Windows onde instalou; e veja no certmgr.msc se ele está em Pessoal > Certificados e dentro da validade.",
        "Certificado vencido na lista: o A1 vale 12 meses e vencido não assina nota nova. Não existe prorrogação — é uma nova emissão, com nova validação. Veja o passo a passo em [certificado digital vencido: dá para renovar?](https://www.emitago.com.br/blog/certificado-digital-vencido-da-para-renovar).",
        "Titular errado (e-CPF no lugar do e-CNPJ): nota de empresa é assinada com o certificado do CNPJ da empresa. Se comprou o modelo errado, não há ajuste na instalação — fale com a certificadora antes de tentar emitir. A diferença está em [e-CNPJ ou e-CPF: qual certificado comprar?](https://www.emitago.com.br/blog/e-cnpj-e-cpf-diferencas).",
        "Arquivo .pfx perdido: se o certificado está instalado e exportável num computador, gere uma cópia nova pelo certmgr.msc (botão direito > Todas as Tarefas > Exportar, com a chave privada) e guarde com senha nova. Sem arquivo, sem instalação e sem senha, só resta emitir outro.",
      ] },
      { type: "heading", text: "Perguntas frequentes" },
      { type: "heading", text: "Posso instalar o mesmo A1 em outro computador?" },
      { type: "paragraph", text: "Pode. O A1 é um arquivo: com o .pfx e a senha, você instala em quantos computadores e sistemas precisar — é a vantagem dele para quem emite nota por sistema. Só não espalhe cópias sem controle: quem tem arquivo e senha assina em nome da empresa." },
      { type: "heading", text: "Preciso mandar o certificado para o contador?" },
      { type: "paragraph", text: "Na maioria dos casos, não. Para o contador acessar seus dados na Receita Federal, o caminho certo é a procuração eletrônica no e-CAC, sem entregar arquivo e senha para ninguém. Entenda em [certificado do contador e procuração](https://www.emitago.com.br/blog/certificado-contador-procuracao)." },
      { type: "heading", text: "O certificado A1 vai acabar em 2027? Vale instalar um novo?" },
      { type: "paragraph", text: "Não é o fim do A1 que a sua empresa usa para emitir nota. A Resolução CG ICP-Brasil nº 221, de 11 de dezembro de 2026, prorrogou até 31 de março de 2027 apenas a emissão de A1 e A3 na cadeia V10, para uso restrito em aplicações específicas. O A1 comum, na cadeia V5, pode ser emitido e usado até 2 de março de 2029 — um certificado de 12 meses emitido agora vence bem antes disso. Detalhes em [certificado A1/A3 na cadeia V10 até 31 de março de 2027](https://www.emitago.com.br/blog/certificado-a1-a3-cadeia-v10-emissao-ate-31-marco-2027)." },
      { type: "heading", text: "Quanto custa o certificado A1 e onde comprar" },
      { type: "paragraph", text: "Na EmitaGo, o certificado digital A1 (CPF ou CNPJ, 12 meses) custa R$ 129,90, com emissão 100% online por videoconferência em parceria com a Autêntica Autoridade Certificadora (Grupo Raizato), via plataforma CertControl. Você valida por vídeo, baixa o arquivo .pfx e instala seguindo este passo a passo — ou cadastra direto no emissor. Veja a página do [certificado digital A1](https://www.emitago.com.br/certificado-digital)." },
      { type: "heading", text: "Certificado instalado, nota saindo: resolva os dois juntos" },
      { type: "paragraph", text: "Se a nota travou por causa do certificado, dá para sair com tudo funcionando de uma vez: o A1 por R$ 129,90 e o emissor EmitaGo por R$ 60,00 por CNPJ/mês (R$ 40,00 por CNPJ acima de 5 CNPJs), com NF-e, NFC-e, NFS-e, CT-e, MDF-e e CIOT no mesmo sistema, sem fidelidade e com suporte humano das 07h às 00h. Veja os [planos](https://www.emitago.com.br/planos), conheça o [certificado digital A1](https://www.emitago.com.br/certificado-digital) e chame a equipe no [WhatsApp](https://wa.me/5554991193146?text=Ol%C3%A1%2C%20preciso%20de%20ajuda%20para%20instalar%20meu%20certificado%20digital%20A1.) que a gente confere com você onde o certificado precisa estar para a nota sair." },
      { type: "heading", text: "Fontes oficiais para consulta" },
      { type: "source", label: "ITI — Resolução CG ICP-Brasil nº 221/2026 (cadeia V10 até 31/03/2027)", href: "https://repositorio.iti.gov.br/resolucoes/Resolucao221_altera_Resolucao_211.htm" },
      { type: "source", label: "ITI — Termo de titularidade: AC não mantém cópia da chave privada nem das senhas", href: "https://www.gov.br/iti/pt-br/central-de-conteudo/ade-icp-05-b-pj-v-2-0-pdf" },
    ],
  },
{
  "slug": "como-cancelar-nfse-prazo-e-substituicao",
  "category": "Notas Fiscais",
  "title": "Cancelar NFS-e: passou do prazo da prefeitura, a nota errada vira imposto",
  "seoTitle": "Cancelar NFS-e: passou do prazo, vira imposto | EmitaGo",
  "excerpt": "NFS-e errada ou duplicada? Cancele antes do prazo da prefeitura — depois vira análise fiscal e a nota continua contando na receita e no DAS. Motivos 1, 2 e 9 e quando substituir.",
  "date": "09 Dec 2026",
  "updatedAt": "26 Dec 2026",
  "readMin": 7,
  "image": "/images/blog/nfse-nacional-simples.svg",
  "imageWidth": 1200,
  "imageHeight": 675,
  "imageAlt": "Ilustração sobre NFS-e nacional e emissão de nota fiscal de serviço",
  "author": "Equipe EmitaGo",
  "content": [
    {
      "type": "paragraph",
      "text": "Emitiu a NFS-e com o valor errado, em duplicidade, ou o serviço acabou não acontecendo? “Como cancelar NFS-e” é uma das dúvidas mais frequentes de quem presta serviço — e a resposta tem um detalhe que pega muita gente de surpresa: não existe um prazo único para todo o Brasil. O cancelamento é um evento registrado na nota já autorizada, feito pelo prestador no Emissor Nacional, dentro do prazo que o município definiu. Este guia explica quem pode cancelar, até quando, os motivos aceitos e quando a saída é substituir a nota em vez de cancelar. Para emitir e cancelar NFS-e sem depender do portal, veja o [emissor de NFS-e da EmitaGo](https://www.emitago.com.br/solucoes/nfse) — [R$ 60,00 por CNPJ/mês](https://www.emitago.com.br/planos), pré-pago, sem fidelidade."
    },
      { type: "heading", text: "Exemplo prático (revisão editorial EmitaGo)" },
      { type: "list", items: ["NFS-e com valor errado dentro do prazo da prefeitura: cancele ou substitua pelo portal; fora do prazo, processo administrativo.", "Confira na fonte oficial citada nesta matéria antes de decidir: prazo e regra mudam por estado, município e regime.", "Guarde XML, protocolo e comprovante: é o que prova a operação em fiscalização."] },
    {
      "type": "heading",
      "text": "O que é o cancelamento da NFS-e"
    },
    {
      "type": "paragraph",
      "text": "Cancelar a NFS-e é registrar um evento de cancelamento vinculado à nota já autorizada, com um motivo oficial e uma justificativa por escrito. A nota não some: ela continua consultável, agora com a situação cancelada, e o histórico fiscal fica rastreável. O cancelamento é o caminho certo quando a nota não deveria existir — o serviço não foi prestado, o cliente desistiu ou a nota saiu em duplicidade. Se o serviço aconteceu e só um dado saiu errado, o caminho costuma ser outro: a substituição, explicada mais abaixo."
    },
    {
      "type": "heading",
      "text": "Quem pode cancelar a NFS-e"
    },
    {
      "type": "paragraph",
      "text": "Só quem emitiu a nota pode cancelá-la: o prestador, pelo Emissor Nacional ou pelo sistema que gerou a nota. O tomador não cancela. Ele pode rejeitar a nota na manifestação, mas a rejeição só registra a discordância — a nota continua emitida até o prestador cancelar ou substituir. A prefeitura, por sua vez, pode cancelar a nota de ofício, sem pedido do contribuinte, mesmo que ela já tenha confirmação. Se o seu cliente disse que “rejeitou” a nota, confira a situação dela na consulta: a rejeição é prova, não é o cancelamento em si."
    },
    {
      "type": "heading",
      "text": "Qual é o prazo para cancelar a NFS-e"
    },
    {
      "type": "paragraph",
      "text": "Não há um prazo nacional único. Cada município parametriza as regras de cancelamento: o prazo máximo, um valor limite, se aceita cancelar nota sem tomador identificado e se aceita cancelar nota com imposto já recolhido. Sem prazo definido pelo município, o sistema aplica o teto de 730 dias. Os prazos variam muito de cidade para cidade: Maringá (PR), por exemplo, dá 60 dias contados da emissão para cancelar ou substituir de forma automatizada, e Mucambo (CE) adota 10 dias. Descubra o prazo da prefeitura onde a nota foi emitida antes de contar com o cancelamento — e não use o prazo de outra cidade como se valesse na sua."
    },
    {
      "type": "heading",
      "text": "Quais motivos de cancelamento são aceitos"
    },
    {
      "type": "paragraph",
      "text": "O padrão nacional aceita só três códigos de motivo para o evento de cancelamento, com justificativa obrigatória de 15 a 255 caracteres: 1 — erro na emissão; 2 — serviço não prestado; 9 — outros. Escreva a justificativa com o fato concreto — o que aconteceu, e por que a nota não deveria existir — porque ela fica registrada no evento. Se o pedido esbarrar numa regra do município, como prazo vencido ou imposto já recolhido, o sistema recusa o cancelamento direto e oferece transformar o pedido numa solicitação de análise fiscal."
    },
    {
      "type": "heading",
      "text": "Passo a passo para cancelar no Emissor Nacional"
    },
    {
      "type": "list",
      "items": [
        "Confirme que a nota está autorizada. Só nota autorizada tem o que cancelar: se ela foi rejeitada, corrija os dados e emita de novo.",
        "Confira as regras da prefeitura do município emissor: prazo, limite de valor e exigência de tomador identificado.",
        "Entre no Emissor Nacional com o acesso da empresa e abra NFS-e Emitidas.",
        "Localize a nota pelos filtros de pesquisa e, nas ações da linha da nota, escolha Cancelar NFS-e.",
        "Informe o motivo do cancelamento (1, 2 ou 9) e a justificativa, ambos obrigatórios.",
        "Confirme. O sistema gera o evento de cancelamento vinculado à nota, que segue consultável em Visualizar NFS-e.",
        "Confira o status na consulta, que é o dado oficial, e avise o cliente e o contador para a nota sair dos lançamentos dos dois lados."
      ]
    },
    {
      "type": "heading",
      "text": "Cancelar ou substituir: qual dos dois usar"
    },
    {
      "type": "paragraph",
      "text": "A diferença é simples: cancelar desfaz a nota; substituir emite uma nova no lugar. Na substituição, você envia uma nova DPS — a declaração que gera a nota — com a chave de acesso da nota antiga. O sistema cancela a original por um Cancelamento por Substituição e vincula as duas notas, mantendo o histórico. Use o cancelamento quando o serviço não aconteceu, houve desistência ou a nota saiu duplicada. Use a substituição quando o serviço foi prestado normalmente, mas é preciso corrigir um dado — valor, descrição ou tomador, por exemplo. O prazo da substituição também é do município, e há limites: só os motivos 01 e 02, de desenquadramento e enquadramento, permitem substituir em qualquer situação. Em caso de dúvida entre os dois, pergunte ao contador antes de enviar."
    },
    {
      "type": "heading",
      "text": "Passou do prazo: o que fazer"
    },
    {
      "type": "paragraph",
      "text": "Passado o prazo do município, o cancelamento deixa de ser automático e vira processo na prefeitura. O caminho é a solicitação de cancelamento por análise fiscal, com os mesmos três motivos e a mesma justificativa de 15 a 255 caracteres: a prefeitura analisa e registra o deferimento ou o indeferimento na própria nota. Em Maringá, por exemplo, depois dos 60 dias o pedido exige processo administrativo e análise do auditor tributário. Não tente “resolver” emitindo outra nota por cima ou deixando a nota errada no ar: enquanto ela estiver autorizada, ela conta na sua receita e pode gerar imposto a pagar."
    },
    {
      "type": "heading",
      "text": "E o DAS? A nota cancelada sai da receita"
    },
    {
      "type": "paragraph",
      "text": "No Simples Nacional, a nota cancelada sai da receita bruta — mas se a nota era de um mês já apurado, o PGDAS-D pode precisar de retificação para refletir a exclusão. Cancele a nota primeiro e ajuste a apuração depois, com o contador, para não pagar imposto sobre um serviço que não aconteceu. Desde 1º de novembro de 2026, ME e EPP do Simples Nacional emitem a NFS-e exclusivamente pelo Emissor Nacional, pela data de competência do serviço — o cancelamento e a substituição dessas notas também passam por ele."
    },
    {
      "type": "heading",
      "text": "Perguntas frequentes"
    },
    {
      "type": "heading",
      "text": "O cliente rejeitou a nota. Ela já está cancelada?"
    },
    {
      "type": "quote",
      "text": "Não. A rejeição do tomador é só o registro da discordância dele. A nota continua com a situação “emitida” até o prestador cancelar ou substituir, ou a prefeitura cancelar de ofício. Confira a situação na consulta e faça o cancelamento ou a substituição você mesmo."
    },
    {
      "type": "heading",
      "text": "Posso cancelar uma NFS-e com o ISS já recolhido?"
    },
    {
      "type": "paragraph",
      "text": "Depende do município. Cada prefeitura define se aceita cancelar nota com tributo recolhido; se a sua não aceitar, o sistema recusa o pedido e o caminho é a análise fiscal. Se o imposto foi pago a maior, o direito de pedir a restituição segue as regras do município e o prazo geral de cinco anos do crédito tributário — confirme com o contador."
    },
    {
      "type": "heading",
      "text": "Errei só o valor da nota. Preciso cancelar?"
    },
    {
      "type": "paragraph",
      "text": "Em geral, não: se o serviço foi prestado, o caminho é a substituição, que emite uma nota nova e cancela a antiga por substituição, mantendo as duas vinculadas. O cancelamento é para a nota que não deveria existir. Se o erro for em campo que a substituição não corrige, confirme o procedimento com o contador antes de enviar."
    },
    {
      "type": "heading",
      "text": "Como emitir NFS-e com o EmitaGo"
    },
    {
      "type": "paragraph",
      "text": "O EmitaGo emite NFS-e no padrão nacional, com cadastro de serviços favoritos e consulta das notas emitidas, por R$ 60,00 por CNPJ ativo em cada mês de uso — R$ 40,00 por CNPJ acima de 5 CNPJs — com pagamento antecipado, emissão ilimitada no mês pago e sem fidelidade. O cancelamento e a substituição seguem as regras do município emissor e o fluxo do Emissor Nacional. Conheça os planos em /planos e a página da solução em /solucoes/nfse."
    },
    {
      "type": "heading",
      "text": "Fontes oficiais"
    },
    {
      "type": "source",
      "label": "Portal Nacional da NFS-e — perguntas frequentes (cancelamento, itens 9.1 a 9.6, e substituição, itens 10.1 a 10.5)",
      "href": "https://www.gov.br/nfse/pt-br/copy_of_perguntas-frequentes/copy_of_faq-nfs-e"
    },
    {
      "type": "source",
      "label": "Receita Federal — NFS-e nacional obrigatória para ME e EPP do Simples desde 1º/11/2026",
      "href": "https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/agosto/simples-nacional-nfs-e-nacional-sera-obrigatoria-para-me-e-epp-a-partir-de-1o-de-novembro-de-2026"
    },
    {
      "type": "source",
      "label": "Prefeitura de Mucambo (CE) — cancelamento e substituição de NFS-e, prazos municipais",
      "href": "https://mucambo.ce.gov.br/cancelamento-e-substituicao-de-nfs-e/"
    }
  ]
},
{
  "slug": "danfe-simplificado-o-que-e-quando-usar",
  "category": "Notas Fiscais",
  "title": "DANFE simplificado fora da regra não acoberta a carga: quando vale (e o Tipo 2 de 2026)",
  "seoTitle": "DANFE simplificado fora da regra não acoberta a carga | EmitaGo",
  "excerpt": "Usou DANFE simplificado fora das hipóteses da lei? O papel não acoberta a mercadoria. Veja quando vale, o Tipo 2 de 2026 e como consultar pela chave de acesso.",
  "date": "07 Dec 2026",
  "updatedAt": "27 Dec 2026",
  "readMin": 7,
  "image": "/images/blog/nfe-danfe.svg",
  "imageWidth": 1600,
  "imageHeight": 900,
  "imageAlt": "Ilustração sobre DANFE simplificado da NF-e",
  "author": "Equipe EmitaGo",
  "content": [
    {
      "type": "paragraph",
      "text": "A consulta por DANFE simplificado é uma das mais frequentes sobre NF-e no Google: quem vende fora do estabelecimento, emite etiqueta de remessa ou atende no balcão quer saber se pode usar a versão reduzida do documento auxiliar — e em que situações ela é válida. A resposta curta é que o DANFE simplificado existe há anos, mas só vale nas hipóteses previstas na legislação: fora delas, o papel não acoberta a mercadoria. Em 2026, ele ganhou ainda uma variação nova, o Tipo 2, e um novo leiaute ligado à Reforma Tributária. Este guia explica cada caso. Para emitir NF-e com DANFE e XML organizados, veja o [sistema de emissão de NF-e](https://www.emitago.com.br/solucoes/nfe) e os [planos de R$ 60/CNPJ/mês](https://www.emitago.com.br/planos)."
    },
      { type: "heading", text: "Exemplo prático (revisão editorial EmitaGo)" },
      { type: "list", items: ["Entrega com DANFE simplificado fora das hipóteses permitidas não acoberta a carga: confira o tipo antes de liberar o caminhão.", "Confira na fonte oficial citada nesta matéria antes de decidir: prazo e regra mudam por estado, município e regime.", "Guarde XML, protocolo e comprovante: é o que prova a operação em fiscalização."] },
    {
      "type": "heading",
      "text": "O que é o DANFE simplificado"
    },
    {
      "type": "paragraph",
      "text": "O DANFE simplificado é a versão reduzida do Documento Auxiliar da Nota Fiscal Eletrônica. Ele mantém os dados essenciais da operação — emitente, destinatário, chave de acesso de 44 dígitos, valores totais e protocolo de autorização — sem todos os quadros do leiaute completo. A base legal é o Ajuste SINIEF 07/2005, que na cláusula nona define o DANFE e as situações em que a versão simplificada pode ser usada. Como o DANFE completo, ele não é a nota fiscal: o documento com validade jurídica continua sendo o XML da NF-e, assinado e autorizado pela SEFAZ."
    },
    {
      "type": "heading",
      "text": "Quando o DANFE simplificado pode ser usado"
    },
    {
      "type": "list",
      "items": [
        "Venda fora do estabelecimento (§ 5º-A da cláusula nona): o DANFE Simplificado pode ser impresso em qualquer tipo de papel, em tamanho inferior ao A4. É o caso clássico do vendedor externo, que emite a nota fora da loja ou do escritório.",
        "Remessas com etiqueta (§ 15): o DANFE Simplificado - Etiqueta, impresso em formato de etiqueta e fixado na mercadoria ou na embalagem.",
        "Varejo ao consumidor final com entrega (§ 16): o DANFE pode ser apresentado em meio eletrônico, desde que emitido o MDF-e. Na prática, nessa hipótese o documento pode nem ser impresso.",
        "Atenção: o formato reduzido não é uma escolha livre. Cada hipótese tem condições próprias e a legislação do estado pode detalhar as regras. Antes de deixar de imprimir o modelo completo, leia a cláusula nona do Ajuste SINIEF 07/2005 e confirme a regra aplicável à operação."
      ]
    },
    {
      "type": "heading",
      "text": "DANFE Simplificado Tipo 2: a novidade de 2026"
    },
    {
      "type": "paragraph",
      "text": "Em 2026 surgiu uma variação nova para o balcão: o DANFE Simplificado Tipo 2, tratado nas Notas Técnicas 2026.002 e 2026.003. A especificação do Tipo 2 (NT 2026.003) entrou em produção em 03/08/2026. A NT 2026.002 v1.11 trata das operações presenciais e não presenciais com esse documento, da contingência off-line e de restrições à NF-e que referencia NFC-e. As regras de validação I08-180, BA02-35 e VC02-40 foram adiadas para 14/12/2026. Datas de nota técnica mudam com frequência, por isso confira a versão vigente no Portal DF-e da SVRS antes de usar o novo formato."
    },
    {
      "type": "heading",
      "text": "O novo leiaute do DANFE da Reforma Tributária"
    },
    {
      "type": "paragraph",
      "text": "A NT 2026.010 v1.00, de outubro de 2026, cria um novo leiaute de impressão do DANFE da NF-e (modelo 55), com produção prevista para 01/12/2026. As mudanças principais são: o cabeçalho ganha o CRT e um espaço reservado para o tipo de regime de apuração do IBS e da CBS; a área de totais ganha o quadro Total do IBS/CBS/IS, com CBS, IBS UF, IBS Município, Imposto Seletivo e os valores monofásicos; e cada item mostra o cClassTrib, a base, as alíquotas e os valores de IBS, CBS e IS, com a alíquota efetiva quando há redução."
    },
    {
      "type": "paragraph",
      "text": "A versão 1.10 da NT, aprovada pelo Ato Técnico Conjunto nº 14, de 03/12/2026, determina que o valor unitário e o total de cada item mostrem o preço anunciado ao comprador — no varejo, o preço de gôndola — já com IBS, CBS e IS. Até o XML ter campo próprio para o valor final, esse valor impresso pode diferir de vUnCom e vProd, sem alterar o XML. A produção da v1.10 vai até 01/2027. Na prática, o DANFE novo apenas exibe o que já vai no grupo de IBS e CBS do arquivo: se o XML não traz o grupo, o DANFE não tem o que mostrar."
    },
    {
      "type": "heading",
      "text": "DANFE simplificado x DANFE completo x DANFE NFC-e"
    },
    {
      "type": "list",
      "items": [
        "DANFE completo: o leiaute cheio do Manual de Orientação do Contribuinte, com todos os quadros — produtos, impostos, transporte, fatura e dados adicionais. É o padrão para acompanhar a mercadoria em circulação.",
        "DANFE simplificado: a versão reduzida, válida apenas nas hipóteses previstas — venda fora do estabelecimento, etiqueta de remessa e Tipo 2 no balcão. Mantém a chave de acesso e os dados essenciais da operação.",
        "DANFE NFC-e: o documento da NFC-e (modelo 65), impresso em bobina e com QR Code de consulta. Tem leiaute e regras diferentes e não deve ser confundido com o DANFE simplificado da NF-e."
      ]
    },
    {
      "type": "heading",
      "text": "Como consultar e imprimir o DANFE simplificado"
    },
    {
      "type": "list",
      "items": [
        "Gere o DANFE somente depois da Autorização de Uso da NF-e, salvo nas hipóteses de contingência, em que o documento traz a indicação da modalidade usada.",
        "Confira se a chave de acesso de 44 dígitos e o protocolo de autorização estão legíveis: são eles que permitem consultar a nota.",
        "Para consultar, informe a chave no Portal Nacional da NF-e ou no portal da SEFAZ autorizadora e confira se a situação é autorizada e se emitente, destinatário, valor total e itens conferem.",
        "Guarde o XML e o protocolo de autorização: o DANFE não substitui o arquivo eletrônico, que deve ser mantido por 5 anos.",
        "Se a nota foi cancelada ou rejeitada, o DANFE impresso não acoberta a mercadoria. Consulte a chave antes de aceitar ou despachar a carga."
      ]
    },
    {
      "type": "heading",
      "text": "Erros comuns com o DANFE simplificado"
    },
    {
      "type": "list",
      "items": [
        "Usar o modelo simplificado fora das hipóteses previstas: o formato reduzido não vale para qualquer operação.",
        "Imprimir antes da autorização e despachar a mercadoria com um DANFE sem validade.",
        "Guardar só o PDF e descartar o XML: quem emite NF-e precisa do arquivo eletrônico e do protocolo.",
        "Confundir o DANFE simplificado com o DANFE NFC-e, que é o documento do modelo 65.",
        "Usar um leiaute antigo sem verificar a versão vigente do Manual de Orientação do Contribuinte e das notas técnicas."
      ]
    },
    {
      "type": "heading",
      "text": "Perguntas frequentes"
    },
    {
      "type": "heading",
      "text": "O DANFE simplificado tem valor fiscal?"
    },
    {
      "type": "quote",
      "text": "Não. Assim como o DANFE completo, ele é apenas a representação auxiliar da NF-e. O documento fiscal é o XML assinado com certificado digital e autorizado pela SEFAZ. Um DANFE pode existir sem nota válida: se a nota foi rejeitada ou cancelada, o papel continua impresso, mas não acoberta nada."
    },
    {
      "type": "heading",
      "text": "Posso imprimir o DANFE simplificado em qualquer papel?"
    },
    {
      "type": "paragraph",
      "text": "Na venda fora do estabelecimento, sim: o § 5º-A da cláusula nona permite qualquer tipo de papel em tamanho inferior ao A4. Nas demais hipóteses valem as regras próprias de cada formato — etiqueta, meio eletrônico ou Tipo 2. Confirme o leiaute vigente no Manual de Orientação do Contribuinte antes de imprimir."
    },
    {
      "type": "heading",
      "text": "O DANFE substitui a NF-e?"
    },
    {
      "type": "paragraph",
      "text": "Não. O DANFE é uma representação simplificada da NF-e, usada para acompanhar a mercadoria e para consultar a nota pela chave de acesso. Quem recebe a mercadoria deve conferir a chave no portal oficial, porque só a consulta confirma se a nota está autorizada."
    },
    {
      "type": "heading",
      "text": "Como gerar o DANFE simplificado na rotina da empresa"
    },
    {
      "type": "paragraph",
      "text": "Um emissor de NF-e deve manter coerência entre o XML autorizado e sua representação gráfica, seja no leiaute completo ou no simplificado, e permitir localizar a nota, consultar seu status e obter o DANFE e o XML correspondentes. O EmitaGo oferece emissão online de NF-e modelo 55 com disponibilização de DANFE e XML, por R$ 60,00 por CNPJ ativo em cada mês de uso — R$ 40,00 por CNPJ acima de 5 CNPJs — com pagamento antecipado, emissão ilimitada no mês pago e sem fidelidade. Conheça os planos em /planos e a página da solução para confirmar as condições."
    },
    {
      "type": "heading",
      "text": "Fontes oficiais"
    },
    {
      "type": "source",
      "label": "CONFAZ — Ajuste SINIEF 07/05, regras gerais da NF-e",
      "href": "https://www.confaz.fazenda.gov.br/legislacao/ajustes/2005/AJ_007_05"
    },
    {
      "type": "source",
      "label": "Portal Nacional da NF-e — Perguntas frequentes sobre DANFE, consulta e autorização",
      "href": "https://www.nfe.fazenda.gov.br/portal/perguntasFrequentes.aspx"
    },
    {
      "type": "source",
      "label": "Portal DF-e da SVRS — Notas Técnicas 2026.002, 2026.003 e 2026.010",
      "href": "https://dfe-portal.svrs.rs.gov.br/"
    }
  ]
},
{
  "slug": "nfce-em-contingencia-o-que-fazer-sem-internet",
  "category": "Notas Fiscais",
  "title": "Internet caiu no caixa? NFC-e em contingência tem prazo pra transmitir",
  "seoTitle": "NFC-e em contingência: prazo pra transmitir ou vira problema | EmitaGo",
  "excerpt": "Internet caiu ou SEFAZ fora do ar? Não pare o caixa nem venda sem nota: emita a NFC-e em contingência e transmita no prazo da sua UF — duplicar a venda vira problema fiscal.",
  "date": "08 Dec 2026",
  "updatedAt": "28 Dec 2026",
  "readMin": 7,
  "image": "/images/blog/ibs-cbs-nfce-varejo.svg",
  "imageWidth": 1200,
  "imageHeight": 675,
  "imageAlt": "Ilustração sobre NFC-e no varejo e emissão no PDV",
  "author": "Equipe EmitaGo",
  "content": [
    {
      "type": "paragraph",
      "text": "A internet caiu no meio do expediente, a SEFAZ está fora do ar e a NFC-e não autoriza — o que fazer? Essa é uma das dúvidas mais comuns de quem vende no varejo, e também a dúvida por trás da consulta mais frequente do site no Google, “sefaz fora do ar”. A resposta é a emissão em contingência: um modo previsto na legislação para o caixa continuar vendendo quando a nota não pode ser autorizada na hora, com transmissão posterior à SEFAZ. Este guia explica quando usar, o passo a passo no balcão e o que conferir quando a conexão voltar. Para emitir NFC-e modelo 65 sem travar o caixa, veja a [solução de NFC-e](https://www.emitago.com.br/solucoes/nfce) e os [planos](https://www.emitago.com.br/planos) do EmitaGo, R$ 60,00/CNPJ/mês (R$ 40,00 acima de 5 CNPJs)."
    },
    {
      "type": "heading",
      "text": "O que é a NFC-e em contingência"
    },
    {
      "type": "paragraph",
      "text": "A NFC-e em contingência é a Nota Fiscal de Consumidor Eletrônica (modelo 65) gerada e assinada pelo emissor sem a resposta de autorização da SEFAZ, para ser transmitida depois, quando o problema técnico acabar. A base é o Ajuste SINIEF 19/16, que institui a NFC-e e, na cláusula décima primeira, prevê a emissão em contingência quando não for possível transmitir a nota — incluindo a geração prévia com autorização posterior e o Evento Prévio de Emissão em Contingência (EPEC). Cada estado define qual modalidade vale na sua UF. O DANFE NFC-e impresso nesse modo traz a indicação de que a nota foi emitida em contingência e ainda não foi autorizada."
    },
    {
      "type": "heading",
      "text": "Quando a contingência pode ser usada"
    },
    {
      "type": "list",
      "items": [
        "A internet da loja caiu ou está instável e o emissor não consegue falar com a SEFAZ.",
        "A SEFAZ está fora do ar ou lenta demais e a autorização não volta.",
        "A nota é transmitida, mas a resposta não chega (timeout) e a fila do caixa trava.",
        "Atenção: a contingência existe para o problema técnico real. Não é um atalho para emitir depois por comodidade — a nota de contingência continua sendo um documento fiscal, e os itens, os valores e o cliente precisam estar certos desde a impressão."
      ]
    },
    {
      "type": "heading",
      "text": "Passo a passo no caixa quando a internet cai"
    },
    {
      "type": "list",
      "items": [
        "Confirme onde está o problema: abra qualquer site em outro aparelho da loja. Se nada abre, o problema é a sua internet; se a internet funciona e só a nota não sai, veja a mensagem do emissor — um certificado digital vencido, por exemplo, trava a emissão mesmo com tudo online.",
        "Entre em contingência no emissor, no modo previsto pelo sistema, e continue vendendo normalmente: itens, forma de pagamento e CPF do cliente, se ele pedir, entram como sempre.",
        "Entregue o DANFE NFC-e ao cliente normalmente. Explique, se ele perguntar, que a consulta pelo QR Code só funciona depois que a nota for transmitida e autorizada.",
        "Não cancele nem refaça vendas para tentar forçar a autorização: cada tentativa gera um novo documento e as duplicidades aparecem depois como problema fiscal e de caixa.",
        "Não anote vendas no papel para lançar mais tarde: uma venda sem documento emitido no momento é exatamente o que a contingência existe para evitar.",
        "Anote o horário em que o problema começou e avise quem é responsável pelo sistema ou pela parte fiscal, para acompanhar a transmissão depois."
      ]
    },
    {
      "type": "heading",
      "text": "Depois que a conexão volta: a conferência"
    },
    {
      "type": "paragraph",
      "text": "A parte mais negligenciada da contingência é o depois. O sistema costuma transmitir as notas pendentes de forma automática, mas isso não garante que todas foram aceitas. A conferência mínima é: abrir a lista de notas pendentes do emissor e confirmar que ela ficou vazia; ler o motivo de cada nota rejeitada e corrigir o dado indicado, como o cadastro fiscal do produto; verificar se há números de nota pulados na sequência; e comparar o total vendido no caixa com o total de notas autorizadas no dia. Se uma venda foi cancelada durante a contingência, confirme que o cancelamento também foi transmitido."
    },
    {
      "type": "heading",
      "text": "Qual é o prazo para transmitir a NFC-e em contingência"
    },
    {
      "type": "paragraph",
      "text": "O prazo para transmitir as notas emitidas em contingência varia por estado. Em Minas Gerais e em Mato Grosso, o envio deve acontecer assim que o problema acabar, com limite no primeiro dia útil subsequente à emissão. Outros estados têm prazos próprios, e alguns sistemas adotam 24 horas como referência. Antes de operar, confirme a regra da SEFAZ da sua UF com o contador — transmitir fora do prazo pode gerar problema fiscal mesmo quando a venda foi registrada corretamente."
    },
    {
      "type": "heading",
      "text": "Perguntas frequentes"
    },
    {
      "type": "heading",
      "text": "Posso vender sem emitir nota se a internet cair?"
    },
    {
      "type": "quote",
      "text": "Não. A venda no varejo precisa do documento fiscal no momento da operação, e é para isso que existe a contingência: a nota é gerada, assinada e impressa na hora, e transmitida depois. Vender sem emitir nada, nem em contingência, deixa a operação sem documento e expõe a empresa a autuação."
    },
    {
      "type": "heading",
      "text": "O cliente consegue consultar a NFC-e em contingência pelo QR Code?"
    },
    {
      "type": "paragraph",
      "text": "Só depois que a nota for transmitida e autorizada pela SEFAZ. Enquanto ela estiver pendente, o DANFE NFC-e impresso traz a indicação de contingência e a consulta não retorna a nota como autorizada. Por isso vale avisar o cliente no balcão e conferir a transmissão assim que a conexão voltar."
    },
    {
      "type": "heading",
      "text": "A NFC-e em contingência pode ser rejeitada depois?"
    },
    {
      "type": "paragraph",
      "text": "Sim. A transmissão posterior passa pelas mesmas validações de uma nota comum: um erro no cadastro do produto, no CFOP ou na tributação pode gerar rejeição. Nesse caso, leia o motivo indicado na mensagem, corrija o dado e retransmita conforme as orientações do contador. A conferência do dia evita que uma rejeição só seja descoberta semanas depois."
    },
    {
      "type": "heading",
      "text": "Como emitir NFC-e em contingência com o EmitaGo"
    },
    {
      "type": "paragraph",
      "text": "O EmitaGo oferece emissão de NFC-e modelo 65 no PDV online, por R$ 60,00 por CNPJ ativo em cada mês de uso — R$ 40,00 por CNPJ acima de 5 CNPJs — com pagamento antecipado, emissão ilimitada no mês pago e sem fidelidade. Antes de contratar, confirme com a equipe se o modo de contingência está disponível para a sua operação e como ele funciona no seu estado. Conheça os planos em /planos e a página da solução em /solucoes/nfce."
    },
    {
      "type": "heading",
      "text": "Fontes oficiais"
    },
    {
      "type": "source",
      "label": "CONFAZ — Ajuste SINIEF 19/16, que institui a NFC-e e trata da emissão em contingência",
      "href": "https://www.confaz.fazenda.gov.br/legislacao/ajustes/2016/AJ_019_16"
    },
    {
      "type": "source",
      "label": "SEFAZ-SP — NFC-e, orientações e consulta do documento",
      "href": "https://portal.fazenda.sp.gov.br/servicos/nfce/"
    }
  ]
},
{
  "slug": "nfe-produto-mei-loja-virtual",
  "category": "Notas Fiscais",
  "title": "NF-e de produto para MEI e loja virtual",
  "seoTitle": "NF-e de produto para MEI e loja virtual | EmitaGo",
  "excerpt": "MEI e loja virtual que vendem produto precisam de NF-e: veja quando a emissão é obrigatória, o que é inscrição estadual, como funcionam NCM e CFOP e como emitir pelo celular.",
  "date": "08 Dec 2026",
  "updatedAt": "08 Dec 2026",
  "readMin": 8,
  "image": "/images/blog/nfe-produto-mei-loja-virtual-cover.jpg",
  "imageWidth": 1200,
  "imageHeight": 675,
  "imageAlt": "Painel do EmitaGo com cartões de documentos e gráfico de emissões mensais de NF-e",
  "author": "Equipe EmitaGo",
  "content": [
    {
      "type": "paragraph",
      "text": "Quem vende produto como MEI ou loja virtual esbarra cedo ou tarde na mesma pergunta: preciso emitir NF-e? A resposta depende de para quem você vende e de como a mercadoria chega ao cliente — mas, na prática, quem vende online, vende para empresa ou despacha por transportadora precisa da Nota Fiscal Eletrônica de produto, modelo 55. Este guia explica quando a NF-e é obrigatória, o que é inscrição estadual, como funcionam NCM e CFOP e o passo a passo para emitir a primeira nota."
    },
    {
      "type": "heading",
      "text": "Quem precisa emitir NF-e de produto"
    },
    {
      "type": "list",
      "items": [
        "Venda para pessoa jurídica (empresa): a emissão da NF-e é obrigatória sempre que o cliente é CNPJ, exceto quando a empresa compradora emite a nota de entrada.",
        "Venda com entrega (e-commerce, catálogo ou delivery): a emissão é obrigatória mesmo quando o cliente é pessoa física, porque a mercadoria circula e precisa do documento.",
        "Venda interestadual: o produto atravessa a fronteira do estado e a nota acompanha a carga.",
        "Cliente pessoa física que solicita a nota: pelo Código de Defesa do Consumidor, o cliente tem direito ao documento fiscal.",
        "Venda no balcão para consumidor final que não pede nota: nesse caso a emissão da NF-e é facultativa para o MEI — no varejo de balcão, o documento usual é a NFC-e, modelo 65."
      ]
    },
    {
      "type": "heading",
      "text": "MEI pode emitir NF-e de produto?"
    },
    {
      "type": "paragraph",
      "text": "Sim, desde que a atividade do MEI envolva circulação de mercadoria (comércio, indústria ou transporte) e ele tenha inscrição estadual ativa e certificado digital A1. Em muitos estados a inscrição estadual é gerada junto com o CNPJ do MEI; em outros é preciso solicitá-la na SEFAZ do estado. Alguns estados ainda exigem o credenciamento do emissor antes da primeira transmissão em produção. Sem inscrição estadual não há emissão de NF-e — nesse caso, a alternativa em alguns estados é a Nota Fiscal Avulsa Eletrônica (NFA-e), emitida no portal da SEFAZ. O teto de faturamento do MEI em 2026 é de R$ 81 mil por ano; um teto maior para 2027 (R$ 110 mil) chegou a ser discutido, mas não virou lei — antes de contar com ele, confirme a regra vigente. Confirme a regra do seu estado com o contador antes de vender."
    },
    {
      "type": "heading",
      "text": "Inscrição estadual: o que é e como conseguir"
    },
    {
      "type": "list",
      "items": [
        "A inscrição estadual (IE) é o cadastro da empresa como contribuinte do ICMS na SEFAZ do estado. É ela que autoriza a empresa a emitir NF-e.",
        "Consulte a situação da sua IE no Sintegra do seu estado ou no Cadastro Centralizado de Contribuintes (CCC) da SVRS.",
        "Se o MEI ainda não tem IE, o pedido é feito pela Redesim ou direto na SEFAZ do estado, conforme a regra local.",
        "Depois da IE ativa, o passo seguinte é o certificado digital A1 (e-CNPJ): o login do gov.br serve para a NFS-e nacional, mas a NF-e de produto só é assinada com certificado digital.",
        "Guarde o número da IE: ele aparece na nota e o cliente pessoa jurídica usa para lançar a compra na contabilidade dele."
      ]
    },
    {
      "type": "heading",
      "text": "Vender online com nota: marketplace e loja própria"
    },
    {
      "type": "paragraph",
      "text": "Os principais marketplaces — Mercado Livre, Shopee e Amazon, entre outros — exigem NF-e para vender e o DANFE impresso acompanhando o pacote. Na loja própria com entrega, a regra é a mesma: sem nota, a mercadoria circula sem documento e a operação fica exposta a autuação e à apreensão da carga. Além disso, o cliente pessoa jurídica só consegue lançar a compra na contabilidade dele com a nota. Em resumo: para vender online de forma regular, a NF-e não é opcional — é parte da operação."
    },
    {
      "type": "image",
      "src": "/images/blog/dashboard-cards-nfe.jpg",
      "alt": "Painel do EmitaGo com cartões de NF-e, NFS-e, MDF-e e clientes",
      "caption": "Painel do EmitaGo: NF-e, NFS-e, MDF-e e clientes em um só lugar. Os números são de uma conta real; nenhum dado de cliente aparece na imagem."
    },
    {
      "type": "heading",
      "text": "NCM e CFOP: os dois códigos que mais travam a NF-e"
    },
    {
      "type": "paragraph",
      "text": "Dois códigos decidem se a NF-e autoriza ou volta rejeitada. O NCM (Nomenclatura Comum do Mercosul) classifica a mercadoria: são 8 dígitos — por exemplo, camiseta 6109.10.00 e notebook 8471.30.12. O CFOP diz qual é a operação: venda de mercadoria dentro do estado (por exemplo, CFOP 5102) ou para outro estado (por exemplo, CFOP 6102). Um NCM errado ou um CFOP que não corresponde à operação gera rejeição e retrabalho. Para encontrar o código certo, use a ferramenta gratuita de consulta de códigos do site (/ferramentas/consulta-codigos), que busca NCM e NBS pelos nomes que você usa no dia a dia, e confirme o enquadramento com o contador antes de transmitir."
    },
    {
      "type": "quote",
      "text": "Sem NF-e, a loja virtual não entra em marketplace, não vende para empresa e não despacha pela transportadora: a nota é o documento que deixa a mercadoria circular."
    },
    {
      "type": "heading",
      "text": "Passo a passo para emitir a primeira NF-e"
    },
    {
      "type": "list",
      "items": [
        "Confirme a inscrição estadual ativa no Sintegra ou no CCC do seu estado.",
        "Tenha o certificado digital A1 (e-CNPJ) válido — o EmitaGo oferece o A1 por R$ 129,90, com 12 meses de validade.",
        "Cadastre os produtos com descrição, NCM e CFOP, e os clientes com CNPJ, endereço e inscrição estadual.",
        "Preencha a operação: destinatário, itens, valores e tributos. Desde 2026 a NF-e destaca IBS e CBS — a rejeição 1115 (grupo IBSCBS não informado) hoje só vale em homologação, mas o preenchimento continua obrigatório.",
        "Assine com o certificado digital e transmita à SEFAZ. Acompanhe o retorno até a autorização.",
        "Guarde o XML autorizado e o DANFE. O XML é o documento fiscal — o DANFE apenas o acompanha — e deve ser mantido por 5 anos."
      ]
    },
    {
      "type": "image",
      "src": "/images/blog/dashboard-mobile-nfe.jpg",
      "alt": "Painel do EmitaGo no celular com notas e gráfico de emissões",
      "caption": "O painel do EmitaGo também funciona no celular — dá para emitir NF-e fora da loja."
    },
    {
      "type": "heading",
      "text": "Perguntas frequentes"
    },
    {
      "type": "heading",
      "text": "MEI é obrigado a emitir NF-e para pessoa física?"
    },
    {
      "type": "paragraph",
      "text": "Não, exceto em três casos: quando o cliente pessoa física solicita a nota, quando a venda tem entrega (e-commerce, catálogo ou delivery) e quando a venda é interestadual. Para 2027, o Decreto nº 13.140/2026 prevê que a DASN-SIMEI poderá ser usada como documento fiscal eletrônico para consumidor pessoa física nas hipóteses previstas, conforme a regulamentação — acompanhe as orientações oficiais e confirme com o contador antes de mudar a rotina."
    },
    {
      "type": "heading",
      "text": "Preciso de inscrição estadual para emitir NF-e?"
    },
    {
      "type": "paragraph",
      "text": "Sim. A NF-e de produto exige inscrição estadual ativa na SEFAZ do estado. Sem ela, não há emissão de NF-e — verifique a situação no Sintegra do seu estado ou no Cadastro Centralizado de Contribuintes (CCC) e, se necessário, solicite a inscrição pela Redesim ou direto na SEFAZ."
    },
    {
      "type": "heading",
      "text": "Dá para emitir NF-e pelo celular?"
    },
    {
      "type": "paragraph",
      "text": "Sim. O EmitaGo funciona no navegador do computador e do celular, sem instalar programa: dá para cadastrar produtos e clientes, preencher a operação, assinar com o certificado digital e acompanhar a autorização de onde você estiver."
    },
    {
      "type": "heading",
      "text": "O que acontece se eu vender sem nota?"
    },
    {
      "type": "paragraph",
      "text": "A mercadoria circula sem documento fiscal, o que pode gerar autuação e apreensão da carga. Na venda online, o marketplace pode suspender a conta do vendedor. E o cliente pessoa jurídica não consegue lançar a compra na contabilidade dele — ou seja, além do risco fiscal, você perde vendas para empresas."
    },
    {
      "type": "heading",
      "text": "Quanto custa emitir NF-e com o EmitaGo?"
    },
    {
      "type": "paragraph",
      "text": "O EmitaGo custa R$ 60,00 por CNPJ ativo por mês para até 5 CNPJs e R$ 40,00 por CNPJ acima de 5 CNPJs. O pagamento é antecipado e, no mês pago, a emissão é ilimitada para aquele CNPJ, sem fidelidade e sem taxa de implementação. O certificado digital A1 custa R$ 129,90, com 12 meses de validade. Conheça os planos em /planos e a página da solução em /solucoes/nfe."
    },
    {
      "type": "heading",
      "text": "Como emitir NF-e de produto com o EmitaGo"
    },
    {
      "type": "paragraph",
      "text": "O EmitaGo é um emissor online de NF-e modelo 55 para MEI, loja virtual e pequenas empresas: cadastre produtos com NCM e CFOP, emita pelo computador ou pelo celular e mantenha DANFE e XML organizados para a contabilidade — tudo por R$ 60,00 por CNPJ ativo por mês, sem fidelidade. Conheça os planos em /planos e a página da solução em /solucoes/nfe para confirmar as condições."
    },
    {
      "type": "heading",
      "text": "Fontes oficiais"
    },
    {
      "type": "source",
      "label": "Portal Nacional da NF-e — perguntas frequentes sobre DANFE, consulta e autorização",
      "href": "https://www.nfe.fazenda.gov.br/portal/perguntasFrequentes.aspx"
    },
    {
      "type": "source",
      "label": "CONFAZ — Ajuste SINIEF 07/05, regras gerais da NF-e",
      "href": "https://www.confaz.fazenda.gov.br/legislacao/ajustes/2005/AJ_007_05"
    },
    {
      "type": "source",
      "label": "Sebrae SC — quando o MEI precisa emitir nota fiscal (PJ, e-commerce e consumidor final)",
      "href": "https://www.sebrae-sc.com.br/blog/como-emitir-nota-fiscal-mei"
    },
    {
      "type": "source",
      "label": "Planalto — Decreto nº 13.140/2026, art. 2º (DASN-SIMEI como documento fiscal eletrônico)",
      "href": "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/decreto/d13140.htm"
    }
  ]
}
,
{
  "slug": "emitir-recibo-ordem-servico-online-gratis",
  "category": "Notas Fiscais",
  "title": "Emitir recibo e ordem de serviço online grátis",
  "seoTitle": "Emitir recibo e ordem de serviço online grátis | EmitaGo",
  "excerpt": "Emita recibo e ordem de serviço online grátis: passo a passo, o que um recibo válido precisa ter, modelos e quando a nota fiscal é obrigatória.",
  "date": "08 Dec 2026",
  "updatedAt": "08 Dec 2026",
  "readMin": 7,
  "image": "/images/blog/recibo-ordem-servico-online-gratis.svg",
  "imageWidth": 1600,
  "imageHeight": 900,
  "imageAlt": "Ilustração de recibo e ordem de serviço online grátis",
  "author": "Equipe EmitaGo",
  "content": [
    {
      "type": "paragraph",
      "text": "Quem presta serviço ou vende e recebe pagamento precisa de um comprovante na hora: o recibo comprova que o dinheiro foi recebido e a ordem de serviço formaliza o trabalho combinado antes ou durante a execução. Os dois podem ser emitidos online, grátis e em PDF, sem cadastro — e quando o cliente pedir nota fiscal, o caminho é outro: NFS-e, NF-e ou NFC-e. Este guia mostra o passo a passo dos dois documentos, o que um recibo válido precisa ter e quando cada um deve ser usado."
    },
    {
      "type": "heading",
      "text": "Emitir recibo online grátis: passo a passo"
    },
    {
      "type": "list",
      "items": [
        "Abra a ferramenta gratuita em /ferramentas/recibo-ordem-servico e escolha a aba Recibo.",
        "Preencha quem recebeu (você ou a sua empresa), com CPF ou CNPJ, o valor, a descrição do pagamento em \"referente a\", quem pagou, a cidade e a data.",
        "Confira a prévia na hora: o valor sai escrito por extenso automaticamente, sem você precisar digitar.",
        "Imprima ou salve como PDF em A4 — o documento sai em 1 página, com a logo do EmitaGo.",
        "Assine e entregue ao cliente ou envie o PDF por WhatsApp ou e-mail. Nada do que você digitou fica salvo no site."
      ]
    },
    {
      "type": "heading",
      "text": "O que um recibo válido precisa ter"
    },
    {
      "type": "list",
      "items": [
        "Valor em números e por extenso — o extenso evita divergência sobre o valor pago.",
        "Nome de quem recebeu e de quem pagou, de preferência com CPF ou CNPJ de cada um.",
        "Descrição do que foi pago: o serviço prestado, o produto vendido, o aluguel ou a parcela.",
        "Cidade e data do pagamento.",
        "Assinatura de quem recebeu. O art. 320 do Código Civil trata da quitação: é ela que prova que a dívida foi paga."
      ]
    },
    {
      "type": "heading",
      "text": "Tipos de recibo que a ferramenta gera"
    },
    {
      "type": "paragraph",
      "text": "O formato do recibo é o mesmo — o que muda é a descrição do pagamento. A ferramenta atende os casos mais comuns do dia a dia: recibo de pagamento de serviço, recibo de aluguel, recibo de prestação de serviço, recibo de venda de produto e recibo de sinal ou entrada. Em todos eles, o valor por extenso é preenchido automaticamente e o PDF sai pronto para imprimir ou enviar."
    },
    {
      "type": "heading",
      "text": "Emitir ordem de serviço online grátis: passo a passo"
    },
    {
      "type": "list",
      "items": [
        "Na mesma ferramenta (/ferramentas/recibo-ordem-servico), escolha a aba Ordem de Serviço.",
        "Informe o número da OS, o cliente e a descrição do serviço a ser executado.",
        "Liste a mão de obra e os materiais ou peças com os valores: o total é calculado automaticamente.",
        "Defina o prazo de entrega e a garantia do serviço.",
        "Confira a prévia, imprima ou salve o PDF em A4 e colha as duas assinaturas: a do prestador e a do cliente."
      ]
    },
    {
      "type": "heading",
      "text": "Ordem de serviço para cada tipo de trabalho"
    },
    {
      "type": "paragraph",
      "text": "A ordem de serviço é o documento de quem presta serviço técnico: oficinas mecânicas, assistências técnicas, eletricistas, encanadores, técnicos de refrigeração, instaladores e prestadores de serviço em geral. Ela registra o que foi combinado antes do trabalho começar — o que será feito, com quais materiais, por quanto, até quando e com qual garantia — e protege os dois lados: o cliente sabe o que vai receber e o prestador tem o serviço formalizado."
    },
    {
      "type": "quote",
      "text": "Recibo comprova, ordem de serviço combina, nota fiscal oficializa: cada documento tem a sua hora — e usar o errado custa caro."
    },
    {
      "type": "heading",
      "text": "Recibo, ordem de serviço ou nota fiscal: quando usar cada um?"
    },
    {
      "type": "list",
      "items": [
        "Recebeu o pagamento? Dê um recibo — com valor por extenso, nomes, data e assinatura.",
        "Vai executar um serviço? Abra uma ordem de serviço com prazo, valores e garantia — e peça a assinatura do cliente.",
        "O cliente é uma empresa ou a lei exige documento fiscal? Aí é nota fiscal: NFS-e para serviço, NF-e para produto e NFC-e para venda no balcão.",
        "O recibo e a ordem de serviço não são documentos fiscais: não recolhem imposto e não substituem a nota fiscal."
      ]
    },
    {
      "type": "heading",
      "text": "Quando o cliente pedir nota fiscal"
    },
    {
      "type": "paragraph",
      "text": "Se o cliente pedir nota fiscal, o recibo não basta: é preciso emitir o documento fiscal correspondente. Prestou serviço para uma empresa? Emita a NFS-e. Vendeu produto? Emita a NF-e. Fez venda no balcão para consumidor final? Emita a NFC-e. No EmitaGo você emite NF-e, NFC-e e NFS-e em segundos, pelo computador ou pelo celular, a partir de R$ 60,00 por CNPJ ativo por mês, sem fidelidade — e a ferramenta de recibo e ordem de serviço continua grátis para usar quando a nota não for exigida."
    },
    {
      "type": "heading",
      "text": "Perguntas frequentes"
    },
    {
      "type": "heading",
      "text": "O recibo substitui a nota fiscal?"
    },
    {
      "type": "paragraph",
      "text": "Não. O recibo é um comprovante de que um valor foi pago — ele prova o pagamento, mas não é um documento fiscal e não recolhe imposto. Quem é obrigado a emitir nota fiscal (por exemplo, ao prestar serviço para uma empresa) precisa emitir a NF-e, a NFC-e ou a NFS-e. O recibo serve para os casos em que a nota não é obrigatória, como um pagamento entre pessoas físicas ou um sinal."
    },
    {
      "type": "heading",
      "text": "Preciso de cadastro para emitir o recibo ou a ordem de serviço?"
    },
    {
      "type": "paragraph",
      "text": "Não. A ferramenta é grátis e não pede cadastro: você preenche, vê a prévia na hora e baixa o PDF quantas vezes quiser. Nada do que você digita é salvo no site nem enviado para nenhum servidor — ao fechar a página, os dados somem."
    },
    {
      "type": "heading",
      "text": "O recibo gerado online tem validade?"
    },
    {
      "type": "paragraph",
      "text": "Sim, desde que tenha os dados da quitação e a assinatura de quem recebeu: valor em números e por extenso, nome de quem pagou e de quem recebeu (com CPF ou CNPJ), descrição do pagamento, cidade, data e assinatura. A ferramenta já monta o recibo com todos esses campos — é só preencher, conferir e imprimir."
    },
    {
      "type": "heading",
      "text": "MEI pode emitir recibo?"
    },
    {
      "type": "paragraph",
      "text": "Sim. O MEI pode emitir recibo para comprovar um recebimento, principalmente quando vende ou presta serviço para pessoa física e a nota fiscal não é exigida. Mas atenção: quando o cliente é uma empresa, ela geralmente exige a nota fiscal — nesse caso, o MEI emite a NFS-e (ou a NF-e, conforme o caso) no EmitaGo."
    },
    {
      "type": "heading",
      "text": "Quanto custa emitir recibo e ordem de serviço no EmitaGo?"
    },
    {
      "type": "paragraph",
      "text": "Nada: o gerador de recibo e ordem de serviço é grátis e sem limite de uso. A nota fiscal é outro serviço: no EmitaGo, NF-e, NFC-e e NFS-e custam R$ 60,00 por CNPJ ativo por mês para até 5 CNPJs e R$ 40,00 por CNPJ acima de 5 CNPJs, com emissão ilimitada no mês pago e sem fidelidade. O certificado digital A1 custa R$ 129,90, com 12 meses de validade. Conheça os planos em /planos."
    },
    {
      "type": "heading",
      "text": "Como emitir recibo e ordem de serviço com o EmitaGo"
    },
    {
      "type": "paragraph",
      "text": "Use a ferramenta gratuita em /ferramentas/recibo-ordem-servico — sem cadastro, sem limite e com o PDF pronto em A4. E quando o cliente pedir nota fiscal, emita a NFS-e, a NF-e ou a NFC-e no EmitaGo a partir de R$ 60,00 por CNPJ ativo por mês, sem fidelidade, com suporte humano das 07h às 00h. Conheça os planos em /planos e chame a equipe no WhatsApp pelo site para confirmar as condições."
    },
    {
      "type": "heading",
      "text": "Fontes oficiais"
    },
    {
      "type": "source",
      "label": "Planalto — Código Civil, art. 320 (requisitos da quitação)",
      "href": "https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm"
    },
    {
      "type": "source",
      "label": "Portal Nacional da NF-e — perguntas frequentes sobre DANFE, consulta e autorização",
      "href": "https://www.nfe.fazenda.gov.br/portal/perguntasFrequentes.aspx"
    },
    {
      "type": "source",
      "label": "Sebrae SC — quando o MEI precisa emitir nota fiscal (PJ, e-commerce e consumidor final)",
      "href": "https://www.sebrae-sc.com.br/blog/como-emitir-nota-fiscal-mei"
    }
  ]
}
,
{
  "slug": "rejeicao-1115-ibs-cbs-nao-informado",
  "category": "Notas Fiscais",
  "title": "Rejeição 1115: IBS e CBS não informados na NF-e — o que fazer",
  "seoTitle": "Rejeição 1115: IBS e CBS na NF-e | EmitaGo",
  "excerpt": "Rejeição 1115 — Grupo IBSCBS não informado: entenda o que é, por que a cobrança em produção foi adiada e o que revisar na NF-e e na NFC-e.",
  "date": "05 Dec 2026",
  "updatedAt": "05 Dec 2026",
  "readMin": 8,
  "image": "/images/blog/nfe-rejeicao.svg",
  "imageWidth": 1600,
  "imageHeight": 900,
  "imageAlt": "Ilustração sobre rejeição de NF-e e revisão de dados fiscais",
  "author": "Equipe EmitaGo",
  "content": [
    {
      "type": "paragraph",
      "text": "A rejeição 1115 é o retorno da SEFAZ quando a NF-e ou a NFC-e é transmitida sem o grupo IBSCBS, que reúne as informações do IBS (Imposto sobre Bens e Serviços) e da CBS (Contribuição sobre Bens e Serviços) de cada item. A mensagem é “Rejeição: Grupo IBSCBS não informado” e corresponde à regra de validação UB12-10 da Nota Técnica 2025.002-RTC, a norma que adapta a NF-e e a NFC-e à Reforma Tributária do consumo."
    },
    {
      "type": "paragraph",
      "text": "O ponto que mais gera confusão é o cronograma: a rejeição estava prevista para bloquear a autorização em produção a partir de 3 de agosto de 2026, mas a versão 1.51 da Nota Técnica, publicada em 1º de agosto de 2026, retirou essa data e passou a indicar a aplicação em produção como “implementação futura”, sem nova data definida. Ou seja, hoje a NF-e sem o grupo IBSCBS não é barrada pela regra UB12-10 em produção — mas a obrigação de preencher IBS e CBS continua valendo. Este guia explica o que está em vigor, o que foi adiado e o que revisar."
    },
    {
      "type": "heading",
      "text": "O que é a rejeição 1115"
    },
    {
      "type": "paragraph",
      "text": "A rejeição 1115 acontece quando o documento é transmitido sem o grupo IBSCBS em um item que deveria trazê-lo. O grupo reúne o enquadramento tributário e a base de cálculo comum do IBS e da CBS, com os detalhamentos próprios de cada tributo. A validação é a UB12-10, da Nota Técnica 2025.002-RTC, publicada no Portal Nacional da NF-e e aprovada pelo Ato Técnico Conjunto RFB/CGIBS nº 1/2026."
    },
    {
      "type": "list",
      "items": [
        "Código: 1115 — mensagem “Grupo IBSCBS não informado”.",
        "Regra de validação: UB12-10, da Nota Técnica 2025.002-RTC.",
        "Documentos atingidos: NF-e modelo 55 e NFC-e modelo 65.",
        "O que falta no XML: o grupo IBSCBS de ao menos um item da nota.",
        "Efeito: a nota não é autorizada enquanto a rejeição estiver ativa para aquela situação — é preciso corrigir os dados e transmitir novamente."
      ]
    },
    {
      "type": "heading",
      "text": "A rejeição 1115 está bloqueando notas em produção?"
    },
    {
      "type": "paragraph",
      "text": "Não, no momento. A versão 1.51 da Nota Técnica 2025.002, publicada em 1º de agosto de 2026, tachou as datas de produção da regra UB12-10 e passou a indicar “implementação futura para produção”. O cronograma original previa a rejeição em produção para o Regime Normal (CRT 3) em notas emitidas a partir de 3 de agosto de 2026 e para Simples Nacional, MEI e demais regimes (CRT 1, 2 e 4) a partir de 4 de janeiro de 2027. As duas datas foram retiradas. As versões seguintes da Nota Técnica — 1.52, de 1º de outubro de 2026, e 1.53, de 30 de outubro de 2026 — não trouxeram uma nova data para a produção da UB12-10."
    },
    {
      "type": "paragraph",
      "text": "Em homologação, a regra já vale: desde 1º de julho de 2026, emissões de teste do Regime Normal sem o grupo IBSCBS são rejeitadas com o código 1115. Por isso, mesmo sem bloqueio em produção hoje, o ambiente de homologação é o lugar certo para validar se o emissor já preenche o grupo corretamente antes que uma nova data seja definida."
    },
    {
      "type": "heading",
      "text": "A obrigação de preencher IBS e CBS continua valendo"
    },
    {
      "type": "paragraph",
      "text": "O adiamento atinge apenas a trava automática na autorização, não a obrigação legal. O Ato Conjunto RFB/CGIBS nº 4/2026 manteve a obrigatoriedade de emitir NF-e e NFC-e com os campos de IBS e CBS para os fatos geradores ocorridos a partir de 3 de agosto de 2026. Na prática, uma nota autorizada sem o grupo não comprova, por si só, que todas as obrigações foram cumpridas — e a falta do destaque pode gerar autuação ou necessidade de correção posterior, conforme a norma aplicável."
    },
    {
      "type": "paragraph",
      "text": "As alíquotas de referência de 2026 para o destaque são 0,1% para o IBS estadual, 0% para o IBS municipal e 0,9% para a CBS. Os códigos de situação tributária e as classes de tributação do IBS e da CBS seguem as tabelas do Informe Técnico 2025.002. Confirme sempre o enquadramento da operação com a contabilidade, porque a alíquota efetiva e a classificação dependem do produto, da operação e do regime tributário do emitente."
    },
    {
      "type": "heading",
      "text": "Como corrigir a rejeição 1115 passo a passo"
    },
    {
      "type": "list",
      "items": [
        "Leia o retorno da SEFAZ e confirme se o código é mesmo o 1115 e em qual item o grupo IBSCBS está ausente.",
        "Atualize o emissor para o leiaute vigente da Nota Técnica 2025.002-RTC — sem a versão atualizada, o grupo nem aparece para preenchimento.",
        "Revise o cadastro fiscal com a contabilidade: regime tributário (CRT), CST e classe de tributação (cClassTrib) de IBS e CBS por produto e operação.",
        "Confira se o grupo IBSCBS está preenchido em todos os itens da nota, com base de cálculo e valores coerentes com a operação.",
        "Teste a emissão em homologação antes de transmitir em produção e confirme que a nota foi autorizada, sem novas rejeições.",
        "Transmita a nota corrigida e guarde o XML autorizado e o DANFE. Uma nota rejeitada não foi autorizada: não libere a mercadoria nem trate o documento como válido."
      ]
    },
    {
      "type": "heading",
      "text": "Preencher IBS e CBS com erro também pode rejeitar"
    },
    {
      "type": "paragraph",
      "text": "A Nota Técnica deixa claro que as validações de IBS, CBS e Imposto Seletivo só são aplicadas quando os campos desses tributos são preenchidos — mas, uma vez preenchidos, valores, alíquotas e classificações inconsistentes podem gerar outras rejeições. Por isso, não basta “preencher qualquer valor” para passar na validação: a parametrização tributária precisa estar correta, e a conferência deve ser feita com a contabilidade antes da transmissão."
    },
    {
      "type": "heading",
      "text": "Rejeição 1115 x rejeição 1116"
    },
    {
      "type": "paragraph",
      "text": "A rejeição 1116 é a validação vizinha: ela cobra o grupo de monofasia (regra UB13-40) quando aplicável. Assim como a 1115, ela também voltou para “implementação futura” na versão 1.51 da Nota Técnica. As duas tratam de grupos novos da Reforma Tributária no item da nota, mas cobram informações diferentes — não confunda os códigos ao corrigir o retorno da SEFAZ."
    },
    {
      "type": "heading",
      "text": "Perguntas frequentes"
    },
    {
      "type": "heading",
      "text": "Minha NF-e foi autorizada sem IBS e CBS. Está tudo certo?"
    },
    {
      "type": "paragraph",
      "text": "Não necessariamente. A autorização confirma que o XML passou nas validações ativas no momento da transmissão, mas a obrigação de destacar IBS e CBS para fatos geradores a partir de 3 de agosto de 2026 continua valendo. Regularize o preenchimento com a contabilidade e acompanhe as atualizações da Nota Técnica."
    },
    {
      "type": "heading",
      "text": "A rejeição 1115 afeta o Simples Nacional e o MEI?"
    },
    {
      "type": "paragraph",
      "text": "A data de produção prevista para Simples Nacional, MEI e demais regimes (CRT 1, 2 e 4), 4 de janeiro de 2027, também foi retirada pela versão 1.51 e passou para “implementação futura”. A obrigação de preencher os campos, conforme a legislação vigente, não foi adiada junto. Acompanhe o cronograma oficial, porque uma nova data pode ser definida."
    },
    {
      "type": "heading",
      "text": "Preciso trocar de emissor por causa da rejeição 1115?"
    },
    {
      "type": "paragraph",
      "text": "Antes de trocar, confirme se o seu emissor já está atualizado para o leiaute da Nota Técnica 2025.002-RTC e se o cadastro tributário da empresa está parametrizado para IBS e CBS. Na maioria dos casos, a correção é atualização do sistema e revisão da parametrização — não uma troca de emissor. Ao avaliar um emissor, verifique se ele exibe o código e a mensagem retornados pela SEFAZ, permite localizar a nota, revisar os dados e consultar o status final. O EmitaGo oferece emissão online de NF-e modelo 55, com preço pré-pago de R$ 60,00 por CNPJ ativo em cada mês de uso, pagamento antecipado, emissão ilimitada no mês pago e sem fidelidade."
    },
    {
      "type": "heading",
      "text": "Leitura complementar"
    },
    {
      "type": "source",
      "label": "Contábeis — NF-e: Rejeição 1115 de IBS e CBS adiada, mas obrigação permanece",
      "href": "https://www.contabeis.com.br/noticias/79337/nf-e-rejeicao-1115-de-ibs-e-cbs-adiada-mas-obrigacao-permanece/"
    },
    {
      "type": "source",
      "label": "Tax360 — NT 2025.002 v1.52: IBS/CBS em produção adiado",
      "href": "https://www.tax360.com.br/conteudo/nt-nfe-nfce-2025-002-rtc-v152"
    }
  ]
},
{
  "slug": "simples-nacional-2027-resolucao-cgsn-196",
  "category": "Notas Fiscais",
  "title": "Resolução CGSN 196/2026: o que muda no Simples em 2027 | EmitaGo",
  "seoTitle": "Simples Nacional em 2027: acaba? Veja o que muda na nota e no imposto | EmitaGo",
  "excerpt": "O Simples não acaba em 2027, mas IBS/CBS, apuração e Defis mudam. Veja prazos, o que preparar e como isso afeta a emissão de notas da sua empresa.",
  "date": "25 Nov 2026",
  "updatedAt": "25 Nov 2026",
  "readMin": 9,
  "image": "/images/blog/simples-nacional-cgsn-196-2027.svg",
  "imageWidth": 1200,
  "imageHeight": 630,
  "author": "Equipe EmitaGo",
  "content": [
    {
      "type": "paragraph",
      "text": "A Resolução CGSN nº 196, de 16 de novembro de 2026, foi publicada no Diário Oficial da União em 24 de novembro. A norma altera regras do Simples Nacional para adaptar procedimentos à implantação gradual do IBS (Imposto sobre Bens e Serviços) e da CBS (Contribuição sobre Bens e Serviços), prevista na Reforma Tributária do consumo."
    },
    {
      "type": "paragraph",
      "text": "A mudança não significa o fim do Simples Nacional em 2027. As empresas continuam no regime, mas precisam acompanhar os ajustes de apuração, declaração e documentos fiscais. Este guia reúne os pontos operacionais divulgados pela Receita Federal e pelo Comitê Gestor do Simples Nacional."
    },
    {
      "type": "heading",
      "text": "O que é a Resolução CGSN nº 196/2026?"
    },
    {
      "type": "paragraph",
      "text": "É uma norma do Comitê Gestor do Simples Nacional que modifica as Resoluções CGSN nº 140/2018 e nº 190/2026. O objetivo é ajustar o regime às mudanças da tributação sobre o consumo e disciplinar procedimentos durante a transição do IBS e da CBS, que ocorrerá gradualmente entre 2027 e 2033."
    },
    {
      "type": "heading",
      "text": "O Simples Nacional acaba em 2027?"
    },
    {
      "type": "paragraph",
      "text": "Não. A publicação não extingue o Simples Nacional. Microempresas e empresas de pequeno porte continuam podendo recolher tributos pelo regime, observadas as regras de enquadramento e as opções previstas na legislação. A reforma modifica a composição tributária e os procedimentos ao longo da transição; por isso, é importante não confundir adaptação do regime com seu encerramento."
    },
    {
      "type": "heading",
      "text": "Principais mudanças para empresas do Simples Nacional"
    },
    {
      "type": "list",
      "items": [
        "Atualização das tabelas para contemplar a entrada gradual do IBS e da CBS e a repartição dos valores arrecadados.",
        "Regras mais claras para o momento de reconhecimento da receita, em geral no faturamento representado pela emissão do documento fiscal.",
        "Identificação específica de receitas de vendas e serviços prestados a órgãos públicos, para permitir a destinação das parcelas de IBS e CBS conforme a legislação.",
        "Regra de transição para valores não recebidos até 31 de dezembro de 2026 por empresas que utilizaram o regime de caixa.",
        "Prazo da Defis do ano-calendário 2026: até 31 de março de 2027, pelo PGDAS-D 2018."
      ]
    },
    {
      "type": "heading",
      "text": "Receita: quando considerar o faturamento?"
    },
    {
      "type": "paragraph",
      "text": "A Receita Federal informa que, como regra, a receita será reconhecida no momento do faturamento da operação, representado pela emissão do documento fiscal correspondente. O contribuinte deve alinhar a escrituração, os registros de vendas e a emissão de notas com a orientação contábil aplicável ao seu caso."
    },
    {
      "type": "paragraph",
      "text": "Não use esta regra como autorização para emitir documentos com data ou valor diferente da operação real. A emissão deve refletir a operação e seguir as regras fiscais do documento utilizado. Em caso de dúvida sobre competência, cancelamento, devolução ou desfazimento, confirme o procedimento com o contador e consulte a norma."
    },
    {
      "type": "heading",
      "text": "Contratos com órgãos públicos: como identificar as receitas?"
    },
    {
      "type": "paragraph",
      "text": "Microempresas e empresas de pequeno porte que vendem ou prestam serviços para órgãos públicos deverão identificar essas receitas de forma específica nas declarações. A informação é importante para a correta destinação das parcelas de IBS e CBS aos entes públicos contratantes, de acordo com a legislação da Reforma Tributária."
    },
    {
      "type": "heading",
      "text": "Regime de caixa em 2026: atenção aos valores a receber"
    },
    {
      "type": "paragraph",
      "text": "A regra de transição alcança a ME ou EPP optante pelo regime de caixa no ano-calendário de 2026 que tenha, em 31 de dezembro de 2026, valores ainda não recebidos — inclusive parcelas não vencidas — referentes a serviços ou operações com mercadorias realizadas até essa data."
    },
    {
      "type": "paragraph",
      "text": "Esses valores deverão integrar a base de cálculo do mês de dezembro de 2026. Quando forem recebidos posteriormente, não deverão ser incluídos novamente na receita bruta mensal. A regra evita a dupla inclusão dos mesmos valores, mas exige que a empresa mantenha controle confiável dos recebíveis e da apuração de dezembro."
    },
    {
      "type": "heading",
      "text": "PGDAS-D: mudanças que já exigem preparação em novembro e dezembro de 2026"
    },
    {
      "type": "paragraph",
      "text": "Além da Resolução CGSN nº 196, a Receita Federal divulgou atualização do PGDAS-D para os períodos de apuração de novembro e dezembro de 2026. Nesses dois períodos, todas as atividades do Simples Nacional deverão informar a folha de salários dos últimos 12 meses (FS12)."
    },
    {
      "type": "paragraph",
      "text": "A Receita também informou que, a partir de 2027, as apurações serão feitas pelo regime de competência, sem a escolha entre caixa e competência que existia anteriormente. Portanto, empresas que costumavam acompanhar o caixa para fins de apuração precisam conversar com a contabilidade e ajustar seus controles antes do novo ano."
    },
    {
      "type": "heading",
      "text": "Defis 2026: qual é o prazo em 2027?"
    },
    {
      "type": "paragraph",
      "text": "A Defis relativa ao ano-calendário de 2026 deverá ser entregue até 31 de março de 2027, por meio do módulo PGDAS-D 2018. Separe com antecedência os dados econômicos e fiscais solicitados e confirme com o contador quem será responsável pelo preenchimento e transmissão."
    },
    {
      "type": "heading",
      "text": "Checklist para se preparar para 2027"
    },
    {
      "type": "list",
      "items": [
        "Confirme com o contador o regime e os procedimentos de apuração aplicáveis à empresa a partir de 2027.",
        "Organize os recebíveis de operações realizadas até 31/12/2026, especialmente se utilizou regime de caixa durante 2026.",
        "Prepare os dados da FS12 para os períodos de apuração de novembro e dezembro de 2026.",
        "Revise como identificar receitas de contratos com órgãos públicos.",
        "Confira os dados dos documentos fiscais e acompanhe as orientações de IBS/CBS aplicáveis ao seu tipo de operação.",
        "Programe a entrega da Defis 2026 até 31/03/2027.",
        "Acompanhe as atualizações oficiais do PGDAS-D, do Simples Nacional e dos leiautes de documentos fiscais."
      ]
    },
    {
      "type": "heading",
      "text": "O que muda na emissão de notas fiscais?"
    },
    {
      "type": "paragraph",
      "text": "A transição do IBS e da CBS também envolve adaptações dos documentos fiscais eletrônicos e seus campos. O contribuinte deve acompanhar as orientações do documento que utiliza — NF-e, NFC-e ou NFS-e, por exemplo — e validar com o contador a configuração tributária correta. Não copie códigos ou percentuais de outra empresa sem verificar o enquadramento e a operação."
    },
    {
      "type": "paragraph",
      "text": "Para aprofundar o tema, veja também os artigos relacionados ao IBS e à CBS no Simples Nacional, aos novos campos de IBS e CBS na NF-e e ao calendário de NFS-e para 2027, indicados ao final desta página."
    },
    {
      "type": "heading",
      "text": "Perguntas frequentes"
    },
    {
      "type": "heading",
      "text": "A Resolução CGSN 196 começa a valer quando?"
    },
    {
      "type": "paragraph",
      "text": "As alterações relacionadas ao IBS e à CBS produzem efeitos a partir de 1º de janeiro de 2027, observados os cronogramas previstos na legislação. A regra específica sobre regime de caixa de 2026 e o prazo da Defis se referem ao fechamento do ano-calendário 2026."
    },
    {
      "type": "heading",
      "text": "Toda empresa do Simples precisa mudar para o regime regular de IBS e CBS?"
    },
    {
      "type": "paragraph",
      "text": "A resolução não determina que todas as empresas deixem o Simples Nacional. Existem regras e opções específicas para o tratamento do IBS e da CBS. A decisão deve ser analisada conforme atividade, clientes, créditos, operações e orientação contábil; não escolha um regime apenas com base em uma notícia."
    },
    {
      "type": "heading",
      "text": "Onde consultar a norma e as orientações oficiais?"
    },
    {
      "type": "paragraph",
      "text": "Consulte a publicação da Receita Federal sobre a Resolução CGSN nº 196/2026 e a legislação no Diário Oficial da União. Para as mudanças operacionais do PGDAS-D, consulte também o comunicado específico da Receita Federal publicado em novembro de 2026."
    },
    {
      "type": "source",
      "label": "Receita Federal — novas regras do Simples Nacional e transição da Reforma Tributária (24/11/2026)",
      "href": "https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/novembro/comite-gestor-do-simples-nacional-publica-novas-regras-para-o-simples-nacional-e-para-a-transicao-da-reforma-tributaria"
    },
    {
      "type": "source",
      "label": "Diário Oficial da União — Resolução CGSN nº 196, de 16/11/2026",
      "href": "https://www.in.gov.br/web/dou/-/resolucao-cgsn-n-196-de-16-de-novembro-de-2026-745832719"
    },
    {
      "type": "source",
      "label": "Receita Federal — atualização do PGDAS-D a partir de novembro de 2026",
      "href": "https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/novembro/pgdas-d-e-atualizado-para-atender-a-reforma-tributaria-a-partir-de-novembro-de-2026"
    },
    {
      "type": "paragraph",
      "text": "O EmitaGo ajuda empresas a organizar a emissão de documentos fiscais online. Conheça o emissor de NF-e e confira as condições, recursos e compatibilidade com a sua operação antes de contratar."
    }
  ]
},
{
  "slug": "rejeicao-nfe-como-identificar-e-corrigir",
  "category": "Notas Fiscais",
  "title": "Rejeição de NF-e: causas e como corrigir",
  "seoTitle": "NF-e rejeitada: como identificar o erro e corrigir | EmitaGo",
  "excerpt": "NF-e rejeitada pela SEFAZ? Veja como ler o código de retorno, as causas mais comuns — CFOP, NCM, cadastro e certificado — e o checklist para corrigir e transmitir de novo sem travar a operação.",
  "date": "16 Nov 2026",
  "updatedAt": "10 Dec 2026",
  "readMin": 8,
  "image": "/images/blog/nfe-rejeicao.svg",
  "imageWidth": 1600,
  "imageHeight": 900,
  "author": "Equipe EmitaGo",
  "content": [
    {
      "type": "paragraph",
      "text": "Uma rejeição de NF-e acontece quando a Secretaria da Fazenda identifica que a solicitação transmitida não atende a uma regra de validação. O retorno informa um código e uma mensagem que ajudam a localizar o problema. A rejeição não significa que a nota foi autorizada: antes de tentar novamente, é importante entender a causa, revisar os dados e corrigir a informação indicada."
    },
    {
      "type": "quote",
      "text": "Rejeição não é nota autorizada: nada de liberar a mercadoria antes de corrigir e receber o protocolo de autorização."
    },
    {
      "type": "heading",
      "text": "Rejeição é diferente de autorização e denegação"
    },
    {
      "type": "paragraph",
      "text": "Acompanhe sempre o status retornado pelo ambiente autorizador. Uma NF-e rejeitada não recebeu autorização de uso e, em regra, precisa ser corrigida e transmitida novamente. Já uma nota autorizada possui protocolo de autorização. Se o retorno indicar outra situação, como denegação ou duplicidade, não trate todos os casos como se fossem o mesmo erro: consulte a mensagem e o procedimento previsto para aquele evento."
    },
    {
      "type": "heading",
      "text": "Causas comuns que merecem conferência"
    },
    {
      "type": "list",
      "items": [
        "Cadastro do emitente ou destinatário com CNPJ, CPF, inscrição estadual ou endereço incompatível com a operação.",
        "NCM, CFOP, CST ou CSOSN incompatíveis com o produto, o regime ou a natureza da operação.",
        "Totais de produtos, frete, desconto, base de cálculo ou tributos que não fecham com a soma dos itens.",
        "Certificado digital vencido, incompatível ou com identificação diferente da exigida para o emitente.",
        "Campos obrigatórios ausentes, formato de dados inválido ou leiaute desatualizado."
      ]
    },
    {
      "type": "heading",
      "text": "Como interpretar o código de rejeição"
    },
    {
      "type": "paragraph",
      "text": "Comece pelo código numérico e pela descrição exata retornada pela SEFAZ. Identifique se o problema está no cadastro, no produto, na tributação, nos totais ou na assinatura e transmissão. Compare o campo indicado com o cadastro original e com a documentação técnica vigente. Uma mensagem pode apontar apenas a validação que falhou; a causa real pode estar em um dado anterior que alimenta aquele campo."
    },
    {
      "type": "heading",
      "text": "Os códigos de rejeição mais comuns"
    },
    {
      "type": "list",
      "items": [
        "225 — falha no schema XML: o leiaute enviado não passou na validação. Confira a versão do leiaute e os campos obrigatórios.",
        "696 — operação com não contribuinte deve indicar consumidor final: confira o indicador de consumidor final do destinatário.",
        "778 — NCM inexistente: o código informado não existe na tabela vigente. Confira o NCM do produto.",
        "999 — erro não catalogado: a SEFAZ não detalhou a causa. Muitas vezes é instabilidade do ambiente — confira o status da SEFAZ e tente novamente."
      ]
    },
    {
      "type": "paragraph",
      "text": "Os códigos e mensagens exatos estão no Manual de Orientação do Contribuinte. Se a rejeição envolver IBS ou CBS, veja também o guia sobre a [rejeição 1115: IBS/CBS não informado](https://www.emitago.com.br/blog/rejeicao-1115-ibs-cbs-nao-informado)."
    },
    {
      "type": "heading",
      "text": "Checklist antes de transmitir novamente"
    },
    {
      "type": "list",
      "items": [
        "Confira se está trabalhando com a nota e a chave de acesso corretas.",
        "Revise o cadastro do cliente e do emitente, sem alterar dados apenas para tentar passar na validação.",
        "Confirme com a contabilidade o CFOP e o enquadramento tributário da operação.",
        "Recalcule os valores dos itens e os totalizadores da nota.",
        "Verifique a validade do certificado digital e a versão do leiaute usada pelo emissor.",
        "Leia o novo retorno após a transmissão e confirme a autorização antes de liberar a mercadoria."
      ]
    },
    {
      "type": "heading",
      "text": "Evite corrigir código fiscal por tentativa e erro"
    },
    {
      "type": "paragraph",
      "text": "CFOP, NCM, CST e CSOSN não devem ser escolhidos apenas para eliminar uma rejeição. A classificação depende da mercadoria, da operação, da origem e destino, do regime tributário e de outras regras aplicáveis. Quando o retorno envolver tratamento fiscal, valide a alteração com o contador ou responsável fiscal. Isso evita substituir um erro por outro e reduz o risco de emitir um documento com informação incorreta."
    },
    {
      "type": "heading",
      "text": "Como um emissor organizado ajuda na rotina"
    },
    {
      "type": "paragraph",
      "text": "Ao avaliar um emissor de NF-e, verifique se ele apresenta o código e a mensagem retornados pela SEFAZ, permite localizar a nota, revisar os dados e consultar o status final. Também confira como ficam disponíveis o XML autorizado e o DANFE. O EmitaGo oferece emissão online de NF-e modelo 55, com preço pré-pago de R$ 60,00 por CNPJ ativo em cada mês de uso, com pagamento antecipado, emissão ilimitada no mês pago e sem fidelidade. Consulte o [emissor de NF-e](https://www.emitago.com.br/solucoes/nfe) para conhecer o fluxo."
    },
    {
      "type": "heading",
      "text": "Perguntas frequentes"
    },
    {
      "type": "heading",
      "text": "Posso transmitir a mesma NF-e várias vezes até autorizar?"
    },
    {
      "type": "paragraph",
      "text": "Não é recomendável retransmitir sem analisar o retorno. Primeiro identifique o motivo, corrija a informação necessária e confira a situação da chave para evitar duplicidade ou inconsistência."
    },
    {
      "type": "heading",
      "text": "Uma NF-e rejeitada precisa ser cancelada?"
    },
    {
      "type": "paragraph",
      "text": "A rejeição significa que aquela solicitação não recebeu autorização de uso. Não confunda rejeição com uma NF-e já autorizada que precisa de evento de cancelamento."
    },
    {
      "type": "heading",
      "text": "Quanto tempo tenho para corrigir uma NF-e rejeitada?"
    },
    {
      "type": "paragraph",
      "text": "Não há um prazo fixo para retransmitir uma nota rejeitada — ela nunca foi autorizada, então não existe o prazo de cancelamento de 24 horas para ela. Corrija os dados com calma, confira o retorno e só libere a mercadoria depois da autorização."
    },
    {
      "type": "heading",
      "text": "A rejeição 999 é problema no meu sistema?"
    },
    {
      "type": "paragraph",
      "text": "Nem sempre. O código 999 é o 'erro não catalogado' da SEFAZ e muitas vezes indica instabilidade do ambiente autorizador. Confira o status da SEFAZ — veja [o que fazer quando a SEFAZ está fora do ar](https://www.emitago.com.br/blog/sefaz-fora-do-ar-o-que-fazer) — e tente novamente após normalizar."
    },
    {
      "type": "heading",
      "text": "Fontes oficiais"
    },
    {
      "type": "source",
      "label": "Portal Nacional da NF-e — Perguntas frequentes sobre emissão e autorização",
      "href": "https://www.nfe.fazenda.gov.br/portal/perguntasFrequentes.aspx"
    },
    {
      "type": "source",
      "label": "Portal Nacional da NF-e — Manual de Orientação do Contribuinte",
      "href": "https://www.nfe.fazenda.gov.br/portal/listaConteudo.aspx?tipoConteudo=ndIjl+iEFdE="
    }
  ]
},
{
  "slug": "xml-nfe-o-que-e-como-baixar-e-guardar",
  "category": "Notas Fiscais",
  "title": "XML da NF-e: o que é, como obter e por que guardar",
  "excerpt": "Saiba por que o XML é o arquivo fiscal da NF-e, qual é a função do DANFE e como organizar os documentos para a contabilidade.",
  "date": "16 Nov 2026",
  "updatedAt": "16 Nov 2026",
  "readMin": 6,
  "image": "/images/blog/nfe-xml.svg",
  "imageWidth": 1600,
  "imageHeight": 900,
  "author": "Equipe EmitaGo",
  "content": [
    {
      "type": "paragraph",
      "text": "Quando uma empresa emite ou recebe uma Nota Fiscal Eletrônica, é comum falar em XML e DANFE como se fossem a mesma coisa. Eles estão relacionados, mas têm funções diferentes. O XML contém os dados estruturados da NF-e e representa o documento eletrônico autorizado; o DANFE é a representação gráfica auxiliar usada para facilitar a consulta e acompanhar a circulação da mercadoria, conforme as regras aplicáveis."
    },
    {
      "type": "heading",
      "text": "O que é o XML da NF-e?"
    },
    {
      "type": "paragraph",
      "text": "XML é o formato eletrônico estruturado que reúne as informações da operação: emitente, destinatário, produtos, quantidades, valores, tributos, dados de transporte e outros campos do leiaute. O arquivo é assinado digitalmente e transmitido à SEFAZ para validação e autorização. Quando autorizado, deve ser considerado junto com o protocolo correspondente. Uma imagem ou PDF da nota não substitui o arquivo eletrônico original."
    },
    {
      "type": "heading",
      "text": "XML e DANFE: qual é a diferença?"
    },
    {
      "type": "list",
      "items": [
        "XML: arquivo eletrônico com os dados fiscais estruturados da NF-e e sua assinatura digital.",
        "DANFE: representação gráfica auxiliar, que facilita a leitura e contém a chave de acesso para consulta.",
        "Protocolo de autorização: retorno que comprova a autorização de uso concedida pelo ambiente autorizador."
      ]
    },
    {
      "type": "paragraph",
      "text": "O Portal Nacional da NF-e esclarece que o DANFE não se confunde com a NF-e. A validade e a autenticidade do documento devem ser verificadas por consulta eletrônica. O DANFE ajuda pessoas e transportadores a consultar os dados, mas não deve ser tratado como substituto do XML autorizado."
    },
    {
      "type": "heading",
      "text": "Como obter o XML de uma NF-e"
    },
    {
      "type": "paragraph",
      "text": "Para uma nota emitida pela sua empresa, utilize o sistema emissor para localizar o documento autorizado e baixar ou exportar o XML e o protocolo. Para uma nota recebida, solicite o arquivo ao fornecedor ou utilize os meios oficiais de consulta e manifestação disponíveis ao destinatário, observando as regras de acesso. Guarde a chave de acesso e confirme se o arquivo corresponde à nota correta."
    },
    {
      "type": "heading",
      "text": "Por que enviar o XML ao destinatário e à contabilidade?"
    },
    {
      "type": "paragraph",
      "text": "O emitente deve disponibilizar o arquivo XML e o protocolo de autorização ao destinatário após a autorização de uso, conforme a disciplina nacional da NF-e. O XML também facilita a escrituração e a conferência de dados pela contabilidade, reduzindo a necessidade de redigitação. Combine com o contador um processo seguro para receber, classificar e armazenar os arquivos."
    },
    {
      "type": "heading",
      "text": "Como organizar e preservar os arquivos"
    },
    {
      "type": "list",
      "items": [
        "Mantenha o XML autorizado e o protocolo juntos, associados à chave de acesso.",
        "Organize por CNPJ, estabelecimento, ano e mês, com nomes de arquivo padronizados.",
        "Faça cópias de segurança em local protegido e teste periodicamente a recuperação.",
        "Restrinja o acesso aos documentos e evite enviar arquivos fiscais por canais públicos.",
        "Defina com a contabilidade a política de guarda e os prazos legais aplicáveis ao seu caso."
      ]
    },
    {
      "type": "heading",
      "text": "O que conferir antes de arquivar"
    },
    {
      "type": "paragraph",
      "text": "Verifique se o XML está completo, se a assinatura e a autorização podem ser consultadas e se os dados coincidem com a operação. Não arquive apenas o DANFE ou uma captura de tela. Em caso de divergência entre o PDF e o XML, a informação fiscal estruturada do documento eletrônico é a referência que precisa ser analisada."
    },
    {
      "type": "heading",
      "text": "Como o EmitaGo se encaixa nessa rotina"
    },
    {
      "type": "paragraph",
      "text": "O EmitaGo oferece emissão online de NF-e e disponibilização de DANFE e XML no fluxo do documento. A proposta comercial é pré-paga: R$ 60,00 por CNPJ ativo em cada mês de uso, com pagamento antecipado, emissão ilimitada no mês pago e sem fidelidade, com emissão ilimitada durante o mês pago e sem fidelidade. Conheça a solução e confirme com a equipe os recursos disponíveis para a organização dos documentos da sua operação."
    },
    {
      "type": "heading",
      "text": "Perguntas frequentes"
    },
    {
      "type": "heading",
      "text": "Posso guardar somente o DANFE em PDF?"
    },
    {
      "type": "paragraph",
      "text": "Não trate o PDF como substituto do XML da NF-e. O DANFE é a representação auxiliar; mantenha o arquivo eletrônico e o protocolo de autorização conforme as obrigações aplicáveis."
    },
    {
      "type": "heading",
      "text": "O destinatário tem direito de receber o XML?"
    },
    {
      "type": "paragraph",
      "text": "O Portal Nacional da NF-e orienta que o emitente encaminhe ou disponibilize o XML e o protocolo de autorização ao destinatário após a autorização de uso."
    },
    {
      "type": "heading",
      "text": "Fontes oficiais"
    },
    {
      "type": "source",
      "label": "Portal Nacional da NF-e — Perguntas frequentes sobre envio do XML e DANFE",
      "href": "https://www.nfe.fazenda.gov.br/portal/perguntasFrequentes.aspx"
    },
    {
      "type": "source",
      "label": "CONFAZ — Ajuste SINIEF 07/05, regras gerais da NF-e",
      "href": "https://www.confaz.fazenda.gov.br/legislacao/ajustes/2005/AJ_007_05"
    }
  ]
},
{
  "slug": "danfe-nfe-o-que-e-para-que-serve-e-como-consultar",
  "category": "Notas Fiscais",
  "title": "DANFE: o que é, para que serve e como consultar uma NF-e",
  "seoTitle": "DANFE: o que é, para que serve e como consultar a NF-e | EmitaGo",
  "excerpt": "O DANFE é o documento auxiliar da NF-e: acompanha a mercadoria, traz a chave de acesso e permite consultar a nota — mas não substitui o XML. Veja quando imprimir, como consultar pela chave e o que é o DANFE simplificado.",
  "date": "16 Nov 2026",
  "updatedAt": "10 Dec 2026",
  "readMin": 7,
  "image": "/images/blog/nfe-danfe.svg",
  "imageWidth": 1600,
  "imageHeight": 900,
  "author": "Equipe EmitaGo",
  "content": [
    {
      "type": "paragraph",
      "text": "DANFE é a sigla de Documento Auxiliar da Nota Fiscal Eletrônica. Ele apresenta de forma simplificada informações da NF-e e facilita a consulta do documento eletrônico. No transporte de mercadorias, o DANFE acompanha a operação nas hipóteses previstas na legislação. Apesar de ser muito utilizado no dia a dia, ele não é a própria nota fiscal eletrônica."
    },
    {
      "type": "quote",
      "text": "O DANFE ajuda a conferir e acompanhar a mercadoria — mas a prova fiscal é o XML autorizado, não o papel."
    },
    {
      "type": "heading",
      "text": "Qual é a função do DANFE?"
    },
    {
      "type": "paragraph",
      "text": "O DANFE permite visualizar dados importantes da operação, como emitente, destinatário, produtos, valores e chave de acesso. Essa chave permite consultar a NF-e no ambiente autorizador ou no Portal Nacional. O documento auxiliar ajuda a conferir a operação e a acompanhar a circulação da mercadoria, sem substituir os dados eletrônicos assinados e autorizados."
    },
    {
      "type": "heading",
      "text": "DANFE e XML não são a mesma coisa"
    },
    {
      "type": "paragraph",
      "text": "A NF-e existe como documento eletrônico. O XML contém os dados estruturados e a assinatura digital; o DANFE é uma representação gráfica simplificada. O Portal Nacional da NF-e destaca que o DANFE não se confunde com a NF-e. Portanto, salvar somente o PDF não resolve a necessidade de manter o arquivo XML e o protocolo de autorização."
    },
    {
      "type": "heading",
      "text": "Quando o DANFE deve acompanhar a mercadoria?"
    },
    {
      "type": "paragraph",
      "text": "Na rotina comum de circulação de mercadorias documentadas por NF-e, o DANFE correspondente acompanha o trânsito, observadas as regras e modalidades previstas para a operação. A impressão deve refletir o documento eletrônico autorizado e não pode conter informações divergentes do XML. Existem modalidades e situações específicas, inclusive de contingência, que exigem atenção às regras próprias."
    },
    {
      "type": "heading",
      "text": "Como consultar uma NF-e usando o DANFE"
    },
    {
      "type": "list",
      "items": [
        "Localize a chave de acesso impressa no DANFE.",
        "Acesse a consulta oficial da NF-e no Portal Nacional ou no ambiente da SEFAZ autorizadora.",
        "Informe a chave de acesso e conclua a validação solicitada pelo portal.",
        "Confira a situação do documento, a autorização e os dados apresentados.",
        "Se houver divergência, compare o XML e procure o emitente ou a contabilidade."
      ]
    },
    {
      "type": "heading",
      "text": "O que conferir antes de enviar ou imprimir"
    },
    {
      "type": "list",
      "items": [
        "Confirme se a NF-e recebeu autorização de uso.",
        "Verifique se a chave de acesso do DANFE corresponde ao XML.",
        "Confira se destinatário, itens e valores estão legíveis e coerentes.",
        "Quando houver várias páginas, confira a numeração e a chave em todas elas.",
        "Mantenha o XML e o protocolo de autorização arquivados separadamente."
      ]
    },
    {
      "type": "heading",
      "text": "DANFE simplificado e situações especiais"
    },
    {
      "type": "paragraph",
      "text": "O leiaute do DANFE pode variar conforme o tipo de operação e as regras técnicas aplicáveis. O Portal Nacional publica manuais e notas técnicas que tratam de formatos simplificados e procedimentos de contingência. Não utilize um modelo antigo ou improvisado sem verificar a versão vigente e o cenário em que ele pode ser usado. Para operações específicas, a legislação admite o DANFE simplificado, com menos campos impressos — ele não vale para qualquer operação. Veja o guia completo sobre [DANFE simplificado: o que é e quando usar](https://www.emitago.com.br/blog/danfe-simplificado-o-que-e-quando-usar)."
    },
    {
      "type": "heading",
      "text": "Como gerar o DANFE na rotina da empresa"
    },
    {
      "type": "paragraph",
      "text": "Um emissor de NF-e deve manter coerência entre o XML autorizado e sua representação gráfica. Ao avaliar um sistema, verifique se é possível localizar a nota, consultar seu status e obter o DANFE e o XML correspondentes. O EmitaGo oferece emissão online de NF-e com disponibilização de DANFE e XML, por R$ 60,00 por CNPJ ativo em cada mês de uso, com pagamento antecipado, emissão ilimitada no mês pago e sem fidelidade. Consulte o [emissor de NF-e](https://www.emitago.com.br/solucoes/nfe) para conhecer as condições."
    },
    {
      "type": "heading",
      "text": "Perguntas frequentes"
    },
    {
      "type": "heading",
      "text": "O DANFE tem validade sem a autorização da NF-e?"
    },
    {
      "type": "paragraph",
      "text": "O DANFE é uma representação auxiliar e não substitui a autorização de uso da NF-e. A situação do documento deve ser verificada por consulta eletrônica."
    },
    {
      "type": "heading",
      "text": "Posso enviar o DANFE por e-mail ao cliente?"
    },
    {
      "type": "paragraph",
      "text": "O DANFE pode ser compartilhado como representação auxiliar, mas o emitente também deve disponibilizar o XML e o protocolo de autorização ao destinatário conforme as regras da NF-e."
    },
    {
      "type": "heading",
      "text": "O DANFE precisa ser impresso em todas as operações?"
    },
    {
      "type": "paragraph",
      "text": "Nas operações com circulação de mercadoria documentada por NF-e, o DANFE correspondente acompanha o trânsito nas hipóteses previstas na legislação. Confira a regra da sua operação — e lembre-se de que a impressão deve refletir o XML autorizado."
    },
    {
      "type": "heading",
      "text": "Como saber se um DANFE é verdadeiro?"
    },
    {
      "type": "paragraph",
      "text": "Confira a chave de acesso impressa no DANFE na consulta oficial do Portal Nacional da NF-e ou da SEFAZ autorizadora. Só a consulta eletrônica confirma a autorização — o papel, sozinho, não prova nada."
    },
    {
      "type": "heading",
      "text": "Fontes oficiais"
    },
    {
      "type": "source",
      "label": "Portal Nacional da NF-e — Perguntas frequentes sobre DANFE, consulta e autorização",
      "href": "https://www.nfe.fazenda.gov.br/portal/perguntasFrequentes.aspx"
    },
    {
      "type": "source",
      "label": "Portal Nacional da NF-e — documentação técnica e manuais",
      "href": "https://www.nfe.fazenda.gov.br/portal/listaConteudo.aspx?tipoConteudo=ndIjl+iEFdE="
    }
  ]
},
{
  "slug": "cfop-na-nfe-o-que-e-como-escolher",
  "category": "Notas Fiscais",
  "title": "CFOP na NF-e: o que significa e como evitar erros",
  "excerpt": "Entenda a função do CFOP na nota fiscal, o que considerar na escolha do código e por que ele deve refletir a operação real.",
  "date": "16 Nov 2026",
  "updatedAt": "16 Nov 2026",
  "readMin": 7,
  "image": "/images/blog/nfe-cfop.svg",
  "imageWidth": 1600,
  "imageHeight": 900,
  "author": "Equipe EmitaGo",
  "content": [
    {
      "type": "paragraph",
      "text": "CFOP significa Código Fiscal de Operações e Prestações. Na NF-e, ele identifica a natureza da operação ou prestação registrada no documento. A escolha do código influencia a forma como a operação é classificada e precisa refletir o que realmente aconteceu: venda, compra, devolução, transferência, remessa ou outra hipótese prevista na legislação."
    },
    {
      "type": "heading",
      "text": "Para que serve o CFOP na NF-e?"
    },
    {
      "type": "paragraph",
      "text": "O CFOP ajuda a identificar se a operação é de entrada ou saída, se ocorre dentro do estado, entre estados ou com o exterior e qual é a natureza da movimentação. Ele não deve ser escolhido apenas pelo nome do produto ou por um código que outra empresa utiliza. Duas operações envolvendo a mesma mercadoria podem exigir tratamento diferente conforme a finalidade, os participantes e o contexto fiscal."
    },
    {
      "type": "heading",
      "text": "O que analisar antes de escolher o código"
    },
    {
      "type": "list",
      "items": [
        "Se a empresa está registrando uma entrada ou uma saída.",
        "Se a operação é interna, interestadual ou destinada ao exterior.",
        "Se é venda, compra, devolução, transferência, remessa, retorno ou outra natureza.",
        "Quem são os participantes e qual é a finalidade econômica da movimentação.",
        "O regime tributário, a legislação estadual e as particularidades da mercadoria ou operação."
      ]
    },
    {
      "type": "heading",
      "text": "Por que um CFOP incorreto pode gerar rejeição?"
    },
    {
      "type": "paragraph",
      "text": "As regras de validação da NF-e verificam combinações entre CFOP, tipo de operação, UF, destinatário e outros campos. O Manual de Orientação do Contribuinte apresenta códigos de rejeição associados a incompatibilidades, como CFOP de entrada informado em NF-e de saída ou divergências entre a operação e a localização dos participantes. A validação técnica não substitui a análise fiscal: um documento pode passar por determinada validação e ainda assim exigir revisão de sua classificação."
    },
    {
      "type": "heading",
      "text": "Exemplos de situações que não devem ser confundidas"
    },
    {
      "type": "list",
      "items": [
        "Venda de mercadoria não é a mesma situação de transferência entre estabelecimentos.",
        "Devolução de compra e devolução de venda possuem contextos e participantes diferentes.",
        "Remessa para conserto, demonstração ou industrialização não deve ser tratada automaticamente como venda.",
        "Operação interestadual exige atenção à UF de origem e destino e às regras aplicáveis."
      ]
    },
    {
      "type": "heading",
      "text": "Como revisar o CFOP antes de transmitir"
    },
    {
      "type": "paragraph",
      "text": "Descreva a operação em linguagem simples e confirme sua natureza com a contabilidade. Depois confira se o CFOP selecionado corresponde ao tipo de entrada ou saída, ao destino e à finalidade. Revise também os demais campos fiscais relacionados, como CST ou CSOSN, NCM e informações tributárias. Se o sistema apresentar rejeição, leia o código e a mensagem antes de alterar qualquer cadastro."
    },
    {
      "type": "heading",
      "text": "Evite copiar CFOP de outra nota"
    },
    {
      "type": "paragraph",
      "text": "Uma nota antiga pode servir como referência, mas não é prova de que o mesmo código se aplica à nova operação. O cliente pode ser diferente, a mercadoria pode ter outra finalidade, a UF pode mudar ou a operação pode ter sido classificada incorretamente no passado. Padronize os cenários recorrentes com orientação do responsável fiscal e documente quando houver exceções."
    },
    {
      "type": "heading",
      "text": "O papel do emissor de NF-e"
    },
    {
      "type": "paragraph",
      "text": "Um sistema emissor ajuda a manter cadastros e dados da operação organizados, mas a empresa precisa fornecer informações corretas e validar o tratamento tributário. Ao escolher um emissor, confira se ele permite revisar os campos antes da transmissão, consultar o retorno da SEFAZ e acessar o XML e o DANFE. O EmitaGo oferece emissão online de NF-e modelo 55 e custa R$ 60,00 por CNPJ ativo em cada mês de uso, com pagamento antecipado, emissão ilimitada no mês pago e sem fidelidade, com emissão ilimitada no período pago."
    },
    {
      "type": "heading",
      "text": "Perguntas frequentes"
    },
    {
      "type": "heading",
      "text": "O CFOP é definido somente pelo produto?"
    },
    {
      "type": "paragraph",
      "text": "Não. A natureza da operação, a direção da movimentação, a UF, a finalidade e as regras fiscais também precisam ser consideradas."
    },
    {
      "type": "heading",
      "text": "Posso alterar o CFOP depois que a NF-e foi autorizada?"
    },
    {
      "type": "paragraph",
      "text": "Uma NF-e autorizada não pode ser editada livremente. A providência depende do tipo de erro e da situação da operação; consulte a contabilidade para avaliar o procedimento permitido."
    },
    {
      "type": "heading",
      "text": "Fontes oficiais"
    },
    {
      "type": "source",
      "label": "Portal Nacional da NF-e — Manual de Orientação do Contribuinte e regras de validação",
      "href": "https://www.nfe.fazenda.gov.br/portal/listaConteudo.aspx?tipoConteudo=ndIjl+iEFdE="
    },
    {
      "type": "source",
      "label": "Portal Nacional da NF-e — Perguntas frequentes sobre emissão e correção",
      "href": "https://www.nfe.fazenda.gov.br/portal/perguntasFrequentes.aspx"
    }
  ]
},
{
  "slug": "nota-fiscal-devolucao-como-emitir-nfe",
  "category": "Notas Fiscais",
  "title": "NF-e de devolução: quando emitir e o que conferir",
  "excerpt": "Veja a diferença entre devolução e cancelamento, quais informações revisar e por que a nota original deve orientar a operação.",
  "date": "16 Nov 2026",
  "updatedAt": "16 Nov 2026",
  "readMin": 7,
  "image": "/images/blog/nfe-devolucao.svg",
  "imageWidth": 1600,
  "imageHeight": 900,
  "author": "Equipe EmitaGo",
  "content": [
    {
      "type": "paragraph",
      "text": "A devolução de mercadoria ocorre quando um produto retorna ao fornecedor ou à empresa que realizou a venda, conforme a situação da operação. A documentação fiscal precisa representar o movimento real e manter vínculo com a operação original. Por isso, uma NF-e de devolução não deve ser confundida com o cancelamento de uma nota fiscal já emitida."
    },
    {
      "type": "heading",
      "text": "Devolução é diferente de cancelamento"
    },
    {
      "type": "paragraph",
      "text": "O cancelamento é um evento aplicável a uma NF-e autorizada quando as condições legais são atendidas, considerando a situação da operação e os prazos e regras da unidade federada. A devolução, por sua vez, registra o retorno de mercadoria em uma operação própria. Se a mercadoria já circulou ou a operação ocorreu, não presuma que basta cancelar a nota original: a contabilidade deve orientar o procedimento fiscal correto."
    },
    {
      "type": "heading",
      "text": "Quando pode ser necessária uma NF-e de devolução?"
    },
    {
      "type": "list",
      "items": [
        "Quando o comprador devolve mercadorias ao fornecedor, total ou parcialmente.",
        "Quando ocorre retorno de mercadoria por recusa ou outra situação que exige documentação fiscal específica.",
        "Quando a empresa precisa registrar a entrada ou saída de retorno conforme a natureza da operação.",
        "Quando a legislação exige documento fiscal para acompanhar o retorno da mercadoria."
      ]
    },
    {
      "type": "paragraph",
      "text": "A hipótese concreta importa. Uma devolução por desacordo comercial, uma recusa no recebimento e um retorno de mercadoria remetida para demonstração ou conserto podem ter tratamentos diferentes. Não aplique um único procedimento a todos os casos."
    },
    {
      "type": "heading",
      "text": "O que conferir na nota de devolução"
    },
    {
      "type": "list",
      "items": [
        "Identifique a NF-e original e informe a chave de acesso referenciada quando exigido.",
        "Confira quem está emitindo o documento e se a operação é de entrada ou saída para aquele estabelecimento.",
        "Revise os itens, quantidades e valores efetivamente devolvidos.",
        "Valide CFOP, CST ou CSOSN e demais informações tributárias com a contabilidade.",
        "Confira dados do emitente, destinatário, transporte e informações adicionais aplicáveis.",
        "Verifique se a operação é total ou parcial e se todos os itens correspondem ao retorno real."
      ]
    },
    {
      "type": "heading",
      "text": "Devolução total e parcial"
    },
    {
      "type": "paragraph",
      "text": "Na devolução total, a documentação deve representar o retorno de todos os itens abrangidos pela operação original. Na parcial, registre somente os produtos e quantidades efetivamente devolvidos, observando a relação com a nota de origem. A base de cálculo, os valores e os campos tributários precisam seguir o tratamento fiscal aplicável; não copie os totais sem conferir o que está retornando."
    },
    {
      "type": "heading",
      "text": "Quem deve emitir a nota?"
    },
    {
      "type": "paragraph",
      "text": "A responsabilidade pela emissão depende de quem está devolvendo, do perfil do remetente e destinatário, da operação original e das regras estaduais. Em algumas situações o próprio adquirente emite o documento de devolução; em outras, o fornecedor ou remetente precisa adotar procedimento específico. Confirme com a contabilidade antes de transmitir, especialmente quando o comprador não é contribuinte do ICMS ou quando há recusa e retorno."
    },
    {
      "type": "heading",
      "text": "Erros que merecem atenção"
    },
    {
      "type": "list",
      "items": [
        "Emitir documento sem referenciar corretamente a operação original, quando a referência é exigida.",
        "Usar CFOP de venda em uma operação de devolução ou vice-versa.",
        "Informar quantidades diferentes das efetivamente devolvidas.",
        "Repetir automaticamente os tributos sem verificar o tratamento aplicável.",
        "Tentar cancelar uma NF-e autorizada quando a situação exige documento de devolução ou outro procedimento."
      ]
    },
    {
      "type": "heading",
      "text": "Como organizar a emissão"
    },
    {
      "type": "paragraph",
      "text": "Antes de emitir, reúna a nota original, o motivo do retorno, a quantidade devolvida e a orientação fiscal. Depois confira os dados, transmita a NF-e e aguarde o retorno da SEFAZ. Guarde o XML autorizado, o protocolo e os documentos relacionados à movimentação. O EmitaGo oferece emissão online de NF-e modelo 55, com proposta pré-paga de R$ 60,00 por CNPJ ativo em cada mês de uso, com pagamento antecipado, emissão ilimitada no mês pago e sem fidelidade, com emissões ilimitadas no período pago. Consulte a solução para conhecer o fluxo disponível."
    },
    {
      "type": "heading",
      "text": "Perguntas frequentes"
    },
    {
      "type": "heading",
      "text": "Devolução é a mesma coisa que carta de correção?"
    },
    {
      "type": "paragraph",
      "text": "Não. A carta de correção eletrônica permite ajustar determinados campos dentro dos limites legais, mas não substitui o documento fiscal necessário para registrar uma devolução."
    },
    {
      "type": "heading",
      "text": "Posso devolver somente parte dos produtos?"
    },
    {
      "type": "paragraph",
      "text": "Sim, podem existir devoluções parciais, mas a NF-e deve representar apenas os itens e quantidades que efetivamente retornam, com tratamento fiscal validado."
    },
    {
      "type": "heading",
      "text": "Fontes oficiais"
    },
    {
      "type": "source",
      "label": "Portal Nacional da NF-e — Perguntas frequentes sobre correção, cancelamento e emissão",
      "href": "https://www.nfe.fazenda.gov.br/portal/perguntasFrequentes.aspx"
    },
    {
      "type": "source",
      "label": "CONFAZ — Ajuste SINIEF 07/05, regras gerais da NF-e",
      "href": "https://www.confaz.fazenda.gov.br/legislacao/ajustes/2005/AJ_007_05"
    }
  ]
},

  // ============ Série Reforma Tributária 2027 (+6) ============
  {
    "slug": "ibs-cbs-2027-lucro-real-presumido",
    "category": "Notas Fiscais",
    "title": "IBS e CBS 2027: mudanças no Lucro Real e Presumido",
    "excerpt": "Entenda o início da CBS, a transição do IBS e os cuidados fiscais para empresas do Lucro Real e Presumido em 2027.",
    "date": "14 Nov 2026",
    "updatedAt": "14 Nov 2026",
    "readMin": 9,
    "image": "/images/blog/ibs-cbs-lucro-real-presumido.svg",
    "imageWidth": 1600,
    "imageHeight": 900,
    "author": "Equipe EmitaGo",
    "content": [
      {
        "type": "paragraph",
        "text": "A Reforma Tributária sobre o consumo entra em uma nova etapa em 1º de janeiro de 2027. Para empresas tributadas pelo Lucro Real ou pelo Lucro Presumido, a mudança exige atenção especial porque a transição altera tributos, documentos fiscais, cadastros e rotinas de conferência. O ponto de partida é separar o que muda em 2027 daquilo que continuará em transição nos anos seguintes."
      },
      {
        "type": "heading",
        "text": "O que são IBS e CBS?"
      },
      {
        "type": "paragraph",
        "text": "A Contribuição sobre Bens e Serviços (CBS) é o tributo federal que integra o novo modelo de tributação do consumo. O Imposto sobre Bens e Serviços (IBS) é compartilhado por estados e municípios. Os dois foram criados para substituir gradualmente tributos atuais sobre bens e serviços, mas não entram em vigor integralmente de uma só vez."
      },
      {
        "type": "heading",
        "text": "O que começa em 2027?"
      },
      {
        "type": "list",
        "items": [
          "Começa a cobrança da CBS, conforme as regras e alíquotas previstas para a etapa de transição.",
          "O PIS e a Cofins são extintos a partir de 2027, conforme o cronograma legal.",
          "O IBS inicia a etapa de transição com alíquota de 0,1% em 2027 e 2028, conforme a regulamentação.",
          "ICMS e ISS continuam durante a transição, com redução gradual prevista entre 2029 e 2032; o novo modelo passa a vigorar integralmente em 2033.",
          "O Imposto Seletivo também passa a integrar o sistema nos termos da legislação aplicável."
        ]
      },
      {
        "type": "paragraph",
        "text": "A Receita Federal apresenta 2027 e 2028 como o início da cobrança da CBS e da etapa inicial do IBS. Isso não significa que ICMS e ISS desapareçam em janeiro de 2027: a substituição desses tributos ocorre gradualmente nos anos seguintes."
      },
      {
        "type": "heading",
        "text": "Lucro Real e Lucro Presumido terão o mesmo tratamento?"
      },
      {
        "type": "paragraph",
        "text": "Lucro Real e Lucro Presumido são regimes de apuração do IRPJ e da CSLL. Eles não devem ser confundidos com as regras específicas de IBS e CBS. Para analisar a reforma, a empresa precisa considerar o enquadramento no regime regular dos novos tributos, a natureza da operação, os créditos admitidos em lei e as regras aplicáveis a cada fornecimento. Não é correto presumir que toda compra gere crédito automaticamente ou que o impacto seja idêntico para empresas de atividades diferentes."
      },
      {
        "type": "heading",
        "text": "O que sua empresa deve revisar antes de 2027"
      },
      {
        "type": "list",
        "items": [
          "Mapeie as operações de venda, prestação de serviços, devolução, bonificação e transferência.",
          "Revise cadastro de produtos e serviços, NCM, NBS quando aplicável e informações fiscais associadas.",
          "Identifique quem é responsável por validar CST e classificação tributária (cClassTrib) em cada operação.",
          "Converse com a contabilidade sobre a formação de preços, contratos, créditos e impactos no fluxo de caixa.",
          "Confirme com o fornecedor do emissor quais leiautes e regras já estão disponíveis para os documentos que sua empresa utiliza.",
          "Planeje testes e procedimentos para tratar rejeições, correções e armazenamento dos XMLs."
        ]
      },
      {
        "type": "heading",
        "text": "Atenção aos documentos fiscais eletrônicos"
      },
      {
        "type": "paragraph",
        "text": "A adequação não acontece apenas na apuração dos tributos. NF-e, NFC-e, CT-e, NFS-e e outros documentos recebem alterações técnicas em etapas distintas. O cronograma oficial separa a data de publicação de leiaute da data de início da obrigatoriedade. Por isso, a empresa deve acompanhar o documento fiscal que realmente utiliza e não aplicar uma única data a todos os modelos."
      },
      {
        "type": "heading",
        "text": "Como escolher um emissor preparado para a transição"
      },
      {
        "type": "paragraph",
        "text": "Ao avaliar um sistema emissor, pergunte quais versões técnicas atende, como trata os campos de IBS e CBS, como atualiza classificações e como permite acompanhar o retorno dos ambientes autorizadores. Não basta uma promessa genérica de que o sistema está atualizado: peça confirmação para o tipo de documento, regime e operação da sua empresa."
      },
      {
        "type": "paragraph",
        "text": "O EmitaGo reúne emissão online de documentos fiscais em uma plataforma, com proposta pré-paga de R$ 60,00 por CNPJ ativo em cada mês de uso, com pagamento antecipado, emissão ilimitada no mês pago e sem fidelidade, com emissões ilimitadas durante o período contratado. Antes de contratar, confirme com a equipe a cobertura técnica disponível para seu enquadramento e suas operações."
      },
      {
        "type": "heading",
        "text": "Perguntas frequentes"
      },
      {
        "type": "heading",
        "text": "O ICMS e o ISS acabam em 2027?"
      },
      {
        "type": "paragraph",
        "text": "Não. A transição desses tributos para o IBS ocorre gradualmente entre 2029 e 2032. A extinção integral do ICMS e do ISS está prevista para 2033."
      },
      {
        "type": "heading",
        "text": "Toda empresa do Lucro Presumido ou Real terá o mesmo aumento de imposto?"
      },
      {
        "type": "paragraph",
        "text": "Não é possível afirmar isso de forma geral. O resultado depende da atividade, das operações, dos créditos permitidos, da estrutura de custos e das regras aplicáveis. Faça simulações com a contabilidade."
      },
      {
        "type": "heading",
        "text": "Fontes oficiais"
      },
      {
        "type": "source",
        "label": "Receita Federal — Entenda a Reforma Tributária do Consumo e o cronograma de transição",
        "href": "https://www.gov.br/receitafederal/pt-br/acesso-a-informacao/acoes-e-programas/reforma-tributaria-do-consumo/entenda"
      },
      {
        "type": "source",
        "label": "Receita Federal — Cronograma dos documentos fiscais eletrônicos, atualizado em 28/10/2026",
        "href": "https://www.gov.br/receitafederal/pt-br/acesso-a-informacao/acoes-e-programas/reforma-tributaria-do-consumo/orientacoes-da-reforma-tributaria/cronograma"
      },
      {
        "type": "source",
        "label": "Planalto — Lei Complementar nº 214/2025",
        "href": "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm"
      }
    ]
  },
  {
    "slug": "nfe-ibs-cbs-novos-campos-2027",
    "category": "Notas Fiscais",
    "title": "NF-e 2027: novos campos de IBS e CBS",
    "excerpt": "Entenda quais informações de IBS e CBS aparecem na NF-e em 2027, como revisar CST e cClassTrib e o que conferir antes de transmitir.",
    "date": "14 Nov 2026",
    "updatedAt": "24 Nov 2026",
    "readMin": 8,
    "image": "/images/blog/nfe-ibs-cbs-campos.svg",
    "imageWidth": 1600,
    "imageHeight": 900,
    "author": "Equipe EmitaGo",
    "content": [
      {
        "type": "paragraph",
        "text": "A Nota Fiscal Eletrônica (NF-e, modelo 55) passa a conviver com novas informações relacionadas ao IBS e à CBS durante a implantação da Reforma Tributária. Para quem emite notas de produtos, a preparação não consiste em preencher campos de forma automática ou copiar a configuração de outra empresa: é necessário entender a operação e utilizar o leiaute técnico correspondente."
      },
      {
        "type": "heading",
        "text": "Quais informações entram na NF-e?"
      },
      {
        "type": "paragraph",
        "text": "Os leiautes da família de documentos fiscais eletrônicos passaram a prever grupos específicos para os novos tributos. Entre os dados que podem ser exigidos conforme a operação estão a situação tributária (CST), a classificação tributária (cClassTrib), a base de cálculo, alíquotas e valores de IBS e CBS. A presença e o preenchimento de cada campo dependem do tipo de operação e das regras técnicas aplicáveis."
      },
      {
        "type": "heading",
        "text": "CST e cClassTrib: por que merecem atenção"
      },
      {
        "type": "paragraph",
        "text": "O CST indica o tratamento tributário aplicável dentro da estrutura prevista para o documento. A classificação tributária detalha o enquadramento da operação nas regras de IBS e CBS. Um código escolhido incorretamente pode produzir informação fiscal incompatível com a operação. Por isso, não selecione códigos apenas pelo nome do produto ou por uma tabela genérica encontrada na internet: valide a classificação com o profissional contábil ou fiscal responsável."
      },
      {
        "type": "heading",
        "text": "Checklist antes de transmitir a NF-e"
      },
      {
        "type": "list",
        "items": [
          "Confirme se a operação é venda, devolução, transferência, bonificação ou outra hipótese.",
          "Revise NCM, descrição, unidade, origem e demais dados do produto.",
          "Confira o cadastro do emitente e do destinatário, inclusive indicadores fiscais relevantes.",
          "Valide CST e cClassTrib conforme a operação e a legislação.",
          "Confira base de cálculo, alíquotas e valores apresentados pelo sistema.",
          "Verifique a versão do leiaute e as regras de validação publicadas para o período.",
          "Após transmitir, confira o protocolo e o status de autorização da SEFAZ."
        ]
      },
      {
        "type": "heading",
        "text": "O cronograma muda conforme o documento e o contribuinte"
      },
      {
        "type": "paragraph",
        "text": "A Receita Federal e o Comitê Gestor do IBS publicaram um cronograma que diferencia documentos, operações, publicação de leiautes e início de obrigatoriedade. Para documentos fiscais de contribuintes do Simples Nacional, o cronograma aponta 1º de janeiro de 2027 como marco de início da obrigatoriedade das informações previstas para esses contribuintes. Outros documentos e perfis têm etapas anteriores. Sempre confira a linha específica aplicável à sua operação."
      },
      {
        "type": "heading",
        "text": "O que fazer quando o sistema apresenta rejeição?"
      },
      {
        "type": "paragraph",
        "text": "Leia o código e a mensagem retornados pela SEFAZ, identifique o campo indicado e compare os dados com a documentação técnica vigente. Não altere códigos fiscais aleatoriamente para tentar autorizar o documento. Se a divergência envolver classificação ou tratamento tributário, solicite validação à contabilidade antes de retransmitir."
      },
      {
        "type": "heading",
        "text": "Como avaliar seu emissor de NF-e"
      },
      {
        "type": "paragraph",
        "text": "Pergunte ao fornecedor se a versão utilizada contempla o leiaute correspondente, como são atualizadas as regras e classificações e se a equipe consegue testar os cenários da sua empresa. Verifique também se o sistema permite consultar o XML autorizado e manter os documentos organizados para o contador."
      },
      {
        "type": "paragraph",
        "text": "O EmitaGo oferece emissão online de NF-e e outros documentos fiscais. A plataforma tem proposta de R$ 60,00 por CNPJ ativo em cada mês de uso, com pagamento antecipado, emissão ilimitada no mês pago e sem fidelidade, pré-paga, com emissões ilimitadas durante o período contratado. Consulte a equipe para confirmar os recursos e a cobertura técnica disponíveis para os campos e operações da sua empresa."
      },
      {
        "type": "heading",
        "text": "Perguntas frequentes"
      },
      {
        "type": "heading",
        "text": "Posso usar o mesmo CST e cClassTrib para todos os produtos?"
      },
      {
        "type": "paragraph",
        "text": "Não. A classificação depende da operação, do produto ou serviço e das regras aplicáveis. O cadastro deve ser validado individualmente conforme a orientação fiscal."
      },
      {
        "type": "heading",
        "text": "O sistema deve preencher tudo automaticamente?"
      },
      {
        "type": "paragraph",
        "text": "Um emissor pode automatizar regras configuradas, mas a qualidade depende dos cadastros e parâmetros corretos. A empresa continua responsável por fornecer informações consistentes e validar o enquadramento com a contabilidade."
      },
      {
        "type": "heading",
        "text": "Fontes oficiais"
      },
      {
        "type": "source",
        "label": "Receita Federal — Cronograma dos documentos fiscais eletrônicos",
        "href": "https://www.gov.br/receitafederal/pt-br/acesso-a-informacao/acoes-e-programas/reforma-tributaria-do-consumo/orientacoes-da-reforma-tributaria/cronograma"
      },
      {
        "type": "source",
        "label": "Portal Nacional da NF-e — documentação técnica e manuais",
        "href": "https://www.nfe.fazenda.gov.br/portal/listaConteudo.aspx?tipoConteudo=ndIjl+iEFdE="
      },
      {
        "type": "source",
        "label": "Receita Federal — Entenda a Reforma Tributária do Consumo",
        "href": "https://www.gov.br/receitafederal/pt-br/acesso-a-informacao/acoes-e-programas/reforma-tributaria-do-consumo/entenda"
      }
    ]
  },
  {
    "slug": "checklist-reforma-tributaria-empresa-2027",
    "category": "Notas Fiscais",
    "title": "Reforma Tributária 2027: checklist para empresas",
    "excerpt": "Um roteiro prático para revisar cadastros, operações, classificação tributária, documentos eletrônicos e sistema emissor antes da próxima etapa da reforma.",
    "date": "14 Nov 2026",
    "updatedAt": "14 Nov 2026",
    "readMin": 8,
    "image": "/images/blog/checklist-reforma-2027.svg",
    "imageWidth": 1600,
    "imageHeight": 900,
    "author": "Equipe EmitaGo",
    "content": [
      {
        "type": "paragraph",
        "text": "A chegada de 2027 representa uma nova fase da Reforma Tributária do Consumo. Para evitar correria na virada do ano, empresas precisam organizar cadastros, revisar processos e confirmar se seus sistemas estão acompanhando os leiautes dos documentos fiscais. Este checklist foi pensado para gestores, equipes administrativas e profissionais que acompanham a emissão fiscal."
      },
      {
        "type": "heading",
        "text": "1. Identifique o regime e as operações da empresa"
      },
      {
        "type": "paragraph",
        "text": "Comece confirmando o enquadramento tributário e mapeando o que a empresa faz: vende mercadorias, presta serviços, realiza operações interestaduais, devoluções, transferências, importações ou outras atividades. A mesma empresa pode ter diferentes tratamentos conforme a natureza de cada operação."
      },
      {
        "type": "heading",
        "text": "2. Revise os cadastros fiscais"
      },
      {
        "type": "list",
        "items": [
          "Confira NCM e descrição dos produtos, unidade comercial e tributável e origem.",
          "Revise cadastros de serviços e códigos aplicáveis, incluindo NBS quando pertinente.",
          "Identifique operações que exigem tratamento específico ou classificação diferenciada.",
          "Elimine cadastros duplicados e corrija informações incompletas.",
          "Documente quem aprova alterações nos parâmetros fiscais."
        ]
      },
      {
        "type": "heading",
        "text": "3. Valide a classificação tributária"
      },
      {
        "type": "paragraph",
        "text": "Os novos grupos de IBS e CBS exigem atenção a CST e cClassTrib, entre outras informações previstas no leiaute. A classificação não deve ser decidida apenas pela equipe de vendas ou copiada de outra empresa. Monte uma lista de operações recorrentes e valide o enquadramento com a contabilidade."
      },
      {
        "type": "heading",
        "text": "4. Confira cada documento fiscal utilizado"
      },
      {
        "type": "list",
        "items": [
          "NF-e para operações com mercadorias.",
          "NFC-e para vendas ao consumidor final no varejo.",
          "NFS-e para prestação de serviços, observando o padrão nacional e as regras do enquadramento.",
          "CT-e e CT-e OS para prestações de transporte abrangidas.",
          "MDF-e e outros documentos conforme a atividade da empresa."
        ]
      },
      {
        "type": "paragraph",
        "text": "O cronograma oficial não utiliza uma única data para todos os documentos. Ele diferencia o início da obrigatoriedade por documento, operação e perfil do contribuinte. A empresa deve consultar o calendário atualizado e acompanhar as notas técnicas de cada modelo."
      },
      {
        "type": "heading",
        "text": "5. Teste o emissor antes de depender dele na rotina"
      },
      {
        "type": "list",
        "items": [
          "Confirme com o fornecedor quais versões de leiaute estão disponíveis.",
          "Teste operações comuns e situações menos frequentes, como devoluções e ajustes.",
          "Verifique como o sistema apresenta erros e mensagens de validação.",
          "Confira se é possível consultar e baixar XMLs e protocolos.",
          "Defina um procedimento interno para abertura de chamados e atualização do sistema."
        ]
      },
      {
        "type": "heading",
        "text": "6. Prepare pessoas e processos"
      },
      {
        "type": "paragraph",
        "text": "Treine quem cadastra produtos, lança pedidos, emite documentos e confere o retorno da autorização. Combine com a contabilidade como serão tratados cadastros novos, exceções e dúvidas de classificação. Uma pequena rotina de conferência diária pode evitar retrabalho e documentos emitidos com dados inconsistentes."
      },
      {
        "type": "heading",
        "text": "Como escolher um sistema emissor"
      },
      {
        "type": "paragraph",
        "text": "Compare a cobertura de documentos, os ambientes atendidos, a frequência de atualização, o suporte e a clareza do fluxo de emissão. Solicite confirmação por escrito de quais leiautes e operações estão contemplados. O EmitaGo centraliza a emissão online de diferentes documentos fiscais e trabalha com preço pré-pago de R$ 60,00 por CNPJ ativo em cada mês de uso, com pagamento antecipado, emissão ilimitada no mês pago e sem fidelidade, com emissões ilimitadas no período contratado. Confirme com a equipe se a cobertura atual atende às operações específicas do seu negócio."
      },
      {
        "type": "heading",
        "text": "Checklist resumido para salvar"
      },
      {
        "type": "list",
        "items": [
          "Regime e operações mapeados.",
          "Cadastros de produtos e serviços revisados.",
          "CST e cClassTrib validados pela área fiscal.",
          "Leiautes e datas conferidos nos portais oficiais.",
          "Testes realizados no emissor.",
          "Equipe treinada e rotina de conferência definida.",
          "XMLs e protocolos organizados."
        ]
      },
      {
        "type": "heading",
        "text": "Fontes oficiais"
      },
      {
        "type": "source",
        "label": "Receita Federal — Cronograma dos documentos fiscais eletrônicos",
        "href": "https://www.gov.br/receitafederal/pt-br/acesso-a-informacao/acoes-e-programas/reforma-tributaria-do-consumo/orientacoes-da-reforma-tributaria/cronograma"
      },
      {
        "type": "source",
        "label": "Receita Federal — Entenda a Reforma Tributária do Consumo",
        "href": "https://www.gov.br/receitafederal/pt-br/acesso-a-informacao/acoes-e-programas/reforma-tributaria-do-consumo/entenda"
      },
      {
        "type": "source",
        "label": "Portal Nacional da NF-e — documentação técnica",
        "href": "https://www.nfe.fazenda.gov.br/portal/listaConteudo.aspx?tipoConteudo=ndIjl+iEFdE="
      }
    ]
  },
  {
    "slug": "ibs-cbs-simples-nacional-2027",
    "category": "Notas Fiscais",
    "title": "IBS e CBS no Simples Nacional em 2027",
    "excerpt": "Entenda como IBS e CBS entram no Simples Nacional, o recolhimento pelo DAS, a alternativa do regime regular e os cuidados para micro e pequenas empresas.",
    "date": "14 Nov 2026",
    "updatedAt": "14 Nov 2026",
    "readMin": 9,
    "image": "/images/blog/simples-nacional-ibs-cbs.svg",
    "imageWidth": 1600,
    "imageHeight": 900,
    "author": "Equipe EmitaGo",
    "content": [
      {
        "type": "paragraph",
        "text": "Microempresas (ME) e empresas de pequeno porte (EPP) optantes pelo Simples Nacional também precisam acompanhar a Reforma Tributária do Consumo. A partir de 2027, IBS e CBS passam a fazer parte das regras do regime, mas isso não significa que toda empresa do Simples será automaticamente obrigada a apurar esses tributos fora do DAS."
      },
      {
        "type": "heading",
        "text": "IBS e CBS ficam dentro do Simples Nacional?"
      },
      {
        "type": "paragraph",
        "text": "A regra padrão é a permanência de IBS e CBS dentro do recolhimento unificado do Simples Nacional. Assim, a empresa que permanece no modelo padrão recolhe os tributos abrangidos pelo regime por meio do DAS, observadas as regras e os procedimentos atualizados. A regulamentação do Comitê Gestor do Simples Nacional incorporou expressamente os novos tributos ao regime."
      },
      {
        "type": "heading",
        "text": "O que é o chamado Simples híbrido?"
      },
      {
        "type": "paragraph",
        "text": "A legislação permite que a empresa continue no Simples Nacional para os demais tributos e opte por apurar IBS e CBS pelo regime regular, fora do DAS. Essa alternativa costuma ser chamada de modelo híbrido. A decisão pode afetar o aproveitamento de créditos na cadeia comercial e a relação com clientes que também são empresas, mas não existe uma resposta universal: a conveniência depende das operações, dos clientes, dos custos e da análise contábil."
      },
      {
        "type": "heading",
        "text": "O prazo para o primeiro semestre de 2027 já passou"
      },
      {
        "type": "paragraph",
        "text": "Para produzir efeitos de janeiro a junho de 2027, a opção pelo regime regular de IBS e CBS teve período próprio em 2026, encerrado em 30 de outubro. A Receita também estabeleceu período para cancelamento de opções entre 3 de novembro e 20 de dezembro de 2026. Para o segundo semestre de 2027, a regulamentação prevê nova janela de opção em março de 2027, com efeitos de julho a dezembro. Confirme os prazos e as condições no Portal do Simples Nacional antes de tomar qualquer decisão."
      },
      {
        "type": "heading",
        "text": "O que muda na rotina das ME e EPP"
      },
      {
        "type": "list",
        "items": [
          "Revise o enquadramento da empresa e confirme se existe opção específica registrada para IBS e CBS.",
          "Converse com a contabilidade sobre o efeito do regime padrão ou regular nos preços e nas relações B2B.",
          "Mantenha os cadastros de produtos e serviços atualizados.",
          "Confirme se o emissor está preparado para as informações exigidas no documento fiscal do seu perfil.",
          "Acompanhe as mudanças do PGDAS-D e os comunicados oficiais.",
          "Não altere o regime ou os parâmetros fiscais sem avaliar o impacto completo."
        ]
      },
      {
        "type": "heading",
        "text": "A emissão de notas fiscais também exige atenção"
      },
      {
        "type": "paragraph",
        "text": "A adaptação do Simples não acontece apenas na guia DAS. O cronograma oficial prevê a etapa de documentos fiscais para contribuintes do Simples Nacional a partir de 1º de janeiro de 2027, abrangendo NF-e, NFC-e, CT-e, NFS-e e outros documentos. Isso torna importante conferir a atualização do emissor e os dados que precisam constar em cada documento."
      },
      {
        "type": "heading",
        "text": "Como o EmitaGo pode ajudar na rotina fiscal"
      },
      {
        "type": "paragraph",
        "text": "O EmitaGo reúne emissão online de documentos fiscais para empresas e oferece uma proposta pré-paga de R$ 60,00 por CNPJ ativo em cada mês de uso, com pagamento antecipado, emissão ilimitada no mês pago e sem fidelidade, com emissões ilimitadas durante o período contratado. Antes de contratar, confirme com a equipe a compatibilidade do fluxo disponível com o regime tributário, o documento e a operação da sua empresa."
      },
      {
        "type": "heading",
        "text": "Perguntas frequentes"
      },
      {
        "type": "heading",
        "text": "Toda empresa do Simples precisa escolher o regime regular?"
      },
      {
        "type": "paragraph",
        "text": "Não. A regra padrão é recolher IBS e CBS dentro do Simples. A opção pelo regime regular é uma alternativa que deve ser avaliada e formalizada nos períodos previstos."
      },
      {
        "type": "heading",
        "text": "O Simples Nacional deixa de existir em 2027?"
      },
      {
        "type": "paragraph",
        "text": "Não. O regime continua existindo, com adaptações para incorporar IBS e CBS e atualizar procedimentos de apuração."
      },
      {
        "type": "heading",
        "text": "Fontes oficiais"
      },
      {
        "type": "source",
        "label": "Receita Federal — CGSN atualiza regras do Simples Nacional para a Reforma Tributária",
        "href": "https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/agosto/cgsn-atualiza-regras-do-simples-nacional-para-adequacao-a-reforma-tributaria-do-consumo"
      },
      {
        "type": "source",
        "label": "Receita Federal — Simples Nacional 2027: novos prazos e escolhas",
        "href": "https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/setembro/simples-nacional-2027-entenda-os-novos-prazos-e-faca-sua-escolha-com-consciencia-e-tranquilidade/"
      },
      {
        "type": "source",
        "label": "Receita Federal — Cronograma dos documentos fiscais eletrônicos",
        "href": "https://www.gov.br/receitafederal/pt-br/acesso-a-informacao/acoes-e-programas/reforma-tributaria-do-consumo/orientacoes-da-reforma-tributaria/cronograma"
      }
    ]
  },
  {
    "slug": "pgdas-d-2027-reforma-tributaria-fs12-competencia",
    "category": "Notas Fiscais",
    "title": "PGDAS-D 2027: novas regras para o Simples Nacional",
    "excerpt": "Veja as mudanças do PGDAS-D que já afetam as apurações de novembro e dezembro de 2026 e prepare sua empresa do Simples Nacional para 2027.",
    "date": "14 Nov 2026",
    "updatedAt": "14 Nov 2026",
    "readMin": 8,
    "image": "/images/blog/pgdasd-fs12-competencia.svg",
    "imageWidth": 1600,
    "imageHeight": 900,
    "author": "Equipe EmitaGo",
    "content": [
      {
        "type": "paragraph",
        "text": "O PGDAS-D foi atualizado para incorporar mudanças relacionadas à Reforma Tributária do Consumo. O Ministério da Fazenda divulgou as alterações em 13 de novembro de 2026, com efeitos que começam antes da virada do ano: os períodos de apuração de novembro e dezembro de 2026 já exigem atenção às novas informações."
      },
      {
        "type": "heading",
        "text": "Quais mudanças foram anunciadas?"
      },
      {
        "type": "list",
        "items": [
          "Deixa de ser necessário escolher entre regime de caixa e regime de competência nas apurações a partir dos períodos indicados pela atualização.",
          "A partir de 2027, as apurações do Simples Nacional passam a seguir o regime de competência.",
          "Passa a ser necessário informar a folha de salários dos últimos 12 meses (FS12) para todas as atividades do Simples Nacional.",
          "As informações declaradas no PGDAS-D serão utilizadas para determinar alíquotas efetivas de IBS e CBS que deverão constar nos documentos fiscais eletrônicos."
        ]
      },
      {
        "type": "heading",
        "text": "Atenção aos períodos de apuração 11/2026 e 12/2026"
      },
      {
        "type": "paragraph",
        "text": "Segundo o comunicado oficial, as alterações de regime de apuração e informação da folha dos últimos 12 meses já alcançam os períodos de apuração 11/2026 e 12/2026. Portanto, a empresa não deve esperar janeiro de 2027 para organizar os dados. Verifique com a contabilidade como preencher corretamente as informações no sistema."
      },
      {
        "type": "heading",
        "text": "O que é FS12?"
      },
      {
        "type": "paragraph",
        "text": "FS12 é a informação da folha de salários dos 12 meses anteriores utilizada nas regras do Simples Nacional. A empresa deve reunir os dados necessários e conferir se os valores estão completos e coerentes com seus registros de folha. Se houver dúvidas sobre quais verbas entram no cálculo, valide o critério com a contabilidade e com a orientação oficial do PGDAS-D."
      },
      {
        "type": "heading",
        "text": "Por que o regime de competência merece atenção?"
      },
      {
        "type": "paragraph",
        "text": "O regime de competência considera o período em que a receita é auferida, de acordo com as regras aplicáveis, e não simplesmente o momento em que o dinheiro entra no caixa. A mudança exige alinhamento entre faturamento, documentos fiscais, controles financeiros e informações transmitidas ao PGDAS-D. Diferenças entre a emissão de notas, os registros internos e a apuração podem gerar retrabalho e inconsistências."
      },
      {
        "type": "heading",
        "text": "Checklist para empresas do Simples"
      },
      {
        "type": "list",
        "items": [
          "Confirme com a contabilidade a aplicação das novas regras nos períodos 11/2026 e 12/2026.",
          "Organize os dados da folha de salários dos 12 meses anteriores.",
          "Revise a integração entre faturamento, documentos fiscais e controles financeiros.",
          "Confira se as receitas estão sendo reconhecidas no período correto.",
          "Guarde relatórios e documentos que sustentem as informações declaradas.",
          "Acompanhe as atualizações do PGDAS-D e os comunicados do Comitê Gestor do Simples Nacional."
        ]
      },
      {
        "type": "heading",
        "text": "A relação com a emissão de notas fiscais"
      },
      {
        "type": "paragraph",
        "text": "A Receita informa que os dados do PGDAS-D serão utilizados para determinar alíquotas efetivas de IBS e CBS que deverão constar nos documentos fiscais eletrônicos. Isso reforça a importância de manter consistentes as informações de faturamento, cadastro e emissão. O emissor fiscal não substitui a apuração tributária, mas precisa acompanhar os leiautes e receber os parâmetros corretos definidos pela empresa e pela contabilidade."
      },
      {
        "type": "paragraph",
        "text": "O EmitaGo centraliza a emissão online de documentos fiscais e oferece preço pré-pago de R$ 60,00 por CNPJ ativo em cada mês de uso, com pagamento antecipado, emissão ilimitada no mês pago e sem fidelidade, com emissões ilimitadas no período contratado. Conheça a plataforma e confirme com a equipe a cobertura adequada para seus documentos e operações."
      },
      {
        "type": "heading",
        "text": "Perguntas frequentes"
      },
      {
        "type": "heading",
        "text": "A mudança vale somente a partir de janeiro de 2027?"
      },
      {
        "type": "paragraph",
        "text": "Não. O comunicado oficial informa que as mudanças já se aplicam aos períodos de apuração 11/2026 e 12/2026, com apurações de 2027 pelo regime de competência."
      },
      {
        "type": "heading",
        "text": "Toda empresa do Simples precisa informar a FS12?"
      },
      {
        "type": "paragraph",
        "text": "O comunicado do Ministério da Fazenda informa a necessidade de declarar a folha dos últimos 12 meses para todas as atividades do Simples Nacional. Em caso de dúvidas sobre a composição dos valores, consulte a contabilidade."
      },
      {
        "type": "heading",
        "text": "Fontes oficiais"
      },
      {
        "type": "source",
        "label": "Ministério da Fazenda — PGDAS-D atualizado para atender à Reforma Tributária, publicado em 13/11/2026",
        "href": "https://www.gov.br/fazenda/pt-br/assuntos/noticias/2026/novembro/programa-gerador-do-documento-de-arrecadacao-do-simples-nacional-pgdas-d-e-atualizado-para-atender-a-reforma-tributaria-a-partir-de-novembro-de-2026"
      },
      {
        "type": "source",
        "label": "Receita Federal — CGSN atualiza regras do Simples Nacional",
        "href": "https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/agosto/cgsn-atualiza-regras-do-simples-nacional-para-adequacao-a-reforma-tributaria-do-consumo"
      }
    ]
  },
  {
    "slug": "nfse-nacional-ibs-cbs-simples-2027",
    "category": "Notas Fiscais",
    "title": "NFS-e Nacional 2027: IBS e CBS no Simples Nacional",
    "excerpt": "Entenda o padrão nacional da nota de serviço, as regras para ME e EPP do Simples e os cuidados para emitir NFS-e durante a transição tributária.",
    "date": "14 Nov 2026",
    "updatedAt": "14 Nov 2026",
    "readMin": 8,
    "image": "/images/blog/nfse-nacional-simples.svg",
    "imageWidth": 1600,
    "imageHeight": 900,
    "author": "Equipe EmitaGo",
    "content": [
      {
        "type": "paragraph",
        "text": "Prestadores de serviços optantes pelo Simples Nacional precisam acompanhar duas frentes da mudança: a adoção do padrão nacional da Nota Fiscal de Serviço eletrônica (NFS-e) e a inclusão das informações relacionadas à Reforma Tributária nos documentos fiscais. As datas e exigências não devem ser confundidas, porque cada etapa possui seu próprio cronograma."
      },
      {
        "type": "heading",
        "text": "Quem já deve utilizar a NFS-e de padrão nacional?"
      },
      {
        "type": "paragraph",
        "text": "O MEI prestador de serviços utiliza o padrão nacional desde setembro de 2023. Para microempresas (ME) e empresas de pequeno porte (EPP) optantes pelo Simples Nacional, a obrigatoriedade do padrão nacional passou a valer em 1º de novembro de 2026 nas prestações sujeitas à emissão de nota, conforme as orientações oficiais. Empresas de outros regimes devem verificar o enquadramento, o convênio e as regras municipais aplicáveis."
      },
      {
        "type": "heading",
        "text": "O que muda com IBS e CBS em 2027?"
      },
      {
        "type": "paragraph",
        "text": "O cronograma da Reforma Tributária prevê a etapa dos documentos fiscais dos contribuintes do Simples Nacional a partir de 1º de janeiro de 2027, incluindo NF-e, NFC-e, CT-e, NFS-e e outros modelos. Isso não significa que todos os campos e regras sejam idênticos para qualquer serviço: o preenchimento depende do tipo de fornecimento, da classificação tributária e das notas técnicas vigentes."
      },
      {
        "type": "heading",
        "text": "Como funciona a emissão pelo padrão nacional"
      },
      {
        "type": "paragraph",
        "text": "O ambiente nacional disponibiliza emissão pela aplicação Web e integração por API. Sistemas emissores privados precisam confirmar os requisitos técnicos, a integração e a cobertura para o perfil do contribuinte. Antes de transmitir, revise prestador, tomador, município, serviço, competência, valores e informações tributárias exigidas para a operação."
      },
      {
        "type": "heading",
        "text": "Checklist para prestadores de serviços"
      },
      {
        "type": "list",
        "items": [
          "Confirme o porte e o enquadramento da empresa no Simples Nacional.",
          "Verifique se a emissão está sendo feita no padrão nacional exigido para ME ou EPP.",
          "Revise o cadastro de serviços e os códigos utilizados na operação.",
          "Confira município, tomador, competência, valores e eventuais retenções.",
          "Acompanhe a documentação técnica da NFS-e e o cronograma de IBS e CBS.",
          "Teste o fluxo de emissão e confira o retorno de autorização e o documento gerado."
        ]
      },
      {
        "type": "heading",
        "text": "Como escolher um emissor de NFS-e"
      },
      {
        "type": "paragraph",
        "text": "A cobertura municipal, o padrão de integração e o tratamento dos dados fiscais são pontos importantes. Pergunte se o sistema atende ao padrão exigido para sua empresa, como acompanha atualizações técnicas e quais municípios e operações estão contemplados. Não presuma que a cobertura de um município significa cobertura de todos os serviços ou de todos os perfis de contribuinte."
      },
      {
        "type": "paragraph",
        "text": "O EmitaGo divulga integrações de NFS-e com mais de 1.600 municípios e oferece emissão online de documentos fiscais. O preço anunciado é de R$ 60,00 por CNPJ ativo em cada mês de uso, com pagamento antecipado, emissão ilimitada no mês pago e sem fidelidade, pré-pago e com emissões ilimitadas no período contratado. Consulte a equipe para confirmar a cobertura do seu município, atividade e enquadramento, especialmente quanto ao padrão nacional e às novas informações de IBS e CBS."
      },
      {
        "type": "heading",
        "text": "Perguntas frequentes"
      },
      {
        "type": "heading",
        "text": "A regra nacional de NFS-e para ME e EPP começou em janeiro de 2027?"
      },
      {
        "type": "paragraph",
        "text": "Não. Para ME e EPP optantes pelo Simples Nacional, a obrigatoriedade do padrão nacional começou em 1º de novembro de 2026 nas prestações sujeitas à emissão. O marco de 1º de janeiro de 2027 do cronograma trata da etapa dos documentos fiscais dos contribuintes do Simples relacionada à Reforma Tributária."
      },
      {
        "type": "heading",
        "text": "Toda empresa do Simples emite NFS-e?"
      },
      {
        "type": "paragraph",
        "text": "A NFS-e é utilizada para documentar prestações de serviços sujeitas à emissão. Empresas que comercializam mercadorias podem utilizar NF-e ou NFC-e conforme a operação. O documento correto depende da atividade e da natureza do fornecimento."
      },
      {
        "type": "heading",
        "text": "Fontes oficiais"
      },
      {
        "type": "source",
        "label": "Portal Nacional da NFS-e — diretrizes para optantes do Simples Nacional",
        "href": "https://www.gov.br/nfse/pt-br/noticias/nfs-e-informa-diretrizes-sobre-a-obrigatoriedade-da-emissao-da-nfs-e-nacional-para-optantes-do-simples-nacional/"
      },
      {
        "type": "source",
        "label": "Receita Federal — Cronograma dos documentos fiscais eletrônicos",
        "href": "https://www.gov.br/receitafederal/pt-br/acesso-a-informacao/acoes-e-programas/reforma-tributaria-do-consumo/orientacoes-da-reforma-tributaria/cronograma"
      },
      {
        "type": "source",
        "label": "Portal Nacional da NFS-e — documentação técnica atual",
        "href": "https://www.gov.br/nfse/pt-br/biblioteca/documentacao-tecnica/documentacao-atual"
      }
    ]
  },

  {
    slug: "nfe-passo-a-passo",
    category: "Notas Fiscais",
    title: "Como emitir NF-e online: passo a passo",
    excerpt: "Veja os dados necessários, como revisar a nota fiscal de produto e acompanhar a autorização da SEFAZ antes de compartilhar o DANFE e o XML.",
    date: "12 Jan 2026",
    updatedAt: "26 Nov 2026",
    readMin: 7,
    image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=1200&q=80",
    imageWidth: 1200,
    imageHeight: 798,
    imageAlt: "Pessoa trabalhando em um notebook com documentos fiscais sobre a mesa",
    author: "Equipe EmitaGo",
    content: [
      { type: "paragraph", text: "A Nota Fiscal Eletrônica (NF-e, modelo 55) é o documento digital utilizado para registrar operações com mercadorias, conforme as regras fiscais aplicáveis. A emissão ocorre em sistema emissor integrado ao ambiente autorizador da SEFAZ. A nota só pode ser tratada como autorizada depois do retorno oficial de autorização." },
      { type: "heading", text: "1. O que preparar antes de emitir uma NF-e" },
      { type: "list", items: [
        "Dados cadastrais e fiscais atualizados da empresa, incluindo inscrição estadual quando exigida.",
        "Certificado digital ICP-Brasil compatível com o modelo de emissão utilizado, conforme as exigências aplicáveis.",
        "Cadastro dos produtos com NCM, unidade, origem e demais informações fiscais necessárias.",
        "Dados do destinatário e endereço da operação.",
        "Definição da natureza da operação, CFOP, CST ou CSOSN e demais parâmetros com orientação contábil."
      ]},
      { type: "heading", text: "2. Como emitir NF-e online" },
      { type: "list", items: [
        "Acesse o sistema emissor e selecione a empresa e o ambiente de emissão corretos.",
        "Informe destinatário, produtos, quantidades, valores e dados da operação.",
        "Revise CFOP, NCM, tributação, frete e demais campos exigidos para o caso.",
        "Assine digitalmente e transmita o documento à SEFAZ.",
        "Acompanhe o retorno: somente considere a NF-e autorizada após receber a autorização de uso."
      ]},
      { type: "heading", text: "3. DANFE e XML: qual a diferença?" },
      { type: "paragraph", text: "O XML é o arquivo digital da NF-e e contém os dados fiscais do documento. O DANFE é a representação auxiliar usada para acompanhar a operação e facilitar a consulta da chave de acesso. O DANFE não substitui o XML: mantenha os arquivos digitais organizados e disponíveis pelo prazo legal aplicável." },
      { type: "heading", text: "4. O que fazer quando a SEFAZ rejeita a NF-e?" },
      { type: "paragraph", text: "Leia o código e a mensagem de rejeição retornados pelo ambiente autorizador, identifique o campo indicado e revise o cadastro e a operação. Corrija apenas a informação que estiver incorreta e transmita novamente conforme o procedimento do sistema. Em caso de dúvida sobre tributação ou enquadramento, valide os dados com a contabilidade." },
      { type: "heading", text: "5. Emissão em contingência" },
      { type: "paragraph", text: "A contingência fiscal não é uma solução genérica para qualquer falha. As modalidades disponíveis, os requisitos técnicos e os prazos de transmissão dependem das regras vigentes e da situação do ambiente autorizador. Utilize apenas uma modalidade prevista para a operação e implementada pelo seu sistema, seguindo as orientações da SEFAZ." },
      { type: "heading", text: "Checklist antes de transmitir" },
      { type: "list", items: [
        "Confira destinatário, endereço e inscrição estadual quando aplicável.",
        "Revise NCM, CFOP, CST ou CSOSN e natureza da operação.",
        "Confira quantidades, valores, frete e informações tributárias.",
        "Aguarde e confirme o protocolo de autorização da SEFAZ.",
        "Guarde o XML autorizado e disponibilize o DANFE conforme a operação."
      ]},
      { type: "heading", text: "Emissor de NF-e online para sua empresa" },
      { type: "paragraph", text: "Ao escolher um emissor de NF-e online, avalie o fluxo de cadastro, revisão fiscal, assinatura digital, transmissão à SEFAZ, consulta de autorização e acesso ao XML e DANFE. O EmitaGo reúne essas rotinas em uma plataforma online; consulte a página de emissão de NF-e para conhecer os recursos e confirmar se a configuração atende à sua operação." },
      { type: "heading", text: "Fontes oficiais" },
      { type: "source", label: "Portal Nacional da NF-e — perguntas frequentes e orientações oficiais", href: "https://www.nfe.fazenda.gov.br/portal/perguntasFrequentes.aspx?AspxAutoDetectCookieSupport=1&tipoConteudo=auR4yGlWmRY%3D" },
      { type: "source", label: "Portal Nacional da NF-e — documentação técnica e Manual de Orientação do Contribuinte", href: "https://www.nfe.fazenda.gov.br/portal/listaConteudo.aspx?tipoConteudo=ndIjl+iEFdE=" }
    ],
  },
  {
    slug: "nfce-varejo",
    category: "Notas Fiscais",
    title: "NFC-e varejo: caixa sem modelo 65 perde a venda — PDV, CSC e contingência",
    seoTitle: "NFC-e varejo: caixa sem modelo 65 perde a venda | EmitaGo",
    excerpt:
      "Varejo sem NFC-e modelo 65 trava no caixa: em SP ela é obrigatória desde 01/01/2026 no lugar do SAT. Veja PDV, CSC, QR Code e contingência sem perder venda.",
    date: "26 Nov 2026",
    updatedAt: "27 Dec 2026",
    readMin: 8,
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
    imageWidth: 1200,
    imageHeight: 800,
    imageAlt: "Cliente pagando no caixa de uma loja de varejo",
    author: "Equipe EmitaGo",
    content: [
      {
        type: "paragraph",
        text: "A NFC-e (Nota Fiscal de Consumidor Eletrônica, modelo 65) é o documento fiscal digital das vendas de mercadorias no varejo ao consumidor — e em São Paulo ela é obrigatória desde 1º de janeiro de 2026, substituindo o CF-e-SAT. O emissor transmite os dados à SEFAZ; após a autorização, o consumidor recebe o DANFE NFC-e, que pode ser consultado pelo QR Code conforme o leiaute vigente. Para vender no balcão sem travar o caixa, veja o [sistema de emissão de NFC-e](https://www.emitago.com.br/solucoes/nfce) e os [planos de R$ 60/CNPJ/mês](https://www.emitago.com.br/planos)."
      },
      { type: "heading", text: "Exemplo prático (revisão editorial EmitaGo)" },
      { type: "list", items: ["Loja vendeu no caixa: NFC-e modelo 65 autorizada, QR Code no cupom e CSC válido; sem internet, contingência e transmissão posterior.", "Confira na fonte oficial citada nesta matéria antes de decidir: prazo e regra mudam por estado, município e regime.", "Guarde XML, protocolo e comprovante: é o que prova a operação em fiscalização."] },
      {
        type: "heading",
        text: "NFC-e, NF-e e NFS-e: qual a diferença?"
      },
      {
        type: "list",
        items: [
          "NFC-e modelo 65: documento voltado principalmente às vendas de mercadorias no varejo ao consumidor.",
          "NF-e modelo 55: documento usado em outras operações com mercadorias, como diversas vendas entre empresas e operações previstas na legislação.",
          "NFS-e: documento fiscal relacionado à prestação de serviços."
        ]
      },
      {
        type: "heading",
        text: "Quem precisa emitir NFC-e?"
      },
      {
        type: "paragraph",
        text: "A obrigatoriedade, as operações permitidas e as regras de credenciamento são definidas pela legislação aplicável e pela SEFAZ de cada estado. Antes de configurar o caixa, confirme o enquadramento da empresa, a inscrição estadual e os requisitos locais com a contabilidade."
      },
      {
        type: "heading",
        text: "O que conferir antes de escolher um emissor de cupom fiscal"
      },
      {
        type: "list",
        items: [
          "Credenciamento da empresa e ambiente de emissão exigido pela SEFAZ da UF.",
          "Certificado digital e CSC/token, quando exigidos para a configuração.",
          "Cadastro de produtos e dados fiscais revisados com a contabilidade, incluindo NCM e demais campos aplicáveis.",
          "Emissão do DANFE NFC-e e apresentação do QR Code ao consumidor.",
          "Compatibilidade do PDV, computador ou Smart POS usado no estabelecimento.",
          "Procedimentos para rejeições, cancelamento e contingência conforme as regras estaduais e os recursos do sistema."
        ]
      },
      {
        type: "heading",
        text: "Como emitir NFC-e no PDV"
      },
      {
        type: "list",
        items: [
          "Configure os dados cadastrais e fiscais da empresa no emissor.",
          "Cadastre os produtos, preços e informações tributárias.",
          "Registre os itens e a forma de pagamento da venda no PDV.",
          "Transmita a NFC-e e acompanhe o retorno da SEFAZ.",
          "Após a autorização, disponibilize o documento ao consumidor e mantenha o XML e os protocolos organizados."
        ]
      },
      {
        type: "heading",
        text: "NFC-e e SAT: a regra depende do estado"
      },
      {
        type: "paragraph",
        text: "Não é correto afirmar que a NFC-e substituiu todos os equipamentos e documentos antigos ao mesmo tempo em todo o Brasil. Em São Paulo, a SEFAZ-SP tornou a NFC-e obrigatória para o varejo a partir de 1º de janeiro de 2026, substituindo o CF-e-SAT (modelo 59), a Nota Fiscal de Venda ao Consumidor (modelo 2) e a Nota Fiscal de Venda a Consumidor online (modelo 56). Consulte a legislação da sua UF para confirmar a transição aplicável."
      },
      {
        type: "heading",
        text: "Contingência offline: confirme o suporte"
      },
      {
        type: "paragraph",
        text: "A possibilidade de emitir NFC-e em contingência, os procedimentos de impressão e o prazo para transmitir documentos pendentes dependem das regras técnicas e fiscais vigentes e dos recursos do emissor. Antes de contratar, confirme se o sistema oferece a modalidade necessária para sua operação e como o procedimento deve ser executado no seu estado. Não presuma que todo PDV online emite offline automaticamente."
      },
      {
        type: "heading",
        text: "IBS e CBS: mantenha o emissor atualizado"
      },
      {
        type: "paragraph",
        text: "A Receita Federal e o Comitê Gestor do IBS atualizaram o cronograma de documentos fiscais eletrônicos em novembro de 2026. O calendário contempla a NFC-e modelo 65 e apresenta prazos diferentes por documento, operação e enquadramento; também há datas específicas para documentos de contribuintes do Simples Nacional em 2027. Acompanhe o cronograma oficial e as notas técnicas, em vez de aplicar uma única data a todas as empresas."
      },
      {
        type: "paragraph",
        text: "Para vendas de balcão, o EmitaGo oferece PDV online integrado à emissão de NFC-e e acesso em Smart POS Android compatível. Confirme com a equipe a compatibilidade do equipamento e a configuração fiscal necessária para sua UF antes de contratar."
      },
      {
        type: "heading",
        text: "Fontes oficiais para consultar"
      },
      {
        type: "source",
        label: "Receita Federal — Cronograma dos documentos fiscais eletrônicos, atualizado em 19/11/2026",
        href: "https://www.gov.br/receitafederal/pt-br/acesso-a-informacao/acoes-e-programas/reforma-tributaria-do-consumo/orientacoes-da-reforma-tributaria/cronograma"
      },
      {
        type: "source",
        label: "SEFAZ-SP — Sobre a NFC-e e obrigatoriedade no varejo paulista",
        href: "https://portal.fazenda.sp.gov.br/servicos/nfce/"
      },
      {
        type: "source",
        label: "SEFAZ-SP — Sobre o SAT e orientações após 31/12/2025",
        href: "https://portal.fazenda.sp.gov.br/servicos/sat/"
      }
    ]
  },
  {
    slug: "cte-transporte",
    category: "Transporte",
    title: "CTe e CTeOS: guia completo para transportadoras",
    excerpt:
      "Conhecimento de transporte eletrônico — obrigatoriedade, tipos, tomadores e como integrar com o MDFe da sua viagem.",
    date: "28 Dez 2025",
    readMin: 7,
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80",
    imageWidth: 1200,
    imageHeight: 800,
    imageAlt: "Caminhão de carga em uma estrada durante o transporte de mercadorias",
    author: "Equipe EmitaGo",
    content: [
      {
        type: "paragraph",
        text: "O CTe (Conhecimento de Transporte Eletrônico, modelo 57) documenta o serviço de transporte de cargas, enquanto o CTeOS (modelo 67) é usado para o transporte de passageiros. Ambos são obrigatórios para transportadoras e substituem os antigos conhecimentos em papel.",
      },
      {
        type: "heading",
        text: "Tipos de CTe",
      },
      {
        type: "list",
        items: [
          "Normal — o CTe padrão de uma prestação de serviço.",
          "Complemento — ajusta valores de um CTe já emitido, como frete a maior.",
          "Anulação — cancela efeitos de um CTe emitido para o tomador errado.",
          "Substituto — reemitido depois do prazo de cancelamento, com carta de correção.",
        ],
      },
      {
        type: "heading",
        text: "Quem é o tomador do serviço",
      },
      {
        type: "paragraph",
        text: "O tomador é quem paga o frete: pode ser o remetente, o destinatário, o expedidor, o recebedor ou um terceiro. Escolher o tomador errado gera problemas de crédito de ICMS e retrabalho para reemitir toda a documentação.",
      },
      {
        type: "heading",
        text: "Integração com o MDFe",
      },
      {
        type: "paragraph",
        text: "Todo transporte interestadual de cargas precisa do MDFe (Manifesto Eletrônico), que agrupa as NFes e os CTes daquela viagem. Um sistema fiscal integrado gera o MDFe a partir dos CTes emitidos, evita divergências e mantém o Passe Fiscal em dia.",
      },
      {
        type: "heading",
        text: "Boas práticas para transportadoras",
      },
      {
        type: "list",
        items: [
          "Automatize o cálculo de ICMS interestadual por origem e destino.",
          "Vincule cada CTe ao MDFe da viagem no ato da emissão.",
          "Emita CIOT quando contratar autônomos (TAC).",
          "Mantenha os XMLs de CTe e MDFe guardados por 5 anos.",
        ],
      },
    ],
  },
  {
    slug: "mdfe-frota",
    category: "Transporte",
    title: "MDFe: como manifestar a carga da sua frota",
    excerpt:
      "Manifesto Eletrônico de Documentos Fiscais na prática — quando emitir, encerrar corretamente e evitar multas em fiscalização.",
    date: "18 Dez 2025",
    readMin: 6,
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
    imageWidth: 1200,
    imageHeight: 1800,
    imageAlt: "Frota de caminhões estacionada em pátio de transportadora",
    author: "Equipe EmitaGo",
    content: [
      {
        type: "paragraph",
        text: "O MDFe (modelo 58) é o Manifesto Eletrônico de Documentos Fiscais. Ele agrega todas as NFes e CTes de uma mesma viagem em um único documento, informando placa do veículo, motorista e percurso. Sem MDFe válido, a mercadoria pode ser retida em barreira fiscal.",
      },
      {
        type: "heading",
        text: "Quando é obrigatório",
      },
      {
        type: "list",
        items: [
          "Transporte interestadual de carga, próprio ou de terceiros.",
          "Transporte intermunicipal quando a legislação estadual exigir.",
          "Emissor: transportador (com CTe) ou próprio dono da carga (frete próprio, sem CTe).",
        ],
      },
      {
        type: "heading",
        text: "Emissão em 4 etapas",
      },
      {
        type: "paragraph",
        text: "O fluxo é rápido quando o sistema já centraliza NFe, CTe e MDFe: (1) selecione as notas e CTes da viagem; (2) informe veículo, motorista, seguro e percurso; (3) transmita à SEFAZ; (4) imprima o DAMDFe para acompanhar a carga.",
      },
      {
        type: "heading",
        text: "Encerramento é obrigatório",
      },
      {
        type: "paragraph",
        text: "Muitas multas acontecem porque o MDFe não foi encerrado ao final da viagem. O encerramento informa à SEFAZ que aquela operação terminou — e libera o veículo para o próximo manifesto. Configure um alerta para nunca esquecer.",
      },
      {
        type: "heading",
        text: "Erros comuns a evitar",
      },
      {
        type: "list",
        items: [
          "Placa do veículo divergente da CNH ou do RNTRC.",
          "Percurso sem UFs intermediárias corretas.",
          "MDFe emitido sem os CTes vinculados.",
          "Falta de encerramento ao chegar ao destino.",
        ],
      },
    ],
  },
  {
    slug: "certificado-digital-a1-a3",
    category: "Certificado Digital",
    title: "Certificado Digital A1 ou A3: qual escolher?",
    excerpt:
      "Diferenças entre A1 e A3, mídias suportadas (token, cartão, nuvem) e como emitir 100% online com validação por videoconferência.",
    date: "10 Dez 2025",
    updatedAt: "19 Dec 2026",
    readMin: 5,
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
    imageWidth: 1200,
    imageHeight: 795,
    imageAlt: "Profissional assinando um documento digital em um notebook",
    author: "Equipe EmitaGo",
    content: [
      {
        type: "paragraph",
        text: "O certificado digital é a identidade eletrônica que comprova, com validade jurídica, quem assina cada documento. Ele é obrigatório para emitir NFe, NFCe, CTe, MDFe, transmitir eSocial, acessar o e-CAC e assinar contratos digitais.",
      },
      { type: "heading", text: "Exemplo prático (revisão editorial EmitaGo)" },
      { type: "list", items: ["A1 fica em arquivo e emite de qualquer lugar; A3 fica no token/cartão. Para emissor em nuvem, o A1 é o caminho prático.", "Confira na fonte oficial citada nesta matéria antes de decidir: prazo e regra mudam por estado, município e regime.", "Guarde XML, protocolo e comprovante: é o que prova a operação em fiscalização."] },
      {
        type: "heading",
        text: "A1: arquivo digital",
      },
      {
        type: "paragraph",
        text: "O A1 é um arquivo que fica instalado no computador ou no servidor. Vale por 1 ano e é ideal para quem emite grandes volumes de notas, integra com ERP ou usa emissores em nuvem — não precisa de token físico, o que agiliza o dia a dia.",
      },
      {
        type: "heading",
        text: "A3: token, cartão ou nuvem",
      },
      {
        type: "paragraph",
        text: "O A3 fica gravado em uma mídia externa (token USB, smart card com leitora) ou em nuvem (como o Bird ID). Vale de 1 a 3 anos e traz mais segurança, porque a chave privada nunca sai da mídia. Recomendado para quem assina em vários computadores ou compartilha o certificado com o contador.",
      },
      {
        type: "quote",
        text: "Regra prática: para emitir nota fiscal e integrar com o emissor, o A1 resolve — é o modelo que o EmitaGo vende e recomenda.",
      },
      {
        type: "heading",
        text: "Nossa recomendação: A1",
      },
      {
        type: "paragraph",
        text: "O EmitaGo trabalha somente com o certificado A1: arquivo digital, sem token, emitido 100% online por videoconferência, por R$ 129,90 com 12 meses de validade. Se você emite NF-e, NFC-e, NFS-e, CT-e ou MDF-e, o A1 é o certificado certo — e quem emite o A1 ganha o 1º mês grátis do EmitaGo. Veja como comprar seu [certificado digital A1](https://www.emitago.com.br/certificado-digital).",
      },
      {
        type: "heading",
        text: "Emissão 100% online",
      },
      {
        type: "paragraph",
        text: "Não é mais necessário ir a um posto de validação. A emissão acontece por videoconferência: você agenda um horário, apresenta os documentos originais na câmera e recebe o certificado em minutos. Todo o processo é gravado e auditado pela AC.",
      },
      {
        type: "heading",
        text: "Documentos necessários (pessoa jurídica)",
      },
      {
        type: "list",
        items: [
          "Cartão CNPJ atualizado.",
          "Contrato social (ou última alteração consolidada).",
          "Documento de identidade e CPF do representante legal.",
          "Comprovante de endereço recente do representante.",
        ],
      },
    ],
  },
  // ============ Notas Fiscais (+5) ============
  {
    slug: "nfse-servicos",
    category: "Notas Fiscais",
    title: "Como emitir NFS-e online: guia da nota fiscal de serviço",
    excerpt: "Entenda como funciona a emissão da NFS-e nacional, as opções Web e API e quais dados conferir antes de transmitir a nota de serviço.",
    date: "20 Fev 2026",
    updatedAt: "25 Nov 2026",
    readMin: 7,
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
    imageWidth: 1200,
    imageHeight: 800,
    imageAlt: "Edifício comercial de escritórios em área urbana",
    author: "Equipe EmitaGo",
    content: [
      { type: "paragraph", text: "A Nota Fiscal de Serviço eletrônica (NFS-e) registra a prestação de serviços. Em 2026, é importante diferenciar as regras por enquadramento: o MEI prestador de serviços já utiliza o padrão nacional desde setembro de 2023; para microempresas (ME) e empresas de pequeno porte (EPP) optantes pelo Simples Nacional, a obrigatoriedade do padrão nacional passou a valer em 1º de novembro de 2026 nas prestações sujeitas à emissão." },
      { type: "heading", text: "Quem deve utilizar a NFS-e de padrão nacional?" },
      { type: "list", items: [
        "MEI prestador de serviços: utiliza o padrão nacional desde 1º de setembro de 2023. A emissão é obrigatória quando o tomador é pessoa jurídica e, em regra, facultativa para pessoa física, salvo solicitação do consumidor.",
        "ME e EPP optantes pelo Simples Nacional: devem emitir pelo padrão nacional desde 1º de novembro de 2026, via Emissor Web ou integração por API, nas prestações que exigem nota.",
        "Empresas de outros regimes: devem verificar as regras do município, os convênios e o enquadramento aplicável."
      ]},
      { type: "heading", text: "Como funciona a emissão nacional" },
      { type: "paragraph", text: "O ambiente nacional oferece emissão pela aplicação Web e integração via API. O fluxo depende do perfil do contribuinte e das regras técnicas vigentes. Antes de emitir, confira os dados do prestador, tomador, serviço, competência, município e valores; valide também retenções e informações tributárias com a contabilidade." },
      { type: "heading", text: "O que conferir ao escolher um emissor" },
      { type: "list", items: [
        "Se o sistema está integrado ao padrão nacional exigido para o enquadramento da empresa.",
        "Se o fluxo atende à atividade, município e tipo de operação.",
        "Se permite revisar os dados fiscais antes da transmissão e consultar o retorno da emissão.",
        "Se mantém os documentos emitidos organizados para consulta e contabilidade."
      ]},
      { type: "heading", text: "NFS-e no EmitaGo" },
      { type: "paragraph", text: "O EmitaGo divulga integrações de NFS-e com mais de 1.600 municípios. Como a regra nacional depende do enquadramento e do fluxo de integração, confirme com a equipe se a cobertura disponível atende ao seu CNPJ e à operação antes de contratar." },
      { type: "heading", text: "Fontes oficiais" },
      { type: "source", label: "Portal Nacional da NFS-e — diretrizes para ME e EPP do Simples Nacional", href: "https://www.gov.br/nfse/pt-br/noticias/nfs-e-informa-diretrizes-sobre-a-obrigatoriedade-da-emissao-da-nfs-e-nacional-para-optantes-do-simples-nacional/" },
      { type: "source", label: "Receita Federal — obrigatoriedade desde 1º de novembro de 2026", href: "https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/agosto/simples-nacional-nfs-e-nacional-sera-obrigatoria-para-me-e-epp-a-partir-de-1o-de-novembro-de-2026" },
      { type: "source", label: "Portal Nacional da NFS-e — regras para MEI prestador de serviços", href: "https://www.gov.br/nfse/pt-br/mei-prestadores-de-servico-de-todo-o-pais-estao-obrigados-a-emitir-nfs-e" }
    ],
  },
  {
    slug: "carta-correcao-eletronica",
    category: "Notas Fiscais",
    title: "Carta de Correção Eletrônica: o que pode corrigir",
    excerpt: "Entenda os limites da CC-e na NF-e, quais informações não podem ser alteradas e quando avaliar outro procedimento fiscal.",
    date: "12 Fev 2026",
    updatedAt: "14 Nov 2026",
    readMin: 6,
    image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80",
    imageWidth: 1200,
    imageHeight: 801,
    imageAlt: "Mesa de escritório com notebook, papéis e caneta",
    author: "Equipe EmitaGo",
    content: [
      { type: "paragraph", text: "A Carta de Correção Eletrônica (CC-e) é um evento vinculado a uma NF-e já autorizada, utilizado para corrigir determinadas informações permitidas pela legislação. Ela não substitui a nota original nem permite alterar livremente os dados da operação. Antes de emitir uma CC-e, confira as restrições do Ajuste SINIEF 07/05, do Manual de Orientação do Contribuinte e da SEFAZ competente." },
      { type: "heading", text: "O que não pode ser corrigido por CC-e?" },
      { type: "list", items: [
        "Variáveis que determinam o valor do imposto, como base de cálculo, alíquota, diferença de preço, quantidade ou valor da operação.",
        "Dados cadastrais que impliquem mudança da identidade do remetente ou do destinatário.",
        "Data de emissão ou data de saída da mercadoria.",
        "Informações que alterem a natureza da operação ou contrariem outras restrições do Manual de Orientação do Contribuinte."
      ]},
      { type: "heading", text: "O que pode ser corrigido?" },
      { type: "paragraph", text: "A CC-e pode ser utilizada para corrigir informações complementares e outros campos permitidos, desde que a alteração não modifique valores tributários, identificação das partes, datas vedadas ou características essenciais da operação. A possibilidade depende do campo e do contexto fiscal: confirme a regra aplicável antes de transmitir o evento." },
      { type: "heading", text: "Quando a CC-e não resolve o erro" },
      { type: "paragraph", text: "Se o erro envolve valores ou impostos, identificação do emitente ou destinatário, data de emissão ou saída, ou outro campo vedado, não tente contornar a restrição com uma CC-e. Conforme a situação, pode ser necessário avaliar cancelamento dentro do prazo, NF-e complementar, estorno ou outro procedimento previsto na legislação estadual. Consulte a contabilidade e a SEFAZ antes de emitir um novo documento." },
      { type: "heading", text: "Checklist antes de emitir a CC-e" },
      { type: "list", items: [
        "Confirme que a NF-e original está autorizada.",
        "Identifique exatamente o campo e a informação que precisam de correção.",
        "Verifique se a alteração não modifica valores, impostos, partes ou datas vedadas.",
        "Consulte o Manual de Orientação do Contribuinte e as regras da sua UF.",
        "Guarde o XML da NF-e e o registro do evento de CC-e."
      ]},
      { type: "heading", text: "Fontes oficiais" },
      { type: "source", label: "Portal Nacional da NF-e — perguntas frequentes sobre Carta de Correção Eletrônica", href: "https://www.nfe.fazenda.gov.br/portal/perguntasFrequentes.aspx?AspxAutoDetectCookieSupport=1&tipoConteudo=auR4yGlWmRY%3D" },
      { type: "source", label: "Receita Estadual do RS — como corrigir erros na emissão da NF-e", href: "https://atendimento.receita.rs.gov.br/como-corrigir-erros-na-emissao-da-nota-fiscal-eletronica-nfe" }
    ],
  },
  {
    slug: "cancelamento-nfe",
    category: "Notas Fiscais",
    title: "Prazo de cancelamento de NF-e: até quando cancelar?",
    seoTitle: "Cancelar NF-e: prazo de 24h e o que fazer se vencer | EmitaGo",
    excerpt: "A NF-e pode ser cancelada em até 24 horas após a autorização — mas vários estados ampliam o prazo: no RS são 168 horas. Veja os requisitos, o que fazer quando o prazo passa e quando usar carta de correção, nota complementar ou devolução.",
    date: "02 Fev 2026",
    updatedAt: "10 Dec 2026",
    readMin: 8,
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
    imageWidth: 1200,
    imageHeight: 801,
    imageAlt: "Mesa de trabalho com notebook e documentos em um escritório",
    author: "Equipe EmitaGo",
    content: [
      { type: "paragraph", text: "O cancelamento de uma Nota Fiscal Eletrônica (NF-e, modelo 55) não é uma simples exclusão do documento. A NF-e precisa ter sido autorizada pela SEFAZ e, em regra, o cancelamento depende de a mercadoria não ter circulado nem a prestação ter ocorrido. O prazo e o procedimento devem ser conferidos na legislação da unidade federada do emitente: não use um único prazo como se fosse igual em todo o Brasil." },
      { type: "paragraph", text: "Antes de solicitar o cancelamento, consulte a situação da NF-e e confirme o protocolo de autorização. Se a nota estiver rejeitada, não há evento de cancelamento a transmitir: corrija os dados indicados pela SEFAZ e faça uma nova tentativa de emissão. Se estiver autorizada, confira o prazo e as condições da sua unidade federada." },
      { type: "quote", text: "O prazo de 24 horas é a regra nacional — mas cada estado pode ampliar. Antes de contar com um prazo, confira a regra da sua SEFAZ." },
      { type: "heading", text: "Prazo de cancelamento de NF-e: qual regra consultar?" },
      { type: "paragraph", text: "A regra nacional do Ajuste SINIEF 07/05 prevê o prazo de 24 horas contado da autorização, mas a aplicação de procedimentos e prazos estaduais precisa ser verificada na SEFAZ competente. No Rio Grande do Sul, por exemplo, a Receita Estadual informa prazo de até 168 horas (7 dias) após a autorização de uso. Consulte sempre a orientação atual da sua UF antes de transmitir o evento." },
      { type: "heading", text: "Quais são os requisitos para cancelar?" },
      { type: "list", items: [
        "A NF-e deve estar autorizada pela SEFAZ; uma nota rejeitada não é cancelada por evento de cancelamento.",
        "A mercadoria não pode ter saído do estabelecimento nem ter ocorrido a prestação que a nota documenta.",
        "O pedido deve ser transmitido pelo sistema emissor e autorizado pela SEFAZ, dentro do prazo e das condições aplicáveis.",
        "A existência de eventos ou documentos vinculados, como CT-e, MDF-e ou confirmação da operação, pode impedir o cancelamento."
      ]},
      { type: "heading", text: "O que fazer quando o prazo de cancelamento passou?" },
      { type: "paragraph", text: "Não existe uma solução única para todos os estados. No Rio Grande do Sul, a Receita Estadual orienta que, quando a operação não ocorreu e o prazo de 168 horas foi ultrapassado, o contribuinte avalie a emissão de NF-e de estorno conforme a IN DRP nº 45/98. Em outras UFs, pode existir procedimento de cancelamento extemporâneo com requisitos e limites próprios. Consulte a SEFAZ do seu estado e a contabilidade antes de emitir outro documento." },
      { type: "heading", text: "Quando usar carta de correção, nota complementar ou devolução?" },
      { type: "list", items: [
        "Carta de Correção Eletrônica (CC-e): pode corrigir determinados campos, mas não altera variáveis que determinam o imposto, identificação de remetente/destinatário ou datas vedadas pela regra.",
        "NF-e complementar: pode ser aplicável para complementar valores ou impostos em hipóteses previstas na legislação.",
        "NF-e de estorno ou ajuste: pode ser necessária quando a operação não ocorreu e o cancelamento não é mais possível, conforme a regra estadual.",
        "NF-e de devolução: documenta uma operação de devolução efetiva; não deve ser usada automaticamente como substituta do cancelamento."
      ]},
      { type: "heading", text: "Como evitar problemas com o cancelamento" },
      { type: "list", items: [
        "Revise destinatário, produtos, CFOP, NCM, quantidades e valores antes de transmitir.",
        "Acompanhe o retorno da SEFAZ e confirme se a nota foi autorizada.",
        "Se identificar erro, verifique imediatamente o prazo e as condições da sua UF.",
        "Guarde XML, protocolo de autorização, evento de cancelamento e documentos de ajuste.",
        "Converse com o contador antes de regularizar uma operação que já teve circulação de mercadoria."
      ]},
      { type: "paragraph", text: "Para emitir e acompanhar suas NF-e sem retrabalho, conheça o [emissor de NF-e](https://www.emitago.com.br/solucoes/nfe) do EmitaGo: R$ 60 por CNPJ/mês, sem fidelidade, com DANFE e XML organizados. Veja também os [planos](https://www.emitago.com.br/planos). Se o erro está nos dados da nota e o serviço aconteceu, a saída costuma ser a carta de correção — veja [quando usar a carta de correção eletrônica](https://www.emitago.com.br/blog/carta-correcao-eletronica). E se a nota foi rejeitada pela SEFAZ, o caminho é outro: [como corrigir uma NF-e rejeitada](https://www.emitago.com.br/blog/rejeicao-nfe-como-identificar-e-corrigir)." },
      { type: "heading", text: "Perguntas frequentes" },
      { type: "heading", text: "Qual é o prazo para cancelar uma NF-e?" },
      { type: "paragraph", text: "A regra nacional do Ajuste SINIEF 07/05 prevê 24 horas contadas da autorização, mas os estados podem ampliar o prazo — no Rio Grande do Sul são 168 horas (7 dias). Confira sempre a regra da SEFAZ do emitente antes de transmitir o evento." },
      { type: "heading", text: "Posso cancelar a NF-e depois do prazo?" },
      { type: "paragraph", text: "Depois do prazo, o cancelamento direto deixa de ser possível e o caminho passa a ser o procedimento do estado — no RS, por exemplo, a orientação é avaliar a NF-e de estorno quando a operação não ocorreu. Consulte a SEFAZ e a contabilidade antes de emitir outro documento." },
      { type: "heading", text: "Uma NF-e cancelada gera imposto a pagar?" },
      { type: "paragraph", text: "A nota cancelada não deve compor a receita da operação que não aconteceu. Se o mês já foi apurado, fale com o contador sobre a retificação da apuração — no Simples Nacional, o PGDAS-D pode precisar de ajuste." },
      { type: "heading", text: "Fontes oficiais" },
      { type: "source", label: "Receita Estadual do RS — prazo de 168 horas e procedimento após o prazo (atualizado em 24/08/2026)", href: "https://atendimento.receita.rs.gov.br/qual-e-o-prazo-legal-para-se-cancelar-uma-nf-e-e-possivel-cancelar-uma-nf-e-apos-esse-prazo" },
      { type: "source", label: "Portal Nacional da NF-e — perguntas frequentes sobre cancelamento e CC-e", href: "https://www.nfe.fazenda.gov.br/portal/perguntasFrequentes.aspx?AspxAutoDetectCookieSupport=1&tipoConteudo=auR4yGlWmRY%3D" },
      { type: "source", label: "SEFAZ de São Paulo — cancelamento extemporâneo e condições estaduais", href: "https://portal.fazenda.sp.gov.br/servicos/nfe/Paginas/cancelamentoextemp.aspx" }
    ],
  },
  {
    slug: "manifestacao-destinatario",
    category: "Notas Fiscais",
    title: "Manifestação do destinatário: como funciona",
    excerpt:
      "Ciência, confirmação, desconhecimento e operação não realizada — o que cada evento significa e como automatizar.",
    date: "22 Jan 2026",
    readMin: 5,
    image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=80",
    imageWidth: 1200,
    imageHeight: 1799,
    imageAlt: "Equipe reunida em uma sala de reunião de escritório",
    author: "Equipe EmitaGo",
    content: [
      { type: "paragraph", text: "A manifestação do destinatário é o mecanismo que permite ao comprador confirmar, desconhecer ou recusar uma NFe emitida contra o seu CNPJ. Além de obrigatória em vários setores, ela protege contra notas fraudulentas." },
      { type: "heading", text: "Os quatro eventos" },
      { type: "list", items: [
        "Ciência da operação: reconhece que teve conhecimento da NFe.",
        "Confirmação da operação: confirma o recebimento da mercadoria.",
        "Operação não realizada: a operação foi cancelada de fato.",
        "Desconhecimento: a empresa desconhece a NFe emitida contra ela.",
      ]},
      { type: "quote", text: "Automatizar a manifestação evita autuações e detecta rapidamente notas emitidas por engano ou fraude contra o seu CNPJ." },
    ],
  },
  {
    slug: "reforma-tributaria-cbs-ibs",
    category: "Notas Fiscais",
    title: "IBS e CBS: cronograma nos documentos fiscais",
    excerpt: "Veja as datas oficiais de IBS e CBS nos documentos fiscais, o que muda em 2026 e 2027 e como preparar o emissor.",
    date: "15 Jan 2026",
    updatedAt: "15 Nov 2026",
    readMin: 6,
    image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1200&q=80",
    imageWidth: 1200,
    imageHeight: 801,
    imageAlt: "Aperto de mãos em uma reunião de negócios",
    author: "Equipe EmitaGo",
    content: [
      { type: "paragraph", text: "A Reforma Tributária do Consumo cria a CBS, de competência federal, e o IBS, compartilhado por estados e municípios. A transição não acontece de uma só vez: as regras tributárias, os leiautes dos documentos fiscais e as datas de obrigatoriedade têm cronogramas próprios. Por isso, empresas não devem tratar 2026 e 2027 como uma única virada nem presumir que todos os documentos seguem a mesma data." },
      { type: "heading", text: "Exemplo prático (revisão editorial EmitaGo)" },
      { type: "list", items: ["Em 2027 CBS/IBS entram em teste e cobrança gradual: confira destaque na nota e alíquota vigente antes de precificar.", "Confira na fonte oficial citada nesta matéria antes de decidir: prazo e regra mudam por estado, município e regime.", "Guarde XML, protocolo e comprovante: é o que prova a operação em fiscalização."] },
      { type: "heading", text: "O que muda nos documentos fiscais?" },
      { type: "paragraph", text: "Os documentos eletrônicos passam a receber informações relacionadas aos novos tributos conforme os leiautes e as operações abrangidas pelo cronograma oficial. A Receita Federal e o Comitê Gestor do IBS publicaram datas específicas para NF-e, NFC-e, CT-e, CT-e OS, MDF-e e NFS-e. O marco indicado para cada documento deve ser lido junto com a operação abrangida e a versão técnica aplicável." },
      { type: "heading", text: "Principais marcos do cronograma oficial" },
      { type: "list", items: [
        "3 de agosto de 2026: início previsto no cronograma para documentos como NF-e, NFC-e, CT-e, CT-e OS e MDF-e, nas operações descritas pelo ato conjunto.",
        "1º de outubro de 2026: marco indicado para a NFS-e de serviços em geral sujeitos ao ISS, exceto situações com regra específica.",
        "1º de janeiro de 2027: marco indicado para documentos fiscais de contribuintes do Simples Nacional, conforme o cronograma próprio.",
        "Outras operações e documentos específicos têm datas próprias, como algumas hipóteses de NFS-e e documentos de regimes específicos."
      ]},
      { type: "paragraph", text: "A data de início da obrigatoriedade e a publicação do leiaute são marcos diferentes. A própria Receita informa que previsões técnicas podem ser ajustadas por necessidades operacionais. Consulte a versão vigente do cronograma e as notas técnicas antes de parametrizar o emissor." },
      { type: "heading", text: "Atenção especial para empresas do Simples Nacional" },
      { type: "paragraph", text: "Há uma regra que precisa ser separada do cronograma de IBS e CBS: ME e EPP optantes pelo Simples Nacional devem utilizar o Emissor Nacional da NFS-e desde 1º de novembro de 2026, nas prestações sujeitas à emissão. Já as regras de IBS e CBS aplicáveis ao Simples têm marco próprio em 2027. Não confunda a adoção do padrão nacional da NFS-e com a obrigação de preencher grupos tributários dos novos tributos." },
      { type: "heading", text: "Checklist para preparar a empresa e o emissor" },
      { type: "list", items: [
        "Identifique o regime tributário de cada CNPJ e as operações realizadas.",
        "Separe os documentos emitidos: NF-e, NFC-e, NFS-e, CT-e, CT-e OS e MDF-e.",
        "Confira o cronograma e a nota técnica específica de cada documento e operação.",
        "Revise cadastros de produtos, serviços, NCM, NBS e classificações tributárias com a contabilidade.",
        "Valide a versão do leiaute, os campos exigidos e os retornos de autorização nos ambientes oficiais.",
        "Confirme com o fornecedor do emissor quais recursos e versões estão efetivamente disponíveis para o seu cenário."
      ]},
      { type: "heading", text: "O que não fazer" },
      { type: "list", items: [
        "Não presumir que a mesma data vale para todos os regimes e documentos.",
        "Não copiar códigos ou classificações tributárias de outra empresa sem validar a operação.",
        "Não confundir cronograma de leiaute com data de recolhimento ou com o fim imediato dos tributos atuais.",
        "Não considerar um artigo sobre IBS/CBS como confirmação de que determinada funcionalidade já está liberada no sistema."
      ]},
      { type: "heading", text: "Como o EmitaGo pode ajudar" },
      { type: "paragraph", text: "O EmitaGo reúne rotinas para diferentes documentos fiscais em uma plataforma online. Antes de contratar ou alterar a operação, confirme com a equipe a disponibilidade do documento, do município, do padrão e dos campos exigidos para o seu CNPJ. A configuração tributária deve ser validada com a contabilidade." },
      { type: "heading", text: "Fontes oficiais e leituras complementares" },
      { type: "source", label: "Receita Federal — cronograma dos documentos fiscais eletrônicos, atualizado em 28/10/2026", href: "https://www.gov.br/receitafederal/pt-br/acesso-a-informacao/acoes-e-programas/reforma-tributaria-do-consumo/orientacoes-da-reforma-tributaria/cronograma" },
      { type: "source", label: "Receita Federal e CGIBS — cronograma de implementação dos documentos fiscais", href: "https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/julho/receita-federal-e-comite-gestor-do-ibs-publicam-o-cronograma-de-implementacao-dos-documentos-fiscais-eletronicos-da-reforma-tributaria-do-consumo" },
      { type: "source", label: "Receita Federal — NFS-e nacional obrigatória para ME e EPP do Simples desde 1º/11/2026", href: "https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/agosto/simples-nacional-nfs-e-nacional-sera-obrigatoria-para-me-e-epp-a-partir-de-1o-de-novembro-de-2026" },
      { type: "source", label: "EmitaGo — IBS e CBS para empresas do Lucro Real e Presumido", href: "https://www.emitago.com.br/blog/ibs-cbs-2027-lucro-real-presumido" },
      { type: "source", label: "EmitaGo — IBS e CBS no Simples Nacional em 2027", href: "https://www.emitago.com.br/blog/ibs-cbs-simples-nacional-2027" }
    ],
  },
  // ============ Transporte (+5) ============
  {
    slug: "ciot-contratacao-autonomos",
    category: "Transporte",
    title: "CIOT: contratação de transportador autônomo",
    excerpt:
      "Código Identificador da Operação de Transporte — quando é obrigatório e como emitir sem esquecimento.",
    date: "18 Fev 2026",
    readMin: 5,
    image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1200&q=80",
    imageWidth: 1200,
    imageHeight: 800,
    imageAlt: "Profissional em reunião de trabalho com notebook sobre a mesa",
    author: "Equipe EmitaGo",
    content: [
      { type: "paragraph", text: "O CIOT (Código Identificador da Operação de Transporte) é obrigatório sempre que uma empresa contrata um transportador autônomo (TAC) ou uma ETC para transporte rodoviário de cargas. Ele garante que o frete e os tributos sociais sejam registrados corretamente." },
      { type: "heading", text: "Quando emitir" },
      { type: "list", items: [
        "Contratação de TAC (autônomo com RNTRC).",
        "Contratação de ETC (empresa de transporte de cargas).",
        "Contratação de CTC (cooperativa de transporte).",
      ]},
      { type: "heading", text: "Sanções por não emitir" },
      { type: "paragraph", text: "A multa da ANTT por transporte sem CIOT chega a R$ 550 por operação, além da retenção do veículo em fiscalização. Automatizar a emissão junto ao CTe é o caminho mais seguro." },
    ],
  },
  {
    slug: "damdfe-fiscalizacao",
    category: "Transporte",
    title: "DAMDFe na barreira: o que o fiscal olha primeiro",
    excerpt:
      "Documento auxiliar do MDFe é o passaporte da carga. Veja como preencher e evitar retenção do veículo.",
    date: "09 Fev 2026",
    readMin: 4,
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80",
    imageWidth: 1200,
    imageHeight: 800,
    imageAlt: "Pessoa digitando em um notebook em ambiente de escritório",
    author: "Equipe EmitaGo",
    content: [
      { type: "paragraph", text: "O DAMDFe é a representação impressa do MDFe. Ele acompanha o veículo durante toda a viagem e é o primeiro documento pedido em barreira fiscal." },
      { type: "heading", text: "Checklist de conferência" },
      { type: "list", items: [
        "Chave de acesso do MDFe legível e QR Code funcional.",
        "Placa do veículo e reboques corretos.",
        "Motorista com CNH válida e categoria compatível.",
        "Percurso com todas as UFs de passagem informadas.",
        "MDFe autorizado — não apenas transmitido.",
      ]},
      { type: "paragraph", text: "Mantenha o DAMDFE acessível e confira se o MDF-e está autorizado e com os dados da viagem corretos. As medidas adotadas em uma fiscalização dependem da situação concreta da operação e das regras aplicáveis." },
    ],
  },
  {
    slug: "cte-globalizado",
    category: "Transporte",
    title: "CTe globalizado: quando emitir um único CTe para várias NFes",
    excerpt:
      "Reduza documentos e ganhe agilidade emitindo um CTe globalizado para o mesmo tomador. Requisitos e cuidados.",
    date: "30 Jan 2026",
    readMin: 5,
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80",
    imageWidth: 1200,
    imageHeight: 800,
    imageAlt: "Cidade com prédios e trânsito ao entardecer",
    author: "Equipe EmitaGo",
    content: [
      { type: "paragraph", text: "O CTe globalizado permite emitir um único Conhecimento de Transporte para várias NFes do mesmo remetente e destinatário, na mesma viagem. Reduz burocracia e simplifica a apuração." },
      { type: "heading", text: "Requisitos" },
      { type: "list", items: [
        "Mesmo remetente e mesmo destinatário para todas as NFes.",
        "Mesmo tomador do serviço.",
        "Mesma modalidade e tipo de serviço.",
        "Autorização prevista na legislação do estado envolvido.",
      ]},
      { type: "heading", text: "Cuidado com estados" },
      { type: "paragraph", text: "Nem todas as UFs aceitam globalizado da mesma forma. Antes de configurar como padrão, consulte a legislação estadual e o convênio ICMS aplicável." },
    ],
  },
  {
    slug: "seguro-carga-transporte",
    category: "Transporte",
    title: "Seguro de carga no CTe: RCTR-C, RCF-DC e averbação",
    excerpt:
      "Entenda os seguros obrigatórios e facultativos do transporte rodoviário e como informá-los corretamente no CTe.",
    date: "20 Jan 2026",
    readMin: 6,
    image: "https://images.unsplash.com/photo-1554224154-26032ffc0d07?auto=format&fit=crop&w=1200&q=80",
    imageWidth: 1200,
    imageHeight: 844,
    imageAlt: "Calculadora, papéis e caneta sobre uma mesa de trabalho",
    author: "Equipe EmitaGo",
    content: [
      { type: "paragraph", text: "Todo transportador de carga precisa contratar seguros obrigatórios e informá-los no CTe. A ausência ou o preenchimento errado pode transferir para a transportadora prejuízos que seriam da seguradora." },
      { type: "heading", text: "Os seguros do transporte" },
      { type: "list", items: [
        "RCTR-C: responsabilidade civil do transportador rodoviário (obrigatório).",
        "RCF-DC: responsabilidade civil facultativa por desaparecimento de carga.",
        "Seguro de carga próprio, contratado pelo embarcador.",
      ]},
      { type: "heading", text: "Averbação eletrônica" },
      { type: "paragraph", text: "A averbação transmite os dados do CTe para a seguradora, ativando a cobertura. Sistemas fiscais integrados já enviam a averbação automaticamente após a autorização do CTe." },
    ],
  },
  {
    slug: "rntrc-transportadora",
    category: "Transporte",
    title: "RNTRC: regularidade da transportadora na ANTT",
    excerpt:
      "Registro Nacional do Transportador Rodoviário de Cargas — cadastro, renovação e vínculo com veículos.",
    date: "10 Jan 2026",
    readMin: 5,
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
    imageWidth: 1200,
    imageHeight: 800,
    imageAlt: "Equipe de trabalho colaborando em um escritório",
    author: "Equipe EmitaGo",
    content: [
      { type: "paragraph", text: "O RNTRC é o cadastro da ANTT que autoriza empresas, cooperativas e autônomos a exercerem transporte rodoviário de cargas. Sem ele, não há emissão válida de CTe nem CIOT." },
      { type: "heading", text: "Categorias" },
      { type: "list", items: [
        "TAC: transportador autônomo de cargas.",
        "ETC: empresa de transporte de cargas.",
        "CTC: cooperativa de transporte de cargas.",
      ]},
      { type: "heading", text: "Manutenção regular" },
      { type: "list", items: [
        "Renovação a cada 5 anos.",
        "Atualização da frota vinculada.",
        "Recolhimento anual da taxa da ANTT.",
        "Motoristas com cadastro válido.",
      ]},
      { type: "paragraph", text: "Mantenha o RNTRC atualizado e confira a situação cadastral do transportador. Irregularidades podem gerar restrições e penalidades conforme as regras da ANTT, mas não devem ser confundidas automaticamente com uma rejeição do CT-e." },
    ],
  },
  // ============ Certificado Digital (+5) ============
  {
    slug: "certificado-nuvem-bird-id",
    category: "Certificado Digital",
    title: "Certificado em nuvem: assine de qualquer lugar sem token",
    excerpt:
      "Como funciona o A3 em nuvem, quais os limites de uso e por que ele vem substituindo o token USB.",
    date: "16 Fev 2026",
    updatedAt: "19 Dec 2026",
    readMin: 5,
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80",
    imageWidth: 1200,
    imageHeight: 801,
    imageAlt: "Mãos digitando em um notebook com a tela de um sistema",
    author: "Equipe EmitaGo",
    content: [
      { type: "paragraph", text: "O certificado em nuvem armazena a chave privada em servidores de alta segurança da Autoridade Certificadora. Você assina pelo celular ou navegador, sem precisar carregar token USB." },
      { type: "heading", text: "Vantagens" },
      { type: "list", items: [
        "Assinatura de qualquer dispositivo com internet.",
        "Sem risco de perder ou quebrar o token físico.",
        "Ideal para escritórios com múltiplos usuários.",
        "Compatível com NFe, CTe, e-Social, e-CAC, Gov.br.",
      ]},
      { type: "heading", text: "Cuidados" },
      { type: "paragraph", text: "Como a assinatura é liberada por app, proteja o celular com biometria e nunca compartilhe o PIN. Ative sempre a autenticação em duas etapas oferecida pela AC." },
      { type: "heading", text: "O EmitaGo trabalha só com A1" },
      { type: "paragraph", text: "O certificado em nuvem é um modelo A3 — e o EmitaGo não vende A3 nem certificado em nuvem. Aqui é só A1: arquivo digital, sem token, emitido 100% online por videoconferência por R$ 129,90, com 12 meses de validade. Para emitir NF-e, NFC-e, NFS-e, CT-e e MDF-e, o A1 resolve. Veja como comprar seu [certificado digital A1](https://www.emitago.com.br/certificado-digital)." },
    ],
  },
  {
    slug: "e-cnpj-e-cpf-diferencas",
    category: "Certificado Digital",
    title: "e-CNPJ e e-CPF: qual usar em cada situação",
    excerpt:
      "Certificado da empresa ou do titular? Entenda os usos permitidos e como não misturar os dois.",
    date: "07 Fev 2026",
    readMin: 4,
    image: "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=1200&q=80",
    imageWidth: 1200,
    imageHeight: 800,
    imageAlt: "Pessoa usando notebook e celular em uma mesa de trabalho",
    author: "Equipe EmitaGo",
    content: [
      { type: "paragraph", text: "O e-CNPJ representa a empresa e assina documentos em nome da pessoa jurídica. O e-CPF representa a pessoa física — inclusive o próprio empresário ou representante legal." },
      { type: "heading", text: "Quando usar e-CNPJ" },
      { type: "list", items: [
        "Emissão de NFe, NFCe, CTe, MDFe.",
        "Transmissão de eSocial, EFD, DCTFWeb.",
        "Acesso a e-CAC e Conectividade Social como empresa.",
      ]},
      { type: "heading", text: "Quando usar e-CPF" },
      { type: "list", items: [
        "Declaração de Imposto de Renda pessoa física.",
        "Assinatura de contratos pessoais.",
        "Acesso ao Gov.br em nível ouro.",
      ]},
    ],
  },
  {
    slug: "renovacao-certificado-digital",
    category: "Certificado Digital",
    title: "Renovação do certificado digital: como não deixar vencer",
    excerpt:
      "Alertas, renovação online e o que fazer quando o certificado vence no meio de uma emissão.",
    date: "28 Jan 2026",
    updatedAt: "19 Dec 2026",
    readMin: 4,
    image: "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=1200&q=80",
    imageWidth: 1200,
    imageHeight: 800,
    imageAlt: "Caminhão em operação logística em uma estrada",
    author: "Equipe EmitaGo",
    content: [
      { type: "paragraph", text: "Certificado vencido é sinônimo de operação parada: nem NFe, nem folha de pagamento, nem acesso ao e-CAC. A boa notícia é que a renovação pode ser 100% online quando feita dentro do prazo." },
      { type: "heading", text: "Renovação online" },
      { type: "paragraph", text: "Se o certificado ainda está válido e é do mesmo titular, a AC permite renovar sem nova validação presencial. O processo dura minutos e o novo certificado já sai com nova validade." },
      { type: "heading", text: "Boas práticas" },
      { type: "list", items: [
        "Alerta de vencimento com 30, 15 e 7 dias.",
        "Renovação sempre antes do vencimento — não deixar expirar.",
        "Backup do A1 em local seguro imediatamente após emissão.",
      ]},
      { type: "quote", text: "Perder o certificado no meio da emissão da folha ou de uma NFe custa muito mais caro do que renovar com antecedência." },
      { type: "heading", text: "Venceu? Emita um novo A1" },
      { type: "paragraph", text: "Se o seu certificado venceu ou está perto de vencer, emitir um novo A1 sai por R$ 129,90, com 12 meses de validade e emissão 100% online por videoconferência — e quem emite o A1 ganha o 1º mês grátis do EmitaGo. Veja como comprar seu [certificado digital A1](https://www.emitago.com.br/certificado-digital)." },
    ],
  },
  {
    slug: "revogacao-certificado",
    category: "Certificado Digital",
    title: "Revogação de certificado: quando e como fazer",
    excerpt:
      "Perdeu o token, mudou o representante legal ou desconfia de acesso indevido? Revogar é urgente.",
    date: "18 Jan 2026",
    updatedAt: "19 Dec 2026",
    readMin: 4,
    image: "https://images.unsplash.com/photo-1566933293069-b55c7f326dd4?auto=format&fit=crop&w=1200&q=80",
    imageWidth: 1200,
    imageHeight: 801,
    imageAlt: "Operação logística com carga em um centro de distribuição",
    author: "Equipe EmitaGo",
    content: [
      { type: "paragraph", text: "A revogação cancela a validade do certificado antes do prazo. É uma medida de segurança essencial em situações críticas — e uma vez feita, é irreversível." },
      { type: "heading", text: "Motivos para revogar" },
      { type: "list", items: [
        "Perda ou roubo do token/smart card.",
        "Vazamento da senha do certificado.",
        "Troca do representante legal da empresa.",
        "Encerramento da empresa titular.",
      ]},
      { type: "paragraph", text: "A revogação é feita pelo site da AC emissora, geralmente com autenticação por documentos e confirmação por telefone. Após revogar, compre um novo [certificado digital A1](https://www.emitago.com.br/certificado-digital) imediatamente para não parar a operação — R$ 129,90, 12 meses de validade, emissão 100% online por videoconferência." },
    ],
  },
  {
    slug: "certificado-contador-procuracao",
    category: "Certificado Digital",
    title: "Procuração eletrônica: como o contador acessa sua empresa",
    excerpt:
      "Delegue acesso ao contador sem entregar o certificado digital da empresa. Guia da procuração no e-CAC.",
    date: "08 Jan 2026",
    readMin: 5,
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80",
    imageWidth: 1200,
    imageHeight: 800,
    imageAlt: "Caminhão de carga em operação logística",
    author: "Equipe EmitaGo",
    content: [
      { type: "paragraph", text: "A procuração eletrônica no e-CAC permite que o contador acesse serviços da Receita Federal em nome da empresa, usando o próprio certificado dele — sem que você precise emprestar o seu." },
      { type: "heading", text: "Como emitir" },
      { type: "list", items: [
        "Acesse o e-CAC com o certificado da empresa.",
        "Menu 'Procurações' → 'Cadastrar procuração eletrônica'.",
        "Informe CPF/CNPJ do contador e serviços delegados.",
        "Defina prazo de validade (até 5 anos).",
      ]},
      { type: "heading", text: "Serviços mais delegados" },
      { type: "list", items: [
        "DCTFWeb, EFD-Reinf, eSocial.",
        "Consulta de pendências e situação fiscal.",
        "Parcelamentos e emissão de certidões.",
      ]},
      { type: "quote", text: "Procuração eletrônica é o meio-termo perfeito: o contador trabalha com autonomia e a empresa mantém total controle sobre o certificado." },
    ],
  },

  // ============ SEO orgânico: MEI, emissão fiscal e Reforma Tributária (outubro/2026) ============
  {
    slug: "nfse-mei-2027-como-emitir",
    category: "Notas Fiscais",
    title: "NFS-e MEI 2027: em 01/01 a dispensa cai — emita sem travar",
    seoTitle: "NFS-e MEI 2027: dispensa cai em 01/01, emita sem travar | EmitaGo",
    excerpt: "Em 01/01/2027 o MEI passa a emitir documento fiscal também para pessoa física. Veja o passo a passo da NFS-e nacional pelo gov.br e como não travar na virada.",
    date: "22 Out 2026",
    updatedAt: "29 Dec 2026",
    readMin: 6,
    image: "/images/blog/mei-nfse-govbr-2027.svg",
    imageWidth: 1200,
    imageHeight: 630,
    author: "Equipe EmitaGo",
    content: [
      { type: "paragraph", text: "Resposta direta: desde 1º de setembro de 2023 a NFS-e do MEI é no padrão nacional — e em 01/01/2027 a dispensa para pessoa física cai (Resolução CGSN nº 190/2026), então a rotina passa a valer para todo cliente. Quem quer emitir sem depender do portal pode usar o [emissor de NFS-e da EmitaGo](https://www.emitago.com.br/solucoes/nfse) por R$ 60/CNPJ/mês (R$ 40/CNPJ acima de 5, na parceria para contadores), pré-pago e sem fidelidade: veja os [planos](https://www.emitago.com.br/planos) ou chame no [WhatsApp](https://wa.me/5554991193146)." },
      { type: "heading", text: "Exemplo prático (revisão editorial EmitaGo)" },
      { type: "list", items: ["MEI prestou serviço: emita a NFS-e no padrão nacional com tomador, serviço e valor corretos e guarde o XML.", "Confira na fonte oficial citada nesta matéria antes de decidir: prazo e regra mudam por estado, município e regime.", "Guarde XML, protocolo e comprovante: é o que prova a operação em fiscalização."] },
      { type: "heading", text: "Quando o MEI precisa emitir NFS-e?" },
      { type: "paragraph", text: "Quando o tomador do serviço é uma empresa ou outra pessoa jurídica, o MEI deve emitir a NFS-e. Quando o tomador é pessoa física, a emissão é facultativa, salvo solicitação do consumidor. Essa orientação trata de prestação de serviços: operações com mercadorias seguem regras próprias de documentos fiscais e de competência estadual." },
      { type: "heading", text: "Como emitir NFS-e MEI pelo gov.br: passo a passo" },
      { type: "paragraph", text: "Para o MEI prestador de serviços, a emissão ocorre no Emissor Nacional da NFS-e. O acesso via gov.br é feito com o CPF do responsável; depois da autenticação, o sistema direciona para o CNPJ MEI vinculado. A NFS-e é obrigatória quando o tomador é pessoa jurídica e, em regra, dispensada para pessoa física, salvo quando solicitada." },
      { type: "list", items: [
        "Acesse o Portal Nacional da NFS-e e escolha o Emissor Web.",
        "Clique em acesso via gov.br e entre com o CPF do titular do MEI.",
        "Selecione a opção de emissão Simplificada ou Completa, conforme disponível para sua operação.",
        "Informe os dados do cliente (CPF ou CNPJ), a descrição do serviço e os dados de competência solicitados.",
        "Preencha o valor e revise os campos antes de transmitir.",
        "Clique em Emitir e salve o documento gerado para enviar ao cliente e guardar na contabilidade."
      ]},
      { type: "heading", text: "MEI que vende produtos: é o mesmo procedimento?" },
      { type: "paragraph", text: "Não. A NFS-e é para prestação de serviços. Na venda de mercadorias, o MEI deve observar as regras estaduais para NF-e, NFC-e ou outros documentos disponíveis ao seu perfil. Consulte a SEFAZ do estado e verifique se há uma ferramenta como a Nota Fiscal Fácil (NFF). Não use o Emissor Nacional de NFS-e para documentar uma venda de produto." },
      { type: "heading", text: "E se o gov.br não permitir emitir?" },
      { type: "paragraph", text: "Confira se entrou com o CPF do titular, se o MEI está ativo e se o serviço selecionado corresponde à atividade prestada. Se o problema continuar, consulte as orientações oficiais da NFS-e e o atendimento indicado para MEI. Não compartilhe senha gov.br com terceiros." },
      { type: "heading", text: "O que muda com a Reforma Tributária em 2027?" },
      { type: "paragraph", text: "A transição tributária traz atualizações próprias para documentos e informações fiscais, mas não confunda essas mudanças com a regra de emissão nacional da NFS-e para o MEI, que já está em vigor desde 2023. Antes de tomar decisões sobre tributos ou enquadramento, consulte as normas e orientações oficiais mais recentes e seu contador." },
      { type: "heading", text: "Antes de contratar um emissor privado" },
      { type: "paragraph", text: "Confirme se o sistema atende ao fluxo exigido para o seu enquadramento, atividade e município. Na EmitaGo, a NFS-e sai por R$ 60/CNPJ/mês, sem fidelidade e com suporte humano das 07h às 00h: veja os [planos](https://www.emitago.com.br/planos), a página de [NFS-e](https://www.emitago.com.br/solucoes/nfse) e, se você é contador com carteira de MEI, a [parceria white-label](https://www.emitago.com.br/pgdas) de R$ 40/CNPJ acima de 5." },
      { type: "heading", text: "Fontes oficiais" },
      { type: "source", label: "Portal Nacional da NFS-e — obrigatoriedade para MEI prestador de serviços", href: "https://www.gov.br/nfse/pt-br/mei-prestadores-de-servico-de-todo-o-pais-estao-obrigados-a-emitir-nfs-e" },
      { type: "source", label: "Governo Federal — serviço de emissão da NFS-e de padrão nacional", href: "https://www.gov.br/pt-br/servicos/emitir-nota-fiscal-de-servico-eletronica?id=23892&origem=servico" }
    ],
  },
  {
    slug: "mei-nota-fiscal-pessoa-fisica-2027",
    category: "Notas Fiscais",
    title: "MEI precisa emitir nota fiscal em 2027? Veja a regra",
    excerpt: "Entenda quando o MEI deve emitir nota para empresas e como a DASN-SIMEI pode servir como documento fiscal para consumidor pessoa física em 2027.",
    date: "22 Out 2026",
    updatedAt: "26 Nov 2026",
    readMin: 6,
    image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=80",
    imageWidth: 1200,
    imageHeight: 900,
    imageAlt: "Pessoa trabalhando em um escritório com notebook",
    author: "Equipe EmitaGo",
    content: [
      { type: "paragraph", text: "As regras de emissão fiscal do MEI receberam novidades para 2027. Para operações com empresas (pessoas jurídicas), a emissão do documento fiscal continua obrigatória conforme a natureza da operação. Para vendas de produtos e serviços a consumidor final pessoa física, o Decreto nº 13.140/2026 prevê que a DASN-SIMEI poderá ser utilizada como documento fiscal eletrônico, observadas as deliberações do Comitê Gestor do Simples Nacional e a regulamentação operacional aplicável. Antes de usar a declaração no lugar de outro documento em uma operação específica, confira as orientações oficiais vigentes. Isso não elimina a necessidade de registrar corretamente a receita nem substitui obrigações em operações com empresas." },
      { type: "heading", text: "Exemplo prático (revisão editorial EmitaGo)" },
      { type: "list", items: ["MEI vendeu para pessoa física em 2027: emita o documento fiscal da venda e guarde o XML para a DASN.", "Confira na fonte oficial citada nesta matéria antes de decidir: prazo e regra mudam por estado, município e regime.", "Guarde XML, protocolo e comprovante: é o que prova a operação em fiscalização."] },
      { type: "heading", text: "Quando a nota é obrigatória para o MEI?" },
      { type: "list", items: [
        "Serviço prestado para pessoa jurídica: emissão obrigatória de NFS-e.",
        "Para consumidor final pessoa física: o Decreto nº 13.140/2026 permite utilizar a DASN-SIMEI como documento fiscal eletrônico nas hipóteses previstas; confira as instruções oficiais.",
        "A NFS-e de serviço do MEI deve seguir o padrão nacional, obrigatório desde 1º de setembro de 2023."
      ]},
      { type: "heading", text: "A Reforma Tributária muda essa regra automaticamente em 2027?" },
      { type: "paragraph", text: "A regra da DASN-SIMEI como documento fiscal para consumidor pessoa física decorre de medida específica de simplificação, não apenas da Reforma Tributária. O MEI deve acompanhar as instruções oficiais sobre como registrar e apresentar a declaração. Em operações com pessoa jurídica, mantenha a emissão do documento fiscal exigido. Para mercadorias e serviços, confirme também o documento adequado à atividade e ao tipo de operação." },
      { type: "heading", text: "Como se organizar" },
      { type: "list", items: [
        "Identifique se o cliente é pessoa física ou jurídica.",
        "Mantenha os dados do serviço, valor e competência corretos.",
        "Use o Emissor Nacional da NFS-e para as prestações de serviço em que o MEI deve emitir o documento.",
        "Guarde o documento emitido e acompanhe as orientações oficiais.",
        "Consulte um contador em caso de dúvida sobre enquadramento ou tributação."
      ]},
      { type: "heading", text: "Fontes oficiais" },
      { type: "source", label: "Planalto — Decreto nº 13.140/2026, art. 2º (DASN-SIMEI como documento fiscal eletrônico)", href: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/decreto/d13140.htm" },
      { type: "source", label: "MEMP — MEI pode usar declaração anual como documento fiscal para pessoa física", href: "https://www.gov.br/memp/pt-br/assuntos/noticias/mei-podera-usar-declaracao-anual-no-lugar-da-nota-fiscal-para-pessoas-fisicas" },
      { type: "source", label: "Portal Nacional da NFS-e — perguntas frequentes sobre MEI", href: "https://www.gov.br/nfse/pt-br/copy_of_perguntas-frequentes/copy_of_faq-nfs-e" },
      { type: "source", label: "Portal Nacional da NFS-e — regra nacional para MEI prestador de serviços", href: "https://www.gov.br/nfse/pt-br/mei-prestadores-de-servico-de-todo-o-pais-estao-obrigados-a-emitir-nfs-e" }
    ],
  },
  {
    slug: "como-emitir-nfe-passo-a-passo-2027",
    category: "Notas Fiscais",
    title: "NF-e em 2027: requisitos, cadastro e preparação da empresa",
    excerpt: "Confira o que preparar para emitir NF-e em 2027: credenciamento, certificado, cadastro de produtos e atenção aos novos leiautes fiscais.",
    date: "22 Out 2026",
    updatedAt: "26 Nov 2026",
    readMin: 7,
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80",
    imageWidth: 1200,
    imageHeight: 801,
    imageAlt: "Pessoa escrevendo em um caderno com um laptop sobre a mesa",
    author: "Equipe EmitaGo",
    content: [
      { type: "paragraph", text: "Este artigo trata da preparação da empresa para emitir NF-e (modelo 55) em 2027: cadastro, credenciamento, certificado e revisão do sistema. Para acompanhar o fluxo completo de preenchimento e transmissão, consulte também nosso guia de como emitir NF-e online passo a passo." },
      { type: "heading", text: "1. Confirme o credenciamento e a situação do estabelecimento" },
      { type: "paragraph", text: "Antes de configurar o emissor, confirme se a empresa está habilitada para emitir NF-e no ambiente da SEFAZ correspondente, se a inscrição estadual está regular quando exigida e se os dados cadastrais do estabelecimento estão atualizados. O procedimento de credenciamento varia conforme a unidade federativa." },
      { type: "heading", text: "2. Prepare o certificado digital e o acesso" },
      { type: "paragraph", text: "Verifique a validade e a compatibilidade do certificado digital exigido pelo sistema e pelo modelo de emissão utilizado. Confira também quem terá permissão para emitir, consultar documentos e acessar os arquivos fiscais. Não compartilhe chaves privadas nem senhas do certificado." },
      { type: "heading", text: "3. Organize o cadastro de produtos" },
      { type: "list", items: [
        "Descrição comercial clara e unidade de medida coerente.",
        "NCM e demais classificações aplicáveis revisadas com a contabilidade.",
        "Origem, CFOP e regras tributárias configuradas conforme cada operação.",
        "Dados de clientes e fornecedores atualizados."
      ]},
      { type: "heading", text: "4. Prepare o sistema para os leiautes fiscais de 2027" },
      { type: "paragraph", text: "Acompanhe as notas técnicas e os cronogramas publicados nos portais oficiais da NF-e e da Reforma Tributária. Não basta o emissor permitir preencher os campos atuais: confirme que a versão utilizada acompanha as atualizações aplicáveis ao documento e ao enquadramento da empresa." },
      { type: "heading", text: "5. Faça uma revisão antes de iniciar a rotina" },
      { type: "list", items: [
        "Confira ambiente, série e numeração configurados.",
        "Revise os dados do emitente e do destinatário.",
        "Valide produtos, unidades, valores e parâmetros fiscais.",
        "Confirme que o sistema apresenta o retorno de autorização da SEFAZ.",
        "Verifique como consultar, baixar e guardar XML e DANFE."
      ]},
      { type: "heading", text: "O passo a passo de emissão de NF-e" },
      { type: "paragraph", text: "Depois de preparar os requisitos, siga o guia completo de emissão de NF-e online para preencher a operação, revisar os campos, transmitir e confirmar a autorização. Esse conteúdo complementa este checklist e evita repetir as mesmas instruções em duas páginas." },
      { type: "heading", text: "Conheça o emissor de NF-e do EmitaGo" },
      { type: "paragraph", text: "O EmitaGo oferece emissão online de NF-e. Conheça a solução e confira os recursos disponíveis para cadastro, emissão e organização dos documentos fiscais da sua empresa." },
      { type: "heading", text: "Fontes oficiais" },
      { type: "source", label: "Portal Nacional da NF-e — documentação técnica e orientações", href: "https://www.nfe.fazenda.gov.br/portal/principal.aspx" },
      { type: "source", label: "Portal Nacional da NF-e — perguntas frequentes", href: "https://www.nfe.fazenda.gov.br/portal/perguntasFrequentes.aspx?AspxAutoDetectCookieSupport=1&tipoConteudo=auR4yGlWmRY%3D" }
    ],
  },
  {
    slug: "emissao-nfse-empresas-padrao-nacional",
    category: "Notas Fiscais",
    title: "NFS-e nacional para ME e EPP do Simples: regra de 2026",
    excerpt: "Desde 1º de novembro de 2026, ME e EPP do Simples Nacional devem emitir NFS-e pelo padrão nacional. Veja quem se enquadra e o que revisar.",
    date: "22 Out 2026",
    updatedAt: "25 Nov 2026",
    readMin: 7,
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80",
    imageWidth: 1200,
    imageHeight: 801,
    imageAlt: "Interior de escritório moderno com mesas e computadores",
    author: "Equipe EmitaGo",
    content: [
      { type: "paragraph", text: "A NFS-e de padrão nacional passou a ser obrigatória, a partir de 1º de novembro de 2026, para microempresas (ME) e empresas de pequeno porte (EPP) optantes pelo Simples Nacional nas prestações de serviços que exigem emissão de nota. A regra determina o uso do Emissor Nacional, pela aplicação Web ou por integração via API, conforme as orientações oficiais." },
      { type: "heading", text: "Quem precisa usar o padrão nacional?" },
      { type: "paragraph", text: "A obrigatoriedade com efeitos em 1º de novembro de 2026 alcança ME e EPP optantes pelo Simples Nacional. Não confunda essa regra com a situação do MEI: o MEI prestador de serviços já utiliza a NFS-e de padrão nacional desde 1º de setembro de 2023. Para empresas de outros regimes, a aplicação pode depender do convênio e das regras do município, por isso é necessário verificar o enquadramento específico." },
      { type: "heading", text: "Web ou API: quais são as formas de emissão?" },
      { type: "paragraph", text: "O Emissor Nacional disponibiliza a emissão pela aplicação Web e também por integração via API. Para sistemas próprios ou emissores privados, é importante confirmar os requisitos técnicos, o credenciamento aplicável e se a solução está efetivamente integrada ao ambiente nacional para o perfil do contribuinte." },
      { type: "heading", text: "Data de competência e regra de transição" },
      { type: "paragraph", text: "O Portal Nacional orienta que a validação operacional considera a data de competência do serviço. Para competências a partir de 1º de novembro de 2026, ME e EPP optantes pelo Simples Nacional devem emitir pelo ambiente nacional, independentemente de o município manter emissor próprio. Essa migração de emissor não deve ser confundida com os prazos específicos de preenchimento dos campos de IBS e CBS, que seguem cronograma separado e atualizado por categoria de operação." },
      { type: "heading", text: "O que revisar antes de emitir" },
      { type: "list", items: [
        "Confirme o enquadramento da empresa no Simples Nacional e o porte (ME ou EPP).",
        "Verifique se o sistema utilizado opera com o padrão nacional exigido para a empresa.",
        "Revise cadastro do prestador, tomador, serviço, município, competência e valores.",
        "Confira retenções e informações tributárias com a contabilidade.",
        "Acompanhe as notas técnicas e a documentação atualizada do Portal Nacional da NFS-e."
      ]},
      { type: "heading", text: "Como o EmitaGo pode ajudar" },
      { type: "paragraph", text: "O EmitaGo oferece integrações de NFS-e e cobertura divulgada de mais de 1.600 municípios. Como a obrigatoriedade nacional exige atenção ao padrão e ao enquadramento, confirme com a equipe se o fluxo disponível atende sua empresa, município e operação antes de contratar." },
      { type: "heading", text: "Fontes oficiais e atualizações" },
      { type: "source", label: "Portal Nacional da NFS-e — diretrizes para optantes do Simples Nacional (29/10/2026)", href: "https://www.gov.br/nfse/pt-br/noticias/nfs-e-informa-diretrizes-sobre-a-obrigatoriedade-da-emissao-da-nfs-e-nacional-para-optantes-do-simples-nacional/" },
      { type: "source", label: "Receita Federal — obrigatoriedade para ME e EPP a partir de 1º/11/2026", href: "https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/agosto/simples-nacional-nfs-e-nacional-sera-obrigatoria-para-me-e-epp-a-partir-de-1o-de-novembro-de-2026" },
      { type: "source", label: "CGNFS-e — atualização do cronograma IBS/CBS pelo Ato Conjunto nº 7/2026 (13/11/2026)", href: "https://www.gov.br/nfse/pt-br/noticias/cgnfs-e-informa-ato-conjunto-rfb-cgibs-no-7-2026-atualiza-o-cronograma-de-obrigatoriedade-de-emissao-da-nfs-e-para-ibs-e-cbs/" },
      { type: "source", label: "Documentação técnica atual da NFS-e nacional", href: "https://www.gov.br/nfse/pt-br/biblioteca/documentacao-tecnica/documentacao-atual" }
    ],
  },
  {
    slug: "cte-ibs-cbs-2027-transportadoras",
    category: "Transporte",
    title: "CT-e em 2027: como preparar a transportadora para IBS e CBS",
    excerpt: "Veja como a Reforma Tributária afeta a documentação do transporte, por que atualizar o emissor de CT-e e quais pontos revisar com a contabilidade.",
    date: "22 Out 2026",
    readMin: 7,
    image: "https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&w=1200&q=80",
    imageWidth: 1200,
    imageHeight: 800,
    imageAlt: "Caminhão em uma estrada ao pôr do sol",
    author: "Equipe EmitaGo",
    content: [
      { type: "paragraph", text: "O Conhecimento de Transporte Eletrônico (CT-e, modelo 57) documenta prestações de serviço de transporte de cargas. A implantação da Reforma Tributária exige atenção aos leiautes fiscais e às informações relacionadas à CBS e ao IBS. Para transportadoras, preparar sistemas, cadastros e processos com antecedência ajuda a reduzir erros operacionais." },
      { type: "heading", text: "O que revisar no CT-e" },
      { type: "list", items: [
        "Mantenha o emissor atualizado conforme as versões e notas técnicas oficiais.",
        "Revise os dados do remetente, destinatário, tomador e percurso.",
        "Confira valores do frete e informações da prestação antes de transmitir.",
        "Verifique com a contabilidade como o enquadramento tributário da transportadora afeta o preenchimento.",
        "Teste os fluxos de autorização, cancelamento, substituição e armazenamento dos XMLs."
      ]},
      { type: "heading", text: "O que são IBS e CBS?" },
      { type: "paragraph", text: "A CBS é a Contribuição sobre Bens e Serviços, de âmbito federal, e o IBS é o Imposto sobre Bens e Serviços, compartilhado por estados e municípios. Eles fazem parte da substituição gradual de tributos sobre o consumo. O calendário de implantação é escalonado; por isso, não se deve presumir que todas as regras de transição entrem em vigor ao mesmo tempo." },
      { type: "heading", text: "Checklist para transportadoras" },
      { type: "list", items: [
        "Defina quem acompanha as notas técnicas e comunicados oficiais.",
        "Confirme com o fornecedor do sistema quando os leiautes atualizados estarão disponíveis.",
        "Alinhe com o contador o tratamento fiscal de cada tipo de prestação.",
        "Treine a equipe para interpretar mensagens de validação e rejeição.",
        "Faça testes antes de depender do novo fluxo em uma operação real."
      ]},
      { type: "heading", text: "Atenção às fontes oficiais" },
      { type: "paragraph", text: "A Receita Federal informou em outubro de 2026 que documentos fiscais de transporte já vêm sendo adaptados às informações da CBS, e o cronograma prevê novas etapas em 2027. Consulte os portais oficiais da NF-e/CT-e, da Receita Federal e do Comitê Gestor do IBS para confirmar regras e datas aplicáveis ao seu perfil. Este conteúdo é informativo, não substitui orientação contábil." }
    ],
  },
  {
    slug: "ibs-cbs-reforma-tributaria-nota-fiscal-2027",
    category: "Notas Fiscais",
    title: "IBS e CBS na nota fiscal em 2027: o que muda",
    excerpt: "Entenda a diferença entre IBS e CBS, o cronograma da Reforma Tributária e como preparar seu sistema emissor para as novas informações fiscais.",
    date: "22 Out 2026",
    readMin: 7,
    image: "https://images.unsplash.com/photo-1554224154-22dec7ec8818?auto=format&fit=crop&w=1200&q=80",
    imageWidth: 1200,
    imageHeight: 1800,
    imageAlt: "Calculadora e documentos fiscais sobre uma mesa",
    author: "Equipe EmitaGo",
    content: [
      { type: "paragraph", text: "A Reforma Tributária sobre o consumo cria dois tributos centrais: a CBS, de competência federal, e o IBS, compartilhado por estados e municípios. A transição acontece em etapas e exige mudanças em documentos eletrônicos e sistemas fiscais. O impacto concreto depende do regime tributário, da atividade e das regras técnicas vigentes para cada documento." },
      { type: "heading", text: "Qual é a diferença entre IBS e CBS?" },
      { type: "list", items: [
        "CBS significa Contribuição sobre Bens e Serviços e integra a esfera federal.",
        "IBS significa Imposto sobre Bens e Serviços e envolve estados e municípios.",
        "Os dois fazem parte da reorganização da tributação sobre o consumo.",
        "A forma de apuração e recolhimento depende do regime tributário e das regras aplicáveis ao contribuinte."
      ]},
      { type: "heading", text: "O que acontece em 2027?" },
      { type: "paragraph", text: "O cronograma prevê uma nova etapa da transição a partir de 2027, incluindo o início da cobrança da CBS e o período de teste do IBS conforme as normas vigentes. A implementação não é igual para todos os contribuintes: o Simples Nacional e o MEI possuem regras específicas, e os detalhes de preenchimento podem depender de notas técnicas atualizadas." },
      { type: "heading", text: "Como preparar a emissão de notas fiscais" },
      { type: "list", items: [
        "Atualize o sistema emissor e acompanhe a versão do leiaute de cada documento.",
        "Não copie códigos fiscais de outra empresa sem validar se o enquadramento é o mesmo.",
        "Revise cadastros de produtos, serviços, clientes e operações.",
        "Faça testes com o fornecedor do sistema e registre dúvidas para o contador.",
        "Acompanhe comunicados da Receita Federal, do Comitê Gestor do IBS e dos portais fiscais."
      ]},
      { type: "heading", text: "A Reforma Tributária aumenta automaticamente o imposto de toda empresa?" },
      { type: "paragraph", text: "Não é correto concluir que todas as empresas pagarão mais ou menos apenas pela existência de IBS e CBS. O resultado depende da atividade, dos créditos permitidos, dos custos, do regime tributário e das regras aplicáveis. Antes de mudar de regime ou preço, faça uma simulação com um profissional contábil." },
      { type: "heading", text: "Como evitar informação desatualizada" },
      { type: "paragraph", text: "Use materiais oficiais para confirmar prazos e obrigações, porque regras e validações técnicas podem mudar durante a implantação. A Receita Federal publicou atualizações do Simples Nacional em 2026 para adequação à Reforma Tributária. Este guia é educativo e não substitui análise fiscal individual." }
    ],
  },

  // ============ Guia MEI 2027: cluster SEO e atualização legal (24/11/2026) ============
  {
    "slug": "mei-limite-faturamento-2027-110-mil",
    "category": "Notas Fiscais",
    "title": "MEI 2027: novo limite de faturamento de R$ 110 mil",
    "seoTitle": "MEI 2027: limite de R$ 110 mil — quando vale? | EmitaGo",
    "excerpt": "O teto do MEI sobe para R$ 110 mil em 2027 (LC 238/2026) — e vai a R$ 140 mil em 2028. Veja o que entra no faturamento e como controlar a receita bruta.",
    "date": "24 Nov 2026",
    "updatedAt": "24 Nov 2026",
    "readMin": 7,
    "image": "/images/blog/mei-limite-2027.svg",
    "imageWidth": 1200,
    "imageHeight": 675,
    "author": "Equipe EmitaGo",
    "content": [
      {
        "type": "paragraph",
        "text": "Uma das principais dúvidas de quem trabalha como Microempreendedor Individual é quanto poderá faturar em 2027 sem sair do regime. A Lei Complementar nº 238/2026 atualizou o teto anual do MEI: o limite passa a R$ 110 mil a partir de 1º de janeiro de 2027. O valor anterior, de R$ 81 mil, continua sendo a referência para o ano-calendário de 2026."
      },
      {
        "type": "heading",
        "text": "Qual é o limite do MEI em 2027?"
      },
      {
        "type": "paragraph",
        "text": "Para o ano-calendário de 2027, o teto anual de receita bruta é de R$ 110.000. Isso equivale a uma média de R$ 9.166,67 por mês apenas como referência de planejamento. Não significa que exista um limite rígido de faturamento idêntico para cada mês: o acompanhamento é feito sobre a receita bruta acumulada no ano, respeitadas as regras legais."
      },
      {
        "type": "heading",
        "text": "E em 2028, o limite aumenta novamente?"
      },
      {
        "type": "paragraph",
        "text": "A lei prevê uma nova etapa: o teto passa a R$ 140 mil a partir de 2028. Como as regras e seus efeitos precisam ser observados por ano-calendário, não use o limite de 2028 para justificar faturamento de 2026 ou 2027."
      },
      {
        "type": "heading",
        "text": "O que entra no faturamento do MEI?"
      },
      {
        "type": "list",
        "items": [
          "Considere a receita bruta obtida com a atividade do negócio, e não apenas o lucro depois de pagar despesas.",
          "Registre vendas e serviços independentemente de terem sido recebidos por Pix, cartão, dinheiro ou transferência.",
          "Separe movimentações pessoais, empréstimos e transferências que não representem receita da atividade.",
          "Guarde notas, comprovantes e relatórios para conferir o total acumulado."
        ]
      },
      {
        "type": "heading",
        "text": "O novo teto vale para 2026?"
      },
      {
        "type": "paragraph",
        "text": "Não. O aumento começa em 1º de janeiro de 2027. Para analisar excesso de faturamento ocorrido em 2026, utilize o limite aplicável ao ano de 2026 e procure orientação contábil. A mudança futura não deve ser aplicada retroativamente por conta própria."
      },
      {
        "type": "heading",
        "text": "Como se preparar para faturar mais"
      },
      {
        "type": "list",
        "items": [
          "Faça uma planilha ou relatório mensal de receita bruta.",
          "Compare o acumulado com o teto do ano em curso.",
          "Projete compras, despesas e capacidade de atendimento sem confundir faturamento com lucro.",
          "Converse com a contabilidade antes de ultrapassar o limite ou mudar de enquadramento."
        ]
      },
      {
        "type": "paragraph",
        "text": "Se sua empresa precisa emitir e organizar documentos fiscais, conheça o EmitaGo. A plataforma oferece soluções online de emissão fiscal; consulte a equipe para confirmar o documento, o regime e a cobertura adequados à sua operação."
      },
      {
        "type": "heading",
        "text": "Fontes oficiais"
      },
      {
        "type": "source",
        "label": "Ministério do Empreendedorismo — Teto do MEI e LC nº 238/2026",
        "href": "https://www.gov.br/memp/pt-br/prospera-mei/teto-do-mei"
      },
      {
        "type": "source",
        "label": "Senado Federal — Lei Complementar nº 238, de 21 de outubro de 2026",
        "href": "https://legis.senado.gov.br/norma/44276013"
      }
    ]
  },
  {
    "slug": "mei-dois-funcionarios-2027",
    "category": "Notas Fiscais",
    "title": "2º funcionário do MEI só vale em 01/01/2027 — antes disso, não contrate",
    "seoTitle": "MEI com 2 funcionários em 2027: vale só a partir de 01/01 | EmitaGo",
    "excerpt": "A LC 238/2026 libera o 2º funcionário do MEI só a partir de 01/01/2027. Contratar antes segue o limite de 1: veja salário, eSocial e FGTS pra não errar na largada.",
    "date": "24 Nov 2026",
    "updatedAt": "28 Dec 2026",
    "readMin": 6,
    "image": "/images/blog/mei-funcionarios-2027.svg",
    "imageWidth": 1200,
    "imageHeight": 675,
    "author": "Equipe EmitaGo",
    "content": [
      {
        "type": "paragraph",
        "text": "Resposta direta: sim, o MEI poderá ter até dois empregados registrados — mas só a partir de 1º de janeiro de 2027, pela Lei Complementar nº 238/2026, em vez do limite anterior de um. Antes dessa data, vale o limite atual: não antecipe a contratação. Com a equipe crescendo, organize a emissão de notas nos [planos](https://www.emitago.com.br/planos) do EmitaGo, R$ 60,00/CNPJ/mês (R$ 40,00 acima de 5 CNPJs)."
      },
      { type: "heading", text: "Exemplo prático (revisão editorial EmitaGo)" },
      { type: "list", items: ["MEI com 1 funcionário quer contratar o segundo em 2027: confira a regra vigente e o custo de folha antes de registrar.", "Confira na fonte oficial citada nesta matéria antes de decidir: prazo e regra mudam por estado, município e regime.", "Guarde XML, protocolo e comprovante: é o que prova a operação em fiscalização."] },
      {
        "type": "heading",
        "text": "Quantos funcionários o MEI poderá contratar?"
      },
      {
        "type": "paragraph",
        "text": "A partir de 2027, o MEI poderá manter até dois empregados, observadas as condições legais. A mudança não transforma o MEI em empresa de grande porte nem elimina as demais exigências de registro, folha de pagamento e cumprimento da legislação trabalhista."
      },
      {
        "type": "heading",
        "text": "Qual salário pode pagar ao empregado?"
      },
      {
        "type": "paragraph",
        "text": "A remuneração deve respeitar pelo menos o salário mínimo nacional ou o piso salarial previsto para a categoria profissional, quando aplicável. Verifique também convenção coletiva, jornada, adicionais e demais direitos de acordo com a atividade e a localidade."
      },
      {
        "type": "heading",
        "text": "Quais obrigações continuam existindo?"
      },
      {
        "type": "list",
        "items": [
          "Registrar o trabalhador corretamente antes do início das atividades.",
          "Cumprir as obrigações de folha, eSocial, FGTS e contribuição previdenciária aplicáveis.",
          "Controlar jornada, férias, 13º salário e demais direitos trabalhistas.",
          "Manter documentos e comprovantes organizados.",
          "Observar o limite de receita e as atividades permitidas para o MEI."
        ]
      },
      {
        "type": "heading",
        "text": "Posso contratar dois funcionários antes de 2027?"
      },
      {
        "type": "paragraph",
        "text": "Não antecipe a nova regra. Até o início de sua vigência, siga o limite e as condições aplicáveis ao período. Confirme a data de produção dos efeitos na lei e com o profissional responsável pela folha."
      },
      {
        "type": "heading",
        "text": "Como organizar a operação quando o negócio cresce"
      },
      {
        "type": "paragraph",
        "text": "Com mais pessoas na equipe, aumenta a importância de controlar vendas, serviços, documentos fiscais e custos. O EmitaGo emite NF-e, NFC-e e NFS-e por R$ 60,00/CNPJ/mês (R$ 40,00 acima de 5 CNPJs), sem fidelidade: veja os [planos](https://www.emitago.com.br/planos) e chame no WhatsApp para confirmar o recurso certo para o seu enquadramento."
      },
      {
        "type": "heading",
        "text": "Fontes oficiais"
      },
      {
        "type": "source",
        "label": "Ministério do Empreendedorismo — Teto do MEI e aumento no número de empregados",
        "href": "https://www.gov.br/memp/pt-br/prospera-mei/teto-do-mei"
      },
      {
        "type": "source",
        "label": "Senado Federal — Lei Complementar nº 238/2026",
        "href": "https://legis.senado.gov.br/norma/44276013"
      }
    ]
  },
  {
    "slug": "das-mei-2027-valor-contribuicao",
    "category": "Notas Fiscais",
    "title": "DAS do MEI vence dia 20: como emitir o boleto sem cair em golpe",
    "seoTitle": "DAS MEI 2027 vence dia 20: emita o boleto certo | EmitaGo",
    "excerpt": "DAS do MEI vence todo dia 20 — atrasou, vem multa e juros. Veja quanto você paga em 2027 por atividade, como emitir a guia oficial no PGMEI e não cair em boleto falso.",
    "date": "24 Nov 2026",
    "updatedAt": "24 Dec 2026",
    "readMin": 6,
    "image": "/images/blog/mei-das-2027.svg",
    "imageWidth": 1200,
    "imageHeight": 675,
    "author": "Equipe EmitaGo",
    "content": [
      {
        "type": "paragraph",
        "text": "O Documento de Arrecadação do Simples Nacional (DAS) é a guia mensal do MEI. O valor reúne a contribuição previdenciária e, conforme a atividade, uma parcela de ICMS e/ou ISS. Para 2027, o valor final depende do salário mínimo vigente e dos valores fixos previstos para cada tipo de atividade. E atenção ao prazo: o DAS vence todo dia 20. Para emitir suas notas sem travar, veja o [emissor de NFS-e](https://www.emitago.com.br/solucoes/nfse) e os [planos](https://www.emitago.com.br/planos) do EmitaGo, R$ 60,00/CNPJ/mês."
      },
      {
        "type": "heading",
        "text": "Como é calculado o DAS do MEI?"
      },
      {
        "type": "paragraph",
        "text": "A contribuição previdenciária do MEI corresponde a 5% do salário mínimo. Além dela, pode haver R$ 1 de ICMS para atividades sujeitas a esse imposto e/ou R$ 5 de ISS para prestação de serviços, conforme o enquadramento. Por isso, comércio, serviços e atividades mistas podem ter valores diferentes."
      },
      {
        "type": "heading",
        "text": "O valor de 2027 já está definido?"
      },
      {
        "type": "paragraph",
        "text": "Até a publicação oficial do salário mínimo de 2027 e da atualização correspondente dos sistemas, não é seguro informar um valor fechado para a guia. Evite confiar em tabelas que apresentam um número definitivo sem indicar a base oficial. Consulte o PGMEI para emitir o DAS correto do mês."
      },
      {
        "type": "heading",
        "text": "Quando vence o DAS?"
      },
      {
        "type": "paragraph",
        "text": "O vencimento regular ocorre no dia 20 de cada mês, conforme as regras do SIMEI. Se a data cair em dia sem expediente bancário, verifique o calendário de pagamento no sistema oficial. A guia pode ser emitida pelo PGMEI, inclusive para consultar períodos anteriores."
      },
      {
        "type": "heading",
        "text": "O MEI paga DAS mesmo sem faturar?"
      },
      {
        "type": "paragraph",
        "text": "Em regra, o DAS mensal continua devido enquanto o MEI permanece enquadrado no SIMEI, mesmo que não tenha tido receita no mês. A ausência de faturamento também deve ser informada na declaração anual, conforme as instruções aplicáveis."
      },
      {
        "type": "heading",
        "text": "Como evitar atraso e multas"
      },
      {
        "type": "list",
        "items": [
          "Emita a guia no portal oficial do Simples Nacional/PGMEI.",
          "Confira CNPJ, período de apuração e vencimento.",
          "Ative lembretes e mantenha comprovantes de pagamento.",
          "Regularize guias atrasadas e consulte opções de parcelamento quando disponíveis."
        ]
      },
      {
        "type": "paragraph",
        "text": "Além de manter o DAS em dia, empresas que precisam emitir documentos fiscais podem conhecer o EmitaGo, uma solução online de emissão fiscal. Consulte a equipe para validar os recursos e a cobertura para sua atividade."
      },
      {
        "type": "heading",
        "text": "Fontes oficiais"
      },
      {
        "type": "source",
        "label": "Receita Federal — PGMEI e cálculo do DAS",
        "href": "https://www8.receita.fazenda.gov.br/SIMPLESNACIONAL/Servicos/Grupo.aspx?grp=8"
      },
      {
        "type": "source",
        "label": "Governo Federal — declaração anual de receita do MEI",
        "href": "https://www.gov.br/pt-br/servicos/declarar-receita-bruta-anual-para-o-mei?id=10871&origem=servico"
      }
    ]
  },
  {
    "slug": "dasn-simei-2027-como-declarar-2026",
    "category": "Notas Fiscais",
    "title": "DASN-SIMEI 2027: como declarar o faturamento de 2026",
    "excerpt": "Veja o prazo da declaração anual do MEI em 2027, quais receitas informar e por que o novo teto de R$ 110 mil não vale para 2026.",
    "date": "24 Nov 2026",
    "updatedAt": "24 Nov 2026",
    "readMin": 7,
    "image": "/images/blog/mei-dasn-2027.svg",
    "imageWidth": 1200,
    "imageHeight": 675,
    "author": "Equipe EmitaGo",
    "content": [
      {
        "type": "paragraph",
        "text": "A DASN-SIMEI é a declaração anual em que o Microempreendedor Individual informa a receita bruta do ano anterior e se teve empregado. Em 2027, a declaração será referente ao ano-calendário de 2026 e deverá ser enviada até 31 de maio de 2027, conforme o prazo geral vigente."
      },
      {
        "type": "heading",
        "text": "O que informar na DASN-SIMEI?"
      },
      {
        "type": "list",
        "items": [
          "A receita bruta total obtida no ano anterior com comércio, indústria ou serviços, conforme sua atividade.",
          "A parcela de receita sujeita a cada tipo de atividade, quando o sistema solicitar.",
          "Se houve empregado durante o período declarado.",
          "As informações corretas mesmo quando não houve faturamento."
        ]
      },
      {
        "type": "heading",
        "text": "O novo limite de R$ 110 mil vale na declaração de 2027?"
      },
      {
        "type": "paragraph",
        "text": "Atenção ao ano de referência: a declaração enviada em 2027 informa a receita de 2026. O novo teto de R$ 110 mil começa a valer para o ano-calendário de 2027. Portanto, não use o limite novo para analisar automaticamente a receita de 2026, que segue as regras aplicáveis àquele ano."
      },
      {
        "type": "heading",
        "text": "Como enviar a declaração"
      },
      {
        "type": "list",
        "items": [
          "Acesse o serviço oficial da DASN-SIMEI no Portal do Simples Nacional.",
          "Informe o CNPJ e selecione o ano-calendário correto.",
          "Preencha a receita bruta e a informação sobre empregado.",
          "Revise os valores e transmita a declaração.",
          "Salve o recibo de entrega e mantenha os relatórios de receita arquivados."
        ]
      },
      {
        "type": "heading",
        "text": "E se eu não tive faturamento?"
      },
      {
        "type": "paragraph",
        "text": "A declaração anual continua sendo exigida, mesmo quando a receita foi zero. Informe os dados conforme o sistema e não deixe de transmitir por acreditar que a ausência de vendas dispensa a obrigação."
      },
      {
        "type": "heading",
        "text": "DASN-SIMEI e Imposto de Renda da pessoa física são a mesma coisa?"
      },
      {
        "type": "paragraph",
        "text": "Não. A DASN-SIMEI é uma obrigação do CNPJ/MEI. A declaração de Imposto de Renda da pessoa física (IRPF) depende das regras e dos critérios de obrigatoriedade da pessoa, considerando rendimentos, patrimônio e outras condições. Uma declaração não substitui automaticamente a outra."
      },
      {
        "type": "paragraph",
        "text": "Para manter a rotina fiscal organizada, o EmitaGo oferece soluções online de emissão de documentos fiscais. Conheça a plataforma e confirme com a equipe o fluxo adequado ao seu tipo de empresa."
      },
      {
        "type": "heading",
        "text": "Fontes oficiais"
      },
      {
        "type": "source",
        "label": "Governo Federal — DASN-SIMEI: declarar receita bruta anual",
        "href": "https://www.gov.br/pt-br/servicos/declarar-receita-bruta-anual-para-o-mei?id=10871&origem=servico"
      },
      {
        "type": "source",
        "label": "Receita Federal — serviços do Simples Nacional",
        "href": "https://www8.receita.fazenda.gov.br/SIMPLESNACIONAL/Servicos/Grupo.aspx?grp=8"
      }
    ]
  },
  {
    "slug": "mei-ibs-cbs-2027-o-que-muda",
    "category": "Notas Fiscais",
    "title": "MEI em 2027: IBS e CBS vão aumentar os impostos?",
    "excerpt": "Entenda como a Reforma Tributária chega ao MEI em 2027, o que muda nos documentos fiscais e por que não é correto afirmar que o DAS será automaticamente maior.",
    "date": "24 Nov 2026",
    "updatedAt": "24 Nov 2026",
    "readMin": 7,
    "image": "/images/blog/mei-ibs-cbs-2027.svg",
    "imageWidth": 1200,
    "imageHeight": 675,
    "author": "Equipe EmitaGo",
    "content": [
      {
        "type": "paragraph",
        "text": "A partir de 2027, a Reforma Tributária entra em uma nova etapa com a CBS e o IBS. Para o MEI, é importante separar três assuntos: a forma de recolher os tributos no SIMEI, as informações que podem aparecer nos documentos fiscais e as regras específicas do regime simplificado."
      },
      {
        "type": "heading",
        "text": "O que são IBS e CBS?"
      },
      {
        "type": "list",
        "items": [
          "CBS é a Contribuição sobre Bens e Serviços, de competência federal.",
          "IBS é o Imposto sobre Bens e Serviços, compartilhado por estados e municípios.",
          "Os dois fazem parte da transição para um novo modelo de tributação sobre o consumo."
        ]
      },
      {
        "type": "heading",
        "text": "O MEI vai pagar IBS e CBS por fora do DAS?"
      },
      {
        "type": "paragraph",
        "text": "Não se deve presumir que o MEI passe automaticamente a apurar e recolher IBS e CBS pelo regime regular como uma empresa fora do Simples. O MEI tem regras próprias no SIMEI e não realiza a opção pelo modelo híbrido do Simples Nacional destinada a outros contribuintes. Confirme a regra vigente e o tratamento da sua operação com a contabilidade."
      },
      {
        "type": "heading",
        "text": "O que pode mudar na nota fiscal?"
      },
      {
        "type": "paragraph",
        "text": "A adaptação dos documentos fiscais pode envolver novos campos, códigos, informações tributárias e validações técnicas. O documento e os campos aplicáveis dependem da operação, do tipo de nota e das orientações oficiais. Não preencha CST, cClassTrib ou outros códigos por tentativa e erro."
      },
      {
        "type": "heading",
        "text": "Checklist para o MEI em 2027"
      },
      {
        "type": "list",
        "items": [
          "Acompanhe as orientações oficiais do Portal Nacional da NFS-e e dos documentos fiscais estaduais.",
          "Confirme com o fornecedor do emissor se o fluxo utilizado está atualizado para seu enquadramento.",
          "Revise cadastro, atividade, descrição do serviço ou produto e dados do cliente.",
          "Consulte um contador se houver dúvida sobre tributação ou preenchimento."
        ]
      },
      {
        "type": "heading",
        "text": "Emissor fiscal atualizado faz diferença"
      },
      {
        "type": "paragraph",
        "text": "O EmitaGo oferece soluções online para emissão de documentos fiscais eletrônicos. Antes de contratar, consulte a equipe para confirmar se o documento, o município, a atividade e o regime do seu MEI estão contemplados. O sistema emissor ajuda na rotina, mas não substitui a orientação fiscal individual."
      },
      {
        "type": "heading",
        "text": "Fontes oficiais"
      },
      {
        "type": "source",
        "label": "Receita Federal — Entenda a Reforma Tributária do Consumo",
        "href": "https://www.gov.br/receitafederal/pt-br/acesso-a-informacao/acoes-e-programas/reforma-tributaria-do-consumo/entenda"
      },
      {
        "type": "source",
        "label": "Receita Federal — adequação do Simples Nacional à Reforma Tributária",
        "href": "https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/agosto/cgsn-atualiza-regras-do-simples-nacional-para-adequacao-a-reforma-tributaria-do-consumo"
      }
    ]
  },
  {
    "slug": "mei-limite-proporcional-2027",
    "category": "Notas Fiscais",
    "title": "MEI aberto em 2027: como calcular o limite proporcional",
    "excerpt": "Abriu MEI durante 2027? Entenda como calcular o limite de faturamento proporcional ao número de meses de atividade.",
    "date": "24 Nov 2026",
    "updatedAt": "24 Nov 2026",
    "readMin": 6,
    "image": "/images/blog/mei-proporcional-2027.svg",
    "imageWidth": 1200,
    "imageHeight": 675,
    "author": "Equipe EmitaGo",
    "content": [
      {
        "type": "paragraph",
        "text": "Quem abre um MEI durante o ano não deve considerar automaticamente o teto anual integral. No ano de início da atividade, o limite é proporcional aos meses em que o negócio esteve ativo, conforme as regras do SIMEI."
      },
      {
        "type": "heading",
        "text": "Qual é a conta para 2027?"
      },
      {
        "type": "paragraph",
        "text": "Com o teto anual de R$ 110.000 previsto para 2027, a referência proporcional é de R$ 9.166,67 por mês de atividade. Para calcular o limite, multiplique o valor mensal proporcional pelo número de meses considerados no ano de abertura, incluindo o mês de início conforme a regra aplicável."
      },
      {
        "type": "heading",
        "text": "Exemplo de cálculo"
      },
      {
        "type": "paragraph",
        "text": "Se o MEI iniciar atividade em julho de 2027, serão considerados seis meses de atividade no ano (julho a dezembro). A referência proporcional seria R$ 9.166,67 × 6, total aproximado de R$ 55.000. Use o cálculo oficial e confirme o tratamento do mês de abertura no sistema ou com a contabilidade."
      },
      {
        "type": "heading",
        "text": "O limite mensal é fixo?"
      },
      {
        "type": "paragraph",
        "text": "Não. O valor mensal é uma referência para calcular o limite proporcional no ano de abertura, não uma trava independente que obrigue o MEI a faturar exatamente o mesmo em cada mês. O acompanhamento deve considerar a receita bruta acumulada e o limite proporcional total."
      },
      {
        "type": "heading",
        "text": "O que registrar desde o primeiro mês"
      },
      {
        "type": "list",
        "items": [
          "Registre toda receita bruta da atividade, inclusive recebimentos por diferentes meios.",
          "Separe receitas do negócio de movimentações pessoais que não sejam faturamento.",
          "Guarde notas, recibos e relatórios de vendas.",
          "Acompanhe o total acumulado e faça projeções antes de se aproximar do teto."
        ]
      },
      {
        "type": "paragraph",
        "text": "O EmitaGo oferece soluções online para emissão fiscal e organização de documentos. Consulte a equipe para confirmar o atendimento à sua atividade e ao documento fiscal que você precisa emitir."
      },
      {
        "type": "heading",
        "text": "Fontes oficiais"
      },
      {
        "type": "source",
        "label": "Ministério do Empreendedorismo — Teto do MEI",
        "href": "https://www.gov.br/memp/pt-br/prospera-mei/teto-do-mei"
      },
      {
        "type": "source",
        "label": "Senado Federal — Lei Complementar nº 238/2026",
        "href": "https://legis.senado.gov.br/norma/44276013"
      }
    ]
  },
  {
    "slug": "mei-ultrapassou-limite-faturamento-2027",
    "category": "Notas Fiscais",
    "title": "MEI ultrapassou o limite em 2027: o que fazer?",
    "seoTitle": "MEI ultrapassou o limite: o que fazer em 2027 | EmitaGo",
    "excerpt": "Ultrapassou o limite do MEI? O teto de 2027 é R$ 110 mil (LC 238/2026): veja o que fazer, a diferença do excesso de até 20% e quando desenquadrar.",
    "date": "24 Nov 2026",
    "updatedAt": "24 Nov 2026",
    "readMin": 7,
    "image": "/images/blog/mei-excesso-limite-2027.svg",
    "imageWidth": 1200,
    "imageHeight": 675,
    "author": "Equipe EmitaGo",
    "content": [
      {
        "type": "paragraph",
        "text": "Ultrapassar o limite anual do MEI pode exigir desenquadramento do SIMEI e mudança na forma de apuração dos tributos. Em 2027, o teto previsto pela Lei Complementar nº 238/2026 é de R$ 110 mil. Antes de tomar qualquer decisão, confirme o total de receita bruta e o ano em que o excesso ocorreu."
      },
      {
        "type": "heading",
        "text": "O que fazer assim que perceber o excesso?"
      },
      {
        "type": "list",
        "items": [
          "Reúna notas fiscais, relatórios de vendas e comprovantes de recebimento.",
          "Calcule a receita bruta acumulada do ano, sem confundir faturamento com lucro.",
          "Compare o total com o teto aplicável ao ano-calendário.",
          "Procure um contador para verificar o procedimento de comunicação e desenquadramento."
        ]
      },
      {
        "type": "heading",
        "text": "O excesso foi de até 20% ou maior?"
      },
      {
        "type": "paragraph",
        "text": "As regras do SIMEI diferenciam situações em que o faturamento ultrapassa o limite em até 20% e situações em que o excesso é superior. Essa diferença pode afetar a data a partir da qual o desenquadramento produz efeitos e a necessidade de recolher tributos por outra sistemática. Não calcule sozinho valores retroativos: a regra depende do ano, do momento do excesso e do enquadramento."
      },
      {
        "type": "heading",
        "text": "O novo teto vale para receita de 2026?"
      },
      {
        "type": "paragraph",
        "text": "Não. O limite de R$ 110 mil começa em 2027. Se o excesso ocorreu em 2026, utilize o teto aplicável ao ano de 2026 e peça orientação contábil. A lei nova não deve ser usada para apagar ou recalcular automaticamente ocorrências de períodos anteriores."
      },
      {
        "type": "heading",
        "text": "Como evitar surpresas no próximo ano"
      },
      {
        "type": "list",
        "items": [
          "Acompanhe o faturamento mês a mês.",
          "Faça previsão de vendas e serviços para o restante do ano.",
          "Considere o impacto de crescimento sobre custos, contratação e regime tributário.",
          "Avalie com a contabilidade se MEI continuará sendo o enquadramento adequado."
        ]
      },
      {
        "type": "paragraph",
        "text": "Uma emissão fiscal organizada ajuda a manter os registros de venda e serviço em dia. Conheça o EmitaGo e consulte a equipe sobre os documentos fiscais e recursos adequados ao seu negócio."
      },
      {
        "type": "heading",
        "text": "Fontes oficiais"
      },
      {
        "type": "source",
        "label": "Receita Federal — serviços e orientações do SIMEI",
        "href": "https://www8.receita.fazenda.gov.br/SIMPLESNACIONAL/Servicos/Grupo.aspx?grp=8"
      },
      {
        "type": "source",
        "label": "Ministério do Empreendedorismo — Teto do MEI",
        "href": "https://www.gov.br/memp/pt-br/prospera-mei/teto-do-mei"
      },
      {
        "type": "source",
        "label": "Senado Federal — Lei Complementar nº 238/2026",
        "href": "https://legis.senado.gov.br/norma/44276013"
      }
    ]
  }
,

  {
    "slug":"nfse-ibs-cbs-calendario-prazos-2027","category":"Notas Fiscais","title":"NFS-e com IBS e CBS em 2027: calendário atualizado por tipo de serviço", "seoTitle": "NFS-e com IBS e CBS em 2027: calendário | EmitaGo","excerpt":"Confira as datas oficiais para adequar a NFS-e ao IBS e à CBS em 2027 e entenda por que o prazo depende da operação.","date":"24 Nov 2026","updatedAt":"24 Nov 2026","readMin":6,"image":"/images/blog/nfse-ibs-cbs-calendario-2027.svg", "imageWidth": 1200, "imageHeight": 675,"author":"Equipe EmitaGo",
    "content":[
      {"type":"paragraph","text":"A implantação dos campos de IBS e CBS na Nota Fiscal de Serviço eletrônica não tem uma única data para todas as atividades. O cronograma foi atualizado pelo Ato Conjunto RFB/CGIBS nº 7/2026, em novembro. Prestadores devem identificar o tipo de fornecimento e conferir a data aplicável antes de parametrizar o emissor."},
      {"type":"heading","text":"Datas que merecem atenção em 2027"},
      {"type":"list","items":["1º de janeiro de 2027: serviços gerais e hipóteses residuais abrangidas, além de bens imateriais, receitas condominiais e determinadas locações/arrendamentos.","1º de março de 2027: outras hipóteses específicas, incluindo algumas atividades de plataformas digitais, serviços de TI/streaming e transporte coletivo, conforme o cronograma.","Datas anteriores continuam valendo para categorias que já entraram em fase obrigatória em 2026."]},
      {"type":"heading","text":"Como descobrir a data da sua atividade"},
      {"type":"paragraph","text":"Confira o código de serviço, a natureza do fornecimento e o enquadramento da operação. O nome comercial, sozinho, pode não determinar a regra. Compare a atividade com o cronograma oficial e a documentação técnica vigente do padrão nacional da NFS-e."},
      {"type":"heading","text":"O que preparar no sistema"},
      {"type":"list","items":["Revisar cadastro de serviços e códigos utilizados.","Confirmar município, ambiente e versão do emissor.","Validar os campos aplicáveis à operação.","Testar emissão e conferência antes de colocar alterações em produção.","Guardar XML, protocolo e evidências conforme a rotina fiscal."]},
      {"type":"paragraph","text":"Não altere códigos tributários apenas para preencher um campo. A classificação depende da operação e deve ser validada com o responsável fiscal. O EmitaGo oferece emissão fiscal online; consulte a equipe para confirmar o atendimento ao seu tipo de NFS-e."},
      {"type":"heading","text":"Fontes oficiais"},
      {"type":"source","label":"Receita Federal — Cronograma dos documentos fiscais eletrônicos (atualizado em novembro de 2026)","href":"https://www.gov.br/receitafederal/pt-br/acesso-a-informacao/acoes-e-programas/reforma-tributaria-do-consumo/orientacoes-da-reforma-tributaria/cronograma"},
      {"type":"source","label":"Portal Nacional da NFS-e — atualização do cronograma pelo Ato Conjunto nº 7/2026","href":"https://www.gov.br/nfse/pt-br/noticias/cgnfs-e-informa-ato-conjunto-rfb-cgibs-no-7-2026-atualiza-o-cronograma-de-obrigatoriedade-de-emissao-da-nfs-e-para-ibs-e-cbs/"}
    ]
  },
  {
    "slug":"ibs-cbs-transicao-2026-2027-o-que-muda","category":"Notas Fiscais","title":"IBS e CBS: o que muda de 2026 para 2027 na prática","excerpt":"Entenda o ano de teste, a mudança dos tributos em 2027 e os cuidados para não confundir destaque fiscal com recolhimento.","date":"24 Nov 2026","updatedAt":"24 Nov 2026","readMin":7,"image":"/images/blog/ibs-cbs-transicao-2026-2027.svg", "imageWidth": 1200, "imageHeight": 675,"author":"Equipe EmitaGo",
    "content":[
      {"type":"paragraph","text":"A Reforma Tributária do Consumo está sendo implantada por etapas. Em 2026, IBS e CBS fazem parte de uma fase de teste e adaptação dos documentos fiscais. Em 2027 começa uma nova etapa, com a CBS substituindo PIS/Cofins e o IBS iniciando sua transição. Separe as obrigações de informação nos documentos da apuração efetiva dos tributos."},
      {"type":"heading","text":"2026: fase de teste e adaptação"},
      {"type":"paragraph","text":"A Receita Federal descreve 2026 como ano de teste. O destaque de informações e as regras de cumprimento devem ser acompanhados conforme os atos e notas técnicas aplicáveis. Houve flexibilizações e ajustes de validação; não presuma que uma regra de determinado documento ou período vale para todos."},
      {"type":"heading","text":"2027: início de uma nova etapa"},
      {"type":"list","items":["A CBS passa a ocupar o lugar de PIS e Cofins, conforme a transição legal.","O IBS inicia a fase de transição, enquanto ICMS e ISS continuam em redução gradual nos anos seguintes.","Sistemas fiscais precisam acompanhar leiautes, cadastros, regras de apuração e documentos de cada operação."]},
      {"type":"heading","text":"O destaque na nota significa que já paguei?"},
      {"type":"paragraph","text":"Não necessariamente. Informar tributos no documento fiscal é obrigação acessória e não equivale, por si só, a concluir apuração ou recolhimento. A forma de cálculo, compensação e pagamento depende do regime, do período e das regras vigentes."},
      {"type":"heading","text":"Checklist para atravessar a mudança"},
      {"type":"list","items":["Identifique quais documentos sua empresa emite: NF-e, NFC-e, NFS-e, CT-e ou outros.","Acompanhe as notas técnicas e o cronograma oficial.","Revise cadastro e parametrizações com a contabilidade.","Faça testes e mantenha os sistemas atualizados.","Treine quem emite, confere e arquiva os documentos."]},
      {"type":"paragraph","text":"O EmitaGo é um emissor fiscal online. Consulte a equipe sobre os documentos atendidos e as configurações adequadas ao seu negócio."},
      {"type":"heading","text":"Fontes oficiais"},
      {"type":"source","label":"Receita Federal — Entenda a Reforma Tributária do Consumo","href":"https://www.gov.br/receitafederal/pt-br/acesso-a-informacao/acoes-e-programas/reforma-tributaria-do-consumo/entenda"},
      {"type":"source","label":"Receita Federal — Cronograma dos documentos fiscais eletrônicos","href":"https://www.gov.br/receitafederal/pt-br/acesso-a-informacao/acoes-e-programas/reforma-tributaria-do-consumo/orientacoes-da-reforma-tributaria/cronograma"}
    ]
  },
  {
    "slug":"ibs-e-cbs-diferenca-federal-estadual-municipal","category":"Notas Fiscais","title":"IBS e CBS: qual é a diferença entre os dois tributos?","excerpt":"Saiba o que é CBS, o que é IBS, quem administra cada tributo e por que os dois aparecem juntos na Reforma Tributária.","date":"24 Nov 2026","updatedAt":"24 Nov 2026","readMin":6,"image":"/images/blog/diferenca-ibs-cbs-2027.svg", "imageWidth": 1200, "imageHeight": 675,"author":"Equipe EmitaGo",
    "content":[
      {"type":"paragraph","text":"IBS e CBS são tributos diferentes que compõem o novo modelo de tributação sobre o consumo. Eles foram desenhados para funcionar de forma coordenada, mas têm competências distintas. Entender essa diferença ajuda a interpretar documentos fiscais e planejar a adaptação do sistema."},
      {"type":"heading","text":"O que é a CBS?"},
      {"type":"paragraph","text":"CBS significa Contribuição sobre Bens e Serviços e é de competência federal. Na transição, substitui PIS/Pasep e Cofins conforme as etapas previstas na legislação. Sua apuração segue regras próprias e o regime aplicável ao contribuinte."},
      {"type":"heading","text":"O que é o IBS?"},
      {"type":"paragraph","text":"IBS significa Imposto sobre Bens e Serviços e é de competência compartilhada entre estados, Distrito Federal e municípios. Ele substitui gradualmente ICMS e ISS ao longo da transição."},
      {"type":"heading","text":"Por que aparecem juntos na nota?"},
      {"type":"paragraph","text":"Os documentos fiscais podem conter grupos de informação para CBS e IBS, pois ambos fazem parte do novo sistema. A presença de campos não significa que sejam idênticos nem tenham a mesma administração. O preenchimento segue leiaute, operação e calendário aplicáveis."},
      {"type":"heading","text":"O que muda para a empresa?"},
      {"type":"list","items":["Atualizar o emissor conforme as notas técnicas.","Revisar produtos, serviços e dados da operação.","Conferir documentos recebidos de fornecedores.","Não aplicar regras por conta própria sem validar o enquadramento.","Acompanhar a transição até o modelo integral."]},
      {"type":"paragraph","text":"ICMS e ISS não desaparecem de uma vez em 2027. O EmitaGo ajuda na emissão e organização de documentos fiscais online; consulte a equipe sobre os documentos disponíveis para sua atividade."},
      {"type":"heading","text":"Fontes oficiais"},
      {"type":"source","label":"Receita Federal — Entenda a Reforma Tributária do Consumo","href":"https://www.gov.br/receitafederal/pt-br/acesso-a-informacao/acoes-e-programas/reforma-tributaria-do-consumo/entenda"},
      {"type":"source","label":"Lei Complementar nº 214/2025","href":"https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm"}
    ]
  },
  {
    "slug":"credito-ibs-cbs-como-funciona-empresa","category":"Notas Fiscais","title":"Crédito de IBS e CBS: como funciona para empresas?","excerpt":"Entenda a lógica da não cumulatividade, a relação entre compras e vendas e os cuidados antes de considerar um crédito tributário.","date":"24 Nov 2026","updatedAt":"24 Nov 2026","readMin":8,"image":"/images/blog/credito-ibs-cbs-empresa.svg", "imageWidth": 1200, "imageHeight": 675,"author":"Equipe EmitaGo",
    "content":[
      {"type":"paragraph","text":"Uma mudança estrutural da Reforma Tributária é a lógica de não cumulatividade do IBS e da CBS. Em termos gerais, o modelo prevê que créditos relacionados a aquisições possam ser considerados na apuração, conforme as condições legais. Isso não significa que toda compra gera automaticamente crédito ou que o valor pode ser abatido sem documentação."},
      {"type":"heading","text":"O que significa não cumulatividade?"},
      {"type":"paragraph","text":"A ideia é reduzir a incidência em cascata ao longo da cadeia. A apuração considera débitos das operações realizadas e créditos admitidos das aquisições, de acordo com a legislação. O cálculo depende do tipo de operação, do contribuinte, do documento fiscal e das regras vigentes."},
      {"type":"heading","text":"Toda despesa gera crédito?"},
      {"type":"paragraph","text":"Não. É necessário verificar se a aquisição está em hipótese legal de crédito, se o documento fiscal está correto e se as condições foram cumpridas. Gastos pessoais, operações não documentadas ou situações vedadas não devem ser tratados como crédito automaticamente."},
      {"type":"heading","text":"O que conferir e guardar"},
      {"type":"list","items":["Documento fiscal eletrônico válido e vinculado à aquisição.","Identificação correta do fornecedor e do adquirente.","Descrição, quantidade e natureza dos itens ou serviços.","Informações fiscais e valores conforme o leiaute aplicável.","Registros necessários para conciliação contábil."]},
      {"type":"heading","text":"Como se preparar"},
      {"type":"paragraph","text":"Organize compras por fornecedor e categoria, concilie documentos recebidos com pagamentos e mantenha cadastros atualizados. Trabalhe com a contabilidade para definir quais aquisições podem gerar crédito no seu regime. Não use percentuais genéricos nem calcule créditos apenas pelo valor total da nota."},
      {"type":"paragraph","text":"O EmitaGo oferece emissão fiscal online. Para a gestão de documentos de entrada e apuração de créditos, confirme os recursos disponíveis e mantenha a validação tributária com seu contador."},
      {"type":"heading","text":"Fontes oficiais"},
      {"type":"source","label":"Lei Complementar nº 214/2025 — regras de IBS e CBS","href":"https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm"},
      {"type":"source","label":"Receita Federal — Reforma Tributária do Consumo","href":"https://www.gov.br/receitafederal/pt-br/acesso-a-informacao/acoes-e-programas/reforma-tributaria-do-consumo"}
    ]
  },
  {
    "slug":"nota-fornecedor-ibs-cbs-credito-comprador","category":"Notas Fiscais","title":"Nota do fornecedor com IBS e CBS: o que o comprador precisa conferir?", "seoTitle": "Nota do fornecedor com IBS e CBS: o que conferir | EmitaGo","excerpt":"Veja quais dados revisar em notas de entrada e por que erros no documento podem afetar a escrituração e a análise de créditos.","date":"24 Nov 2026","updatedAt":"24 Nov 2026","readMin":7,"image":"/images/blog/nota-fornecedor-ibs-cbs.svg", "imageWidth": 1200, "imageHeight": 675,"author":"Equipe EmitaGo",
    "content":[
      {"type":"paragraph","text":"Com a implantação do IBS e da CBS, a conferência de documentos fiscais recebidos ganha importância. A empresa compradora deve verificar se a nota representa corretamente a operação e se os dados estão consistentes. Isso ajuda a evitar divergências na escrituração e permite à contabilidade avaliar eventual crédito conforme a legislação."},
      {"type":"heading","text":"Confira a operação e os participantes"},
      {"type":"list","items":["CNPJ/CPF e identificação do fornecedor e destinatário.","Descrição, quantidade e valor dos produtos ou serviços.","Natureza da operação e finalidade da aquisição.","Documento, série, data e situação de autorização.","Compatibilidade com pedido, contrato, entrega ou serviço realizado."]},
      {"type":"heading","text":"O que observar nos campos IBS/CBS"},
      {"type":"paragraph","text":"Quando os campos forem exigidos para a operação e período, confira se os grupos tributários estão preenchidos de acordo com o leiaute vigente. Não compare apenas a alíquota aparente: classificação, base, tratamento tributário e situação da operação podem alterar o resultado. Em caso de divergência, solicite correção ao fornecedor."},
      {"type":"heading","text":"Uma nota correta garante crédito?"},
      {"type":"paragraph","text":"Não automaticamente. A documentação é parte importante da análise, mas o direito ao crédito depende das condições previstas em lei e da situação do contribuinte. A equipe fiscal deve avaliar o documento, a aquisição e o regime antes de registrar valores como crédito."},
      {"type":"heading","text":"Rotina para contas a pagar"},
      {"type":"list","items":["Receber o XML e conferir a autorização.","Cruzar a nota com pedido e recebimento.","Sinalizar divergências antes da escrituração.","Separar documentos pendentes de correção.","Manter arquivo digital organizado."]},
      {"type":"paragraph","text":"O EmitaGo oferece emissão fiscal online para operações de venda e serviço. A conferência de documentos de entrada e o aproveitamento de créditos devem seguir o processo contábil da empresa."},
      {"type":"heading","text":"Fontes oficiais"},
      {"type":"source","label":"Receita Federal — Cronograma e documentação fiscal","href":"https://www.gov.br/receitafederal/pt-br/acesso-a-informacao/acoes-e-programas/reforma-tributaria-do-consumo/orientacoes-da-reforma-tributaria/cronograma"},
      {"type":"source","label":"Lei Complementar nº 214/2025","href":"https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm"}
    ]
  },
  {
    "slug":"ibs-cbs-nfce-varejo-pdv-2027","category":"Notas Fiscais","title":"IBS e CBS na NFC-e: o que o varejo deve preparar no PDV","excerpt":"Checklist para lojas revisarem cadastro, emissão de NFC-e e integração do ponto de venda na transição tributária.","date":"24 Nov 2026","updatedAt":"24 Nov 2026","readMin":7,"image":"/images/blog/ibs-cbs-nfce-varejo.svg", "imageWidth": 1200, "imageHeight": 675,"author":"Equipe EmitaGo",
    "content":[
      {"type":"paragraph","text":"A NFC-e documenta vendas ao consumidor no varejo. Durante a transição para IBS e CBS, lojas precisam acompanhar os leiautes e regras de validação do modelo 65, além de preparar o cadastro de produtos e o sistema de ponto de venda. O cronograma oficial inclui a NFC-e entre os documentos abrangidos."},
      {"type":"heading","text":"Revise o cadastro de produtos"},
      {"type":"list","items":["Descrição e unidade de venda atualizadas.","NCM e classificações exigidas para o produto.","Código interno consistente entre retaguarda e PDV.","Tratamento fiscal validado com a contabilidade.","Preço e regras promocionais sincronizados."]},
      {"type":"heading","text":"Teste o fluxo completo no caixa"},
      {"type":"paragraph","text":"Não confira apenas a tela de emissão. Simule abertura de venda, desconto, transmissão e consulta do status, além dos procedimentos de cancelamento e contingência quando aplicáveis. Verifique se a NFC-e autorizada e seus dados ficam disponíveis para o fechamento."},
      {"type":"heading","text":"Atenção às atualizações"},
      {"type":"paragraph","text":"A obrigação de informar campos específicos depende do documento, do período, da operação e das regras técnicas vigentes. A Receita e o Comitê Gestor publicam cronogramas e ajustes; mantenha o PDV atualizado e evite configurar campos com base em notícias antigas."},
      {"type":"heading","text":"Checklist antes de 2027"},
      {"type":"list","items":["Confirmar atualização compatível do fornecedor do PDV.","Revisar produtos de maior volume.","Treinar operadores e responsáveis pelo fechamento.","Guardar XML e protocolos.","Planejar suporte para os primeiros dias após a atualização."]},
      {"type":"paragraph","text":"O EmitaGo possui soluções de emissão fiscal online. Consulte a equipe para verificar disponibilidade de NFC-e e integração adequada ao seu modelo de varejo."},
      {"type":"heading","text":"Fontes oficiais"},
      {"type":"source","label":"Receita Federal — Cronograma dos documentos fiscais eletrônicos","href":"https://www.gov.br/receitafederal/pt-br/acesso-a-informacao/acoes-e-programas/reforma-tributaria-do-consumo/orientacoes-da-reforma-tributaria/cronograma"},
      {"type":"source","label":"Receita Federal — flexibilização das validações IBS/CBS","href":"https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/julho/receita-federal-e-cgibs-flexibilizarao-obrigatoriedade-de-informacoes-em-documentos-fiscais"}
    ]
  },
  {
    "slug":"ibs-cbs-cte-transporte-frete-2027","category":"Transporte","title":"IBS e CBS no CT-e: cuidados para transportadoras e embarcadores", "seoTitle": "IBS e CBS no CT-e: guia para transportadoras | EmitaGo","excerpt":"Entenda como acompanhar o leiaute do CT-e na reforma tributária e organizar dados de frete, tomador e documentos vinculados.","date":"24 Nov 2026","updatedAt":"24 Nov 2026","readMin":7,"image":"/images/blog/ibs-cbs-cte-transporte.svg", "imageWidth": 1200, "imageHeight": 675,"author":"Equipe EmitaGo",
    "content":[
      {"type":"paragraph","text":"O CT-e documenta prestações de transporte de cargas em situações previstas na legislação. A implantação de IBS e CBS inclui documentos de transporte no cronograma de adequação, por isso transportadoras, embarcadores e equipes fiscais devem revisar dados operacionais e acompanhar as notas técnicas do modelo."},
      {"type":"heading","text":"Dados que merecem revisão"},
      {"type":"list","items":["Identificação dos participantes da prestação, conforme a operação.","Origem, destino e percurso informado.","Valores do serviço e componentes do frete.","Documentos fiscais vinculados à carga.","Cadastro da transportadora e demais dados exigidos pelo CT-e."]},
      {"type":"heading","text":"Não confunda CT-e com MDF-e"},
      {"type":"paragraph","text":"O CT-e documenta a prestação de transporte; o MDF-e reúne informações para controle do transporte de cargas, conforme o caso. A adequação tributária pode envolver documentos e regras diferentes. Atualizar apenas um deles não garante que todo o fluxo esteja correto."},
      {"type":"heading","text":"Como preparar a operação"},
      {"type":"list","items":["Conferir o sistema de emissão e sua versão técnica.","Testar emissão, autorização e consulta.","Validar dados com a equipe fiscal e operacional.","Treinar faturamento, expedição e atendimento.","Manter procedimento para rejeições e divergências."]},
      {"type":"heading","text":"Se houver divergência"},
      {"type":"paragraph","text":"Leia o código e a mensagem retornados pelo autorizador, identifique o campo apontado e compare com a documentação da operação. Não altere valores, tomador ou natureza do serviço apenas para obter autorização. Quando envolver regra tributária, confirme com o responsável fiscal."},
      {"type":"paragraph","text":"O EmitaGo oferece emissão fiscal online; consulte a equipe para confirmar os documentos de transporte disponíveis e a adequação ao seu fluxo."},
      {"type":"heading","text":"Fontes oficiais"},
      {"type":"source","label":"Receita Federal — Cronograma dos documentos fiscais eletrônicos","href":"https://www.gov.br/receitafederal/pt-br/acesso-a-informacao/acoes-e-programas/reforma-tributaria-do-consumo/orientacoes-da-reforma-tributaria/cronograma"},
      {"type":"source","label":"Portal do CT-e — Ato Conjunto RFB/CGIBS nº 4/2026","href":"https://www.cte.fazenda.gov.br/PORTAL/informe.aspx?informe=176"}
    ]
  },
  {
    "slug":"simples-ibs-cbs-consultar-opcao-cancelamento-2027","category":"Notas Fiscais","title":"IBS e CBS no Simples: como consultar ou cancelar a opção para 2027", "seoTitle": "IBS e CBS no Simples: consultar opção 2027 | EmitaGo","excerpt":"Saiba onde verificar o pedido de regime regular, quais prazos de cancelamento foram divulgados e o que confirmar antes de 2027.","date":"24 Nov 2026","updatedAt":"24 Nov 2026","readMin":6,"image":"/images/blog/simples-ibs-cbs-consulta-opcao.svg", "imageWidth": 1200, "imageHeight": 675,"author":"Equipe EmitaGo",
    "content":[
      {"type":"paragraph","text":"Empresas do Simples Nacional (exceto MEI) puderam escolher se manteriam IBS e CBS dentro do recolhimento unificado ou se optariam pelo regime regular para o primeiro semestre de 2027. Como o período de opção passou, a dúvida agora é consultar o registro, conferir o processamento e entender os prazos de cancelamento ainda vigentes."},
      {"type":"heading","text":"Onde consultar a solicitação"},
      {"type":"paragraph","text":"A Receita Federal disponibiliza o serviço de escolha do regime de apuração de IBS e CBS, que permite formalizar a opção, consultar o histórico e, dentro do prazo previsto, cancelar uma solicitação. Acesse o serviço oficial com a autenticação exigida e confira o status registrado para o CNPJ."},
      {"type":"heading","text":"Prazo de cancelamento em 2026"},
      {"type":"paragraph","text":"A Receita Federal informou que o período de cancelamento das opções realizadas para 2027 começou em 3 de novembro e permanece aberto até 20 de dezembro de 2026. Antes de cancelar, avalie o impacto com a contabilidade e confira se o pedido exibido é o correto. Confirme as regras no canal oficial."},
      {"type":"heading","text":"O que revisar com o contador"},
      {"type":"list","items":["Se a empresa permanece no Simples Nacional em 2027.","Se houve escolha pelo regime regular e para qual semestre.","Se a solicitação foi deferida, cancelada ou está pendente.","Como a opção afeta clientes PJ, documentos fiscais e fluxo de caixa.","Qual será a próxima janela de opção e quando seus efeitos começam."]},
      {"type":"heading","text":"Não confunda duas opções"},
      {"type":"paragraph","text":"A opção pelo Simples Nacional e a escolha do regime regular de IBS/CBS são procedimentos diferentes. Uma empresa pode estar no Simples e, em determinadas condições, recolher IBS/CBS pelo regime regular. O MEI não participa dessa opção nos mesmos termos."},
      {"type":"paragraph","text":"O EmitaGo ajuda empresas a emitir documentos fiscais online. Para definir o regime tributário e avaliar créditos ou recolhimentos, procure a contabilidade; um emissor não substitui essa análise."},
      {"type":"heading","text":"Fontes oficiais"},
      {"type":"source","label":"Receita Federal — atualização sobre cancelamento das opções em novembro de 2026","href":"https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/novembro/a-receita-federal-divulga-a-atualizacao-dos-numeros-referentes-as-solicitacoes-de-opcao-pelo-simples-nacional-e-pelo-regime-regular-do-ibs-e-da-cbs"},
      {"type":"source","label":"Gov.br — escolher regime de apuração de IBS e CBS","href":"https://www.gov.br/pt-br/servicos/escolher-regime-de-apuracao-de-bens-e-servicos-ibs-e-da-contribuicao-sobre-bens-e-servicos-cbs"}
    ]
  }
,
  
  {
    "slug": "como-emitir-nota-fiscal-simples-nacional-2027",
    "category": "Notas Fiscais",
    "title": "Como emitir nota fiscal no Simples Nacional em 2027",
    "excerpt": "Veja como escolher entre NF-e de produtos e NFS-e de serviços, quais dados conferir e como emitir corretamente no Simples Nacional.",
    "date": "26 Nov 2026",
    "updatedAt": "26 Nov 2026",
    "readMin": 8,
    "image": "/images/blog/nota-fiscal-simples-nacional-2027.svg",
    "imageWidth": 1200,
    "imageHeight": 630,
    "author": "Equipe EmitaGo",
    "content": [
      {
        "type": "paragraph",
        "text": "Para emitir nota fiscal no Simples Nacional, primeiro identifique o tipo de operação. A NF-e documenta operações com mercadorias; a NFS-e registra prestação de serviços; e, no varejo, pode ser necessário emitir NFC-e conforme a operação e a legislação estadual. O regime tributário não significa que todas as empresas usem o mesmo emissor."
      },
      {
        "type": "heading",
        "text": "1. Como emitir NF-e de produtos no Simples Nacional"
      },
      {
        "type": "list",
        "items": [
          "Confira se o estabelecimento está credenciado para emissão na SEFAZ e se o certificado digital está válido, quando exigido.",
          "Cadastre corretamente o cliente e os produtos, incluindo NCM, unidade, quantidade e valores.",
          "Revise natureza da operação, CFOP e os códigos tributários aplicáveis ao Simples (CSOSN/CST), com orientação contábil.",
          "Transmita a NF-e pelo emissor e aguarde o retorno de autorização da SEFAZ.",
          "Depois de autorizada, guarde o XML e disponibilize o DANFE conforme a operação."
        ]
      },
      {
        "type": "heading",
        "text": "2. Como emitir NFS-e de serviços no Simples Nacional"
      },
      {
        "type": "paragraph",
        "text": "Desde 1º de novembro de 2026, ME e EPP optantes pelo Simples Nacional devem emitir NFS-e pelo padrão nacional nas prestações de serviços sujeitas à emissão, por meio do Emissor Nacional Web ou integração via API. A autenticação e os recursos disponíveis dependem do perfil do contribuinte; empresas que não são MEI devem seguir as formas de acesso indicadas no Portal Nacional."
      },
      {
        "type": "list",
        "items": [
          "Acesse o Emissor Nacional da NFS-e e entre com a credencial disponível para sua empresa.",
          "Selecione a emissão e informe o tomador, o serviço, o município e os dados de competência solicitados.",
          "Revise o código de serviço, os valores e as informações tributárias conforme orientação contábil.",
          "Emita a nota, confira o documento autorizado e salve os arquivos para seus registros."
        ]
      },
      {
        "type": "heading",
        "text": "3. Como escolher o documento correto"
      },
      {
        "type": "paragraph",
        "text": "Não escolha NF-e, NFC-e ou NFS-e apenas pelo fato de a empresa ser do Simples Nacional. A escolha depende da natureza da operação, do destinatário e das regras aplicáveis. Em caso de dúvida sobre CFOP, NCM, código de serviço ou tributação, confirme com a contabilidade antes de transmitir."
      },
      {
        "type": "heading",
        "text": "O Simples Nacional não substitui a emissão fiscal"
      },
      {
        "type": "paragraph",
        "text": "O recolhimento do DAS e a emissão de documentos fiscais são obrigações diferentes. Mantenha os documentos autorizados, XML, notas de entrada e registros de receita organizados para a escrituração."
      },
      {
        "type": "heading",
        "text": "Emissão fiscal online com o EmitaGo"
      },
      {
        "type": "paragraph",
        "text": "O EmitaGo oferece emissão online de documentos fiscais, incluindo NF-e e NFS-e. Para notas de serviço, confirme a cobertura do município e os requisitos do seu CNPJ antes de contratar. Conheça a solução e veja se ela atende ao fluxo fiscal da sua empresa."
      },
      {
        "type": "heading",
        "text": "Perguntas frequentes"
      },
      {
        "type": "heading",
        "text": "Toda empresa do Simples usa o mesmo sistema para emitir nota?"
      },
      {
        "type": "paragraph",
        "text": "Não. NF-e, NFC-e e NFS-e têm finalidades diferentes e podem utilizar ambientes autorizadores distintos. O tipo de operação define o documento."
      },
      {
        "type": "heading",
        "text": "A NFS-e nacional é obrigatória para ME e EPP do Simples?"
      },
      {
        "type": "paragraph",
        "text": "A obrigatoriedade do padrão nacional para ME e EPP optantes pelo Simples passou a valer em 1º de novembro de 2026 para prestações sujeitas à emissão, conforme a regulamentação do CGSN."
      },
      {
        "type": "heading",
        "text": "Fontes oficiais"
      },
      {
        "type": "source",
        "label": "Receita Federal — NFS-e Nacional para ME e EPP do Simples, a partir de 1º de novembro de 2026",
        "href": "https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/agosto/simples-nacional-nfs-e-nacional-sera-obrigatoria-para-me-e-epp-a-partir-de-1o-de-novembro-de-2026"
      },
      {
        "type": "source",
        "label": "Governo Federal — serviço de emissão de NFS-e de padrão nacional",
        "href": "https://www.gov.br/pt-br/servicos/emitir-nota-fiscal-de-servico-eletronica"
      },
      {
        "type": "source",
        "label": "Portal Nacional da NF-e",
        "href": "https://www.nfe.fazenda.gov.br/portal/principal.aspx"
      }
    ]
  },
  {
    "slug": "nota-fiscal-produtor-rural-rs-2027",
    "category": "Notas Fiscais",
    "title": "Como emitir nota fiscal de produtor rural no RS em 2027",
    "seoTitle": "Nota fiscal produtor rural RS: emitir pela NFF | EmitaGo",
    "excerpt": "A nota eletrônica é obrigatória para todo produtor rural no RS desde 01/05/2026. Veja o passo a passo para emitir pela NFF, e-CAC ou NFA-e e o que conferir antes.",
    "date": "26 Nov 2026",
    "updatedAt": "26 Nov 2026",
    "readMin": 8,
    "image": "/images/blog/nota-fiscal-produtor-rural-rs-2027.svg",
    "imageWidth": 1200,
    "imageHeight": 630,
    "author": "Equipe EmitaGo",
    "content": [
      {
        "type": "paragraph",
        "text": "No Rio Grande do Sul, a nota eletrônica passou a ser obrigatória para todos os produtores rurais a partir de 1º de maio de 2026. O talão de produtor em papel não pode mais ser utilizado como documento fiscal válido. Antes de emitir, confira qual ferramenta está habilitada para seu CPF, inscrição estadual e tipo de operação."
      },
      {
        "type": "heading",
        "text": "Quais são as opções de emissão no RS?"
      },
      {
        "type": "list",
        "items": [
          "Nota Fiscal Fácil (NFF): aplicativo e portal web, com acesso pela conta gov.br, para produtores rurais pessoa física habilitados.",
          "NF-e pelo portal e-CAC da Receita Estadual: opção disponível conforme o perfil e o credenciamento do produtor.",
          "Nota Fiscal Avulsa eletrônica (NFA-e): acesso com gov.br, indicada para operações ou situações em que a modalidade seja apropriada."
        ]
      },
      {
        "type": "heading",
        "text": "Como emitir pelo aplicativo ou portal NFF"
      },
      {
        "type": "list",
        "items": [
          "Acesse o aplicativo Nota Fiscal Fácil (NFF) ou o portal web disponibilizado para produtores rurais.",
          "Entre com sua conta gov.br e confirme as opções liberadas para seu CPF.",
          "Selecione o perfil Produtor Primário e o estabelecimento/inscrição estadual autorizado.",
          "Se for o primeiro acesso, conclua o cadastro solicitado e configure o PIN de segurança do aplicativo.",
          "Informe os produtos, o cliente, a operação, as quantidades e os valores exigidos.",
          "Revise os dados, emita o documento e salve/compartilhe o comprovante fiscal gerado."
        ]
      },
      {
        "type": "heading",
        "text": "Quando utilizar e-CAC ou NFA-e"
      },
      {
        "type": "paragraph",
        "text": "A Receita Estadual do RS também disponibiliza emissão de NF-e pelo e-CAC e emissão de NFA-e com login gov.br. A NFF é a solução recomendada para as operações habilitadas, mas nem todas as situações podem estar disponíveis em uma única modalidade. Confira o serviço oficial e escolha o canal adequado à operação."
      },
      {
        "type": "heading",
        "text": "O que conferir antes de emitir"
      },
      {
        "type": "list",
        "items": [
          "Inscrição estadual e estabelecimento rural vinculados ao CPF.",
          "Dados do destinatário e endereço da operação.",
          "Produtos, unidades, quantidades e valores.",
          "Natureza da operação e tratamento do ICMS, com orientação contábil.",
          "Dados do transporte e documentos complementares, quando aplicáveis."
        ]
      },
      {
        "type": "heading",
        "text": "Precisa de um emissor fiscal para sua operação rural?"
      },
      {
        "type": "paragraph",
        "text": "O EmitaGo oferece solução de emissão fiscal para operações rurais. Antes de contratar, confirme a cobertura do documento, o estado, o perfil do produtor e os requisitos de credenciamento aplicáveis ao seu caso."
      },
      {
        "type": "heading",
        "text": "Fontes oficiais do Rio Grande do Sul"
      },
      {
        "type": "source",
        "label": "Sefaz RS — nota eletrônica obrigatória para produtores rurais desde 1º de maio de 2026",
        "href": "https://www.fazenda.rs.gov.br/nota-eletronica-e-documento-fiscal-obrigatorio-para-todos-os-produtores-do-rs"
      },
      {
        "type": "source",
        "label": "Estado do RS — portal web da Nota Fiscal Fácil para produtores rurais",
        "href": "https://www3.estado.rs.gov.br/servico-da-nota-fiscal-facil-para-produtores-rurais-pode-ser-acessado-no-computador"
      },
      {
        "type": "source",
        "label": "Receita Estadual RS — emissão de notas fiscais de produção primária",
        "href": "https://atendimento.receita.rs.gov.br/cidadaos/servicos?servico=1848"
      },
      {
        "type": "source",
        "label": "Receita Estadual RS — serviço Nota Fiscal Fácil (NFF)",
        "href": "https://atendimento.receita.rs.gov.br/pessoa-fisica/servicos?servico=1972"
      }
    ]
  },
  {
    "slug": "contra-nota-produtor-rural-rs-como-emitir",
    "category": "Notas Fiscais",
    "title": "Contra nota no RS: referência errada gera Rejeição 682 — quem emite?",
    "seoTitle": "Contra nota RS: quem emite e como evitar a Rejeição 682 | EmitaGo",
    "excerpt": "Quem emite a contra nota no RS é o comprador, não o produtor. Veja quando ela é obrigatória, o diferimento de ICMS e o erro de referência que gera a Rejeição 682 e trava a entrada da mercadoria.",
    "date": "26 Nov 2026",
    "updatedAt": "25 Dec 2026",
    "readMin": 8,
    "image": "/images/blog/contra-nota-produtor-rural-rs.svg",
    "imageWidth": 1200,
    "imageHeight": 630,
    "author": "Equipe EmitaGo",
    "content": [
      {
        "type": "paragraph",
        "text": "No Rio Grande do Sul, a contra nota (nota fiscal relativa à entrada) é emitida, em regra, pelo estabelecimento comprador quando adquire produção de produtor rural em operação com diferimento do ICMS. Portanto, normalmente não é o produtor rural que emite a contra nota: ela documenta a entrada da mercadoria no comprador. E atenção ao erro que trava a emissão: referenciar a nota do produtor pelo campo errado gera a Rejeição 682 (veja abaixo). Se a sua empresa compra produção rural, o [emissor de NF-e da EmitaGo](https://www.emitago.com.br/solucoes/nfe) emite a nota de entrada por R$ 60/CNPJ/mês — veja os [planos](https://www.emitago.com.br/planos)."
      },
      { type: "heading", text: "Exemplo prático (revisão editorial EmitaGo)" },
      { type: "list", items: ["Produtor vendeu R$ 10.000: confira dados do produtor, produto, quantidade e valor antes de autorizar a contra-nota; divergência trava o crédito.", "Confira na fonte oficial citada nesta matéria antes de decidir: prazo e regra mudam por estado, município e regime.", "Guarde XML, protocolo e comprovante: é o que prova a operação em fiscalização."] },
      {
        "type": "heading",
        "text": "Quando a contra nota é necessária?"
      },
      {
        "type": "paragraph",
        "text": "A obrigação depende do enquadramento da operação e do diferimento do ICMS. Nas vendas internas em que o imposto é diferido, o comprador contribuinte do ICMS deve emitir a nota fiscal relativa à entrada conforme as regras estaduais. Confira a natureza da operação, a inscrição estadual do destinatário e a orientação contábil."
      },
      {
        "type": "heading",
        "text": "Quando não há contra nota?"
      },
      {
        "type": "list",
        "items": [
          "Quando a operação não possui diferimento do ICMS, como em vendas para consumidor final nas hipóteses indicadas pela Receita Estadual.",
          "Nas situações em que o destinatário é MEI ou pessoa jurídica sem inscrição estadual, conforme orientação da Receita Estadual do RS.",
          "Nas operações para fora do RS ou em outras hipóteses sem diferimento, o tratamento tributário pode ser diferente e não se deve presumir a emissão de contra nota."
        ]
      },
      {
        "type": "heading",
        "text": "Como emitir a contra nota (nota de entrada)"
      },
      {
        "type": "list",
        "items": [
          "O comprador deve confirmar com a contabilidade o enquadramento e a necessidade da nota de entrada.",
          "Utilize o sistema emissor de NF-e habilitado para o estabelecimento comprador.",
          "Informe o produtor rural como fornecedor e preencha os dados da operação, itens, quantidades e valores com base na nota recebida.",
          "Revise o tratamento do ICMS e os demais campos fiscais conforme a operação.",
          "Referencie o documento fiscal original pelo campo correto e transmita a NF-e para autorização."
        ]
      },
      {
        "type": "heading",
        "text": "Atenção: atualização técnica de outubro de 2026"
      },
      {
        "type": "paragraph",
        "text": "A Receita Estadual do RS publicou orientação sobre a Nota Técnica 2026.002 e a validação BA10-10. A contra nota não deve referenciar a Nota Fiscal de Produtor modelo 4 pelo grupo refNFP; essa referência pode gerar a Rejeição 682. A orientação estadual determina utilizar o campo refNFe para referenciar a nota original, e os sistemas emissores precisam estar atualizados."
      },
      {
        "type": "heading",
        "text": "Como o EmitaGo pode ajudar"
      },
      {
        "type": "paragraph",
        "text": "O EmitaGo oferece emissão online de NF-e para empresas. Se sua empresa compra produção rural e precisa emitir notas de entrada, conheça o [emissor de NF-e](https://www.emitago.com.br/solucoes/nfe) e confirme com a contabilidade os parâmetros fiscais e o fluxo correto para sua operação."
      },
      {
        "type": "heading",
        "text": "Fontes oficiais"
      },
      {
        "type": "source",
        "label": "Receita Estadual RS — quando emitir contra nota na compra de produtor rural",
        "href": "https://atendimento.receita.rs.gov.br/adquiri-mercadoria-de-produtor-rural-como-faco-para-emitir-a-contra-nota"
      },
      {
        "type": "source",
        "label": "Receita Estadual RS — atualização de 19/10/2026 sobre referência da contranota",
        "href": "https://atendimento.receita.rs.gov.br/19-10-2026-atencao-aos-emissores-de-contranota-de-produtor-rural"
      },
      {
        "type": "source",
        "label": "Receita Estadual RS — nota de esclarecimento sobre obrigatoriedade da contranota",
        "href": "https://atendimento.receita.rs.gov.br/upload/arquivos/202508/22094950-20250210150744nota-de-esclarecimento-obrigatoriedade-contranota-rev.pdf"
      },
      {
        "type": "source",
        "label": "Receita Estadual RS — como escriturar a contranota",
        "href": "https://atendimento.receita.rs.gov.br/como-escriturar-a-contranota"
      }
    ]
  },
{
    slug: "certificado-digital-vencido-da-para-renovar",
    category: "Certificado Digital",
    title: "Certificado digital vencido: dá para renovar?",
    seoTitle: "Certificado digital vencido: dá para renovar? | EmitaGo",
    excerpt:
      "Certificado digital vencido não renova: é preciso emitir um novo. Veja o que para de funcionar, o que continua válido e como emitir o A1 online por R$ 129,90 sem sair de casa.",
    date: "13 Dec 2026",
    updatedAt: "13 Dec 2026",
    readMin: 6,
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
    imageWidth: 1200,
    imageHeight: 795,
    imageAlt: "Profissional assinando um documento digital em um notebook",
    author: "Equipe EmitaGo",
    content: [
      { type: "paragraph", text: "“É possível renovar certificado digital vencido?” é uma das perguntas mais pesquisadas no Google sobre o tema — e a resposta curta é: não. Depois que a validade termina, não existe prorrogação nem renovação do mesmo certificado: o caminho é emitir um certificado novo, com nova validação de identidade. A boa notícia é que hoje essa emissão pode ser 100% online, por videoconferência, e o A1 novo sai em minutos. Neste artigo você vê o que para de funcionar quando o certificado vence, o que continua válido e o passo a passo para voltar a emitir nota fiscal no mesmo dia." },
      { type: "heading", text: "Por que certificado vencido não renova" },
      { type: "paragraph", text: "Todo certificado digital ICP-Brasil nasce com data de início e data de fim gravadas nele. A renovação é um processo que só existe enquanto o certificado atual ainda está válido: a Autoridade Certificadora emite um novo certificado para o mesmo titular aproveitando a validação já feita, muitas vezes sem nova videoconferência. Passou da data final, essa porta fecha — o certificado vencido não assina mais nada e não pode ser “reativado”, reinstalado ou prorrogado. Para o ITI (Instituto Nacional de Tecnologia da Informação), que coordena a ICP-Brasil, o que existe depois do vencimento é uma nova emissão, com conferência de identidade de novo." },
      { type: "paragraph", text: "É por isso que a recomendação é sempre renovar antes de vencer, com alertas de 30, 15 e 7 dias. Se você ainda está dentro do prazo, veja nosso guia de [renovação do certificado digital](https://www.emitago.com.br/blog/renovacao-certificado-digital). Se já venceu, siga lendo: o processo de emissão nova é rápido." },
      { type: "heading", text: "O que para de funcionar quando o certificado vence" },
      { type: "paragraph", text: "O certificado é a assinatura eletrônica da empresa: é ele que assina cada NF-e, NFC-e, CT-e e MDF-e antes da autorização da SEFAZ. Sem assinatura válida, a nota não sai — nem em contingência, porque a contingência resolve falta de comunicação com a SEFAZ, não falta de assinatura. Na prática, com o certificado vencido param:" },
      { type: "list", items: [
        "Emissão de NF-e, NFC-e, CT-e, CT-e OS e MDF-e — e também cancelamento, carta de correção e inutilização de numeração, que também são assinados.",
        "Acesso com certificado ao e-CAC da Receita Federal e aos portais das secretarias de fazenda estaduais.",
        "Envio de eSocial, DCTFWeb e outras declarações que exigem assinatura com certificado.",
        "Assinatura de contratos e documentos com validade jurídica ICP-Brasil.",
      ]},
      { type: "paragraph", text: "O sintoma típico é a emissão parar de um dia para o outro, com erro de assinatura ou de certificado expirado no emissor. Antes de culpar a internet ou o sistema, confira a data de validade do certificado instalado — é a peça da emissão com data marcada para parar." },
      { type: "heading", text: "O que continua válido depois do vencimento" },
      { type: "paragraph", text: "Nada do que já foi feito se perde. Notas fiscais autorizadas, declarações enviadas e documentos assinados enquanto o certificado estava válido continuam valendo normalmente: a verificação confere se o certificado estava válido no momento da assinatura, e não no dia em que alguém abre o arquivo. O vencimento só impede assinaturas novas. E o acesso ao e-CAC não fica totalmente bloqueado: a conta gov.br de nível prata ou ouro continua entrando — o que ela não faz é assinar nota fiscal no lugar do certificado." },
      { type: "heading", text: "Como emitir um certificado A1 novo sem sair de casa" },
      { type: "paragraph", text: "O A1 é o certificado em arquivo, instalado no computador ou no sistema emissor, com validade de 12 meses (1 ano, o máximo do modelo A1 na ICP-Brasil). Ele é o formato mais usado por quem emite nota fiscal todo dia, porque não depende de token físico e funciona em emissores em nuvem. Se você ainda está em dúvida entre os modelos, compare no artigo [Certificado Digital A1 ou A3: qual escolher?](https://www.emitago.com.br/blog/certificado-digital-a1-a3)." },
      { type: "paragraph", text: "A validação de identidade pode ser feita por videoconferência, método previsto pela ICP-Brasil: você envia os documentos, agenda a videochamada e um agente de registro confirma sua identidade em minutos. Depois da validação, o arquivo A1 é liberado para baixar e instalar. No EmitaGo, o certificado digital A1 para CPF (e-CPF) ou CNPJ (e-CNPJ) custa R$ 129,90, pagamento único, com 12 meses de validade, em parceria com a Autêntica Autoridade Certificadora (Grupo Raizato) — sem taxa de emissão escondida e com suporte na instalação. Veja os detalhes na página do [certificado digital A1](https://www.emitago.com.br/certificado-digital)." },
      { type: "list", items: [
        "Chame no WhatsApp e diga se precisa de A1 CPF ou A1 CNPJ.",
        "Envie os documentos pedidos e agende a videoconferência no melhor horário, com o documento de identidade em mãos.",
        "Na videochamada, o agente credenciado valida seus dados em minutos.",
        "Baixe o arquivo A1, instale no computador ou no emissor e faça um backup em local seguro, guardando a senha.",
        "Emita uma nota de teste e confira a autorização: assinatura aceita, operação de volta.",
      ]},
      { type: "heading", text: "Perguntas frequentes sobre certificado vencido" },
      { type: "heading", text: "Quanto custa renovar o certificado A1?" },
      { type: "paragraph", text: "Renovar dentro do prazo ou emitir um novo depois do vencimento custa, no EmitaGo, os mesmos R$ 129,90 do A1 CPF ou CNPJ, com 12 meses de validade e emissão online por videoconferência em parceria com a Autêntica Autoridade Certificadora (Grupo Raizato). O custo que pesa de verdade é o dos dias sem emitir nota enquanto o certificado não sai — por isso vale resolver no mesmo dia em que o vencimento é percebido." },
      { type: "heading", text: "O que acontece se eu não renovar o certificado digital?" },
      { type: "paragraph", text: "A empresa fica sem assinar documentos novos: para a emissão de notas fiscais, o acesso com certificado aos portais do governo e o envio de declarações como eSocial e DCTFWeb. Não há multa automática pelo vencimento em si, mas cada obrigação que deixar de ser entregue no prazo por falta de certificado pode gerar penalidade própria. As notas e documentos já assinados continuam válidos." },
      { type: "heading", text: "É obrigatório renovar o certificado digital?" },
      { type: "paragraph", text: "O certificado em si não é uma obrigação para toda empresa, mas ele é indispensável para quem emite NF-e, NFC-e, CT-e ou MDF-e, transmite eSocial ou precisa assinar com validade jurídica ICP-Brasil. Para essas operações, não há substituto: a assinatura gov.br gratuita não assina nota fiscal. Quem depende do certificado para faturar precisa manter um sempre válido — renovando antes do vencimento ou emitindo um novo logo depois." },
      { type: "heading", text: "Dá para renovar o certificado digital de graça?" },
      { type: "paragraph", text: "Não existe renovação gratuita de certificado ICP-Brasil: a emissão envolve Autoridade Certificadora e Autoridade de Registro credenciadas, com validação de identidade, e esse serviço é cobrado. Desconfie de promessas de certificado “grátis” para emitir nota — o que é gratuito é a assinatura eletrônica da conta gov.br, que serve para alguns serviços públicos, mas não substitui o certificado na emissão de documentos fiscais." },
      { type: "heading", text: "Certificado novo instalado, nota emitindo de novo" },
      { type: "paragraph", text: "Com o A1 novo instalado, o EmitaGo volta a emitir NF-e, NFC-e, NFS-e, CT-e e MDF-e de forma ilimitada no mês ativo, por R$ 60,00 por CNPJ/mês (R$ 40,00 por CNPJ acima de 5 CNPJs), sem fidelidade e com suporte humano das 07h às 00h. Veja os [planos](https://www.emitago.com.br/planos), conheça o [certificado digital A1](https://www.emitago.com.br/certificado-digital) e chame a equipe no [WhatsApp](https://wa.me/5554991193146?text=Ol%C3%A1%2C%20quero%20emitir%20meu%20certificado%20digital%20A1.) para emitir o seu certificado hoje, sem sair de casa." },
      { type: "heading", text: "Fontes oficiais para consulta" },
      { type: "source", label: "ITI — Certificado Digital ICP-Brasil: tipos, validade e validação por videoconferência", href: "https://www.gov.br/iti/pt-br/assuntos/certificado-digital" },
    ],
  },
  {
    slug: "mei-precisa-de-certificado-digital-2027",
    category: "Certificado Digital",
    title: "MEI precisa de certificado digital em 2027?",
    seoTitle: "MEI precisa de certificado digital em 2027? | EmitaGo",
    excerpt:
      "MEI precisa de certificado digital em 2027? Para NFS-e no Emissor Nacional, não. Veja quando o A1 passa a ser necessário e quanto custa: R$ 129,90 online.",
    date: "20 Dec 2026",
    updatedAt: "20 Dec 2026",
    readMin: 7,
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80",
    imageWidth: 1200,
    imageHeight: 800,
    imageAlt: "Microempreendedor emitindo nota fiscal pelo celular",
    author: "Equipe EmitaGo",
    content: [
      { type: "paragraph", text: "“MEI precisa de certificado digital para emitir nota fiscal?” é uma das perguntas mais pesquisadas no Google — e ela voltou com força agora, porque a partir de 1º de janeiro de 2027 o MEI passa a emitir documento fiscal em todas as vendas e prestações de serviço, inclusive para pessoa física. A resposta curta: para a nota de serviço emitida no Emissor Nacional, o MEI não precisa comprar certificado digital. Mas existem situações em que o certificado A1 continua sendo necessário — e é aí que muita gente gasta sem precisar, ou fica travada sem saber por quê. Neste artigo você vê a regra, as exceções e como decidir sem gastar à toa." },
      { type: "heading", text: "A regra: MEI é dispensado de certificado digital" },
      { type: "paragraph", text: "A Resolução CGSN nº 140/2018, que regulamenta o Simples Nacional e o MEI, dispensa o microempreendedor individual da certificação digital para cumprir suas obrigações. Para a nota de serviço, a regra é ainda mais direta: desde 1º de setembro de 2023, o MEI prestador de serviço emite a NFS-e de padrão nacional, e o art. 106-A da mesma resolução prevê a inexigibilidade da certificação digital tanto para entrar no sistema quanto para assinar o documento. Na prática, você acessa o Emissor Nacional com a conta gov.br (nível prata ou ouro) ou com usuário e senha criados no próprio portal — sem certificado e sem custo." },
      { type: "paragraph", text: "O mesmo vale para as outras rotinas do MEI: o DAS mensal e a declaração anual (DASN-SIMEI) pedem só o CNPJ, e autorizar o contador a acessar seus dados na Receita Federal também é feito pela conta gov.br, sem entregar certificado para ninguém." },
      { type: "heading", text: "O que muda em 2027: nota em toda venda" },
      { type: "paragraph", text: "O que muda em 2027 não é o certificado — é a obrigação de emitir. Com as Resoluções CGSN nº 190, 195 e 196/2026, a partir de 1º de janeiro de 2027 o MEI emite documento fiscal em todas as vendas e serviços: para empresa ou órgão público com CNPJ, nota individual em cada operação; para consumidor final pessoa física sem CNPJ, dá para emitir uma nota mensal consolidada, até o último dia do mês da operação e sem identificar cada cliente, ou usar a própria DASN-SIMEI como documento fiscal dessas vendas. Junto com isso, a Lei Complementar nº 238/2026 eleva o teto do MEI de R$ 81 mil em 2026 para R$ 110 mil em 2027 e R$ 140 mil em 2028 — mais faturamento permitido, com nota acompanhando." },
      { type: "paragraph", text: "E a assinatura dessas notas? O Decreto nº 13.194/2026, publicado em 2 de dezembro de 2026, ajustou o regulamento da CBS: a regra geral passou a ser a assinatura eletrônica qualificada (com certificado ICP-Brasil), mas com exceção expressa para documentos emitidos por pessoa física ou MEI, que podem usar a assinatura eletrônica avançada — como a da conta gov.br. Ou seja: a virada de 2027 aumenta a emissão, mas não cria uma obrigação nova de o MEI comprar certificado para assinar as próprias notas nos canais oficiais." },
      { type: "heading", text: "Quando o MEI precisa do certificado A1" },
      { type: "paragraph", text: "A dispensa vale para os canais oficiais gratuitos. O certificado passa a ser necessário quando a emissão sai desses canais ou envolve mercadoria:" },
      { type: "list", items: [
        "Venda de produto com NF-e ou NFC-e por sistema emissor: a nota de mercadoria é assinada com certificado digital do CNPJ do emitente — sem A1 válido, a SEFAZ não autoriza.",
        "Nota de serviço emitida por sistema integrado (API): quando um programa gera a NFS-e sozinho, sem você entrar no Emissor Nacional, o envio é assinado com o e-CNPJ do MEI.",
        "Marketplace que emite a nota por você: emissores automáticos de plataformas de venda costumam exigir o certificado A1 instalado.",
        "Acessos e assinaturas que pedem ICP-Brasil: alguns serviços do e-CAC e assinaturas de contrato com validade jurídica qualificada ainda pedem certificado.",
      ]},
      { type: "paragraph", text: "Resumo prático: MEI que só presta serviço e emite pelo Emissor Nacional ou pelo aplicativo não precisa de certificado. MEI que vende produto com NF-e/NFC-e em sistema, ou quer emitir tudo de forma automática e integrada, precisa do e-CNPJ A1 — o modelo em arquivo, válido por 12 meses, que fica instalado no emissor. Se esse é o seu caso, veja a diferença entre os modelos no guia [certificado digital A1 ou A3: qual escolher?](https://www.emitago.com.br/blog/certificado-digital-a1-a3)." },
      { type: "heading", text: "E se eu deixar de ser MEI?" },
      { type: "paragraph", text: "Quem cresce e sai do MEI para microempresa do Simples Nacional perde a dispensa: a NF-e de produto e a emissão por sistema passam a exigir certificado, e a NFS-e por integração também é assinada com e-CNPJ. Com o teto subindo para R$ 110 mil em 2027, muita gente vai cruzar essa fronteira — e o certificado A1 é uma das primeiras peças da nova rotina, junto com um emissor que acompanhe o volume. Se o seu certificado atual venceu ou está vencendo, veja [certificado digital vencido: dá para renovar?](https://www.emitago.com.br/blog/certificado-digital-vencido-da-para-renovar)." },
      { type: "heading", text: "Perguntas frequentes" },
      { type: "heading", text: "MEI precisa de certificado digital para emitir NFS-e?" },
      { type: "paragraph", text: "Não, emitindo pelo Emissor Nacional (site ou aplicativo NFS-e Mobile): o acesso é pela conta gov.br prata ou ouro, ou com usuário e senha do portal, e a assinatura não exige certificação digital, conforme o art. 106-A da Resolução CGSN nº 140/2018. O certificado só entra se a NFS-e for enviada por um sistema integrado via API." },
      { type: "heading", text: "Em 2027 o MEI vai ser obrigado a comprar certificado?" },
      { type: "paragraph", text: "Não pela regra publicada até aqui. O que passa a ser obrigatório em 1º de janeiro de 2027 é emitir documento fiscal em toda venda e serviço. Para assinar, o Decreto nº 13.194/2026 admite a assinatura eletrônica avançada nos documentos emitidos por MEI. O certificado continua necessário nos casos de NF-e/NFC-e por sistema e emissão integrada, como explicado acima." },
      { type: "heading", text: "Qual certificado o MEI deve comprar quando precisa?" },
      { type: "paragraph", text: "O e-CNPJ A1: é o modelo em arquivo (.pfx), válido por 12 meses, que se instala no computador ou direto no sistema emissor — sem token, sem leitora e com emissão 100% online por videoconferência. É o modelo que o EmitaGo vende e recomenda para quem emite nota." },
      { type: "heading", text: "Existe certificado digital gratuito para MEI?" },
      { type: "paragraph", text: "Certificado ICP-Brasil gratuito, não: a emissão envolve Autoridade Certificadora e validação de identidade, e é cobrada. O que é gratuito para o MEI é emitir a NFS-e no Emissor Nacional com a conta gov.br — que, como vimos, dispensa o certificado. Desconfie de promessa de certificado “grátis” para emitir nota: a assinatura gov.br não substitui o A1 na NF-e de produto nem na emissão por sistema." },
      { type: "heading", text: "Quanto custa o certificado digital A1?" },
      { type: "paragraph", text: "Na EmitaGo, o A1 (CPF ou CNPJ, 12 meses) custa R$ 129,90, com emissão online por videoconferência em parceria com a Autêntica Autoridade Certificadora (Grupo Raizato), via plataforma CertControl. Você compra, valida por vídeo e recebe o arquivo pronto para instalar no emissor, sem sair de casa. Veja os detalhes na página do [certificado digital A1](https://www.emitago.com.br/certificado-digital)." },
      { type: "heading", text: "Precisa do A1 e de um emissor? Resolva os dois juntos" },
      { type: "paragraph", text: "Se o seu caso pede certificado, dá para sair com tudo funcionando: o A1 por R$ 129,90 e o emissor EmitaGo por R$ 60,00 por CNPJ/mês (R$ 40,00 por CNPJ acima de 5 CNPJs), com NF-e, NFC-e, NFS-e, CT-e, MDF-e e CIOT no mesmo sistema, sem fidelidade e com suporte humano das 07h às 00h. Veja os [planos](https://www.emitago.com.br/planos), conheça o [certificado digital A1](https://www.emitago.com.br/certificado-digital) e chame a equipe no [WhatsApp](https://wa.me/5554991193146?text=Ol%C3%A1%2C%20sou%20MEI%20e%20quero%20saber%20se%20preciso%20de%20certificado%20digital%20A1.) para confirmar se o seu caso precisa de certificado — a gente responde sem empurrar o que você não precisa." },
      { type: "heading", text: "Fontes oficiais para consulta" },
      { type: "source", label: "Resolução CGSN nº 169/2022 — NFS-e nacional do MEI sem certificação digital (art. 106-A)", href: "https://www.in.gov.br/web/dou/-/resolucao-cgsn-n-169-de-27-de-julho-de-2022-418650235" },
      { type: "source", label: "Decreto nº 13.194/2026 — assinatura eletrônica avançada para MEI no regulamento da CBS", href: "https://portaldalegislacao.presidencia.gov.br/ccivil_03/_ato2023-2026/2026/decreto/d13194.htm" },
      { type: "source", label: "Gov.br — Portal Nacional centraliza emissão de NFS-e para MEI", href: "https://www.gov.br/mdic/pt-br/assuntos/noticias/2023/setembro/portal-nacional-centraliza-emissao-de-nota-fiscal-de-servicos-para-mei/" },
    ],
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}
