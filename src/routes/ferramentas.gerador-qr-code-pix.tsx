import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileSearch,
  Mail,
  MessageCircle,
  Phone,
  Printer,
  QrCode,
  ShieldCheck,
  Store,
  TriangleAlert,
  Wallet,
} from "lucide-react";

// ---------------------------------------------------------------------------
// Gerador de QR Code Pix — ferramenta gratuita
//
// Monta o payload Pix estático no padrão BR Code (EMV) do Banco Central,
// 100% no navegador do visitante: nenhuma chave é enviada para servidor.
// O desenho do QR usa a biblioteca qrcodejs carregada via CDN sob demanda.
// ---------------------------------------------------------------------------

const WHATSAPP_URL =
  "https://wa.me/5554991193146?text=Ol%C3%A1%2C%20gerei%20um%20QR%20Code%20Pix%20no%20site%20e%20quero%20conhecer%20o%20EmitaGo.";

const PAGE_URL = "https://www.emitago.com.br/ferramentas/gerador-qr-code-pix";
const PAGE_TITLE = "Gerador de QR Code Pix grátis: Pix copia e cola | EmitaGo";
const PAGE_DESCRIPTION =
  "Gere QR Code Pix grátis com valor fixo ou aberto e o código Pix copia e cola para imprimir no balcão, mandar no WhatsApp ou colocar no orçamento. Sem cadastro.";

const FAQ = [
  {
    question: "O que é o Pix copia e cola?",
    answer:
      "É o mesmo conteúdo do QR Code em formato de texto: um código longo que o cliente cola no aplicativo do banco para pagar, sem precisar apontar a câmera. Serve para mandar no WhatsApp, no e-mail ou junto do orçamento. Aqui você gera os dois de uma vez: o QR para imprimir e o copia e cola para enviar.",
  },
  {
    question: "Qual a diferença entre Pix estático e Pix dinâmico?",
    answer:
      "O estático, que esta ferramenta gera, é um código fixo da sua chave, com ou sem valor definido — ideal para balcão, feira e prestação de serviço. O dinâmico é gerado pelo banco ou pelo sistema de cobrança a cada venda, com vencimento e confirmação automática do pagamento. Para volume alto de vendas, o dinâmico facilita a conferência.",
  },
  {
    question: "Preciso de conta ou cadastro para gerar o QR Code?",
    answer:
      "Não. Você só precisa de uma chave Pix ativa no seu banco (CPF, CNPJ, e-mail, telefone ou chave aleatória). O código é montado no seu navegador e nenhum dado é enviado para o EmitaGo.",
  },
  {
    question: "Posso gerar com valor fixo ou deixar o cliente digitar?",
    answer:
      "Os dois. Se preencher o valor, o cliente só confirma o pagamento. Se deixar em branco, quem paga digita o valor no aplicativo — bom para balcão e gorjeta. Para serviço com preço fechado, o valor fixo evita pagamento errado.",
  },
  {
    question: "É seguro divulgar minha chave Pix no QR Code?",
    answer:
      "Sim, a chave Pix foi feita para ser compartilhada: com ela a pessoa só consegue te enviar dinheiro, não tirar. Se preferir não expor CPF ou telefone, use a chave aleatória do seu banco, que não revela nenhum dado pessoal.",
  },
  {
    question: "O QR Code confirma o pagamento automaticamente?",
    answer:
      "Não. O Pix estático não avisa quando o pagamento cai — confira no extrato do banco antes de entregar o produto ou liberar o serviço. E lembre: receber por Pix não dispensa a nota fiscal. No EmitaGo você emite a NFC-e ou a NFS-e da venda por R$ 60 por CNPJ/mês, sem fidelidade.",
  },
];

export const Route = createFileRoute("/ferramentas/gerador-qr-code-pix")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESCRIPTION },
      {
        name: "robots",
        content: "index, follow, max-image-preview:large, max-snippet:-1",
      },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:site_name", content: "EmitaGo" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: PAGE_URL },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESCRIPTION },
      {
        property: "og:image",
        content: "https://www.emitago.com.br/images/ferramentas/gerador-qr-code-pix.webp",
      },
      { property: "og:image:alt", content: "Celular com QR Code no balcão de uma pequena loja" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: PAGE_DESCRIPTION },
      {
        name: "twitter:image",
        content: "https://www.emitago.com.br/images/ferramentas/gerador-qr-code-pix.webp",
      },
      {
        name: "twitter:image:alt",
        content: "Celular com QR Code no balcão de uma pequena loja",
      },
    ],
    links: [
      { rel: "canonical", href: PAGE_URL },
      { rel: "alternate", hrefLang: "pt-BR", href: PAGE_URL },
      { rel: "alternate", hrefLang: "x-default", href: PAGE_URL },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebPage",
              "@id": `${PAGE_URL}#webpage`,
              url: PAGE_URL,
              name: PAGE_TITLE,
              description: PAGE_DESCRIPTION,
              inLanguage: "pt-BR",
              isPartOf: { "@id": "https://www.emitago.com.br/#website" },
              about: {
                "@type": "Thing",
                name: "Gerador gratuito de QR Code Pix estático e código Pix copia e cola",
              },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Início", item: "https://www.emitago.com.br/" },
                { "@type": "ListItem", position: 2, name: "Gerador de QR Code Pix", item: PAGE_URL },
              ],
            },
            {
              "@type": "FAQPage",
              mainEntity: FAQ.map((item) => ({
                "@type": "Question",
                name: item.question,
                acceptedAnswer: { "@type": "Answer", text: item.answer },
              })),
            },
          ],
        }),
      },
    ],
  }),
  component: GeradorQrPixPage,
});

function onlyDigits(value: string) {
  return value.replace(/\D/g, "");
}

function semAcento(value: string, max: number) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9 ]/g, "")
    .trim()
    .slice(0, max)
    .toUpperCase();
}

function campo(id: string, valor: string) {
  return `${id}${String(valor.length).padStart(2, "0")}${valor}`;
}

function crc16(payload: string) {
  let crc = 0xffff;
  for (let i = 0; i < payload.length; i++) {
    crc ^= payload.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) {
      crc = crc & 0x8000 ? (crc << 1) ^ 0x1021 : crc << 1;
      crc &= 0xffff;
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, "0");
}

type DadosPix = {
  chave: string;
  nome: string;
  cidade: string;
  valor: number | null;
  txid: string;
};

function montarPayload({ chave, nome, cidade, valor, txid }: DadosPix) {
  const conta = campo("00", "br.gov.bcb.pix") + campo("01", chave);
  let payload =
    campo("00", "01") +
    campo("26", conta) +
    campo("52", "0000") +
    campo("53", "986");
  if (valor !== null && valor > 0) {
    payload += campo("54", valor.toFixed(2));
  }
  payload +=
    campo("58", "BR") +
    campo("59", nome) +
    campo("60", cidade) +
    campo("62", campo("05", txid || "***"));
  payload += "6304";
  return payload + crc16(payload);
}

function validarChave(chaveBruta: string): { chave: string; tipo: string; erro: string } {
  const chave = chaveBruta.trim();
  if (!chave) return { chave: "", tipo: "", erro: "Informe sua chave Pix." };
  if (chave.includes("@")) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(chave)
      ? { chave: chave.toLowerCase(), tipo: "E-mail", erro: "" }
      : { chave: "", tipo: "", erro: "E-mail da chave Pix parece inválido. Confira e tente de novo." };
  }
  const digitos = onlyDigits(chave);
  if (digitos.length === 11 && !chave.startsWith("+")) {
    return { chave: digitos, tipo: "CPF", erro: "" };
  }
  if (digitos.length === 14) {
    return { chave: digitos, tipo: "CNPJ", erro: "" };
  }
  if (digitos.length === 13 && digitos.startsWith("55")) {
    return { chave: `+${digitos}`, tipo: "Telefone", erro: "" };
  }
  if (digitos.length === 11 || digitos.length === 10) {
    return { chave: `+55${digitos}`, tipo: "Telefone", erro: "" };
  }
  if (/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/.test(chave)) {
    return { chave: chave.toLowerCase(), tipo: "Chave aleatória", erro: "" };
  }
  return {
    chave: "",
    tipo: "",
    erro: "Não reconheci essa chave. Use CPF, CNPJ, e-mail, telefone com DDD ou a chave aleatória do seu banco.",
  };
}

function carregarScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const existente = document.querySelector(`script[src="${src}"]`);
    if (existente) {
      resolve();
      return;
    }
    const script = document.createElement("script");
    script.src = src;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(src));
    document.head.appendChild(script);
  });
}

function GeradorQrPixPage() {
  const [chave, setChave] = useState("");
  const [nome, setNome] = useState("");
  const [cidade, setCidade] = useState("");
  const [valor, setValor] = useState("");
  const [txid, setTxid] = useState("");
  const [payload, setPayload] = useState("");
  const [erro, setErro] = useState("");
  const [copiado, setCopiado] = useState(false);
  const [resumo, setResumo] = useState("");
  const qrRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!payload || !qrRef.current) return;
    let cancelado = false;
    qrRef.current.innerHTML = "";
    carregarScript("https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js")
      .then(() => {
        if (cancelado || !qrRef.current) return;
        const QRCode = (window as unknown as { QRCode: any }).QRCode;
        qrRef.current.innerHTML = "";
        new QRCode(qrRef.current, {
          text: payload,
          width: 260,
          height: 260,
          correctLevel: QRCode.CorrectLevel.M,
        });
      })
      .catch(() => {
        if (!cancelado) {
          setErro("Não foi possível desenhar o QR Code agora, mas o código copia e cola abaixo funciona normalmente.");
        }
      });
    return () => {
      cancelado = true;
    };
  }, [payload]);

  function gerar() {
    setErro("");
    setCopiado(false);
    const validacao = validarChave(chave);
    if (validacao.erro) {
      setErro(validacao.erro);
      setPayload("");
      return;
    }
    const nomeLimpo = semAcento(nome, 25);
    const cidadeLimpa = semAcento(cidade, 15);
    if (!nomeLimpo) {
      setErro("Informe o nome do recebedor (quem vai receber o Pix).");
      setPayload("");
      return;
    }
    if (!cidadeLimpa) {
      setErro("Informe a cidade do recebedor.");
      setPayload("");
      return;
    }
    const valorNumero = valor.trim()
      ? Number(valor.replace(/\./g, "").replace(",", "."))
      : null;
    if (valorNumero !== null && (Number.isNaN(valorNumero) || valorNumero <= 0)) {
      setErro("Valor inválido. Use por exemplo 49,90 — ou deixe em branco para o cliente digitar.");
      setPayload("");
      return;
    }
    const txidLimpo = txid.replace(/[^a-zA-Z0-9]/g, "").slice(0, 25);
    const codigo = montarPayload({
      chave: validacao.chave,
      nome: nomeLimpo,
      cidade: cidadeLimpa,
      valor: valorNumero,
      txid: txidLimpo,
    });
    setResumo(
      `${nomeLimpo} · ${cidadeLimpa} · chave ${validacao.tipo}` +
        (valorNumero ? ` · R$ ${valorNumero.toFixed(2).replace(".", ",")}` : " · valor aberto"),
    );
    setPayload(codigo);
  }

  function baixarPng() {
    const container = qrRef.current;
    if (!container) return;
    const canvas = container.querySelector("canvas");
    const img = container.querySelector("img");
    const url = canvas ? canvas.toDataURL("image/png") : img?.src;
    if (!url) return;
    const a = document.createElement("a");
    a.href = url;
    a.download = "qr-code-pix-emitago.png";
    a.click();
  }

  const inputClass =
    "w-full rounded-2xl border border-white/15 bg-white/5 px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-emerald-400/60 focus:outline-none";

  return (
    <main className="mx-auto w-full max-w-4xl px-4 pb-20 pt-28 sm:px-6">
      <style>{`
        @media print {
          body * { visibility: hidden !important; }
          .print-area, .print-area * { visibility: visible !important; }
          .print-area {
            position: absolute !important; top: 0; left: 0; width: 100%;
            background: #fff !important; border: none !important;
          }
          .print-area * { color: #111 !important; border-color: #ddd !important; }
          .no-print { display: none !important; }
        }
      `}</style>

      <div className="grid items-center gap-8 md:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
            Ferramenta gratuita
          </p>
          <h1 className="mt-3 text-3xl font-bold leading-tight text-foreground sm:text-4xl">
            Gerador de QR Code Pix grátis
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Crie o <strong className="text-foreground">QR Code Pix</strong> da sua loja ou do seu serviço em
            segundos, com valor fixo ou aberto, e o código{" "}
            <strong className="text-foreground">Pix copia e cola</strong> para mandar no WhatsApp. Sem
            cadastro, sem mensalidade — o código é gerado no seu navegador e nenhum dado sai daqui.
          </p>
        </div>
        <img
          src="/images/ferramentas/gerador-qr-code-pix.webp"
          alt="Celular com QR Code e maquininha no balcão de uma pequena loja"
          className="aspect-[4/3] w-full rounded-3xl object-cover"
          loading="eager"
        />
      </div>

      <form
        className="mt-10 rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8"
        onSubmit={(e) => {
          e.preventDefault();
          gerar();
        }}
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="text-sm font-medium text-foreground" htmlFor="pix-chave">
              Chave Pix
            </label>
            <input
              id="pix-chave"
              autoComplete="off"
              placeholder="CPF, CNPJ, e-mail, telefone com DDD ou chave aleatória"
              value={chave}
              onChange={(e) => setChave(e.target.value)}
              className={`mt-2 ${inputClass}`}
            />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground" htmlFor="pix-nome">
              Nome do recebedor
            </label>
            <input
              id="pix-nome"
              autoComplete="off"
              placeholder="Ex.: Padaria do Zé"
              maxLength={40}
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              className={`mt-2 ${inputClass}`}
            />
            <p className="mt-1.5 text-xs text-muted-foreground">Até 25 caracteres, sem acento no código.</p>
          </div>
          <div>
            <label className="text-sm font-medium text-foreground" htmlFor="pix-cidade">
              Cidade
            </label>
            <input
              id="pix-cidade"
              autoComplete="off"
              placeholder="Ex.: Porto Alegre"
              maxLength={30}
              value={cidade}
              onChange={(e) => setCidade(e.target.value)}
              className={`mt-2 ${inputClass}`}
            />
            <p className="mt-1.5 text-xs text-muted-foreground">Até 15 caracteres, sem acento no código.</p>
          </div>
          <div>
            <label className="text-sm font-medium text-foreground" htmlFor="pix-valor">
              Valor (opcional)
            </label>
            <input
              id="pix-valor"
              inputMode="decimal"
              autoComplete="off"
              placeholder="Ex.: 49,90 — em branco, o cliente digita"
              value={valor}
              onChange={(e) => setValor(e.target.value)}
              className={`mt-2 ${inputClass}`}
            />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground" htmlFor="pix-txid">
              Identificador (opcional)
            </label>
            <input
              id="pix-txid"
              autoComplete="off"
              placeholder="Ex.: pedido123"
              maxLength={25}
              value={txid}
              onChange={(e) => setTxid(e.target.value)}
              className={`mt-2 ${inputClass}`}
            />
            <p className="mt-1.5 text-xs text-muted-foreground">Aparece no extrato para identificar o pagamento.</p>
          </div>
        </div>

        <button
          type="submit"
          className="mt-6 inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-500 px-7 py-4 text-base font-semibold text-white transition hover:bg-emerald-400"
        >
          <QrCode className="w-5 h-5" />
          Gerar QR Code Pix
        </button>

        {erro ? (
          <p className="mt-5 flex items-start gap-2 rounded-2xl border border-amber-400/30 bg-amber-400/10 px-4 py-3 text-sm text-amber-200">
            <TriangleAlert className="mt-0.5 w-4 h-4 shrink-0" />
            {erro}
          </p>
        ) : null}
      </form>

      {payload ? (
        <section className="print-area mt-8 rounded-3xl border border-white/10 bg-white/[0.03] p-5 sm:p-7">
          <h2 className="text-xl font-bold text-foreground">Seu QR Code Pix está pronto</h2>
          <p className="mt-1 text-sm text-muted-foreground">{resumo}</p>

          <div className="mt-6 flex flex-col items-center gap-6 sm:flex-row sm:items-start">
            <div className="rounded-3xl bg-white p-4">
              <div ref={qrRef} className="flex h-[260px] w-[260px] items-center justify-center" />
            </div>
            <div className="w-full flex-1">
              <p className="text-xs font-semibold uppercase tracking-wide text-emerald-300">
                Pix copia e cola
              </p>
              <p className="mt-2 break-all rounded-2xl border border-white/10 bg-white/5 px-4 py-3 font-mono text-xs leading-relaxed text-foreground">
                {payload}
              </p>
              <div className="no-print mt-4 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(payload);
                      setCopiado(true);
                      setTimeout(() => setCopiado(false), 2000);
                    } catch {
                      setCopiado(false);
                    }
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-400"
                >
                  {copiado ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {copiado ? "Copiado" : "Copiar código"}
                </button>
                <button
                  type="button"
                  onClick={baixarPng}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-foreground transition hover:bg-white/5"
                >
                  <Download className="w-4 h-4" />
                  Baixar PNG
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-foreground transition hover:bg-white/5"
                >
                  <Printer className="w-4 h-4" />
                  Imprimir para o balcão
                </button>
              </div>
              <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
                <ShieldCheck className="mt-0.5 w-4 h-4 shrink-0 text-emerald-400" />
                Antes de divulgar, faça um teste de R$ 0,01 para outra conta e confira se o nome do
                recebedor aparece certo no aplicativo do banco. O Pix estático não confirma o
                pagamento sozinho: confira o extrato antes de entregar o produto.
              </p>
            </div>
          </div>

          <div className="no-print mt-6 flex flex-col gap-3 rounded-2xl bg-[#17152b] p-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm leading-relaxed text-white">
              <strong>Recebeu por Pix, emitiu a nota?</strong> NFC-e e NFS-e em segundos, direto do
              celular ou da maquininha, por <strong>R$ 60 por CNPJ/mês</strong>, sem fidelidade.
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-emerald-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-400"
            >
              <MessageCircle className="w-4 h-4" />
              Testar o EmitaGo
            </a>
          </div>
        </section>
      ) : null}

      <section className="mt-14 grid gap-4 sm:grid-cols-3">
        {[
          {
            icon: Store,
            titulo: "Para o balcão",
            texto:
              "Imprima o QR Code e deixe no caixa. O cliente aponta a câmera, confirma e paga — sem maquininha e sem taxa por venda.",
          },
          {
            icon: MessageCircle,
            titulo: "Para o WhatsApp",
            texto:
              "Mande o Pix copia e cola junto do orçamento ou do pedido. O cliente cola no banco e paga sem digitar chave nem valor.",
          },
          {
            icon: Wallet,
            titulo: "Valor fixo ou aberto",
            texto:
              "Preço fechado? Gere com valor para ninguém pagar errado. Atendimento no balcão? Deixe aberto e o cliente digita.",
          },
        ].map((item) => (
          <div key={item.titulo} className="rounded-3xl border border-white/10 bg-white/[0.03] p-5">
            <item.icon className="w-6 h-6 text-emerald-400" />
            <h2 className="mt-3 text-base font-semibold text-foreground">{item.titulo}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.texto}</p>
          </div>
        ))}
      </section>

      <section className="mt-14 rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
        <h2 className="text-2xl font-bold text-foreground">Como funciona o QR Code Pix estático</h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          O código segue o padrão BR Code do Banco Central: dentro dele vão a sua chave Pix, o nome e a
          cidade do recebedor, o valor (se você definir) e um código de conferência no final, o CRC, que
          impede adulteração. Qualquer aplicativo de banco lê esse padrão — por isso o mesmo QR funciona
          para todos os clientes.
        </p>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Como o código é fixo, ele não vence e pode ficar impresso no balcão por tempo indeterminado.
          Só gere um novo se trocar de chave ou de valor. E um cuidado importante: quem recebe por Pix
          continua obrigado a emitir nota fiscal da venda. Com o EmitaGo, a NFC-e sai na maquininha, no
          celular ou no computador, com suporte humano das 7h à meia-noite.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-bold text-foreground">Perguntas frequentes sobre QR Code Pix</h2>
        <div className="mt-5 space-y-3">
          {FAQ.map((item) => (
            <details key={item.question} className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4">
              <summary className="cursor-pointer text-sm font-semibold text-foreground">
                {item.question}
              </summary>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mt-14 rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
        <h2 className="flex items-center gap-2 text-xl font-bold text-foreground">
          <FileSearch className="w-5 h-5 text-emerald-400" />
          Outras ferramentas gratuitas do EmitaGo
        </h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            to="/ferramentas/consulta-cnpj"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-foreground transition hover:bg-white/5"
          >
            Consulta de CNPJ e inscrição estadual <ArrowUpRight className="w-4 h-4" />
          </Link>
          <Link
            to="/ferramentas/consulta-codigos"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-foreground transition hover:bg-white/5"
          >
            Consulta de códigos fiscais <ArrowUpRight className="w-4 h-4" />
          </Link>
          <Link
            to="/ferramentas/recibo-ordem-servico"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-foreground transition hover:bg-white/5"
          >
            Recibo e ordem de serviço <ArrowUpRight className="w-4 h-4" />
          </Link>
          <Link
            to="/planos"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-foreground transition hover:bg-white/5"
          >
            Planos do emissor <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
        <p className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Phone className="w-4 h-4" /> Suporte humano das 7h à meia-noite
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Mail className="w-4 h-4" /> contato@emitago.com.br
          </span>
        </p>
      </section>
    </main>
  );
}
