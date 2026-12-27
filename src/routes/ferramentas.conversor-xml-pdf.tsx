import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { ArrowDown, ArrowUp, FileCode2, FileImage, Files, MessageCircle, ShieldCheck, Trash2, Upload } from "lucide-react";

// MOCKUP PARA APROVAÇÃO (branch de teste, noindex, sem conversão real ainda).
// Estudo: BrazilFiscalReport (Python/LGPL, layout oficial DANFE/DACTE/DAMDFE/
// DANFSe/DANFCe, roda servidor ou Pyodide), sped-da (PHP, servidor),
// pdf-lib (MIT, navegador: juntar PDF e imagem->PDF sem upload).
const WHATSAPP_URL = "https://wa.me/5554991193146?text=Ol%C3%A1%2C%20vi%20o%20conversor%20XML%20para%20PDF%20e%20quero%20emitir%20com%20o%20EmitaGo.";
const DOCS = {
  "NF-e": { aux: "DANFE", numero: "000.000.123", emitente: "Empresa Exemplo LTDA", destinatario: "Cliente Exemplo ME", total: "R$ 1.250,00", itens: ["Produto exemplo A — 2 un — R$ 800,00", "Produto exemplo B — 1 un — R$ 450,00"] },
  "NFC-e": { aux: "DANFCe", numero: "000.000.456", emitente: "Loja Exemplo LTDA", destinatario: "Consumidor final", total: "R$ 89,90", itens: ["Item de varejo — 1 un — R$ 89,90"] },
  "NFS-e": { aux: "DANFSe", numero: "000000789", emitente: "Prestador Exemplo LTDA", destinatario: "Tomador Exemplo S.A.", total: "R$ 2.400,00", itens: ["Serviço de consultoria — R$ 2.400,00"] },
  "CT-e": { aux: "DACTE", numero: "000.000.321", emitente: "Transportadora Exemplo LTDA", destinatario: "Remetente → Destinatário", total: "R$ 3.800,00", itens: ["Frete Ijuí/RS → Cascavel/PR — trigo a granel"] },
  "MDF-e": { aux: "DAMDFE", numero: "000.000.654", emitente: "Transportadora Exemplo LTDA", destinatario: "Ijuí/RS → Cascavel/PR", total: "40 t", itens: ["CT-e vinculado 000.000.321", "Placa exemplo ABC1D23"] },
} as const;
type DocTipo = keyof typeof DOCS;
type Aba = "xml" | "imagem" | "juntar";

export const Route = createFileRoute("/ferramentas/conversor-xml-pdf")({
  head: () => ({ meta: [{ title: "Conversor XML para PDF grátis (mockup) | EmitaGo" }, { name: "robots", content: "noindex, nofollow" }] }),
  component: ConversorMockup,
});

function ConversorMockup() {
  const [aba, setAba] = useState<Aba>("xml");
  const [doc, setDoc] = useState<DocTipo>("NF-e");
  const layout = "oficial";
  const [arquivos, setArquivos] = useState<string[]>(["nota-exemplo.xml"]);
  const inputRef = useRef<HTMLInputElement>(null);
  const d = DOCS[doc];
  const mover = (i: number, dir: number) => setArquivos((a) => { const n = [...a]; const j = i + dir; if (j < 0 || j >= n.length) return a; [n[i], n[j]] = [n[j], n[i]]; return n; });
  return (
    <main className="mx-auto max-w-6xl px-4 py-10 text-slate-900">
      <p className="mb-3 inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">MOCKUP PARA APROVAÇÃO — ainda não converte de verdade</p>
      <h1 className="text-4xl font-black tracking-tight">XML virou PDF. Sem instalar nada.</h1>
      <p className="mt-3 max-w-2xl text-lg text-slate-600">Converta XML de NF-e, NFC-e, NFS-e, CT-e e MDF-e para PDF, imagem para PDF e junte vários PDFs — grátis, online e sem cadastro.</p>
      <p className="mt-2 flex items-center gap-2 font-semibold text-emerald-700"><ShieldCheck className="h-5 w-5" /> Proposta: arquivo processado no seu navegador, sem upload para servidor.</p>

      <div className="mt-8 flex flex-wrap gap-2" role="tablist">
        {([["xml", FileCode2, "XML → PDF"], ["imagem", FileImage, "Imagem → PDF"], ["juntar", Files, "Juntar PDFs"]] as const).map(([id, Icon, label]) => (
          <button key={id} onClick={() => setAba(id)} className={`flex items-center gap-2 rounded-full px-5 py-3 font-bold ${aba === id ? "bg-slate-900 text-white" : "bg-slate-100"}`}><Icon className="h-5 w-5" />{label}</button>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <section className="rounded-3xl border-2 border-dashed border-slate-300 p-6">
          <button onClick={() => inputRef.current?.click()} className="flex w-full flex-col items-center gap-2 rounded-2xl bg-slate-50 py-10 font-bold hover:bg-emerald-50">
            <Upload className="h-10 w-10 text-emerald-600" /> Arraste os arquivos ou clique para escolher
            <span className="text-sm font-normal text-slate-500">{aba === "xml" ? "XML de NF-e, NFC-e, NFS-e, CT-e ou MDF-e" : aba === "imagem" ? "JPG, PNG ou WEBP — várias de uma vez" : "Vários PDFs na ordem que você montar"}</span>
          </button>
          <input ref={inputRef} type="file" multiple className="hidden" onChange={(e) => setArquivos(Array.from(e.target.files ?? []).map((f) => f.name))} />
          <ul className="mt-4 space-y-2">
            {arquivos.map((nome, i) => (
              <li key={`${nome}-${i}`} className="flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2">
                <span className="flex-1 truncate font-medium">{nome}</span>
                <button aria-label="Subir" onClick={() => mover(i, -1)}><ArrowUp className="h-4 w-4" /></button>
                <button aria-label="Descer" onClick={() => mover(i, 1)}><ArrowDown className="h-4 w-4" /></button>
                <button aria-label="Remover" onClick={() => setArquivos(arquivos.filter((_, j) => j !== i))}><Trash2 className="h-4 w-4 text-red-600" /></button>
              </li>
            ))}
          </ul>
          {aba === "xml" && (
            <div className="mt-5">
              <p className="font-bold">Tipo de documento (prévia)</p>
              <div className="mt-2 flex flex-wrap gap-2">{(Object.keys(DOCS) as DocTipo[]).map((t) => <button key={t} onClick={() => setDoc(t)} className={`rounded-full px-4 py-2 font-bold ${doc === t ? "bg-emerald-600 text-white" : "bg-slate-100"}`}>{t}</button>)}</div>
              <p className="mt-4 rounded-xl bg-emerald-50 px-3 py-2 font-bold text-emerald-800">Layout oficial sempre: DANFE, DANFCe, DANFSe, DACTE e DAMDFE no modelo correto.</p>
            </div>
          )}
          <button className="mt-6 w-full rounded-full bg-emerald-600 py-4 text-lg font-black text-white">Converter e baixar PDF grátis</button>
          <p className="mt-2 text-center text-sm text-slate-500">No mockup o botão não converte — é só para aprovar a tela.</p>
        </section>

        <section aria-label="Prévia do PDF" className="rounded-3xl bg-slate-900 p-4">
          <div className="mx-auto max-w-md rounded-lg bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between border-b-4 border-slate-900 pb-3">
              <div><p className="text-2xl font-black">{layout === "oficial" ? d.aux : `Resumo ${doc}`}</p><p className="text-sm text-slate-500">{doc} nº {d.numero}</p></div>
              <span className="rounded bg-emerald-100 px-2 py-1 text-xs font-black text-emerald-800">AUTORIZADA</span>
            </div>
            <dl className="mt-4 space-y-3 text-sm">
              <div><dt className="font-bold text-slate-500">Emitente</dt><dd className="font-semibold">{d.emitente}</dd></div>
              <div><dt className="font-bold text-slate-500">Destinatário / rota</dt><dd className="font-semibold">{d.destinatario}</dd></div>
              <div><dt className="font-bold text-slate-500">Chave de acesso</dt><dd className="break-all font-mono text-xs">0000 0000 0000 0000 0000 0000 0000 0000 0000 0000 0000</dd></div>
            </dl>
            <ul className="mt-4 divide-y border-y text-sm">{d.itens.map((i) => <li key={i} className="py-2">{i}</li>)}</ul>
            <p className="mt-4 flex justify-between text-lg font-black"><span>Total</span><span>{d.total}</span></p>
            <div className="mt-5 h-12 bg-[repeating-linear-gradient(90deg,#111_0_3px,#fff_3px_6px,#111_6px_7px,#fff_7px_11px)]" aria-hidden />
            <p className="mt-2 text-center text-xs text-slate-500">Documento auxiliar — o XML é o documento fiscal válido.</p>
          </div>
        </section>
      </div>

      <section className="mt-10 rounded-3xl bg-emerald-50 p-6">
        <h2 className="text-2xl font-black">Emite nota todo mês?</h2>
        <p className="mt-2">EmitaGo: R$ 60/CNPJ/mês até 5 CNPJs, documentos ilimitados no mês pago, sem fidelidade. Contador: parceria white-label R$ 40/CNPJ acima de 5. CIOT separado, R$ 1,50 por emissão. Certificado A1 R$ 129,90.</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <a href={WHATSAPP_URL} className="flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3 font-black text-white"><MessageCircle className="h-5 w-5" /> Testar no WhatsApp</a>
          <Link to="/planos" className="rounded-full bg-white px-6 py-3 font-black">Ver planos</Link>
        </div>
      </section>
    </main>
  );
}
