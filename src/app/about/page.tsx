import type { Metadata } from "next";
import Image from "next/image";
import { FinalCta, PressSection, Voices } from "@/components/home";
import { tone } from "@/lib/tone";
import { CountUp, Fade, SectionHead } from "@/components/ui";
import { credentials, statList as stats } from "@/lib/data";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "About Coach Diddi",
  description: "Maimuna Ummi Abdullahi (Coach Diddi): self-development and mental health coach, NLP Master Practitioner, Forbes Coaches Council member and author.",
};

const journey = [
  ["Her own transformation", "Coach Diddi's work began with her own personal challenges, which sparked a lifelong commitment to helping others move past their limits."],
  ["Training and certification", "She trained in neuro-linguistic programming, Mental Health First Aid and coaching methods, and became a CMD certified trainer."],
  ["Organisations and government", "Her work grew to leadership and emotional intelligence training for government bodies, banks and schools."],
  ["Forbes Coaches Council", "In 2023 she was welcomed into the Forbes Coaches Council, a community of leading coaches worldwide."],
];

const initiatives = [
  ["BREATHE Resilience Summit", "An annual summit on emotional wellness in personal and professional life."],
  ["Unhushed Conversations", "Breaking the silence on women's mental health, live every Wednesday."],
  ["BREATHE Resilience Network", "Mental health awareness outreach for rural women."],
  ["The Resilience Project", "Mind empowerment support for women."],
];

const wrap = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-10";

export default function AboutPage() {
  return (
    <>
      <section className="pb-20 pt-32 lg:pb-32 lg:pt-44">
        <div className={`${wrap} grid items-center gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-24`}>
          <div data-reveal="wipe" className="relative mx-auto aspect-[4/5] w-full max-w-md">
            <div className="wipe absolute inset-0 overflow-hidden rounded-[2.5rem] bg-bone-2">
              <Image src="/img/portrait-bw.webp" alt="Black and white portrait of Coach Diddi smiling, in a patterned dress and hijab" fill priority sizes="(min-width: 1024px) 28rem, 90vw" className="object-cover object-top" />
            </div>
          </div>
          <div>
            <p data-reveal className="eyebrow text-signal">Meet Coach Diddi</p>
            <h1 data-reveal="mask" className="mt-5 text-5xl sm:text-6xl lg:text-7xl">
              <span className="mask-line"><span>Maimuna Ummi Abdullahi</span></span>
            </h1>
            <div data-reveal className="mt-8 space-y-5 text-lg text-ink-soft">
              <p>I&apos;m a self-development and mental health coach, and I&apos;m here to be your guide on the way to understanding yourself and taking charge of your life.</p>
              <p>My approach is personal, supportive and practical. Together we find the beliefs holding you back, build strategies that work for you, and turn insight into change you can feel.</p>
            </div>
            <ul data-reveal className="mt-10 border-t border-ink/10">
              {credentials.map((c) => (
                <li key={c.short} className="border-b border-ink/10 py-3 text-ink-soft">{c.long}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-y border-ink/10 bg-paper py-24 lg:py-32">
        <blockquote data-reveal className="mx-auto max-w-4xl px-4 text-center font-display text-3xl font-medium leading-snug tracking-tight sm:text-4xl">
          “We are honoured to welcome Maimuna Ummi Abdullahi (Coach Diddi) into the community.”
          <footer className="mt-6 font-sans text-base font-normal tracking-normal text-ink-soft">Scott Gerber, founder, Forbes Councils</footer>
        </blockquote>
      </section>

      <section className="py-24 lg:py-36">
        <div className={wrap}>
          <SectionHead label="Her journey" title={<>From personal challenge to <em>purpose</em></>} />
          <ol className="mt-16 grid gap-10 border-t border-ink/10 pt-10 md:grid-cols-2 lg:grid-cols-4">
            {journey.map(([t, b], i) => (
              <li key={t} data-reveal style={{ "--i": i } as React.CSSProperties}>
                <span className="text-sm text-signal">0{i + 1}</span>
                <h3 className="mt-3 text-2xl leading-tight">{t}</h3>
                <p className="mt-3 text-ink-soft">{b}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-ink/10 bg-paper py-24 lg:py-36">
        <div className={`${wrap} grid gap-16 lg:grid-cols-[1fr_1.4fr]`}>
          <SectionHead label="Founder of" title="Movements she started" />
          <div className="border-t border-ink/10">
            {initiatives.map(([t, b], i) => (
              <div key={t} data-reveal style={{ "--i": i } as React.CSSProperties} className="border-b border-ink/10 py-7">
                <h3 className="text-2xl">{t}</h3>
                <p className="mt-2 text-ink-soft">{b}</p>
              </div>
            ))}
          </div>
        </div>
        <dl className={`${wrap} mt-20 grid gap-10 sm:grid-cols-3`}>
          {stats.map((s) => (
            <div key={s.label} data-reveal>
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-display text-5xl font-semibold tracking-tight lg:text-6xl"><CountUp to={s.value} suffix={s.suffix} /></dd>
              <dd className="mt-2 text-ink-soft">{s.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      <Voices fadeOut={false} />
      <PressSection />
      <Fade from={tone.night} to={tone.navy} />
      <FinalCta />
    </>
  );
}
