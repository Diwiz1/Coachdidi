import type { Metadata } from "next";
import Image from "next/image";
import { FinalCta, Trilogy } from "@/components/home";
import { ProgrammeCatalogue } from "@/components/showcase";
import { Button, PageIntro, SectionHead } from "@/components/ui";
import { naira, services } from "@/lib/data";

export const metadata: Metadata = {
  alternates: { canonical: "/services" },
  title: "Coaching & training",
  description: "Mind management coaching, corporate and government training, and speaking from Coach Diddi in Abuja and online.",
};

const outcomes = [
  ["Emotional resilience", "Tools to manage stress, anxiety and overwhelming feelings."],
  ["Mental clarity", "Clearer thinking about your decisions and direction."],
  ["Purpose", "Daily actions that line up with what matters to you."],
  ["Inner peace", "Calm and balance, even when life is busy."],
];

const images = ["/img/coaching-card.webp", "/img/perm-secs.webp", "/img/teacher-conf.webp"];
const wrap = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-10";

export default function ServicesPage() {
  return (
    <>
      <PageIntro label="Coaching · Training · Speaking" title={<>Change how you think, feel and <span className="text-signal">lead.</span></>}>
        Whether it&apos;s you, your team or your audience, every session is built to leave people with tools they actually use.
      </PageIntro>

      <nav aria-label="Services" className="sticky top-0 z-30 hidden border-b border-ink/10 bg-bone/90 backdrop-blur md:block">
        <ul className={`${wrap} flex gap-10 py-4 text-ink-soft`}>
          {services.map((s, i) => (
            <li key={s.slug}>
              <a href={`#${s.slug}`} className="link-sweep"><span className="text-signal">0{i + 1}</span>&nbsp; {s.title}</a>
            </li>
          ))}
        </ul>
      </nav>

      {services.map((s, n) => (
        <section key={s.slug} id={s.slug} className={`scroll-mt-20 border-b border-ink/10 py-24 lg:py-32 ${n === 1 ? "bg-paper" : ""}`}>
          <div className={`${wrap} grid items-center gap-12 lg:grid-cols-2 lg:gap-20`}>
            <div className={n % 2 ? "lg:order-2" : ""}>
              <p data-reveal className="eyebrow text-signal">0{n + 1} · {s.audience}</p>
              <h2 data-reveal className="mt-5 text-4xl sm:text-5xl">{s.title}</h2>
              <p data-reveal className="mt-5 text-lg text-ink-soft">{s.body}</p>
              <ul className="mt-8 space-y-3">
                {s.points.map((p, i) => (
                  <li key={p} data-reveal style={{ "--i": i } as React.CSSProperties} className="flex items-start gap-3">
                    <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center text-signal" aria-hidden>
                      <svg className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="3"><path d="M4 10.5l4 4 8-9" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
              <dl data-reveal className="mt-10 grid gap-6 border-y border-ink/10 py-6 sm:grid-cols-2">
                <div>
                  <dt className="eyebrow text-ink-soft">Format</dt>
                  <dd className="mt-2">{s.format}</dd>
                </div>
                <div>
                  <dt className="eyebrow text-ink-soft">Investment</dt>
                  <dd className="mt-2">{s.priceFrom ? `From ${naira(s.priceFrom)}` : "Fee on request"}</dd>
                </div>
              </dl>
              <div data-reveal className="mt-9">
                <Button href={`/book?type=${s.book.type}`}>{s.book.label}</Button>
              </div>
            </div>
            <div data-reveal="scale" className="relative mx-auto w-full max-w-md">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] bg-bone-2">
                <Image src={images[n]} alt={s.imageAlt} fill sizes="(min-width: 1024px) 28rem, 90vw" className="object-cover object-top" />
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className="py-24 lg:py-36">
        <div className={wrap}>
          <SectionHead label="Outcomes" title={<>What clients <em>take away</em></>} />
          <dl className="mt-16 grid gap-10 border-t border-ink/10 pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {outcomes.map(([k, v], i) => (
              <div key={k} data-reveal style={{ "--i": i } as React.CSSProperties} >
                <dt className="font-display text-2xl font-semibold">{k}</dt>
                <dd className="mt-2 text-ink-soft">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Trilogy />
      <section id="programmes" className="scroll-mt-24 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <SectionHead label="All programmes" title={<>The full <em>catalogue</em></>} intro="Tap any programme to see the full poster, what's included and how to book it." />
          <div className="mt-12">
            <ProgrammeCatalogue />
          </div>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
