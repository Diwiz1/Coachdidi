import Image from "next/image";
import Link from "next/link";
import { articleMeta, articles } from "@/lib/articles";
import { credentials, products, services, shows, stats, testimonials, trilogy, whatsappLink } from "@/lib/data";
import { partners } from "@/lib/programmes";
import { catalogue } from "@/lib/catalogue";
import { QuoteCarousel, ServicePanels } from "./home-interactive";
import { breatheEditions, breathePhotos, speakers2026 } from "@/lib/breathe";
import { AddToBasket, CredentialTicker, DeckShuffle, FlyerStack, HeroVisual, ProgrammeCoverflow, SpeakerSpotlight } from "./showcase";
import { tone } from "@/lib/tone";
import { Arrow, Button, CountUp, Fade, SectionHead } from "./ui";

const wrap = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-10";
const delay = (i: number) => ({ "--i": i }) as React.CSSProperties;

export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="nudge inline-flex items-center gap-2 font-medium">
      <span className="link-sweep">{children}</span> <Arrow />
    </Link>
  );
}

/* ───────── 1. Hero ───────── */
export function HomeHero() {
  return (
    <section className="tone-navy spotlight relative overflow-hidden pb-14 pt-32 lg:pb-16 lg:pt-40">
      <div className={`${wrap} grid items-center gap-20 lg:grid-cols-[1.15fr_1fr] lg:gap-24`}>
        <div>
          {/* Handwritten greeting with a little arrow towards her photo */}
          <p className="hand pop-in flex items-center gap-3 text-3xl text-gold [--delay:0ms] sm:text-4xl">
            Hello there, I&apos;m
            <svg data-reveal className="ink-draw hidden h-10 w-24 text-gold lg:block" viewBox="0 0 120 50" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden>
              <path d="M4 30 C 35 8, 75 8, 108 26" pathLength="1" />
              <path d="M96 14 L 109 27 L 92 33" pathLength="1" />
            </svg>
          </p>
          <h1 className="mt-2 text-[clamp(3.6rem,9vw,8rem)] leading-[0.9]">
            <span className="rise"><span style={{ "--d": 0 } as React.CSSProperties}>Coach Diddi<span className="text-gold">.</span></span></span>
          </h1>
          <p className="rise mt-4 font-heading text-[clamp(1.5rem,2.6vw,2.25rem)] italic leading-snug text-ink-soft">
            <span style={{ "--d": 2 } as React.CSSProperties}>
              Empowering minds. Transforming <span className="relative whitespace-nowrap text-gold">lives.
                <svg data-reveal className="ink-draw absolute -bottom-2 left-0 h-3 w-full text-gold" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden>
                  <path d="M2 8 C 60 2, 140 2, 198 7" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" pathLength="1" />
                </svg>
              </span>
            </span>
          </p>
          <p data-reveal style={delay(3)} className="mt-8 max-w-xl text-lg text-ink-soft">
            I&apos;m Maimuna Ummi Abdullahi, a self-development and mental health coach in Abuja. I help people and organisations take charge of their thoughts, emotions and everyday pressure, so they can lead with clarity and confidence.
          </p>
          <div id="hero-actions" data-reveal style={delay(5)} className="mt-10 flex flex-wrap items-center gap-6">
            <Button href="/book?type=discovery">Book a free 15-min call</Button>
            <TextLink href="/about">Read my story</TextLink>
          </div>
        </div>

        <HeroVisual />
      </div>

      {/* Slim strip: rotating credentials + compact numbers */}
      <div className={`${wrap} mt-24 lg:mt-28`}>
        <div data-reveal className="flex flex-col gap-5 rounded-full border border-white/10 bg-n950/30 px-5 py-3 backdrop-blur-sm max-md:rounded-[1.5rem] md:flex-row md:items-center md:justify-between md:gap-8 md:py-2.5 md:pl-3 md:pr-8">
          <CredentialTicker />
          <dl className="flex shrink-0 items-center gap-6 sm:gap-8">
            {[
              { v: stats.organisations.value, s: "+", l: "organisations" },
              { v: stats.speaking.value, s: "+", l: "talks" },
              { v: 5, s: "", l: "BREATHE summits" },
            ].map((x) => (
              <div key={x.l} className="flex items-baseline gap-2">
                <dt className="order-2 text-xs text-ink-soft">{x.l}</dt>
                <dd className="order-1 font-heading text-2xl text-gold"><CountUp to={x.v} suffix={x.s} /></dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

/* ───────── 2. Bento: impact at a glance ───────── */
export function ImpactBento() {
  const tile = "rounded-[2rem] p-7 lg:p-8 flex flex-col justify-between min-h-[13rem]";
  return (
    <section className="tone-navy pb-24 lg:pb-32">
      <div className={`${wrap} grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2`}>
        <Link
          href="/shop?c=Book"
          data-reveal
          className="group relative grid min-h-[24rem] overflow-hidden rounded-[2rem] bg-gradient-to-br from-n700 via-n800 to-n950 sm:col-span-2 lg:row-span-2 lg:grid-cols-[1fr_1.1fr]"
        >
          <div className="relative z-10 flex flex-col justify-between gap-8 p-7 lg:p-9">
            <p className="hand text-2xl text-gold">my new book</p>
            <div>
              <h3 className="text-3xl leading-tight text-white sm:text-4xl">Diary of a Broken Woman</h3>
              <p className="mt-3 max-w-xs text-white/70">A guide to healing and reclaiming strength after life&apos;s deepest wounds.</p>
              <span className="nudge mt-6 inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-medium text-n950 transition-colors group-hover:bg-white">
                Get the book <Arrow className="h-3.5 w-3.5" />
              </span>
            </div>
          </div>
          <div className="relative m-4 min-h-[16rem] overflow-hidden rounded-[1.5rem] bg-gold-soft lg:m-5">
            <Image
              src="/img/book.webp"
              alt="Cover of Diary of a Broken Woman by Coach Diddi"
              fill
              sizes="(min-width: 1024px) 22rem, 60vw"
              className="object-contain p-4 mix-blend-multiply transition-transform duration-700 group-hover:-rotate-2 group-hover:scale-105"
            />
          </div>
        </Link>

        <div data-reveal style={delay(1)} className={`${tile} bg-paper`}>
          <p className="text-sm text-ink-soft">Organisations trained</p>
          <p className="font-heading text-6xl">
            <CountUp to={stats.organisations.value} suffix={stats.organisations.suffix} />
          </p>
        </div>

        <div data-reveal style={delay(2)} className={`${tile} bg-white text-n900`}>
          <p className="text-sm text-n900/60">Speaking engagements</p>
          <p className="font-heading text-6xl">
            <CountUp to={stats.speaking.value} suffix={stats.speaking.suffix} />
          </p>
        </div>

        <div data-reveal style={delay(3)} className={`${tile} bg-gold text-n950`}>
          <p className="text-sm text-n950/70">Every week, free</p>
          <div>
            <p className="font-heading text-2xl leading-tight">Mind Matters on 105.5 FM &amp; Unhushed on Instagram Live</p>
          </div>
        </div>

        <Link href="/about" data-reveal style={delay(4)} className={`${tile} group bg-bone-2 transition-colors hover:bg-paper`}>
          <p className="text-sm text-ink-soft">Credentials</p>
          <div>
            <p className="font-heading text-2xl leading-tight">NLP Master Practitioner, Mental Health First Aider &amp; CMD Trainer</p>
            <span className="nudge mt-4 inline-flex items-center gap-2 text-sm font-medium">About Diddi <Arrow className="h-3.5 w-3.5" /></span>
          </div>
        </Link>
      </div>
    </section>
  );
}

/* ───────── 3. Services: expanding panels ───────── */
const serviceImages = ["/img/coaching-card.webp", "/img/hero-session.webp", "/img/portrait-blue.webp"];

export function ServicesGrid() {
  return (
    <section className="tone-navy border-t border-white/10 py-24 lg:py-36">
      <div className={wrap}>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHead label="How I can help" title={<>Three ways to <em>work with me</em></>} intro="Hover or tap a panel to see what each one involves." />
          <TextLink href="/services">All coaching &amp; training</TextLink>
        </div>
        <ServicePanels items={services} images={serviceImages} />
      </div>
    </section>
  );
}

/* ───────── 4. Mind Mastery Trilogy: sticky stacking cards ───────── */
const trilogyImages = ["/img/hero-session.webp", "/img/programmes/grow.webp", "/img/diddi-services.webp"];

/** `fadeFrom` adds a soft gradient in from the previous section's colour. */
export function Trilogy({ fadeFrom }: { fadeFrom?: string } = {}) {
  return (
    <>
    {fadeFrom && <Fade from={fadeFrom} to={tone.white} />}
    <section className={`tone-white pb-24 lg:pb-36 ${fadeFrom ? "pt-10" : "pt-24 lg:pt-36"}`}>
      <div className={`${wrap} grid gap-16 lg:grid-cols-[1fr_1.5fr]`}>
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHead label="Signature programme" title="The Mind Mastery Trilogy" intro="Three stages that take you from understanding your mind to living differently, for good." />
          <div data-reveal style={delay(3)} className="mt-10">
            <Button href="/book?type=group">Join the next intake</Button>
          </div>
        </div>
        <ol className="space-y-6">
          {trilogy.map((t, i) => (
            <li
              key={t.name}
              style={{ top: `${7 + i * 1.5}rem` }}
              className="sticky grid overflow-hidden rounded-[2rem] border border-ink/10 bg-n50 shadow-[0_-20px_40px_-30px_rgb(0_0_0/0.25)] sm:grid-cols-[1fr_1.1fr]"
            >
              <div className="relative aspect-[4/3] sm:aspect-auto">
                <Image src={trilogyImages[i]} alt="" fill sizes="(min-width: 640px) 22rem, 100vw" className="object-cover object-top" />
              </div>
              <div className="flex flex-col justify-between gap-10 p-8 lg:p-10">
                <span className="text-sm text-signal">Part {i + 1} of 3</span>
                <div>
                  <h3 className="text-4xl">{t.name}</h3>
                  <p className="mt-2">{t.line}</p>
                  <p className="mt-3 text-ink-soft">{t.body}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
    </>
  );
}

/* ───────── 5. Partners: infinite logo marquee ───────── */
export function Partners() {
  const row = [...partners, ...partners];
  return (
    <>
    <Fade from={tone.navy} to={tone.white} />
    <section className="tone-white overflow-hidden pb-24 pt-4 lg:pb-28">
      <p data-reveal className={`${wrap} eyebrow block text-ink-soft`}>Trusted by organisations across Nigeria</p>
      <div className="mt-10 [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]">
        <ul className="ticker items-center">
          {row.map((p, i) => (
            <li key={i} aria-hidden={i >= partners.length} className="grid h-20 w-48 shrink-0 place-items-center px-6">
              <Image src={p.logo} alt={i < partners.length ? p.name : ""} width={160} height={80} className="max-h-14 w-auto object-contain opacity-60 mix-blend-multiply grayscale transition duration-300 hover:opacity-100 hover:grayscale-0" />
            </li>
          ))}
        </ul>
      </div>
      <ul className="sr-only">
        {credentials.map((c) => <li key={c.short}>{c.long}</li>)}
      </ul>
    </section>
    </>
  );
}

/* ───────── 6. Testimonials carousel ───────── */
/** `fadeOut` adds the soft fade into navy after the section (off when more deep-navy content follows). */
export function Voices({ fadeOut = true }: { fadeOut?: boolean } = {}) {
  const list = testimonials.filter((t) => !t.draft);
  return (
    <>
    <Fade from={tone.white} to={tone.night} />
    <section className="tone-night py-24 lg:py-32">
      <div className={wrap}>
        <p data-reveal className="eyebrow text-sun">In their words</p>
        <div data-reveal className="mt-10">
          <QuoteCarousel items={list} />
        </div>
      </div>
    </section>
    {fadeOut && <Fade from={tone.night} to={tone.navy} />}
    </>
  );
}

/* ───────── 7. Programmes: auto-playing 3D carousel ───────── */
export function ProgrammesRow() {
  return (
    <section className="tone-navy overflow-hidden py-24 lg:py-32">
      <div className={wrap}>
        <div className="mx-auto max-w-3xl text-center">
          <p data-reveal className="eyebrow justify-center text-sun">Programmes</p>
          <h2 data-reveal="mask" className="mt-5 text-4xl sm:text-5xl lg:text-6xl">
            <span className="mask-line"><span>Programmes for every <em>room</em></span></span>
          </h2>
          <p data-reveal className="mx-auto mt-5 max-w-xl text-lg text-ink-soft">
            Workplace trainings, women&apos;s programmes, health-sector sessions and coaching journeys, each with workbooks and coaching cards.
          </p>
        </div>
        <div className="mt-12">
          <ProgrammeCoverflow />
        </div>
        <div className="mt-10 text-center">
          <TextLink href="/services#programmes">Browse all {catalogue.length} programmes</TextLink>
        </div>
      </div>
    </section>
  );
}

/* ───────── 8. On air ───────── */
const days = ["Sundays", "Mondays", "Tuesdays", "Wednesdays", "Thursdays", "Fridays", "Saturdays"];
const time = ([h, m]: [number, number]) => `${h % 12 || 12}${m ? `:${String(m).padStart(2, "0")}` : ""}${h >= 12 ? "pm" : "am"}`;

export function OnAirBlock() {
  const radio = shows.find((x) => x.id === "radio")!;
  const ig = shows.find((x) => x.id === "ig")!;
  return (
    <section className="tone-navy border-t border-white/10 pb-24 pt-20 lg:pb-32 lg:pt-28">
      <div className={wrap}>
        <SectionHead label="On air" title="Tune in every week" intro="Two free shows on mental health and emotional growth." />

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.35fr_1fr]">
          {/* Featured: latest Unhushed Conversations episode */}
          <article data-reveal className="group grid overflow-hidden rounded-[2rem] bg-paper sm:grid-cols-[1fr_1.1fr]">
            <div className="relative aspect-[986/1080] overflow-hidden bg-n950">
              <Image
                src="/img/unhushed-inferiority-complex.webp"
                alt="Unhushed Conversations flyer: Inferiority Complex and Women's Mental Health, Instagram Live, Wednesdays 7pm"
                fill
                sizes="(min-width: 1024px) 24rem, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-n950/70 px-3 py-1 text-xs text-white backdrop-blur">
                <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#e1306c] opacity-75" /><span className="relative inline-flex h-2 w-2 rounded-full bg-[#e1306c]" /></span>
                Latest episode
              </span>
            </div>
            <div className="flex flex-col p-7 lg:p-9">
              <p className="text-sm text-ink-soft">Unhushed Conversations · {ig.where}</p>
              <h3 className="mt-2 text-3xl leading-tight">Inferiority Complex and Women&apos;s Mental Health</h3>
              <p className="hand mt-2 text-2xl text-gold">Who made you feel less?</p>
              <ul className="mt-5 space-y-2 text-sm text-ink-soft">
                {["What an inferiority complex is", "How women develop it", "Its impact on mental health and relationships", "Practical ways to build self-worth and confidence"].map((t) => (
                  <li key={t} className="flex gap-2.5"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden />{t}</li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap items-center gap-4 pt-7">
                <Button href={ig.link ?? "https://www.instagram.com/coachdiddi/"} external>Join on Instagram</Button>
                <span className="text-sm text-ink-soft">{days[ig.day]}, {time(ig.start)} WAT</span>
              </div>
            </div>
          </article>

          {/* The weekly radio show (Unhushed is featured on the left) */}
          <ul className="grid gap-6">
            {[radio].map((s, i) => (
              <li key={s.id} data-reveal style={delay(i + 1)} className="lift flex h-full flex-col justify-between gap-8 rounded-[2rem] bg-paper p-8 lg:p-10">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-bone-2 px-3 py-1 text-sm">{s.where}</span>
                  <span className="text-sm text-ink-soft">{days[s.day]}, {time(s.start)}–{time(s.end)}</span>
                </div>
                <div>
                  <p className="font-heading text-6xl text-gold lg:text-7xl">105.5<span className="ml-2 text-3xl">FM</span></p>
                  {/* animated sound wave */}
                  <div className="mt-6 flex h-12 items-end gap-1.5" aria-hidden>
                    {Array.from({ length: 24 }).map((_, k) => (
                      <span key={k} className="eq-bar w-1.5 rounded-full bg-gold/70" style={{ animationDelay: `${(k * 137) % 900}ms`, height: `${30 + ((k * 53) % 70)}%` }} />
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-3xl">{s.title}</h3>
                  <p className="mt-2 text-ink-soft">{s.blurb}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ───────── The book: Diary of a Broken Woman ───────── */
const WARM = "#f6ead6";

export function BookSection() {
  return (
    <>
    <Fade from={tone.navy} to={WARM} />
    <section className="relative overflow-hidden pb-24 pt-6 text-n900 lg:pb-32" style={{ background: `linear-gradient(to bottom, ${WARM}, #fbf3e6)` }}>
      {/* soft warm glows */}
      <div aria-hidden className="pointer-events-none absolute -left-40 top-20 h-[30rem] w-[30rem] rounded-full bg-[#f3c98b]/40 blur-[120px]" />
      <div aria-hidden className="pointer-events-none absolute -right-32 bottom-0 h-[26rem] w-[26rem] rounded-full bg-[#e8a7a0]/25 blur-[120px]" />

      <div className={`${wrap} relative grid items-center gap-16 lg:grid-cols-[1fr_1.15fr] lg:gap-24`}>
        {/* The book */}
        <div data-reveal="scale" className="relative mx-auto w-full max-w-md">
          <div aria-hidden className="absolute inset-10 rounded-full bg-[#e9b95f]/40 blur-[70px]" />
          <div className="book-float relative aspect-square mix-blend-multiply">
            <Image src="/img/book.webp" alt="Cover of Diary of a Broken Woman by Coach Diddi" fill sizes="(min-width: 1024px) 28rem, 80vw" className="object-contain" />
          </div>
          <p className="hand absolute -top-2 right-0 rotate-[6deg] text-3xl text-[#a42a21]">out now!</p>
          <div className="absolute -bottom-4 left-2 rounded-2xl bg-white/90 px-4 py-3 shadow-[0_20px_40px_-20px_rgb(90_60_20/0.4)] backdrop-blur">
            <p className="text-xs text-n900/60">Paperback</p>
            <p className="font-heading text-2xl">₦15,000</p>
          </div>
        </div>

        {/* Her words */}
        <div>
          <p data-reveal className="eyebrow text-[#a42a21]">The book</p>
          <h2 data-reveal="mask" className="mt-5 text-5xl text-n900 sm:text-6xl">
            <span className="mask-line"><span>Diary of a <em className="!text-[#a42a21]">Broken Woman</em></span></span>
          </h2>
          <p data-reveal className="hand mt-4 text-3xl text-[#9a6f22]">for the silent warriors</p>
          <div data-reveal className="mt-6 space-y-4 text-lg leading-relaxed text-n900/75">
            <p>
              I wrote this book for the women who cry in silence, carry invisible wounds, and keep showing up even when everything inside them is falling apart. For the ones who need healing but haven&apos;t found their way to therapy, because therapy can feel distant, scary, or simply out of reach.
            </p>
            <p>
              Blending fiction with emotional truth, it tells stories that echo real pain, real trauma and the unshakable resilience of women across generations, woven with gentle healing tools you can use on your own terms.
            </p>
          </div>

          <ul className="mt-8 grid gap-3 sm:grid-cols-3">
            {[
              ["A mirror", "for the broken"],
              ["A compass", "for the lost"],
              ["An invitation", "to begin healing"],
            ].map(([a, b], i) => (
              <li key={a} data-reveal style={delay(i)} className="rounded-2xl border border-n900/10 bg-white/60 p-4 backdrop-blur-sm">
                <p className="font-heading text-xl">{a}</p>
                <p className="text-sm text-n900/60">{b}</p>
              </li>
            ))}
          </ul>

          <div data-reveal className="mt-6 flex flex-wrap items-center gap-2 text-sm text-n900/70">
            <span>Healing tools inside:</span>
            {["CBT", "NLP", "Mental Health First Aid", "Trauma recovery"].map((t) => (
              <span key={t} className="rounded-full bg-[#e9b95f]/30 px-3 py-1 text-n900">{t}</span>
            ))}
          </div>

          <div data-reveal className="mt-10 flex flex-wrap items-center gap-4">
            <AddToBasket id="diary" label="Get your copy" className="bg-n900 text-white hover:bg-[#a42a21]" />
            <a href={whatsappLink("Hello Coach Diddi, I'd like to order a copy of Diary of a Broken Woman.")} target="_blank" rel="noopener noreferrer" className="nudge inline-flex items-center gap-2 font-medium">
              <span className="link-sweep">Order on WhatsApp</span> <Arrow />
            </a>
          </div>
          <p data-reveal className="mt-6 text-sm text-n900/60">
            Want to go deeper? <Link href="/services#programmes" className="underline underline-offset-4 hover:text-[#a42a21]">The Healing Journey of a Broken Woman</Link> is a six-week online course built on the book.
          </p>
        </div>
      </div>
    </section>
    </>
  );
}

/* ───────── 9. Articles: sticky intro + hover-reveal list ───────── */
export function LatestArticles({ fadeFrom = tone.navy }: { fadeFrom?: string } = {}) {
  const list = articles.slice(0, 4);
  return (
    <>
    <Fade from={fadeFrom} to={tone.mist} />
    <section className="tone-mist pb-24 pt-10 lg:pb-36">
      <div className={`${wrap} grid gap-14 lg:grid-cols-[1fr_1.6fr] lg:gap-20`}>
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHead label="My Mind and Me" title={<>From the <em>journal</em></>} intro="Honest writing on mindset, self-acceptance and women's mental health." />
          <p data-reveal className="hand mt-6 rotate-[-2deg] text-3xl text-signal">fresh thinking, every month</p>
          <div data-reveal className="mt-8 flex flex-wrap items-center gap-6">
            <Button href="/articles">All articles</Button>
            <TextLink href="/newsletter">Get the newsletter</TextLink>
          </div>
        </div>

        <ol className="border-t border-ink/10 [&:hover>li:not(:hover)]:opacity-45 [&:hover>li:not(:hover)]:blur-[1px]">
          {list.map((a, i) => (
            <li key={a.slug} data-reveal style={delay(i)} className="border-b border-ink/10 transition-[opacity,filter] duration-500">
              <Link href={`/articles/${a.slug}`} className="group relative isolate grid grid-cols-[1fr_auto] items-center gap-6 overflow-hidden rounded-[1.5rem] px-4 py-8 sm:grid-cols-[3rem_1fr_auto] sm:px-6 lg:py-10">
                {/* Cover photo reveals behind the row on hover / focus */}
                <span aria-hidden className="absolute inset-0 -z-10 scale-110 opacity-0 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100">
                  <Image src={a.cover} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                  <span className="absolute inset-0 bg-gradient-to-r from-n950/90 via-n900/75 to-n900/40" />
                </span>
                <span className="hidden font-heading text-2xl text-signal transition-colors group-hover:text-gold sm:block">0{i + 1}</span>
                <span>
                  <span className="flex flex-wrap items-center gap-2 text-sm text-ink-soft transition-colors group-hover:text-white/70">
                    <span className="rounded-full border border-ink/15 px-2.5 py-0.5 transition-colors group-hover:border-white/30">{a.topic}</span>
                    {articleMeta(a)}
                  </span>
                  <span className="mt-3 block font-heading text-3xl leading-tight transition-colors group-hover:text-white sm:text-4xl">{a.title}</span>
                  <span className="mt-2 block max-h-0 max-w-lg overflow-hidden text-white/80 opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100">{a.pullQuote}</span>
                </span>
                <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl sm:hidden">
                  <Image src={a.cover} alt="" fill sizes="64px" className="object-cover" />
                </span>
                <span className="hidden h-14 w-14 place-items-center rounded-full border border-ink/15 transition-all duration-500 group-hover:rotate-[-45deg] group-hover:border-gold group-hover:bg-gold group-hover:text-n950 sm:grid">
                  <Arrow />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
    </>
  );
}

/* ───────── BREATHE teaser (home) ───────── */
export function BreatheTeaser() {
  return (
    <section className="tone-navy spotlight overflow-hidden pb-24 pt-10 lg:pb-32">
      <div className={`${wrap} grid items-center gap-16 lg:grid-cols-[1.1fr_1fr] lg:gap-20`}>
        <div>
          <p data-reveal className="eyebrow text-sun">Her landmark summit</p>
          <h2 data-reveal="mask" className="mt-5 text-4xl sm:text-5xl lg:text-6xl">
            <span className="mask-line"><span>BREATHE Emotional Wellness <em>Summit</em></span></span>
          </h2>
          <p data-reveal className="hand mt-4 text-3xl text-gold">every November since 2022</p>
          <p data-reveal className="mt-6 max-w-xl text-lg text-ink-soft">
            The summit Coach Diddi convenes each year brings leaders, doctors, public servants and diplomats into one room to talk honestly about emotional wellness at work and in life. The 2026 edition, <span className="text-ink">Workplace Psychology</span>, has just concluded at Transcorp Hilton, Abuja.
          </p>
          <dl data-reveal className="mt-8 grid max-w-md grid-cols-3 gap-6 border-y border-white/10 py-6">
            <div><dt className="text-sm text-ink-soft">Editions</dt><dd className="mt-1 font-heading text-3xl">5</dd></div>
            <div><dt className="text-sm text-ink-soft">Speakers in 2026</dt><dd className="mt-1 font-heading text-3xl">{speakers2026.length}</dd></div>
            <div><dt className="text-sm text-ink-soft">Latest</dt><dd className="mt-1 font-heading text-3xl">Nov &apos;26</dd></div>
          </dl>
          <div data-reveal className="mt-10">
            <Button href="/breathe">Read more about BREATHE</Button>
          </div>
        </div>
        <SpeakerSpotlight />
      </div>
    </section>
  );
}

/* ───────── BREATHE full story (on /breathe) ───────── */
export function BreatheSection() {
  return (
    <section className="tone-navy spotlight overflow-hidden pb-24 pt-10 lg:pb-32">
      <div className={wrap}>
        <div className="grid items-center gap-16 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
          <div className="order-2 lg:order-1">
            <FlyerStack />
          </div>
          <div className="order-1 lg:order-2">
            <p data-reveal className="eyebrow text-sun">BREATHE Emotional Wellness Summit</p>
            <p data-reveal className="hand mt-4 text-3xl text-gold">just concluded!</p>
            <h2 data-reveal="mask" className="mt-1 text-4xl sm:text-5xl lg:text-6xl">
              <span className="mask-line"><span>BREATHE 2026: <em>Workplace Psychology</em></span></span>
            </h2>
            <p data-reveal className="mt-4 font-heading text-xl italic text-ink-soft sm:text-2xl">People, Performance &amp; Well-being</p>
            <dl data-reveal className="mt-8 grid grid-cols-2 gap-6 border-y border-white/10 py-6 text-sm sm:grid-cols-3">
              <div><dt className="text-ink-soft">Date</dt><dd className="mt-1 text-base">Sat 7 Nov 2026</dd></div>
              <div><dt className="text-ink-soft">Venue</dt><dd className="mt-1 text-base">Transcorp Hilton, Abuja</dd></div>
              <div><dt className="text-ink-soft">Editions</dt><dd className="mt-1 text-base">5 since 2022</dd></div>
            </dl>
            <p data-reveal className="mt-6 max-w-xl text-ink-soft">
              Managers, HR leaders and senior executives spent a day on the psychology behind how people think, behave, connect and perform at work, and how to build healthier, more productive teams.
            </p>
          </div>
        </div>

        {/* Speakers */}
        <div className="mt-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h3 data-reveal className="text-3xl sm:text-4xl">The summit speakers</h3>
            <p data-reveal className="hand text-2xl text-gold">nine voices, one room</p>
          </div>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {speakers2026.map((sp, i) => (
              <li key={sp.img} data-reveal style={delay(i % 3)} className="lift group flex items-center gap-4 rounded-[1.5rem] bg-paper p-4 pr-5">
                <span className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full ring-2 ring-white/10 transition duration-500 group-hover:ring-gold">
                  <Image src={`/img/breathe-2026/${sp.img}.webp`} alt={sp.name} fill sizes="80px" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                </span>
                <span className="min-w-0">
                  {sp.tag && <span className="mb-1 inline-block rounded-full bg-gold px-2 py-0.5 text-[11px] font-medium text-n950">{sp.tag}</span>}
                  <span className="block font-heading text-lg leading-tight">{sp.name}</span>
                  <span className="mt-1 block text-sm leading-snug text-ink-soft">{sp.role}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Editions timeline */}
        <div className="mt-24">
          <h3 data-reveal className="text-3xl sm:text-4xl">Every November since 2022</h3>
          <ol className="relative mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            <span aria-hidden className="absolute left-0 right-0 top-[5.5rem] hidden h-px bg-gradient-to-r from-gold/0 via-gold/50 to-gold/0 lg:block" />
            {breatheEditions.map((e, i) => (
              <li key={e.year} data-reveal style={delay(i)} className="group relative">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.2rem] bg-n950 ring-1 ring-white/10 transition duration-500 group-hover:-translate-y-2 group-hover:ring-gold">
                  <Image src={e.img} alt={`BREATHE Summit ${e.year} flyer`} fill sizes="(min-width: 1024px) 14rem, 45vw" className="object-cover object-top transition-transform duration-700 group-hover:scale-105" />
                  {e.year === "2026" && <span className="absolute left-3 top-3 rounded-full bg-gold px-2.5 py-1 text-[11px] font-medium text-n950">Latest</span>}
                </div>
                <p className="mt-4 font-heading text-3xl text-gold">{e.year}</p>
                <p className="mt-1 text-sm leading-snug">{e.theme}</p>
                <p className="mt-1 text-xs text-ink-soft">{e.where}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Moving strip of BREATHE 2025 photos */}
      <div className="mt-24 [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]" aria-label="Photos from the BREATHE Summit 2025">
        <ul className="ticker gap-4 [animation-duration:60s] hover:[animation-play-state:paused]">
          {[...breathePhotos, ...breathePhotos].map((n, i) => (
            <li key={i} aria-hidden={i >= breathePhotos.length} className="relative h-56 w-80 shrink-0 overflow-hidden rounded-[1.4rem] sm:h-64 sm:w-96">
              <Image src={`/img/events/breathe-2025-${n}.webp`} alt={i < breathePhotos.length ? `BREATHE Summit 2025: ${n.replace("-", " ")}` : ""} fill sizes="24rem" className="object-cover" />
            </li>
          ))}
        </ul>
        <p className={`${wrap} mt-4 text-sm text-ink-soft`}>Moments from BREATHE 2025.</p>
      </div>
    </section>
  );
}

/* ───────── Coaching cards ───────── */
export function CoachingCards() {
  const decks = products;
  return (
    <>
    <Fade from={tone.navy} to={tone.mist} />
    <section className="tone-mist overflow-hidden pb-24 pt-6 lg:pb-32">
      <div className={`${wrap} grid items-center gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20`}>
        <div>
          <SectionHead
            label="Coaching cards"
            title={<>Coaching in your <em>pocket</em></>}
            intro="Beautiful card decks with prompts, reflections and exercises from Coach Diddi's sessions, for home, work and the classroom."
          />
          <p data-reveal className="hand mt-5 rotate-[-2deg] text-3xl text-signal">pick a card, start a conversation</p>
          <ul data-reveal className="mt-8 space-y-3">
            {[
              `${decks.filter((d) => d.category !== "Book").length} decks for adults, parents, teachers and children`,
              "Emotional intelligence, stress, leadership, anger, growth mindset and more",
              "₦15,000 per deck · order on WhatsApp, delivered to you",
            ].map((t) => (
              <li key={t} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-signal" aria-hidden />
                <span className="text-ink-soft">{t}</span>
              </li>
            ))}
          </ul>
          <div data-reveal className="mt-10 flex flex-wrap items-center gap-6">
            <Button href="/shop">Shop the collection</Button>
            <TextLink href="/shop?c=Children">Decks for children</TextLink>
          </div>
        </div>
        <DeckShuffle decks={decks} />
      </div>
    </section>
    <Fade from={tone.mist} to={tone.navy} />
    </>
  );
}

/* ───────── 10. Final call to action with photo collage ───────── */
export function FinalCta() {
  const pics = [
    { src: "/img/coaching-card.webp", rot: "-rotate-6", y: "translate-y-6" },
    { src: "/img/portrait-blue.webp", rot: "rotate-0", y: "" },
    { src: "/img/teacher-conf.webp", rot: "rotate-6", y: "translate-y-6" },
  ];
  return (
    <>
    <Fade from={tone.mist} to={tone.navy} />
    <section id="final-cta" className="tone-navy spotlight overflow-hidden pb-28 pt-12 text-center lg:pb-40">
      <div className="mx-auto max-w-3xl px-4">
        <div className="mb-14 flex justify-center" aria-hidden>
          {pics.map((p, i) => (
            <div key={p.src} data-reveal="scale" style={delay(i)} className={`-mx-3 ${p.y}`}>
              <div className={`relative h-32 w-24 overflow-hidden rounded-2xl border-4 border-white shadow-xl transition-transform duration-500 hover:rotate-0 hover:scale-105 sm:h-40 sm:w-32 ${p.rot}`}>
                <Image src={p.src} alt="" fill sizes="8rem" className="object-cover object-top" />
              </div>
            </div>
          ))}
        </div>
        <h2 data-reveal="mask" className="text-5xl sm:text-6xl lg:text-7xl">
          <span className="mask-line"><span>Ready to take charge of <span className="text-signal">your mind?</span></span></span>
        </h2>
        <p data-reveal style={delay(1)} className="mx-auto mt-6 max-w-lg text-lg text-ink-soft">
          Start with a free 15-minute call. No pressure, just a conversation about where you are and where you want to be.
        </p>
        <div data-reveal style={delay(2)} className="mt-10 flex flex-wrap items-center justify-center gap-6">
          <Button href="/book?type=discovery">Book a free call</Button>
          <TextLink href="/book?type=organisation">Plan a training</TextLink>
        </div>
      </div>
    </section>
    <Fade from={tone.navy} to={tone.night} />
    </>
  );
}

/* Real press coverage (found online, December 2026). */
const press = [
  { outlet: "ThisDay", title: "Maimuna Abdullahi admitted to the Forbes Coaches Council", note: "December 2023", href: "https://thisdaylive.com/index.php/2023/12/05/maimuna-abdullahi-get-admitted-to-the-forbes-council" },
  { outlet: "The Guardian Nigeria", title: "Abdullahi speaks at annual Police Women Conference", note: "Mind Management in Policing, to 200+ female police officers", href: "https://guardian.ng/?p=2323750" },
  { outlet: "WIMBIZ Annual Conference", title: "Speaker: Team Lead, Awesome Valley Consult Ltd / Coaching with Diddi", href: "https://wimbizannualconference.com/?p=1872" },
  { outlet: "CIPM Nigeria", title: "Speaker profile: Maimuna Abdullahi, Coach Diddi", href: "https://cipmnigeria.org/?p=9042" },
];

/* ───────── In the news (About page) ───────── */
export function PressSection() {
  return (
    <section className="tone-night pb-24 lg:pb-32">
      <div className={wrap}>
        <div className="border-t border-white/10 pt-12">
          <p data-reveal className="eyebrow text-sun">In the news</p>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {press.map((p, i) => (
              <li key={p.href} data-reveal style={delay(i % 2)}>
                <a href={p.href} target="_blank" rel="noopener noreferrer" className="group flex h-full items-start justify-between gap-6 rounded-[1.5rem] border border-white/10 p-6 transition-colors hover:border-gold/60 hover:bg-white/[0.03]">
                  <span>
                    <span className="text-sm text-gold">{p.outlet}</span>
                    <span className="mt-2 block font-heading text-xl leading-snug sm:text-2xl">{p.title}</span>
                    {p.note && <span className="mt-2 block text-sm text-ink-soft">{p.note}</span>}
                  </span>
                  <span className="mt-1 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15 transition-all group-hover:rotate-[-45deg] group-hover:border-gold group-hover:bg-gold group-hover:text-n950"><Arrow className="h-3.5 w-3.5" /></span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
