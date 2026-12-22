import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Check, Clock, KeyRound, MessageCircle, ShieldCheck } from "lucide-react";

// Página pós-compra (afiliados Hotmart/Cakto/Kiwify/Kirvano): entrega
// externa/manual. O comprador preenche os dados da empresa e o envio abre o
// WhatsApp da EmitaGo com a mensagem estruturada; a EmitaGo cadastra a
// empresa no emissor em até 1 dia útil. Nunca coletar senha nem arquivo de
// certificado aqui — certificado vai pelo canal seguro depois do contato.
export const Route = createFileRoute("/boas-vindas")({
  head: () => ({
    meta: [
      { title: "Compra confirmada — cadastre sua empresa | EmitaGo" },
      {
        name: "description",
        content:
          "Preencha os dados da sua empresa e a EmitaGo cadastra tudo no emissor em até 1 dia útil, com acesso entregue no WhatsApp e no e-mail.",
      },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Compra confirmada — cadastre sua empresa | EmitaGo" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.emitago.com.br/boas-vindas" },
    ],
    links: [{ rel: "canonical", href: "https://www.emitago.com.br/boas-vindas" }],
  }),
  component: BoasVindasPage,
});

const NOTAS = [
  "NF-e (produto)",
  "NFC-e (consumidor)",
  "NFS-e (serviço)",
  "CT-e (transporte)",
  "MDF-e (manifesto)",
  "CIOT",
];

// Cores EXPLICITAS de alto contraste: o tema global do site e escuro
// (--foreground quase branco), entao text-foreground sobre card branco
// ficava branco sobre branco no celular. Nao usar tokens do tema aqui.
const inputClass =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-500 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-600/30";
const labelClass = "block text-sm font-semibold text-slate-900";

function BoasVindasPage() {
  const [notas, setNotas] = useState<string[]>([]);
  const [erro, setErro] = useState("");

  function toggleNota(nota: string) {
    setNotas((atual) =>
      atual.includes(nota) ? atual.filter((n) => n !== nota) : [...atual, nota],
    );
  }

  function enviar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const dados = new FormData(event.currentTarget);
    const campo = (nome: string) => String(dados.get(nome) ?? "").trim();

    if (notas.length === 0) {
      setErro("Marque pelo menos um tipo de nota que sua empresa vai emitir.");
      return;
    }
    setErro("");

    const linhas = [
      "Olá, EmitaGo! Acabei de assinar e quero cadastrar minha empresa. 🎉",
      "",
      `Nome: ${campo("nome")}`,
      `WhatsApp: ${campo("whatsapp")}`,
      `E-mail da compra: ${campo("email")}`,
      `CNPJ: ${campo("cnpj")}`,
      `Razão social: ${campo("razaoSocial")}`,
      `Regime tributário: ${campo("regime")}`,
      `Notas que vou emitir: ${notas.join(", ")}`,
      `Certificado digital A1: ${campo("certificado")}`,
    ];
    if (campo("inscricaoEstadual")) linhas.push(`Inscrição estadual: ${campo("inscricaoEstadual")}`);
    if (campo("inscricaoMunicipal")) linhas.push(`Inscrição municipal: ${campo("inscricaoMunicipal")}`);
    linhas.push(`Cidade/UF: ${campo("cidadeUf")}`);
    if (campo("comoConheceu")) linhas.push(`Como conheci a EmitaGo: ${campo("comoConheceu")}`);

    const url = `https://wa.me/5554991193146?text=${encodeURIComponent(linhas.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-10 sm:py-14">
      <div className="rounded-3xl bg-[#0b1f3a] px-6 py-8 text-white sm:px-10">
        <p className="text-sm font-bold uppercase tracking-widest text-green-400">EmitaGo</p>
        <h1 className="mt-2 text-3xl font-extrabold leading-tight sm:text-4xl">
          Compra confirmada. Bora deixar sua empresa pronta pra emitir 🎉
        </h1>
        <p className="mt-3 text-base opacity-90 sm:text-lg">
          Falta só um passo: preencher os dados da sua empresa abaixo. A gente cadastra tudo no
          emissor, confere a tributação e te entrega o acesso pronto no WhatsApp e no e-mail em
          até <strong>1 dia útil</strong>.
        </p>
        <ul className="mt-5 space-y-2 text-sm sm:text-base">
          <li className="flex gap-2"><Check className="mt-0.5 h-5 w-5 shrink-0 text-green-400" /> Emissor de NF-e, NFC-e, NFS-e, CT-e e MDF-e</li>
          <li className="flex gap-2"><Check className="mt-0.5 h-5 w-5 shrink-0 text-green-400" /> R$ 60/CNPJ/mês, sem fidelidade, emissão ilimitada no mês pago</li>
          <li className="flex gap-2"><ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-green-400" /> Suporte humano das 7h à meia-noite — gente de verdade, sem robô</li>
          <li className="flex gap-2"><MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-green-400" /> Dúvida agora? WhatsApp +55 54 99119-3146</li>
        </ul>
      </div>

      <div className="mt-6 flex gap-3 rounded-2xl border border-slate-300 bg-white px-5 py-4 text-slate-700">
        <KeyRound className="mt-0.5 h-6 w-6 shrink-0 text-[#0b1f3a]" />
        <p className="text-sm text-slate-700 sm:text-base">
          Pra emitir, sua empresa precisa de certificado digital A1. Se já tem, a gente te passa o
          canal seguro pra enviar. Se não tem, fazemos o seu online por vídeo por{" "}
          <strong className="text-slate-900">R$ 129,90</strong> (vale 12 meses) — é só marcar no
          formulário.
        </p>
      </div>

      <form onSubmit={enviar} className="mt-6 space-y-5 rounded-3xl border border-slate-300 bg-white px-6 py-8 text-slate-900 sm:px-10">
        <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl">Dados da sua empresa</h2>

        <div>
          <label htmlFor="nome" className={labelClass}>Nome completo de quem vai usar o sistema *</label>
          <input id="nome" name="nome" required autoComplete="name" className={inputClass} placeholder="Seu nome" />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="whatsapp" className={labelClass}>WhatsApp (com DDD) *</label>
            <input id="whatsapp" name="whatsapp" required inputMode="tel" autoComplete="tel" className={inputClass} placeholder="(54) 99999-9999" />
          </div>
          <div>
            <label htmlFor="email" className={labelClass}>E-mail da compra *</label>
            <input id="email" name="email" type="email" required autoComplete="email" className={inputClass} placeholder="voce@empresa.com.br" />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="cnpj" className={labelClass}>CNPJ da empresa *</label>
            <input id="cnpj" name="cnpj" required inputMode="numeric" className={inputClass} placeholder="00.000.000/0001-00" />
          </div>
          <div>
            <label htmlFor="razaoSocial" className={labelClass}>Razão social *</label>
            <input id="razaoSocial" name="razaoSocial" required autoComplete="organization" className={inputClass} placeholder="Nome da empresa no CNPJ" />
          </div>
        </div>

        <div>
          <label htmlFor="regime" className={labelClass}>Regime tributário *</label>
          <select id="regime" name="regime" required defaultValue="" className={inputClass}>
            <option value="" disabled>Selecione</option>
            <option>MEI</option>
            <option>Simples Nacional</option>
            <option>Lucro Presumido</option>
            <option>Lucro Real</option>
            <option>Não sei</option>
          </select>
        </div>

        <fieldset>
          <legend className={labelClass}>Quais notas vai emitir? (marque todas) *</legend>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            {NOTAS.map((nota) => (
              <label key={nota} className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 has-[:checked]:border-green-600 has-[:checked]:bg-green-50">
                <input
                  type="checkbox"
                  checked={notas.includes(nota)}
                  onChange={() => toggleNota(nota)}
                  className="h-5 w-5 accent-green-600"
                />
                {nota}
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <label htmlFor="certificado" className={labelClass}>Já tem certificado digital A1? *</label>
          <select id="certificado" name="certificado" required defaultValue="" className={inputClass}>
            <option value="" disabled>Selecione</option>
            <option>Sim, já tenho</option>
            <option>Não, quero fazer o meu (R$ 129,90)</option>
            <option>Não sei</option>
          </select>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="inscricaoEstadual" className={labelClass}>Inscrição estadual (se tiver)</label>
            <input id="inscricaoEstadual" name="inscricaoEstadual" className={inputClass} />
          </div>
          <div>
            <label htmlFor="inscricaoMunicipal" className={labelClass}>Inscrição municipal (se tiver)</label>
            <input id="inscricaoMunicipal" name="inscricaoMunicipal" className={inputClass} />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="cidadeUf" className={labelClass}>Cidade/UF da empresa *</label>
            <input id="cidadeUf" name="cidadeUf" required className={inputClass} placeholder="Ex.: Passo Fundo/RS" />
          </div>
          <div>
            <label htmlFor="comoConheceu" className={labelClass}>Como conheceu a EmitaGo?</label>
            <input id="comoConheceu" name="comoConheceu" className={inputClass} placeholder="Indicação de quem?" />
          </div>
        </div>

        {erro && (
          <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
            {erro}
          </p>
        )}

        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-green-600 px-6 py-4 text-lg font-extrabold text-white transition hover:opacity-90"
        >
          <MessageCircle className="h-6 w-6" />
          Enviar dados pelo WhatsApp
        </button>
        <p className="flex items-start gap-2 text-sm text-slate-600">
          <Clock className="mt-0.5 h-4 w-4 shrink-0" />
          Ao enviar, abre o WhatsApp da EmitaGo com seus dados preenchidos — é só apertar enviar por
          lá. Concluímos o cadastro em até 1 dia útil e o acesso chega no seu WhatsApp e e-mail.
          Nunca pedimos sua senha nem o arquivo do certificado nesta página.
        </p>
      </form>

      <p className="mt-6 text-center text-sm text-slate-300">
        EmitaGo · emitago.com.br · Suporte humano 07h–00h
      </p>
    </main>
  );
}
