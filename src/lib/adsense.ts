// Google AdSense — anúncios SOMENTE no portal (/blog e subpáginas).
// Regra do Diogo (19/12/2026): nunca anúncio no site principal
// (home, planos, soluções, ferramentas, cidades). Por isso o script
// adsbygoogle NÃO fica no head global (__root.tsx): cada rota do portal
// inclui adsenseHeadScript no seu head. Sem o script, anúncio automático
// não roda. A metatag google-adsense-account e o /ads.txt são só
// verificação de propriedade e ficam globais.
export const ADSENSE_CLIENT = "ca-pub-1134732688789992";

export const adsenseHeadScript = {
  async: true,
  src: `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`,
  crossOrigin: "anonymous" as const,
};
