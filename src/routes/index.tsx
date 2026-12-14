import { createFileRoute } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import {
  ArrowRight, BadgeCheck, CalendarCheck, CalendarX, Check, ChevronDown, CreditCard, FileText,
  Lock, Mic, MessageCircle, Moon, Receipt, ShieldCheck, Smartphone, Star,
  TrendingUp, Video, Wallet, Clock, Link2, Bell,
} from "lucide-react";
import logo from "@/assets/personcare_logo.png.asset.json";
import agenda from "@/assets/agenda_ilustracao.png.asset.json";
import telaConsultas from "@/assets/tela_consultas.png.asset.json";
import telaDois from "@/assets/tela_dois.png.asset.json";
import apps from "@/assets/apps_celular.png.asset.json";
import { useReveal } from "@/hooks/use-reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PersonCare — Transcrição da sessão e prontuário automático para psicólogos" },
      { name: "description", content: "Agenda, prontuário, financeiro e nota fiscal numa plataforma feita para psicólogo. Teste grátis por 7 dias, sem cartão." },
      { property: "og:title", content: "PersonCare — Seu sistema só agenda. A PersonCare escreve o prontuário." },
      { property: "og:description", content: "Agenda, prontuário, financeiro e nota fiscal numa plataforma feita para psicólogo." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const CTA_URL = "https://portal.personcare.com.br/registrar?t=svgafp&";
const PLATFORM_VIDEO_URL = "https://cnd-personcare.nyc3.cdn.digitaloceanspaces.com/VSL/VSL-GESTAO-PROFISSIONALISMO.mp4";

function CtaButton({ children = "Testar grátis", variant = "pink", className = "" }: { children?: ReactNode; variant?: "pink" | "white"; className?: string }) {
  const styles =
    variant === "pink"
      ? "bg-pink text-primary-foreground shadow-pink hover:bg-navy"
      : "bg-background text-pink hover:bg-navy hover:text-primary-foreground";
  return (
    <a href={CTA_URL} className={`group inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-base font-semibold transition-all duration-300 hover:-translate-y-1 ${styles} ${className}`}>
      {children}

    </a>
  );
}

function Puzzle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" fill="currentColor">
      <path d="M8 8h18a6 6 0 1 1 12 0h18v18a6 6 0 1 0 0 12v18H38a6 6 0 1 0-12 0H8V38a6 6 0 1 1 0-12z" />
    </svg>
  );
}

function SectionTag({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest ${light ? "bg-background/15 text-primary-foreground" : "bg-pink-soft text-pink"}`}>
      <Puzzle className="h-3.5 w-3.5" /> {children}
    </span>
  );
}

function Wave({ flip = false, className = "" }: { flip?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className={`block h-16 w-full md:h-24 ${flip ? "rotate-180" : ""} ${className}`} aria-hidden="true">
      <path fill="currentColor" d="M0,64 C240,120 480,0 720,48 C960,96 1200,16 1440,56 L1440,120 L0,120 Z" />
    </svg>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <a href="#topo"><img src={logo.url} alt="PersonCare" className="h-9 w-auto md:h-10" /></a>
        <nav className="hidden items-center gap-8 text-sm font-medium text-navy lg:flex">
          <a href="#solucao" className="hover:text-pink">Solução</a>
          <a href="#beneficios" className="hover:text-pink">Benefícios</a>
          <a href="#plataforma" className="hover:text-pink">Plataforma</a>
          <a href="#planos" className="hover:text-pink">Planos</a>
          <a href="#faq" className="hover:text-pink">FAQ</a>
        </nav>
        <a href={CTA_URL} className="rounded-full bg-pink px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-pink transition hover:bg-navy">Testar grátis</a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="topo" className="relative overflow-hidden bg-lavender pt-14 md:pt-20">
      <div className="pointer-events-none absolute -left-24 top-10 h-80 w-80 animate-blob bg-pink/15" />
      <div className="pointer-events-none absolute -right-20 top-40 h-96 w-96 animate-blob bg-navy/10" />
      <Puzzle className="pointer-events-none absolute left-[8%] top-[70%] h-10 w-10 animate-float text-pink/30" />
      <Puzzle className="pointer-events-none absolute right-[45%] top-16 h-7 w-7 animate-float text-navy/20 [animation-delay:1.5s]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-10 lg:grid-cols-2">
        <div>
          <p className="reveal text-sm font-semibold text-navy">Gestão do consultório de psicologia</p>
          <h1 className="reveal mt-6 text-4xl font-bold leading-[1.12] text-navy md:text-5xl xl:text-[3.4rem]">
            Seu sistema só agenda. <span className="text-gradient">A PersonCare transcreve a sessão e escreve o prontuário.</span>
          </h1>
          <p className="reveal mt-6 max-w-xl text-lg text-muted-foreground [transition-delay:120ms]">
            Agenda, prontuário, financeiro e nota fiscal numa plataforma feita para psicólogo. Você atende, e a PersonCare cuida do resto.
          </p>
          <div className="reveal mt-9 [transition-delay:220ms]">
            <CtaButton />
            <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5"><Check className="h-4 w-4 text-pink" />7 dias de acesso completo</span>•
              <span className="inline-flex items-center gap-1.5"><Check className="h-4 w-4 text-pink" />Sem cartão de crédito</span>•
              <span className="inline-flex items-center gap-1.5"><Check className="h-4 w-4 text-pink" />Transcrição a partir do plano Profissional</span>
            </p>
          </div>
        </div>
        <div className="reveal reveal-right relative">
          <div className="absolute inset-6 animate-blob bg-brand opacity-90" />
          <img src={agenda.url} alt="Ilustração de psicóloga organizando a agenda" fetchPriority="high" className="relative z-10 mx-auto w-full max-w-xl animate-float" />
          <div className="absolute -left-2 bottom-16 z-20 flex items-center gap-3 rounded-2xl bg-background p-3 pr-5 shadow-soft md:-left-8">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-pink text-primary-foreground animate-pulse-ring"><Mic className="h-5 w-5" /></span>
            <div><p className="text-xs text-muted-foreground">Gravando sessão</p>
              <div className="mt-1 flex h-5 items-center gap-0.5">{[0,1,2,3,4,5,6,7,8].map((i) => <span key={i} className="h-full w-1 animate-wave rounded-full bg-pink" style={{ animationDelay: `${i * 0.1}s` }} />)}</div></div>
          </div>
          <div className="absolute -right-2 top-10 z-20 flex items-center gap-3 rounded-2xl bg-background p-3 pr-5 shadow-soft md:right-0">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-primary-foreground"><FileText className="h-5 w-5 animate-wiggle" /></span>
            <div><p className="text-sm font-semibold text-navy">Prontuário pronto</p><p className="text-xs text-muted-foreground">Evolução registrada</p></div>
          </div>
        </div>
      </div>
      <Wave className="text-navy" />
    </section>
  );
}

function Highlight() {
  return (
    <section className="relative overflow-hidden bg-navy py-16 text-primary-foreground">
      <Puzzle className="pointer-events-none absolute -right-10 -top-10 h-56 w-56 text-background/5" />
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 md:grid-cols-[auto_1fr]">
        <div className="reveal reveal-zoom flex h-24 w-24 items-center justify-center rounded-3xl bg-pink shadow-pink animate-pulse-ring">
          <Mic className="h-11 w-11 animate-wiggle" />
        </div>
        <div className="reveal">
          <h2 className="text-3xl font-bold md:text-4xl">Você fala, a PersonCare escreve.</h2>
          <p className="mt-3 max-w-3xl text-lg text-primary-foreground/80">O áudio da sessão vira evolução no prontuário, sem digitar nada depois do expediente. <span className="font-semibold text-primary-foreground">(a partir do plano Profissional)</span></p>
        </div>
      </div>
    </section>
  );
}

const dores = [
  { icon: Moon, t: "Evolução escrita fora do expediente", d: "O atendimento acaba, mas a burocracia continua: evolução, anotações e documentos ficam para a noite." },
  { icon: Receipt, t: "Cobrança e recibo no improviso", d: "Cobrar paciente constrange, cada recibo é emitido um por um, e no fim do mês ninguém sabe ao certo quem pagou." },
  { icon: CalendarX, t: "Horário vago que não volta", d: "O paciente esquece ou desmarca em cima da hora. O horário fica vazio, e a sessão que você reservou não entra no caixa." },
  { icon: MessageCircle, t: "Consultório dentro do WhatsApp pessoal", d: "Mensagens de paciente misturadas com as da família e confirmação feita à mão. Você vira a secretária de si mesmo." },
];

function Dores() {
  return (
    <section className="relative bg-background py-24">
      <div className="mx-auto max-w-7xl px-5">
        <div className="mx-auto max-w-3xl text-center">
          <div className="reveal"><SectionTag>Sua rotina hoje</SectionTag></div>
          <h2 className="reveal mt-5 text-3xl font-bold leading-tight text-navy md:text-[2.6rem]">Sua rotina de psicólogo não deveria terminar depois do último paciente.</h2>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {dores.map((c, i) => (
            <article key={c.t} className="reveal icon-hover group relative overflow-hidden rounded-3xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-2 hover:border-pink/40 hover:shadow-soft" style={{ transitionDelay: `${i * 100}ms` }}>
              <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-pink-soft transition-transform duration-500 group-hover:scale-150" />
              <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-pink text-primary-foreground shadow-pink"><c.icon className="h-7 w-7" /></span>
              <h3 className="relative mt-6 text-lg font-semibold text-navy">{c.t}</h3>
              <p className="relative mt-3 text-sm leading-relaxed text-muted-foreground">{c.d}</p>
            </article>
          ))}
        </div>
        <div className="reveal mx-auto mt-14 max-w-4xl rounded-3xl bg-pink-soft px-8 py-7 text-center">
          <p className="text-lg font-medium text-navy md:text-xl">O problema não é você. <span className="font-bold text-pink">É um sistema que só marca horário e deixa todo o resto com você.</span></p>
        </div>
      </div>
    </section>
  );
}

const solucao = [
  { tag: "Durante e depois da sessão", t: "prontuário sem hora extra", d: "Atenda presencialmente ou por telepsicologia. A anamnese, as escalas e a evolução ficam registradas. A partir do plano Profissional, o áudio da sessão vira texto direto no prontuário.", img: telaConsultas.url, alt: "Tela de cadastro de consulta na PersonCare" },
  { tag: "No fim do mês", t: "financeiro que fecha", d: "Cobranças com lembrete automático, entradas, saídas e relatórios organizados, com NFS-e e recibo pelo Receita Saúde emitidos no próprio sistema.", img: "https://personcare.com.br/imgs/personCare_financeiro.png", alt: "Tela de registro de faturamento da PersonCare" },
  { tag: "Antes da sessão", t: "agenda que se confirma sozinha", d: "O paciente agenda pelo seu link, tudo sincroniza com o Google Agenda e o lembrete sai automático no WhatsApp, sem limite de mensagens.", img: telaDois.url, alt: "Tela de agenda e registro de consultas da PersonCare" },
];

function Solucao() {
  return (
    <section id="solucao" className="relative overflow-hidden bg-lavender">
      <Wave flip className="text-background" />
      <div className="mx-auto max-w-7xl px-5 py-16">
        <div className="mx-auto max-w-3xl text-center">
          <div className="reveal"><SectionTag>A solução</SectionTag></div>
          <h2 className="reveal mt-5 text-3xl font-bold text-navy md:text-[2.6rem]">Conheça o <span className="text-gradient">Consultório no Automático</span></h2>
          <p className="reveal mt-5 text-lg text-muted-foreground">Hoje sua rotina está espalhada em três lugares: planilha, agenda e WhatsApp. São três chances de algo se perder. Na PersonCare, tudo fica num lugar só.</p>
        </div>
        <div className="reveal reveal-zoom mx-auto mt-10 flex max-w-xl items-center justify-center gap-3 text-sm font-semibold text-navy">
          {["Planilha", "Agenda", "WhatsApp"].map((x) => <span key={x} className="rounded-full bg-background px-4 py-2 line-through decoration-pink decoration-2 shadow-soft">{x}</span>)}
          <ArrowRight className="h-5 w-5 text-pink animate-float" />
          <img src={logo.url} alt="PersonCare" className="h-7 rounded-full bg-background px-3 py-1 shadow-soft" />
        </div>
        <div className="mt-16 space-y-20">
          {solucao.map((s, i) => (
            <div key={s.t} className={`grid items-center gap-10 lg:grid-cols-2 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
              <div className={`reveal ${i % 2 ? "reveal-right" : "reveal-left"}`}>
                <p className="text-sm font-semibold uppercase tracking-widest text-pink">{s.tag}</p>
                <h3 className="mt-2 text-2xl font-bold text-navy md:text-3xl first-letter:uppercase">{s.t}</h3>
                <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{s.d}</p>
              </div>
              <div className={`reveal ${i % 2 ? "reveal-left" : "reveal-right"} relative`}>
                <div className="absolute -inset-4 rotate-2 rounded-[2rem] bg-brand opacity-20" />
                <img src={s.img} alt={s.alt} loading="lazy" className="relative w-full rounded-[1.5rem] bg-background object-contain shadow-soft" />
              </div>
            </div>
          ))}
        </div>
        <div className="reveal mt-16 text-center"><CtaButton /></div>
      </div>
      <Wave className="text-background" />
    </section>
  );
}

const beneficios = [
  { icon: Mic, t: "Evolução sem virar a noite", d: "o áudio da sessão vira texto no prontuário (a partir do plano Profissional)." },
  { icon: TrendingUp, t: "Financeiro em dia", d: "você sabe quem pagou, quanto entrou e quanto saiu, sem planilha." },
  { icon: Bell, t: "Menos faltas", d: "lembretes automáticos no WhatsApp reduzem esquecimentos." },
  { icon: ShieldCheck, t: "Dados protegidos", d: "criptografia, backup automático e práticas em conformidade com a LGPD." },
];

function Beneficios() {
  return (
    <section id="beneficios" className="bg-background py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-[1fr_1.1fr]">
        <div className="reveal reveal-left relative">
          <div className="mx-auto grid w-full max-w-xl grid-cols-2 gap-3 rounded-3xl border border-border bg-pink-soft p-3 sm:gap-4 sm:p-4">
            {[solucao[2], solucao[0], solucao[1]].map((screen, index) => (
              <img
                key={screen.img}
                src={screen.img}
                alt={screen.alt}
                loading="lazy"
                decoding="async"
                className={`aspect-video w-full rounded-xl bg-background object-contain shadow-soft ${index === 0 ? "col-span-2" : ""}`}
              />
            ))}
          </div>
        </div>
        <div>
          <div className="reveal"><SectionTag>Benefícios</SectionTag></div>
          <h2 className="reveal mt-5 text-3xl font-bold leading-tight text-navy md:text-[2.6rem]">Menos tarefa administrativa, mais tempo para a clínica.</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {beneficios.map((b, i) => (
              <div key={b.t} className="reveal icon-hover rounded-3xl bg-lavender p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-navy hover:text-primary-foreground group" style={{ transitionDelay: `${i * 90}ms` }}>
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-background text-pink shadow-soft"><b.icon className="h-6 w-6" /></span>
                <h3 className="mt-5 font-semibold text-navy group-hover:text-primary-foreground">{b.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground group-hover:text-primary-foreground/80">{b.d.charAt(0).toUpperCase() + b.d.slice(1)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const passos = [
  { icon: Mic, t: "O áudio da sessão virando evolução no prontuário." },
  { icon: Receipt, t: "O recibo e a NFS-e saindo no financeiro." },
  { icon: Link2, t: "O paciente agendando pelo link." },
  { icon: Smartphone, t: "O lembrete chegando no WhatsApp." },
];

// Depoimentos de exemplo: substituir pelos reais (nome, foto e relato).
const depoimentos = [
  { n: "Dra. Marina Albuquerque", r: "Psicóloga clínica · CRP 06/123456", t: "Eu escrevia evolução até meia-noite. Hoje gravo a sessão e o prontuário já está pronto quando o paciente sai." },
  { n: "Rafael Tavares", r: "Psicólogo · Telepsicologia", t: "As faltas caíram muito com o lembrete no WhatsApp. E finalmente sei quem pagou sem abrir planilha." },
  { n: "Dra. Camila Rezende", r: "Clínica com 4 psicólogas", t: "Recibo pelo Receita Saúde e NFS-e no mesmo lugar. A secretária resolve tudo sem me interromper." },
];

function Demonstracao() {
  return (
    <section id="plataforma" className="relative overflow-hidden bg-navy text-primary-foreground">
      <Wave flip className="text-background" />
      <Puzzle className="pointer-events-none absolute left-[-60px] top-1/3 h-64 w-64 text-background/5 animate-float" />
      <div className="relative mx-auto max-w-7xl px-5 py-16">
        <div className="mx-auto max-w-3xl text-center">
          <div className="reveal"><SectionTag light>Plataforma</SectionTag></div>
          <h2 className="reveal mt-5 text-3xl font-bold md:text-[2.6rem]">Veja a plataforma PersonCare em funcionamento.</h2>
          <p className="reveal mt-5 text-lg text-primary-foreground/75">Da sessão gravada ao recibo emitido, é assim que fica a rotina de um psicólogo na PersonCare.</p>
        </div>
        <div className="mt-14 grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div className="reveal reveal-zoom relative overflow-hidden rounded-[1.75rem] border-4 border-background/10 shadow-soft">
            <video
              controls
              playsInline
              preload="none"
              poster={telaConsultas.url}
              aria-label="Vídeo da plataforma PersonCare"
              className="aspect-video w-full bg-navy-deep object-contain"
            >
              <source src={PLATFORM_VIDEO_URL} type="video/mp4" />
              <a href={PLATFORM_VIDEO_URL}>Abrir vídeo da PersonCare</a>
            </video>
          </div>
          <ol className="space-y-4">
            {passos.map((p, i) => (
              <li key={p.t} className="reveal reveal-right icon-hover flex items-center gap-4 rounded-2xl bg-background/10 p-4 backdrop-blur-sm transition hover:bg-background/15" style={{ transitionDelay: `${i * 110}ms` }}>
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-pink"><p.icon className="h-6 w-6" /></span>
                <span className="min-w-0"><span className="block text-xs font-semibold text-pink-soft/80">Passo {i + 1}</span>{p.t}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="mt-20 grid gap-6 md:grid-cols-3">
          {depoimentos.map((d, i) => (
            <figure key={d.n} className="reveal rounded-3xl bg-background p-7 text-foreground shadow-soft transition hover:-translate-y-2" style={{ transitionDelay: `${i * 120}ms` }}>
              <div className="flex gap-1 text-pink">{[0,1,2,3,4].map((s) => <Star key={s} className="h-4 w-4 fill-current" />)}</div>
              <blockquote className="mt-4 text-muted-foreground">“{d.t}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand font-semibold text-primary-foreground">{d.n.replace("Dra. ", "").split(" ").map((w) => w[0]).join("").slice(0, 2)}</span>
                <span><span className="block font-semibold text-navy">{d.n}</span><span className="text-xs text-muted-foreground">{d.r}</span></span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="reveal mt-14 text-center"><CtaButton /></div>
      </div>
      <Wave className="text-pink-soft" />
    </section>
  );
}

function OutroSistema() {
  return (
    <section className="bg-pink-soft pb-24 pt-10">
      <div className="mx-auto max-w-6xl px-5">
        <div className="reveal reveal-zoom relative overflow-hidden rounded-[2rem] bg-brand p-10 text-primary-foreground shadow-pink md:p-14">
          <Puzzle className="pointer-events-none absolute -bottom-10 -right-10 h-60 w-60 text-background/10 animate-float" />
          <div className="relative grid items-center gap-10 md:grid-cols-[1.3fr_1fr]">
            <div>
              <h2 className="text-3xl font-bold md:text-4xl">Já usa outro sistema?</h2>
              <p className="mt-4 text-lg text-primary-foreground/90">Compare o que você paga hoje com o que recebe. Na PersonCare, transcrição, prontuário, financeiro e nota fiscal estão no mesmo lugar, a partir de <strong>R$ 49,90/mês</strong>.</p>
              <div className="mt-8"><CtaButton variant="white" /></div>
            </div>
            <img src={apps.url} alt="Aplicativos PersonCare" loading="lazy" className="w-full animate-float" />
          </div>
        </div>
      </div>
    </section>
  );
}

const inclusos = [
  { icon: CalendarCheck, t: "agenda online" }, { icon: MessageCircle, t: "lembretes ilimitados no WhatsApp" },
  { icon: FileText, t: "prontuário digital" }, { icon: Wallet, t: "financeiro" }, { icon: Receipt, t: "emissão de NFS-e" },
  { icon: Video, t: "telepsicologia" }, { icon: Smartphone, t: "apps para você e para o paciente" },
];

const planos = [
  { n: "Básico", p: "49,90", d: "1 profissional, sem transcrição.", destaque: false },
  { n: "Profissional", p: "69,90", d: "1 profissional + 1 secretária, com transcrição ilimitada.", destaque: true },
  { n: "Clínica 5 acessos", p: "119,90", d: "Com transcrição ilimitada.", destaque: false },
  { n: "Clínica 10 acessos", p: "349,90", d: "Com transcrição ilimitada.", destaque: false },
];

function Planos() {
  return (
    <section id="planos" className="relative overflow-hidden bg-background py-24">
      <div className="pointer-events-none absolute -right-32 top-20 h-96 w-96 animate-blob bg-lavender" />
      <div className="relative mx-auto max-w-7xl px-5">
        <div className="mx-auto max-w-3xl text-center">
          <div className="reveal"><SectionTag>Planos</SectionTag></div>
          <h2 className="reveal mt-5 text-3xl font-bold text-navy md:text-[2.6rem]">Comece hoje, sem risco nenhum.</h2>
          <p className="reveal mt-5 inline-flex items-start gap-3 rounded-2xl bg-pink-soft px-6 py-4 text-left text-navy">

            Se uma sessão sua custa mais de R$ 69,90, evitar uma única falta no mês já paga o plano.
          </p>
        </div>
        <div className="reveal mx-auto mt-10 max-w-5xl rounded-3xl bg-lavender p-6">
          <p className="text-center text-sm font-semibold text-navy">Em todos os planos:</p>
          <ul className="mt-4 flex flex-wrap justify-center gap-3">
            {inclusos.map((x) => <li key={x.t} className="icon-hover inline-flex items-center gap-2 rounded-full bg-background px-4 py-2 text-sm text-navy shadow-soft"><x.icon className="h-4 w-4 text-pink" />{x.t.charAt(0).toUpperCase() + x.t.slice(1)}</li>)}
          </ul>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {planos.map((p, i) => (
            <div key={p.n} className={`reveal relative flex flex-col rounded-3xl p-8 transition-all duration-300 hover:-translate-y-2 ${p.destaque ? "bg-navy text-primary-foreground shadow-soft lg:scale-105" : "border border-border bg-card hover:shadow-soft"}`} style={{ transitionDelay: `${i * 100}ms` }}>
              {p.destaque && <span className="absolute -top-4 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 whitespace-nowrap rounded-full bg-pink px-4 py-1.5 text-xs font-bold uppercase tracking-wider shadow-pink"><Star className="h-3.5 w-3.5 fill-current" />Mais escolhido</span>}
              <h3 className={`text-lg font-semibold ${p.destaque ? "" : "text-navy"}`}>{p.n}</h3>
              <p className="mt-5"><span className={`text-sm ${p.destaque ? "text-primary-foreground/70" : "text-muted-foreground"}`}>R$ </span><span className={`text-4xl font-bold ${p.destaque ? "" : "text-navy"}`}>{p.p}</span><span className={`text-sm ${p.destaque ? "text-primary-foreground/70" : "text-muted-foreground"}`}>/mês</span></p>
              <p className={`mt-4 flex-1 text-sm ${p.destaque ? "text-primary-foreground/80" : "text-muted-foreground"}`}>{p.d}</p>
              <a href={CTA_URL} className={`mt-8 rounded-full py-3 text-center text-sm font-semibold transition ${p.destaque ? "bg-pink shadow-pink hover:bg-background hover:text-pink" : "bg-pink-soft text-pink hover:bg-pink hover:text-primary-foreground"}`}>Testar grátis</a>
            </div>
          ))}
        </div>
        <p className="reveal mt-8 text-center font-semibold text-pink">No plano anual você economiza mais de 20%.</p>
        <div className="reveal mx-auto mt-12 max-w-3xl rounded-[2rem] bg-brand p-10 text-center text-primary-foreground shadow-pink">
          <BadgeCheck className="mx-auto h-12 w-12 animate-float" />
          <p className="mt-4 text-lg">7 dias com acesso completo, sem cartão de crédito. Se não for para você, cancele pelo painel, sem multa e sem contrato.</p>
          <div className="mt-8"><CtaButton variant="white">Começar meu teste grátis</CtaButton></div>
          <div className="mt-6 flex flex-wrap justify-center gap-5 text-xs text-primary-foreground/85">
            <span className="inline-flex items-center gap-1.5"><CreditCard className="h-4 w-4" />Cartão de crédito ou Pix</span>
            <span className="inline-flex items-center gap-1.5"><Lock className="h-4 w-4" />LGPD</span>
            <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4" />Cancele quando quiser</span>
          </div>
        </div>
      </div>
    </section>
  );
}

const faq = [
  ["Preciso cadastrar cartão para testar?", "Não. O teste de 7 dias é completo e sem cartão."],
  ["Posso cancelar quando quiser?", "Sim, direto pelo painel, sem multa e sem contrato."],
  ["Como funciona a transcrição?", "A partir do plano Profissional, você grava o áudio da sessão e ele vira texto direto no prontuário do paciente."],
  ["Consigo trazer meus pacientes do sistema que uso hoje?", "Sim. Você migra seus pacientes para a PersonCare e continua de onde parou."],
  ["Os dados dos meus pacientes ficam seguros?", "Sim. A PersonCare usa criptografia, backup automático e práticas em conformidade com a LGPD."],
  ["Funciona para atendimento online?", "Sim. A telepsicologia está inclusa em todos os planos."],
  ["Tenho secretária ou atendo em clínica. Serve para mim?", "Sim. O plano Profissional inclui 1 secretária, e os planos Clínica têm 5 ou 10 acessos."],
  ["Quais as formas de pagamento?", "Cartão de crédito ou Pix."],
] as const;

function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="bg-lavender">
      <Wave flip className="text-background" />
      <div className="mx-auto max-w-3xl px-5 pb-24 pt-10">
        <div className="text-center">
          <div className="reveal"><SectionTag>FAQ</SectionTag></div>
          <h2 className="reveal mt-5 text-3xl font-bold text-navy md:text-4xl">Perguntas frequentes</h2>
        </div>
        <div className="mt-12 space-y-4">
          {faq.map(([q, a], i) => (
            <div key={q} className="reveal overflow-hidden rounded-2xl bg-background shadow-soft" style={{ transitionDelay: `${i * 50}ms` }}>
              <button type="button" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i} className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-semibold text-navy">
                {q}
                <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all ${open === i ? "rotate-180 bg-pink text-primary-foreground" : "bg-pink-soft text-pink"}`}><ChevronDown className="h-4 w-4" /></span>
              </button>
              <div className={`grid transition-all duration-300 ${open === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                <p className="overflow-hidden px-6 text-muted-foreground"><span className="block pb-5">{a}</span></p>
              </div>
            </div>
          ))}
        </div>
        <div className="reveal mt-12 text-center"><CtaButton>Começar meu teste grátis</CtaButton></div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-navy-deep py-10 text-primary-foreground/70">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 text-sm md:flex-row">
        <span className="inline-flex items-center gap-2 font-bold text-primary-foreground"><Puzzle className="h-6 w-6 text-pink" />PERSON<span className="text-pink">CARE</span></span>
        <p>© {new Date().getFullYear()} PersonCare. Gestão para psicólogos.</p>
      </div>
    </footer>
  );
}

function Index() {
  useReveal();
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Header />
      <main>
        <Hero />
        <Highlight />
        <Dores />
        <Solucao />
        <Beneficios />
        <Demonstracao />
        <OutroSistema />
        <Planos />
        <Faq />
      </main>
      <Footer />
    </div>
  );
}
