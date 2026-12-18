import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Clock, MessageCircle, Search, ShieldCheck, UserRound } from "lucide-react";
import { blogPosts, type BlogPost } from "@/lib/blog-posts";
import imgNfe from "@/assets/blog/nfe-guia.jpg";
import imgNfce from "@/assets/blog/nfce-varejo.jpg";
import imgCte from "@/assets/blog/cte-transporte.jpg";
import imgMdfe from "@/assets/blog/mdfe-frota.jpg";
import imgCert from "@/assets/blog/certificado-guia.jpg";
import imgNfse from "@/assets/docs/nfse.jpg";
import imgCiot from "@/assets/docs/ciot.jpg";
import imgMei from "@/assets/hero-person.webp";
import imgContador from "@/assets/hero-person-2.webp";
import imgLoja from "@/assets/emissao-onde-vende.webp";
import imgPdv from "@/assets/smart-pos.webp";

const blogCoverImage = "https://www.emitago.com.br/og-emita.png";
export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "EmitaGo Notícias Fiscais | MEI, NF-e, NFS-e, CT-e e Reforma" },
      { name: "description", content: "Portal de notícias fiscais para MEI, empresas, transportadores e contadores: NF-e, NFC-e, NFS-e, CT-e, MDF-e, CIOT, Reforma Tributária e comunidade de dúvidas." },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:locale", content: "pt_BR" }, { property: "og:site_name", content: "EmitaGo" },
      { property: "og:type", content: "website" }, { property: "og:url", content: "https://www.emitago.com.br/blog" },
      { property: "og:title", content: "EmitaGo Notícias Fiscais" },
      { property: "og:description", content: "Notícias, guias e dúvidas da comunidade sobre emissão fiscal." },
      { property: "og:image", content: blogCoverImage },
      { name: "twitter:card", content: "summary_large_image" }, { name: "twitter:title", content: "EmitaGo Notícias Fiscais" },
      { name: "twitter:description", content: "Notícias, guias e dúvidas da comunidade sobre emissão fiscal." },
      { name: "twitter:image", content: blogCoverImage },
    ],
    links: [{ rel: "canonical", href: "https://www.emitago.com.br/blog" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify({
      "@context": "https://schema.org", "@type": "CollectionPage", name: "EmitaGo Notícias Fiscais",
      url: "https://www.emitago.com.br/blog", inLanguage: "pt-BR",
      mainEntity: { "@type": "ItemList", itemListElement: blogPosts.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `https://www.emitago.com.br/blog/${p.slug}`, name: p.title })) },
    }) }],
  }),
  component: PortalPage,
});

const editorias = ["Últimas", "MEI", "NF-e", "NFS-e", "NFC-e", "CT-e", "MDF-e", "CIOT", "Reforma 2027", "Profissões", "Certificado A1", "Contadores"] as const;
type Editorial = typeof editorias[number];

function editorialOf(p: BlogPost): Editorial {
  const t = `${p.slug} ${p.title}`.toLowerCase();
  if (p.slug.endsWith("-precisa-emitir-nota-fiscal")) return "Profissões";
  if (/certificado|a1/.test(t)) return "Certificado A1";
  if (/ciot/.test(t)) return "CIOT";
  if (/mdfe|mdf-e/.test(t)) return "MDF-e";
  if (/cte|ct-e|contra-cte|transporte|frete/.test(t)) return "CT-e";
  if (/nfce|nfc-e|pdv|varejo/.test(t)) return "NFC-e";
  if (/nfse|nfs-e|servico|serviço/.test(t)) return "NFS-e";
  if (/mei|dasn|das-|teto/.test(t)) return "MEI";
  if (/ibs|cbs|reforma|simples/.test(t)) return "Reforma 2027";
  if (/contador|contabil/.test(t)) return "Contadores";
  return "NF-e";
}
function imageOf(p: BlogPost) {
  const e = editorialOf(p); const t = `${p.slug} ${p.title}`.toLowerCase();
  if (/psicolog|psiquiatr|terapeut|fonoaudiolog|nutricion|fisioterap|dentista|medico|veterinari|massoterap/.test(t)) return imgNfse;
  if (/cabeleireir|barbeir|manicure|esteticista|tatuador|personal|fotograf/.test(t)) return imgLoja;
  if (/eletricista|encanador|pedreiro|pintor|marceneiro|mecanico|borracheir|confeiteir|costureira|artesao/.test(t)) return imgMei;
  if (/advogad|contador|arquitet|engenheir|corretor|professor|designer|programador|social-media/.test(t)) return imgContador;
  return ({ "NF-e": imgNfe, "NFS-e": imgNfse, "NFC-e": /pdv|maquininha/.test(t) ? imgPdv : imgNfce,
    "CT-e": imgCte, "MDF-e": imgMdfe, "CIOT": imgCiot, "Certificado A1": imgCert,
    "MEI": imgMei, "Reforma 2027": imgContador, "Profissões": imgNfse, "Contadores": imgContador, "Últimas": imgNfe } as Record<Editorial, string>)[e];
}
const months: Record<string, number> = { Jan:0,Feb:1,Mar:2,Apr:3,May:4,Jun:5,Jul:6,Aug:7,Sep:8,Oct:9,Nov:10,Dec:11 };
const stamp = (p: BlogPost) => { const [d,m,y] = p.date.split(" "); return new Date(+y, months[m] ?? 0, +d).getTime(); };
const sorted = [...blogPosts].sort((a,b) => stamp(b)-stamp(a));

type Question = { id: string; name: string; city: string; editorial: string; title: string; body: string; createdAt: string; status: "published"|"pending"; answers: number };
const seed: Question[] = [
  { id:"seed-1", name:"Redação EmitaGo", city:"Comunidade", editorial:"NFS-e", title:"Psicólogo precisa emitir nota para todo atendimento?", body:"Veja o guia da profissão e conte como você emite hoje.", createdAt:"", status:"published", answers:0 },
  { id:"seed-2", name:"Redação EmitaGo", city:"Comunidade", editorial:"CT-e", title:"Rejeição 684 no MDF-e: onde entra o CIOT?", body:"Dúvida frequente de transportador e contador.", createdAt:"", status:"published", answers:0 },
];
const blocked = /(https?:\/\/|www\.|\b\d{2}\.?\d{3}\.?\d{3}\/?\d{4}-?\d{2}\b|\b\d{3}\.?\d{3}\.?\d{3}-?\d{2}\b|whatsapp|pix)/i;

function PortalPage() {
  const [editorial, setEditorial] = useState<Editorial>("Últimas");
  const [query, setQuery] = useState("");
  const visible = useMemo(() => sorted.filter(p =>
    (editorial === "Últimas" || editorialOf(p) === editorial) &&
    `${p.title} ${p.excerpt}`.toLowerCase().includes(query.toLowerCase())), [editorial, query]);
  const lead = visible[0] ?? sorted[0];
  const rest = visible.filter(p => p.slug !== lead.slug);
  const mostRead = sorted.slice(0,5);
  const professions = sorted.filter(p => editorialOf(p)==="Profissões").slice(0,8);

  return <div className="min-h-screen bg-white text-slate-950">
    <div className="bg-[#071b3a] text-white">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-5 sm:px-6">
        <Link to="/blog" className="shrink-0"><span className="block text-3xl font-black tracking-tight">Emita<span className="text-emerald-400">Go</span></span><span className="text-xs font-bold uppercase tracking-[.25em] text-slate-300">Notícias Fiscais</span></Link>
        <label className="ml-auto hidden w-full max-w-md items-center gap-2 rounded-full bg-white px-4 py-2.5 text-slate-700 md:flex"><Search className="h-5 w-5"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Buscar notícia, documento ou profissão" className="w-full bg-transparent text-sm outline-none"/></label>
        <a href="#comunidade" className="ml-auto shrink-0 rounded-full bg-emerald-500 px-4 py-2.5 text-sm font-black text-[#071b3a] md:ml-0">Entrar na comunidade</a>
      </div>
      <nav className="border-t border-white/15"><div className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 sm:px-6">
        {editorias.map(e=><button key={e} onClick={()=>setEditorial(e)} className={`whitespace-nowrap px-3 py-3 text-sm font-bold ${editorial===e?"bg-white text-[#071b3a]":"text-white hover:bg-white/10"}`}>{e}</button>)}
      </div></nav>
    </div>

    <main className="mx-auto max-w-7xl px-4 sm:px-6">
      <label className="mt-4 flex items-center gap-2 rounded-full border px-4 py-3 md:hidden"><Search className="h-5 w-5"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Buscar no portal" className="w-full outline-none"/></label>

      <section className="grid gap-8 border-b py-8 lg:grid-cols-[2fr_1fr]">
        <Link to="/blog/$slug" params={{slug:lead.slug}} className="group">
          <img src={imageOf(lead)} alt={lead.imageAlt ?? lead.title} className="aspect-[16/9] w-full object-cover" fetchPriority="high"/>
          <p className="mt-5 text-sm font-black uppercase tracking-widest text-emerald-700">{editorialOf(lead)}</p>
          <h1 className="mt-2 text-4xl font-black leading-[1.05] tracking-tight group-hover:text-[#0b3d91] md:text-6xl">{lead.title}</h1>
          <p className="mt-4 max-w-3xl text-lg text-slate-600">{lead.excerpt}</p>
          <Meta p={lead}/>
        </Link>
        <aside><h2 className="border-b-4 border-emerald-500 pb-2 text-2xl font-black">Mais lidas</h2>
          <ol>{mostRead.map((p,i)=><li key={p.slug} className="border-b py-4"><Link to="/blog/$slug" params={{slug:p.slug}} className="flex gap-4"><span className="text-4xl font-black text-slate-300">{i+1}</span><span><span className="text-xs font-black uppercase text-emerald-700">{editorialOf(p)}</span><span className="block font-bold leading-snug hover:text-[#0b3d91]">{p.title}</span></span></Link></li>)}</ol>
        </aside>
      </section>

      <Community/>

      <section className="py-10"><div className="flex items-end justify-between gap-4"><h2 className="text-3xl font-black">{editorial==="Últimas"?"Últimas notícias fiscais":editorial}</h2><span className="text-sm text-slate-500">{visible.length} matérias</span></div>
        {rest.length ? <div className="mt-6 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">{rest.slice(0,18).map(p=><Card key={p.slug} p={p}/>)}</div>
        : <p className="mt-6 rounded-xl bg-slate-100 p-6">Nenhuma matéria encontrada. Tente outra busca ou editoria.</p>}
      </section>

      <section className="border-y py-10"><div className="flex flex-wrap items-end justify-between gap-3"><div><p className="text-sm font-black uppercase tracking-widest text-emerald-700">Guia por profissão</p><h2 className="text-3xl font-black">Sua profissão precisa emitir nota?</h2></div><Link to="/blog/profissoes" className="font-bold text-[#0b3d91]">Ver todas as profissões <ArrowRight className="inline h-4 w-4"/></Link></div>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{professions.map(p=><Card key={p.slug} p={p} compact/>)}</div>
      </section>

      <section className="my-10 grid items-center gap-6 bg-[#071b3a] p-6 text-white md:grid-cols-[1fr_auto] md:p-10">
        <div><p className="font-black uppercase tracking-widest text-emerald-400">Emissor EmitaGo</p><h2 className="mt-2 text-3xl font-black">NF-e, NFC-e, NFS-e, CT-e, MDF-e e CIOT por R$ 60/CNPJ/mês</h2><p className="mt-2 text-slate-300">Sem fidelidade. Suporte humano das 07h às 00h.</p></div>
        <Link to="/planos" className="rounded-full bg-emerald-500 px-6 py-3 font-black text-[#071b3a]">Conhecer planos</Link>
      </section>
    </main>
  </div>;
}
function Meta({p}:{p:BlogPost}){return <p className="mt-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-wide text-slate-500"><span>{p.date}</span><span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5"/>{p.readMin} min</span></p>}
function Card({p,compact=false}:{p:BlogPost;compact?:boolean}){return <Link to="/blog/$slug" params={{slug:p.slug}} className="group block">
  <img src={imageOf(p)} alt={p.imageAlt ?? p.title} loading="lazy" className="aspect-[16/10] w-full object-cover"/>
  <p className="mt-3 text-xs font-black uppercase tracking-widest text-emerald-700">{editorialOf(p)}</p>
  <h3 className={`mt-1 font-black leading-tight group-hover:text-[#0b3d91] ${compact?"text-lg":"text-2xl"}`}>{p.title}</h3>
  {!compact&&<p className="mt-2 line-clamp-3 text-slate-600">{p.excerpt}</p>}<Meta p={p}/></Link>}

function Community(){
  const [questions,setQuestions]=useState<Question[]>(seed);
  const [user,setUser]=useState<{name:string;email:string;city:string}|null>(null);
  const [form,setForm]=useState({name:"",email:"",city:"",editorial:"NFS-e",title:"",body:""});
  const [msg,setMsg]=useState("");
  useEffect(()=>{try{const q=JSON.parse(localStorage.getItem("emitago-community-questions")||"[]");const u=JSON.parse(localStorage.getItem("emitago-community-user")||"null");if(Array.isArray(q))setQuestions([...q,...seed]);if(u)setUser(u)}catch{}},[]);
  const submit=(e:React.FormEvent)=>{e.preventDefault();
    const name=user?.name||form.name.trim(), email=user?.email||form.email.trim(), city=user?.city||form.city.trim();
    if(!name||!email.includes("@")||form.title.trim().length<12||form.body.trim().length<20){setMsg("Preencha nome, e-mail, título e detalhe a dúvida.");return}
    const pending=blocked.test(`${form.title} ${form.body}`);
    const q:Question={id:crypto.randomUUID(),name,city:city||"Brasil",editorial:form.editorial,title:form.title.trim(),body:form.body.trim(),createdAt:new Date().toISOString(),status:pending?"pending":"published",answers:0};
    const mine=questions.filter(x=>!x.id.startsWith("seed-")); const next=[q,...mine];
    localStorage.setItem("emitago-community-questions",JSON.stringify(next));
    localStorage.setItem("emitago-community-user",JSON.stringify({name,email,city}));
    setUser({name,email,city}); setQuestions([...next,...seed]);
    setForm({...form,title:"",body:""});
    setMsg(pending?"Dúvida enviada para moderação: removemos links e dados pessoais antes de publicar.":"Publicado! Sua dúvida já aparece aqui na página principal do portal.");
  };
  return <section id="comunidade" className="border-b py-10">
    <div className="flex flex-wrap items-end justify-between gap-3"><div><p className="text-sm font-black uppercase tracking-widest text-emerald-700">Comunidade</p><h2 className="text-3xl font-black">Contadores e empresas perguntam</h2><p className="mt-1 text-slate-600">Postou, aparece direto na página principal. Moderação automática segura link, documento e dado pessoal.</p></div>
    {user&&<p className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 font-bold text-emerald-800"><UserRound className="h-4 w-4"/> {user.name}</p>}</div>
    <div className="mt-6 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
      <div className="divide-y border-y">{questions.filter(q=>q.status==="published").slice(0,6).map(q=><article key={q.id} className="py-5">
        <p className="text-xs font-black uppercase tracking-widest text-emerald-700">{q.editorial} · {q.city}</p>
        <h3 className="mt-1 text-2xl font-black leading-tight">{q.title}</h3><p className="mt-2 text-slate-600">{q.body}</p>
        <p className="mt-3 flex items-center gap-2 text-sm font-semibold text-slate-500"><MessageCircle className="h-4 w-4"/> {q.answers} respostas · {q.name}</p></article>)}</div>
      <form onSubmit={submit} className="h-fit bg-slate-100 p-5">
        <h3 className="flex items-center gap-2 text-xl font-black"><ShieldCheck className="h-5 w-5 text-emerald-700"/> {user?"Nova dúvida":"Entrar e postar dúvida"}</h3>
        {!user&&<><input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Seu nome ou escritório" className="mt-4 w-full border bg-white px-3 py-2.5"/>
        <input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="Seu e-mail" className="mt-3 w-full border bg-white px-3 py-2.5"/>
        <input value={form.city} onChange={e=>setForm({...form,city:e.target.value})} placeholder="Cidade/UF" className="mt-3 w-full border bg-white px-3 py-2.5"/></>}
        <select value={form.editorial} onChange={e=>setForm({...form,editorial:e.target.value})} className="mt-3 w-full border bg-white px-3 py-2.5">{editorias.slice(1).map(e=><option key={e}>{e}</option>)}</select>
        <input required value={form.title} onChange={e=>setForm({...form,title:e.target.value})} placeholder="Qual é a dúvida?" className="mt-3 w-full border bg-white px-3 py-2.5"/>
        <textarea required value={form.body} onChange={e=>setForm({...form,body:e.target.value})} placeholder="Conte o caso, sem CNPJ, CPF, telefone ou dados de cliente." rows={4} className="mt-3 w-full border bg-white px-3 py-2.5"/>
        <button className="mt-4 w-full bg-[#071b3a] px-4 py-3 font-black text-white">Publicar na página principal</button>
        {msg&&<p className="mt-3 text-sm font-semibold text-emerald-800">{msg}</p>}
      </form>
    </div>
  </section>;
}
