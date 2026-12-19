# Portal comunidade — ligar o Supabase (passo a passo simples)

Banco novo, só do portal, separado dos outros projetos.

1. Criar conta/projeto novo no Supabase com um e-mail dalprapf (3, 4, 5...),
   projeto `emitago-portal`, região São Paulo (sa-east-1), plano Free.
2. SQL Editor > colar `docs/portal-comunidade-supabase.sql` inteiro > Run.
3. Authentication > Providers: Email ligado; Google ligado (criar credencial
   OAuth no Google Cloud e colar Client ID/Secret no Supabase).
4. Authentication > URL Configuration:
   - Site URL: https://www.emitago.com.br/blog
   - Redirect URLs: https://www.emitago.com.br/blog/painel
5. Settings > API: copiar Project URL e anon public key.
6. Vercel (projeto do site) > Settings > Environment Variables:
   - VITE_SUPABASE_URL = Project URL
   - VITE_SUPABASE_ANON_KEY = anon key
   Redeploy depois de salvar.
7. Testar: /blog/painel criar conta, postar dúvida, abrir /blog em outro
   navegador e conferir que aparece; /blog/servicos oferecer serviço e
   buscar por estado/cidade; comentar sem login num artigo.

SEO/redes da nova fase:
- /blog/servicos já entra no sitemap; post da comunidade tem página própria
  /blog/comunidade/<id> e ping IndexNow ao publicar.
- Ao aprovar post bom: pedir indexação no Search Console, postar no
  Instagram/Threads/Facebook/Telegram chamando para a dúvida, e convidar
  contadores prospectados a criar card grátis em /blog/servicos.
- Moderação: posts/comentários com link, documento, telefone ou Pix caem em
  status pending; aprovar/remover direto na tabela do Supabase.

## Ajuste 19/12/2026 — editar/excluir, contato e logo
- Rodar `docs/portal-migracao-editar-excluir-contato.sql` no SQL Editor do
  projeto emitago-portal (colunas phone/email/address/logo_url, policies de
  delete do dono, moderação na edição, bucket `logos` máx. 100 KB).
- Painel: Postar no blog > Minhas postagens (editar/excluir); Oferecer
  serviços > Meus serviços (editar/excluir); serviço com telefone/e-mail;
  Meu perfil com endereço/telefone/e-mail e upload de logo compactada no
  navegador (256×256 WebP, poucos KB), exibida redonda nos posts e cards.

## Portal estilo jornal — cotações, clima, anúncios e imagens (19/12/2026)
- Faixa de cotações abaixo do menu: ações rolando (brapi.dev `/quote/list`,
  grátis sem token) + dólar/euro fixos (AwesomeAPI). Cache de 5 min no
  navegador; se a fonte cair, mostra o último valor com horário.
- Previsão do tempo abaixo de "Mais lidas": Open-Meteo (grátis, sem chave),
  localização por IP e botão "usar minha localização" (GPS só ao clicar).
- Imagens dos artigos: fotos reais por tema do conteúdo
  (`src/lib/portal-images.ts`, Unsplash), variando por artigo. Post da
  comunidade continua com imagem por link.
- Pauta do blog/portal: buscar temas fiscais relevantes também em portais
  como R7, CNN Brasil e G1 (só pauta/fonte — nunca copiar texto ou imagem
  deles; conteúdo sempre original, conferindo a norma na fonte oficial).

### Google AdSense (conta criada em 19/12/2026)

**Regra (Diogo, 19/12/2026): anúncios SOMENTE no portal (/blog e subpáginas), nunca no site principal** (home, planos, soluções, ferramentas, cidades). O script adsbygoogle fica só no head das rotas do portal (`adsenseHeadScript` em `src/lib/adsense.ts`), fora do head global; metatag de verificação e `ads.txt` seguem globais (não exibem anúncio). Não ativar anúncios automáticos para o domínio inteiro.
Conta criada na dalprapf1@gmail.com para emitago.com.br;
publisher `ca-pub-1134732688789992`. Verificação publicada no site:
`public/ads.txt`, metatag `google-adsense-account` e script adsbygoogle
async no head (`src/routes/__root.tsx`). Concorrentes já bloqueados no
painel (15 domínios, ver seção abaixo).
1. No AdSense > Sites > emitago.com.br: marcar "Concluí as etapas",
   clicar **Verificar** e depois **Pedir revisão**.
2. Diogo preenche Pagamentos ("Conte sobre você"), dados bancários e
   informações fiscais/identidade quando o Google pedir.
3. Após a aprovação, criar 2 blocos de anúncio responsivos (topo e meio)
   e pôr na Vercel (Production):
   - `VITE_ADSENSE_CLIENT` = `ca-pub-1134732688789992`
   - `VITE_ADSENSE_SLOT_TOP` = ID do bloco do topo
   - `VITE_ADSENSE_SLOT_MID` = ID do bloco do meio
4. Redeploy. Sem os slots, o espaço mostra o anúncio da própria
   EmitaGo (R$ 60/CNPJ) — nunca inventar slot ID.

## Bloqueio de concorrentes (regra do Diogo, 19/12/2026)
Nada de concorrência dentro do próprio site: nenhum anúncio nem postagem de
outro emissor fiscal no portal EmitaGo.

### Portal (comunidade, serviços e comentários)
- Rodar `docs/portal-migracao-bloqueio-concorrentes.sql` no SQL Editor do
  projeto emitago-portal: post/serviço/comentário de usuário citando marca
  concorrente (Conta Azul, Bling, Omie, IOB, VHSYS, Emitte, eNotas, NFe.io,
  TecnoSpeed, NotaNet, Mainô, GestãoClick, MarketUP, Tiny ERP/Olist, Lexos,
  Granatum, Nibo — com variações sem espaço) cai em `pending` e nunca
  publica direto. Matéria nossa citando o mercado não é afetada: a trava é
  só para conteúdo de usuário.
- O painel já recusa antes de enviar, com o aviso direto "Conteúdo não
  permitido. Não é permitido divulgar outros emissores fiscais no portal
  EmitaGo. Sua conta pode ser banida."
  (`src/lib/portal-concorrentes.ts` — manter a lista em sincronia com o SQL).
- Cada tentativa recusada é registrada em `portal_moderation_attempts`
  (user_id, tipo, data) para controle de reincidência. Ninguém é banido
  automaticamente por enquanto — banimento é decisão manual do Diogo.

### AdSense — bloquear anunciantes concorrentes
Assim que a conta AdSense for aprovada, ANTES de ligar os blocos no site:
1. AdSense > Controles de bloqueio (Blocking controls) > Proteção de marca /
   URLs de anunciantes (Advertiser URLs).
2. Bloquear os domínios concorrentes, um por um:
   contaazul.com, bling.com.br, omie.com.br, iob.com.br, vhsys.com.br,
   emitte.com.br, enotas.com.br, nfe.io, tecnospeed.com.br, olist.com,
   tiny.com.br, gestaoclick.com.br, marketup.com, nibo.com.br,
   granatum.com.br, maino.com.br, notanet.com.br, lexos.com.br.
3. Em Controles de bloqueio > Categorias gerais/sensíveis, revisar e bloquear
   categorias de software fiscal/contábil e ERP para PMEs quando o painel
   oferecer essa opção, sem matar categorias genéricas de negócios que pagam
   bem e não concorrem (ex.: bancos, telecom).
4. Conferir periodicamente em AdSense > Controles de bloqueio > Central de
   revisão de anúncios: se aparecer anúncio de emissor/sistema concorrente,
   bloquear o anunciante na hora e adicionar o domínio à lista acima.

## Ideias dos portais grandes — pesquisa 19/12/2026 (Diogo pediu)
O que G1/CNN/R7/Contábeis/Sebrae/Receita têm além de notícia, e o que vale
para empresa/contador/prestador. Priorizado por impacto × esforço.

### Já entrou nesta leva
- Vitrine das 12 ferramentas grátis existentes (/ferramentas) na principal
  do portal + item "Ferramentas" no menu (G1 e Contábeis vivem de
  calculadora/consulta; as nossas já existiam, faltava vitrine).
- Bloco "Serviços e guias oficiais": links diretos verificados para DAS do
  MEI (PGMEI), DAS Simples (PGDAS-D), e-CAC, Portal do Empreendedor,
  comprovante CNPJ, consulta optante, Emissor Nacional NFS-e, Portal NF-e,
  eSocial, FGTS Digital, Conectividade Social e gov.br Empresas.
- Mini calendário fiscal com próximos vencimentos (DAS/FGTS dia 20,
  DCTFWeb/eSocial dia 15), calculado no navegador.

### Próximas da fila (priorizadas)
1. Busca de rejeição/erro SEFAZ (código -> causa -> correção): Contábeis tem
   consulta de rejeições; já temos matérias disso performando. Alto impacto,
   esforço médio. Vira ferramenta + páginas indexáveis por código.
2. Tabelas vivas: salário mínimo, teto/tabela INSS, IRRF, faixas do Simples,
   limites MEI — página única atualizada, muito buscada (Contábeis/Sebrae).
3. Diretório de contadores por cidade a partir de /blog/servicos: página
   SEO por cidade/UF com os cards cadastrados. Depende de volume de cards.
4. Vagas contábeis/fiscais (Contábeis e G1 têm classificados/emprego):
   empresa anuncia, contador procura — lead quente de parceria. Esforço
   médio (moderação + expiração).
5. Newsletter/resumo semanal via OneSignal (CNN tem newsletters por tema):
   "Semana fiscal em 5 minutos" empurrando para o portal.
6. Calculadoras novas que faltam: custo de funcionário CLT, férias/13º,
   preço de venda com impostos, comparador MEI x ME (Contábeis tem ~140
   ferramentas; escolher só as de busca alta e ligação com emissão).
7. Modelos/checklists baixáveis por DM (contrato, abertura de empresa,
   admissão) — material grátis só por DM, como já é a regra.
8. Cursos/guias curtos estilo Sebrae (MEI na prática, fluxo de caixa):
   série de matérias-guia no portal, sem virar escola.

### Descartado (e por quê)
- Loteria, horóscopo, entretenimento (G1/R7): tráfego sem intenção de
  compra, dilui o nicho fiscal e o AdSense paga pouco.
- Plataforma de investimentos/dashboard personalizável (CNN Stocks):
  caro de manter, público investidor não é nosso cliente.
- Vídeo ao vivo/streaming: custo e operação altos; Reel/motion já cobre.
- Fórum aberto sem moderação forte: já temos comunidade com moderação;
  ampliar só com volume real de usuários.

## Estado final das 4 levas do portal (19/12/2026)

- **Leva 1 (PR #156):** vitrine das ferramentas, guias oficiais, calendário
  fiscal, busca do portal, ouvir matéria/compartilhar, news sitemap.
- **Leva 2 (PR #157):** /blog/indicadores com Selic, IPCA, CDI e PTAX do
  Banco Central (API pública no navegador) e gráficos ECharts lazy.
- **Leva 3 (PR #158 + correção visual #159):** /blog/rejeicoes-sefaz,
  /blog/tabelas-inss-irrf-simples, /blog/calculadoras (trabalhistas e preço
  de venda) e lembrete .ics do calendário. Principal do /blog SEM faixa
  "Últimas atualizações" e SEM faixa "Guias oficiais" no topo (correção do
  Diogo) — manter assim.
- **Leva 4 (final):**
  - **PWA leve instalável:** `public/manifest.webmanifest` (EmitaGo Portal,
    start_url/scope /blog, ícones existentes, cores da marca) com link do
    manifest SOMENTE nas rotas /blog/* (nunca na home) +
    `public/portal-sw.js` registrado com escopo /blog/ (só na principal do
    portal o convite "Instalar app" aparece via beforeinstallprompt,
    dispensável e lembrado em localStorage). Service worker: HTML
    network-first (cache só reserva offline de página do portal já
    visitada, máx. 30), assets estáticos stale-while-revalidate, cache
    versionado; NUNCA cacheia /blog/painel, login, Supabase, OneSignal,
    AdSense nem POST. Home/site principal fora do escopo, intacta e sem
    anúncio. Atenção: o OneSignal mantém o worker dele na raiz
    (OneSignalSDKWorker.js, escopo /); o do portal é mais específico
    (/blog/) e os dois coexistem.
  - **Engajamento sem banco:** "Foi útil" e "Salvar matéria" na matéria,
    lista "Suas matérias salvas neste aparelho" e enquete de pauta na
    principal — tudo só em localStorage, rotulado "neste aparelho", sem
    contagem global inventada. Mais lidas segue como está (estática).
  - **Resumo semanal sem tabela:** bloco "Semana fiscal em 5 minutos" na
    principal com botão que dispara o convite OneSignal já existente (o
    único popup do site, sem empilhar caixa nova) + pedir por e-mail
    (mailto contato@emitago.com.br) ou WhatsApp. Nenhum formulário grava
    e-mail em banco. **Como a rotina semanal usa isso:** 1x/semana a rotina
    do portal monta o resumo com as matérias da semana e (a) dispara push
    OneSignal para os inscritos apontando para /blog, (b) responde quem
    pediu por e-mail/WhatsApp com o mesmo resumo (lista manual na caixa de
    entrada/conversa, sem tabela), (c) reaproveita o texto no
    Instagram/Threads/Facebook/Telegram. Se um dia o volume pedir lista de
    e-mails de verdade, usar serviço de newsletter externo aprovado pelo
    Diogo — nunca tabela nova no Supabase do portal.
  - **Diretório de contadores por cidade:** seção "Contadores por cidade"
    em /blog/servicos agrupando por cidade/UF os cards já lidos de
    `services` (leitura existente, sem tabela nova e sem leitura extra);
    tocar numa cidade filtra a vitrine por ela. Página SEO própria por
    cidade continua dependendo de volume de cards.
  - **Vagas contábeis/fiscais — próxima fase (desenho, sem tabela agora):**
    quando o Diogo aprovar, criar tabela `portal_jobs` (empresa, cargo,
    cidade/UF, regime, descrição, contato, status pending/approved,
    expira_em) com as MESMAS travas de moderação/bloqueio de concorrentes
    dos serviços, publicação só pelo painel logado, expiração automática
    (30 dias) e página /blog/vagas com busca por cidade/UF e JSON-LD
    JobPosting. Até lá, vaga se divulga como post da comunidade/serviço.

### Regra Supabase mínimo (Diogo, 19/12/2026) — vale para tudo
Quanto menos usar o banco, melhor: o Supabase do portal é só login e o
básico do básico (posts, serviços, comentários e pedidos de contato já
existentes). **Sem tabela nova, sem Realtime, sem analytics no banco, sem
gravar reação/enquete/e-mail de newsletter no banco.** Preferir página
estática, API pública no navegador e localStorage. Qualquer exceção
precisa de aprovação explícita do Diogo antes de criar tabela/coluna.
