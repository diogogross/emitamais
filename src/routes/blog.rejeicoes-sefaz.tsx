import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, ShieldAlert } from "lucide-react";
import { PortalToolShell, toolHead, type FaqItem } from "@/components/portal-tool-shell";
import { REJEICOES, buscarRejeicoes } from "@/lib/portal-rejeicoes";

const PAGE_URL = "https://www.emitago.com.br/blog/rejeicoes-sefaz";
const PAGE_TITLE = "Rejeição SEFAZ: busque o código do erro da NF-e, CT-e e MDF-e | EmitaGo";
const PAGE_DESCRIPTION =
  "Nota rejeitada? Busque pelo código (204, 209, 217, 218, 539, 601, 684, 696, 778…) ou pelo texto do erro e veja o significado, a causa provável e o passo a passo para corrigir NF-e, NFC-e, NFS-e, CT-e e MDF-e.";

const FAQ: FaqItem[] = [
  {
    question: "Documento rejeitado precisa ser cancelado?",
    answer:
      "Não. Rejeição significa que o documento nunca foi autorizado, então não existe nada para cancelar — tentar cancelar gera a rejeição 217 (não consta na base da SEFAZ). O caminho é corrigir a causa e retransmitir. Cancelamento só existe para documento já autorizado, dentro do prazo.",
  },
  {
    question: "O que é a rejeição 204/539 de duplicidade?",
    answer:
      "Já existe documento autorizado com o mesmo número e série, mas com chave de acesso diferente. Acontece em reenvio após falha de conexão ou com dois sistemas emitindo na mesma série. Consulte o documento autorizado: se a operação é a mesma, use ele; se é nova, avance a numeração e retransmita.",
  },
  {
    question: "O que significa a rejeição 684 no MDF-e?",
    answer:
      "CIOT deverá ser informado. Desde 23/11/2026, pela NT MDF-e 2026.001, o manifesto rodoviário de operação que exige CIOT é rejeitado sem o grupo do CIOT. Gere o CIOT da operação (no EmitaGo, R$ 1,50 por emissão), informe no MDF-e e retransmita. A ordem que evita o erro: CT-e, depois CIOT, por último o MDF-e.",
  },
  {
    question: "Nota denegada (205, 301, 302) é a mesma coisa que rejeitada?",
    answer:
      "Não. Na denegação a SEFAZ registra a nota como denegada por irregularidade fiscal do emitente (301) ou do destinatário (302) e o número fica consumido. Na rejeição, nada é registrado e você corrige e retransmite. Denegação se resolve regularizando o cadastro fiscal, não retransmitindo.",
  },
  {
    question: "Meu código de rejeição não está na lista. E agora?",
    answer:
      "Leia a mensagem completa do retorno: ela costuma nomear o campo com problema (schema 215, total divergente 601–606, certificado 280–282). Corrija o campo indicado e retransmita uma vez; se o mesmo código voltar com tudo conferido, abra chamado no suporte do emissor com o XML e o retorno completo.",
  },
];

export const Route = createFileRoute("/blog/rejeicoes-sefaz")({
  head: () =>
    toolHead({
      url: PAGE_URL,
      title: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      breadcrumb: "Rejeições SEFAZ",
      faq: FAQ,
      about: ["Rejeição NF-e", "Rejeição NFC-e", "Rejeição NFS-e", "Rejeição CT-e", "Rejeição MDF-e", "Erro SEFAZ"],
    }),
  component: RejeicoesPage,
});

const DOCS = ["Todos", "NF-e", "NFC-e", "NFS-e", "CT-e", "MDF-e"] as const;

function RejeicoesPage() {
  const [consulta, setConsulta] = useState("");
  const [doc, setDoc] = useState<(typeof DOCS)[number]>("Todos");
  const resultados = useMemo(() => {
    const base = buscarRejeicoes(consulta);
    return doc === "Todos" ? base : base.filter((r) => r.docs.includes(doc));
  }, [consulta, doc]);

  return (
    <PortalToolShell
      active="/blog/rejeicoes-sefaz"
      eyebrow={<><ShieldAlert className="h-4 w-4" /> Busca de rejeição/erro SEFAZ</>}
      title="Nota rejeitada? Busque o código do erro"
      intro={`${REJEICOES.length} rejeições mais comuns de NF-e, NFC-e, NFS-e, CT-e e MDF-e com significado, causa provável e o passo a passo para destravar. Digite o código (ex.: 684) ou uma palavra do erro (ex.: duplicidade, certificado, NCM).`}
      faq={FAQ}
    >
      <section className="border-b py-10">
        <label className="block">
          <span className="text-sm font-black text-slate-700">Código ou texto do erro</span>
          <span className="relative mt-1 block">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <input
              value={consulta}
              onChange={(e) => setConsulta(e.target.value)}
              placeholder="Ex.: 204, duplicidade, certificado vencido, CIOT…"
              className="w-full border border-slate-300 py-3 pl-11 pr-3 text-lg font-bold outline-none focus:border-emerald-500"
            />
          </span>
        </label>
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filtrar por documento">
          {DOCS.map((d) => (
            <button
              key={d}
              onClick={() => setDoc(d)}
              className={`rounded-full px-4 py-2 text-sm font-black ${doc === d ? "bg-[#071b3a] text-white" : "border border-slate-300 hover:border-emerald-500"}`}
            >
              {d}
            </button>
          ))}
          <span className="ml-auto self-center text-sm font-semibold text-slate-500">
            {resultados.length} {resultados.length === 1 ? "rejeição encontrada" : "rejeições encontradas"}
          </span>
        </div>

        {resultados.length ? (
          <div className="mt-6 space-y-4">
            {resultados.map((r) => (
              <article key={`${r.codigo}-${r.titulo}`} className="border p-5">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="bg-red-700 px-3 py-1 text-lg font-black text-white">{r.codigo}</span>
                  <h2 className="text-xl font-black leading-tight">{r.titulo}</h2>
                  <span className="ml-auto flex gap-1">
                    {r.docs.map((d) => (
                      <span key={d} className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-black text-slate-600">{d}</span>
                    ))}
                  </span>
                </div>
                <p className="mt-3 text-slate-600"><strong className="text-slate-900">O que significa:</strong> {r.significado}</p>
                <p className="mt-2 text-slate-600"><strong className="text-slate-900">Causa provável:</strong> {r.causa}</p>
                <h3 className="mt-4 font-black">O que fazer, passo a passo</h3>
                <ol className="mt-2 list-decimal space-y-1 pl-5 text-slate-600">
                  {r.passos.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ol>
              </article>
            ))}
          </div>
        ) : (
          <p className="mt-6 rounded-lg bg-slate-100 p-5 font-semibold text-slate-600">
            Nenhuma rejeição encontrada para “{consulta}”. Tente só o número do código ou uma palavra da mensagem
            (ex.: “duplicidade”, “certificado”, “total”). A mensagem completa do retorno é a referência final.
          </p>
        )}

        <p className="mt-6 text-sm font-semibold text-slate-600">
          Antes de retransmitir, confira o cadastro do cliente na{" "}
          <Link to="/ferramentas/consulta-cnpj" className="font-bold text-[#0b3d91]">consulta de CNPJ e SINTEGRA</Link>, a chave na{" "}
          <Link to="/ferramentas/validador-chave-acesso" className="font-bold text-[#0b3d91]">validação de chave de acesso</Link> e o XML no{" "}
          <Link to="/ferramentas/leitor-xml-nfe" className="font-bold text-[#0b3d91]">leitor de XML</Link>.
        </p>
      </section>
    </PortalToolShell>
  );
}
