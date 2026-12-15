export const WHATSAPP_URL =
  "https://wa.me/5554991193146?text=Ol%C3%A1%2C%20quero%20saber%20mais%20sobre%20o%20EmitaGo.";

// Mensagem específica para os CTAs de certificado digital A1.
export const WHATSAPP_CERTIFICADO_URL =
  "https://wa.me/5554991193146?text=Ol%C3%A1%2C%20quero%20emitir%20meu%20certificado%20digital%20A1.";

// CTA direto por documento: quem chega pela página da solução já abre a
// conversa dizendo o que quer emitir, sem precisar explicar do zero.
const WHATSAPP_MESSAGES: Record<string, string> = {
  nfe: "Olá, quero emitir NF-e pelo EmitaGo. Pode me passar como começo?",
  nfce: "Olá, quero emitir NFC-e no meu comércio pelo EmitaGo. Pode me passar como começo?",
  "pdv-smart-pos":
    "Olá, quero o PDV mobile do EmitaGo no celular/maquininha para emitir NFC-e. Pode me passar como começo?",
  nfse: "Olá, quero emitir NFS-e pelo EmitaGo. Pode me confirmar se atende meu município?",
  cte: "Olá, quero emitir CT-e pelo EmitaGo na minha transportadora. Pode me passar como começo?",
  mdfe: "Olá, quero emitir MDF-e pelo EmitaGo. Pode me passar como começo?",
  ciot: "Olá, quero emitir CIOT pelo EmitaGo. Pode me passar como começo?",
  "cte-os": "Olá, quero emitir CT-e OS pelo EmitaGo. Pode me confirmar se atende minha operação?",
  nfpe: "Olá, quero emitir NFP-e pelo EmitaGo. Pode me passar como começo?",
};

export function whatsappForSolution(slug: string): string {
  const message = WHATSAPP_MESSAGES[slug];
  if (!message) return WHATSAPP_URL;
  return `https://wa.me/5554991193146?text=${encodeURIComponent(message)}`;
}
