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
