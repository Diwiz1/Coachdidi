import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Newsletter } from "@/components/newsletter";
import { articleMeta, articles } from "@/lib/articles";

export const metadata: Metadata = {
  alternates: { canonical: "/newsletter" },
  title: "My Mind and Me newsletter",
  description: "Subscribe to My Mind and Me, Coach Diddi's newsletter on women's mental health, personal growth and everyday wellbeing.",
};

const promises = [
  ["Real talk", "Honest, funny notes from someone who has been through it, not a lecture."],
  ["Tools to try", "A small practice or question to take into your week."],
  ["First to know", "Early word on workshops, the Mind Mastery Trilogy and the BREATHE Summit."],
];

export default function NewsletterPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-ink/10 pb-20 pt-36 lg:pb-28 lg:pt-48">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:px-10">
          <div>
            <p className="eyebrow text-signal">The newsletter</p>
            <h1 className="mt-5 text-5xl sm:text-6xl lg:text-7xl">
              My Mind
              <br />
              <span className="text-signal">and Me.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-ink-soft">
              Letters from Coach Diddi on mental health, personal growth and the everyday business of being a woman. Practical tips, honest stories and first word on everything she&apos;s running.
            </p>
            <Newsletter tone="light" withName source="newsletter-page" className="mt-9 max-w-md" />
          </div>
          <div className="relative mx-auto w-full max-w-sm">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] bg-bone-2">
              <Image src="/img/articles/about.webp" alt="Coach Diddi in an orange and black ankara kimono with arms folded" fill priority sizes="24rem" className="object-cover object-top" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <h2 className="text-5xl font-medium sm:text-6xl lg:text-7xl">What you&apos;ll get</h2>
          <dl className="mt-10 grid gap-8 md:grid-cols-3">
            {promises.map(([t, d]) => (
              <div key={t} className="border-t border-ink/10 pt-6">
                <dt className="font-display text-2xl font-semibold">{t}</dt>
                <dd className="mt-2 text-ink-soft">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-ivory-deep py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="text-5xl font-medium sm:text-6xl lg:text-7xl">A taste of her writing</h2>
            <Link href="/articles" className="font-display font-semibold text-terracotta-ink underline decoration-2 underline-offset-4">All articles</Link>
          </div>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {articles.slice(0, 3).map((a) => (
              <li key={a.slug}>
                <Link href={`/articles/${a.slug}`} className="group block lift rounded-[2rem] bg-paper p-7">
                  <p className="font-display text-sm text-ink-soft">{articleMeta(a)}</p>
                  <h3 className="mt-2 text-2xl font-medium group-hover:text-terracotta-ink">{a.title}</h3>
                  <p className="mt-3 text-lg text-ink-soft">“{a.pullQuote}”</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
