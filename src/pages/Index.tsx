import SpectrumWaves from "../components/SpectrumWaves";
import Faq from "../components/Faq";
import { Cta, Display, Eyebrow, Section } from "../components/ui";
import { useReveal } from "../hooks/useReveal";
import { WHATSAPP_URL, artists, marqueeWords, models, pillars, stats, steps } from "../data/content";

const LOGO = "/assets/logo-spectrum-cyan.png";

export default function Index() {
  useReveal();

  return (
    <>
      <SpectrumWaves intensity={1} />

      <div className="relative z-[2] max-w-[100vw]">
        {/* Header */}
        <header className="fixed inset-x-0 top-0 z-[60] flex items-center justify-between gap-4 px-4 py-[18px] sm:px-8 lg:px-16">
          <div
            className="absolute inset-0 -z-10"
            style={{ background: "linear-gradient(180deg, rgba(5,5,6,.94) 0%, rgba(5,5,6,.72) 55%, rgba(5,5,6,0) 100%)" }}
          />
          <img src={LOGO} alt="Spectrum" className="block h-auto w-[clamp(112px,15vw,150px)]" />
          <a
            href={WHATSAPP_URL}
            className="inline-flex min-h-[44px] items-center gap-2.5 whitespace-nowrap rounded bg-cyan px-[22px] text-[12px] font-extrabold uppercase tracking-[.1em] text-ink transition-all duration-300 hover:-translate-y-px hover:shadow-[0_0_34px_rgba(34,223,255,.5)]"
          >
            Entrar no grupo
          </a>
        </header>

        {/* Hero */}
        <section className="relative grid min-h-[100svh] grid-rows-[1fr_auto] px-4 pb-[34px] pt-32 sm:px-8 lg:px-16">
          <div className="mx-auto grid w-full max-w-[1500px] content-center gap-[clamp(22px,3vw,34px)]">
            <div className="flex items-center gap-3.5 font-mono text-[11px] uppercase tracking-[.24em] text-ember">
              <span className="h-[7px] w-[7px] rounded-full bg-ember shadow-[0_0_12px_#FF7A2F]" />
              Série de lançamento · 150 unidades numeradas
            </div>

            <h1 className="m-0 text-[clamp(52px,13vw,210px)] font-black uppercase leading-[.82] tracking-[-.05em]">
              <span className="clip block">Uma nova</span>
              <span className="clip block text-cyan [text-shadow:0_0_60px_rgba(34,223,255,.45)]">onda está</span>
              <span className="clip block">chegando</span>
            </h1>

            <div className="grid items-end gap-[clamp(20px,3vw,48px)] border-t border-white/15 pt-[clamp(20px,3vw,30px)] md:grid-cols-2">
              <p className="rv m-0 max-w-[46ch] text-[clamp(16px,1.7vw,20px)] leading-[1.5] text-white/[.68] [text-wrap:pretty]">
                Domene Spectrum. O DNA sonoro de um mestre brasileiro, agora ao alcance de quem vive da música. Série
                limitada a 150 unidades — e a venda acontece só no grupo.
              </p>
              <div className="rv flex flex-wrap gap-3 md:justify-self-end">
                <Cta href={WHATSAPP_URL}>Garantir minha vaga</Cta>
                <Cta href="#linha" variant="ghost">Ver a linha</Cta>
              </div>
            </div>
          </div>

          <div className="mx-auto flex w-full max-w-[1500px] flex-wrap items-center justify-between gap-x-8 gap-y-2.5 pt-[26px] font-mono text-[10px] uppercase tracking-[.2em] text-white/[.42]">
            <span>Desenvolvido por Francisco Domene</span>
            <span>Fabricado no Brasil</span>
            <span className="text-ember">150 unidades no total</span>
          </div>
        </section>

        {/* Marquee */}
        <div className="relative overflow-hidden border-y border-white/[.12] bg-card/[.92] py-4">
          <div className="flex w-max animate-marq gap-[60px] font-mono text-[clamp(11px,1.4vw,14px)] uppercase tracking-[.24em] text-white/50">
            {[...marqueeWords, ...marqueeWords].map((word, i) => (
              <span key={i} className="inline-flex items-center gap-[60px] whitespace-nowrap">
                {word}
                <span className="text-ember">◆</span>
              </span>
            ))}
          </div>
        </div>

        {/* 01 Manifesto */}
        <section className="relative px-4 py-[clamp(90px,15vh,180px)] sm:px-8 lg:px-16">
          <div className="mx-auto grid max-w-[1500px] items-start gap-[clamp(40px,7vw,100px)] lg:grid-cols-2">
            <div className="grid content-start gap-5 lg:sticky lg:top-[120px]">
              <Eyebrow>01 / Manifesto</Eyebrow>
              <Display>
                Qualidade<br />nunca deveria<br />ser privilégio
              </Display>
            </div>
            <div className="grid gap-[30px]">
              <p className="rv m-0 text-[clamp(18px,2.1vw,26px)] font-medium leading-[1.42] text-white [text-wrap:pretty]">
                Existe uma barreira antiga no mercado de pratos: a ideia de que som profissional precisa custar caro.
              </p>
              <p className="rv m-0 text-[clamp(15px,1.6vw,18px)] leading-[1.66] text-white/[.62] [text-wrap:pretty]">
                A Spectrum nasceu para quebrar isso. Mesma essência, mesmo cuidado, mesmo DNA sonoro da Domene Cymbals —
                em um formato mais acessível graças a um novo modelo de comercialização.
              </p>
              <p className="rv m-0 text-[clamp(15px,1.6vw,18px)] leading-[1.66] text-white/[.62] [text-wrap:pretty]">
                Não é uma linha de entrada. É uma linha criada para democratizar o acesso a um grande instrumento —
                porque nada existe sozinho, e tudo começa com uma onda.
              </p>
            </div>
          </div>
        </section>

        {/* Pilares */}
        <section className="relative px-4 pb-[clamp(80px,12vh,140px)] pt-[clamp(50px,8vh,90px)] sm:px-8 lg:px-16">
          <div className="mx-auto grid max-w-[1500px] gap-[clamp(26px,4vw,44px)]">
            <div className="rv flex flex-wrap items-baseline justify-between gap-x-[26px] gap-y-3 border-b border-white/15 pb-[18px]">
              <span className="font-mono text-[11px] uppercase tracking-[.24em] text-white/50">
                Três pilares da Spectrum
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[.24em] text-cyan">Acesso · Som · Alcance</span>
            </div>
            <div className="grid gap-[clamp(20px,2.6vw,34px)] md:grid-cols-3">
              {pillars.map((p) => (
                <div
                  key={p.n}
                  className="rv relative grid content-start gap-4 border border-white/15 bg-card/[.94] px-[clamp(24px,2.8vw,38px)] py-[clamp(28px,3.4vw,46px)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_26px_70px_rgba(0,0,0,.55)]"
                  style={{ borderTop: `3px solid ${p.color}` }}
                >
                  <span className="font-mono text-[clamp(26px,3vw,38px)] font-bold leading-none text-white/[.14]">
                    {p.n}
                  </span>
                  <h3
                    className="m-0 text-[clamp(22px,2.8vw,34px)] font-black uppercase tracking-[-.035em]"
                    style={{ color: p.color }}
                  >
                    {p.title}
                  </h3>
                  <p className="m-0 text-[clamp(14px,1.5vw,17px)] leading-[1.62] text-white/[.62] [text-wrap:pretty]">
                    {p.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 02 Origem */}
        <section className="relative px-4 py-[clamp(80px,12vh,150px)] sm:px-8 lg:px-16">
          <div className="mx-auto grid max-w-[1500px] items-center gap-[clamp(32px,5vw,72px)] lg:grid-cols-2">
            <div className="rv relative aspect-[4/5] overflow-hidden border border-white/[.16] bg-[#0a0a0c]">
              <img
                src="/assets/francisco-domene.jpg"
                alt="Francisco Domene avaliando um prato"
                className="absolute inset-0 h-full w-full object-cover [filter:saturate(.9)_contrast(1.05)] [object-position:62%_38%]"
              />
              <span
                className="absolute inset-0"
                style={{ background: "linear-gradient(180deg, rgba(5,5,6,0) 40%, rgba(5,5,6,.75) 100%)" }}
              />
              <span className="absolute bottom-6 left-5 font-mono text-[10px] uppercase tracking-[.2em] text-white/75">
                Francisco Domene
              </span>
              <span className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-cyan to-ember" />
            </div>
            <div className="grid gap-[22px]">
              <Eyebrow tone="ember">02 / Origem</Eyebrow>
              <h2 className="rv m-0 text-[clamp(32px,5vw,72px)] font-black uppercase leading-[.94] tracking-[-.042em]">
                Feito pelas<br />mãos do mestre
              </h2>
              <p className="rv m-0 max-w-[50ch] text-[clamp(15px,1.6vw,18px)] leading-[1.66] text-white/[.64] [text-wrap:pretty]">
                Cada modelo da Spectrum foi desenvolvido por Francisco Domene, reunindo décadas de experiência, pesquisa
                e feedback de artistas. Inspirada em uma das séries mais vendidas da história, resgata a característica
                que todo baterista procura: versatilidade real.
              </p>
              <div className="rv flex flex-wrap gap-x-[26px] gap-y-2.5 font-mono text-[10px] uppercase tracking-[.18em] text-white/45">
                <span>Liga <span className="text-ember">a confirmar</span></span>
                <span>Projeto de Francisco Domene</span>
                <span>Made in Brazil</span>
              </div>
            </div>
          </div>
        </section>

        {/* 03 A linha */}
        <Section id="linha">
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5 border-b border-white/15 pb-[26px]">
            <div className="grid gap-4">
              <Eyebrow>03 / A linha</Eyebrow>
              <Display>Quatro peças.<br />Um espectro.</Display>
            </div>
            <p className="rv m-0 max-w-[34ch] text-[15px] leading-[1.6] text-white/[.56] [text-wrap:pretty]">
              Pensadas para acompanhar o baterista em qualquer momento da jornada. Tamanhos finais a confirmar.
            </p>
          </div>
          <div className="grid gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
            {models.map((m) => (
              <article
                key={m.n}
                className="rv grid border border-white/15 bg-card/[.92] transition-all duration-300 hover:-translate-y-1.5 hover:border-cyan/65 hover:shadow-[0_24px_60px_rgba(0,0,0,.5)]"
              >
                <div className="relative grid aspect-square place-items-center [background-image:repeating-linear-gradient(135deg,rgba(255,255,255,.05)_0_2px,transparent_2px_13px)]">
                  <span className="font-mono text-[10px] uppercase tracking-[.18em] text-white/45">
                    [ foto do prato ]
                  </span>
                  <span className="absolute left-3.5 top-3.5 font-mono text-[10px] tracking-[.18em] text-white/30">
                    {m.n}
                  </span>
                </div>
                <div className="grid gap-2 border-t border-white/15 p-[22px]">
                  <h3 className="m-0 text-[clamp(20px,2.2vw,26px)] font-black uppercase tracking-[-.03em]">{m.name}</h3>
                  <p className="m-0 text-[14px] leading-[1.55] text-white/[.58]">{m.desc}</p>
                  <span className="pt-1.5 font-mono text-[10px] uppercase tracking-[.18em] text-cyan">{m.size}</span>
                </div>
              </article>
            ))}
          </div>
          <div className="rv flex flex-wrap items-center justify-between gap-x-[30px] gap-y-[18px] border border-dashed border-white/25 bg-card/50 p-[clamp(22px,3vw,34px)]">
            <p className="m-0 max-w-[46ch] text-[clamp(16px,1.9vw,21px)] leading-[1.4] text-white/80 [text-wrap:pretty]">
              [ player de áudio ] Ouça cada modelo antes de decidir — um sample curto por peça, seco e com ambiente.
            </p>
            <span className="font-mono text-[10px] uppercase tracking-[.2em] text-ember">aguardando arquivos</span>
          </div>
        </Section>

        {/* 04 Série limitada */}
        <Section>
          <div className="grid max-w-[60ch] gap-[18px]">
            <Eyebrow tone="ember">04 / Série limitada</Eyebrow>
            <Display>150 peças<br />numeradas</Display>
            <p className="rv m-0 text-[clamp(15px,1.6vw,18px)] leading-[1.64] text-white/[.62] [text-wrap:pretty]">
              Serão produzidas apenas 150 unidades, cada uma identificada de 001 a 150. É isso: quando a última for
              entregue, a série se encerra.
            </p>
          </div>
          <div className="rv flex flex-wrap items-baseline gap-[clamp(16px,3vw,44px)] border-t border-white/15 pt-[clamp(22px,3vw,34px)]">
            <span className="text-[clamp(76px,16vw,220px)] font-black leading-[.82] tracking-[-.06em] text-ember [text-shadow:0_0_70px_rgba(255,122,47,.35)]">
              150
            </span>
            <div className="grid gap-2.5 font-mono text-[11px] uppercase tracking-[.2em] text-white/[.55]">
              <span className="text-white">unidades no mundo</span>
              <span>numeradas de 001 a 150</span>
              <span>sem reposição</span>
            </div>
          </div>
        </Section>

        {/* 05 Artistas */}
        <Section>
          <div className="grid max-w-[60ch] gap-4">
            <Eyebrow>05 / Artistas</Eyebrow>
            <Display>Quem já<br />está tocando</Display>
          </div>
          <div className="grid gap-[18px] md:grid-cols-3">
            {artists.map((a) => (
              <article
                key={a.name}
                className="rv grid border border-white/15 bg-card/[.92] transition-all duration-300 hover:-translate-y-1.5 hover:border-ember/60"
              >
                <div className="grid aspect-[3/4] place-items-center [background-image:repeating-linear-gradient(135deg,rgba(255,255,255,.05)_0_2px,transparent_2px_13px)]">
                  <span className="font-mono text-[10px] uppercase tracking-[.18em] text-white/45">[ foto ]</span>
                </div>
                <div className="grid gap-2.5 border-t border-white/15 p-[22px]">
                  <h3 className="m-0 text-[clamp(19px,2.1vw,24px)] font-black uppercase tracking-[-.03em]">{a.name}</h3>
                  <span className="font-mono text-[10px] uppercase tracking-[.18em] text-ember">{a.role}</span>
                  <p className="m-0 text-[14px] leading-[1.58] text-white/[.58]">{a.line}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="grid gap-[26px] border-t border-white/15 pt-[34px] md:grid-cols-3">
            {stats.map((s) => (
              <div key={s.value} className="rv grid gap-2">
                <span
                  className="text-[clamp(42px,6.4vw,82px)] font-black leading-[.9] tracking-[-.05em]"
                  style={{ color: s.color }}
                >
                  {s.value}
                </span>
                <p className="m-0 max-w-[34ch] text-[14px] leading-[1.58] text-white/[.58]">{s.label}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* 06 Como comprar */}
        <Section>
          <div className="grid max-w-[60ch] gap-4">
            <Eyebrow>06 / Como comprar</Eyebrow>
            <Display>A venda<br />é no grupo</Display>
          </div>
          <div className="grid gap-px border border-white/15 bg-white/15 md:grid-cols-3">
            {steps.map((s) => (
              <div
                key={s.n}
                className="rv grid content-start gap-3 bg-card/[.94] p-[clamp(24px,3vw,40px)]"
              >
                <span className="font-mono text-[clamp(28px,3.4vw,40px)] font-bold leading-none text-white/[.16]">
                  {s.n}
                </span>
                <h3 className="m-0 text-[clamp(18px,2vw,22px)] font-black uppercase tracking-[-.02em]">{s.title}</h3>
                <p className="m-0 text-[14px] leading-[1.6] text-white/[.58]">{s.body}</p>
              </div>
            ))}
          </div>
        </Section>

        <Faq />

        {/* CTA final */}
        <section className="relative px-4 py-[clamp(100px,18vh,210px)] text-center sm:px-8 lg:px-16">
          <div className="relative mx-auto grid max-w-[1000px] justify-items-center gap-7">
            <img src={LOGO} alt="Spectrum" className="block h-auto w-[clamp(210px,30vw,340px)]" />
            <h2 className="m-0 text-[clamp(40px,9vw,130px)] font-black uppercase leading-[.86] tracking-[-.05em]">
              Música<br />para todos
            </h2>
            <p className="m-0 max-w-[50ch] text-[clamp(15px,1.8vw,19px)] leading-[1.56] text-white/[.66] [text-wrap:pretty]">
              Toda jornada começa com um primeiro som. Entre no grupo e esteja entre os 150 primeiros a tocar uma
              Spectrum.
            </p>
            <Cta href={WHATSAPP_URL} variant="ember">Entrar no grupo do WhatsApp</Cta>
            <span className="font-mono text-[10px] uppercase tracking-[.2em] text-white/[.42]">
              Série de lançamento · apenas 150 unidades
            </span>
          </div>
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3.5 border-t border-white/[.12] px-4 pb-[118px] pt-10 font-mono text-[10px] uppercase tracking-[.18em] text-white/[.36] sm:px-8 lg:px-16">
          <span>© Domene Cymbals — Linha Spectrum 2026</span>
          <span>@domenecymbals</span>
        </footer>

        {/* Sticky mobile CTA */}
        <div className="fixed inset-x-0 bottom-0 z-[70] flex items-center justify-between gap-4 border-t border-white/15 bg-[rgba(6,6,8,.97)] px-4 pb-[calc(12px+env(safe-area-inset-bottom))] pt-3 sm:px-8 lg:px-16">
          <div className="grid min-w-0 gap-0.5">
            <span className="truncate text-[14px] font-extrabold tracking-[-.01em]">Domene Spectrum</span>
            <span className="font-mono text-[10px] uppercase tracking-[.16em] text-ember">Apenas 150 unidades</span>
          </div>
          <a
            href={WHATSAPP_URL}
            className="inline-flex min-h-[44px] flex-none items-center justify-center whitespace-nowrap rounded bg-cyan px-6 text-[12px] font-black uppercase tracking-[.08em] text-ink transition-colors hover:bg-white"
          >
            Entrar no grupo
          </a>
        </div>
      </div>
    </>
  );
}
