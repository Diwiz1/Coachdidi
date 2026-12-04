import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArticleCard } from "@/components/article-card";
import { Newsletter } from "@/components/newsletter";
import { ReadingProgress } from "@/components/reading-progress";
import { ShareButtons } from "@/components/share-buttons";
import { articles, articleMeta, getArticle } from "@/lib/articles";

export async function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  return {
    title: a.title,
    description: a.summary,
    alternates: { canonical: `/articles/${a.slug}` },
    openGraph: { type: "article", url: `/articles/${a.slug}`, publishedTime: a.date, images: [{ url: a.cover, alt: a.coverAlt }] },
  };
}

export default function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-paper" />}>
      <ArticleContent params={params} />
    </Suspense>
  );
}

async function ArticleContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();
  const more = articles.filter((x) => x.slug !== a.slug).slice(0, 3);
  const hasBody = a.body.length > 0;

  return (
    <>
      <ReadingProgress />
      <article>
        <header className="pb-12 pt-36 lg:pt-44">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <Link href="/articles" className="font-display text-sm font-medium text-ink-soft hover:text-terracotta-ink">
              ← All articles
            </Link>
            <p className="mt-6 inline-block rounded-full bg-ivory-deep px-3 py-1 font-display text-sm font-semibold text-navy">{a.topic}</p>
            <h1 className="mt-4 text-5xl font-medium sm:text-6xl">{a.title}</h1>
            <div className="mt-6 flex items-center gap-4">
              <Image src="/img/portrait-pink.webp" alt="" width={48} height={48} className="h-12 w-12 rounded-full object-cover object-top" />
              <p className="font-display text-ink-soft">
                <span className="block font-semibold text-ink">Coach Diddi</span>
                {articleMeta(a)}
              </p>
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="relative aspect-[16/9] overflow-hidden rounded-[28px] bg-ivory-deep">
            <Image src={a.cover} alt={a.coverAlt} fill priority sizes="(min-width: 1024px) 64rem, 100vw" className="object-cover object-[center_25%]" />
          </div>
        </div>

        <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:py-20">
          <p className="font-serif text-2xl leading-relaxed">{a.summary}</p>

          <blockquote className="my-12 border-l-4 border-terracotta pl-6">
            <p className="font-serif text-3xl italic leading-snug text-navy sm:text-4xl">“{a.pullQuote}”</p>
            <footer className="mt-3 font-display text-ink-soft">Coach Diddi</footer>
          </blockquote>

          {hasBody ? (
            <div className="space-y-6 text-xl leading-[1.75]">
              {a.body.map((p, n) => (
                <p key={n}>{p}</p>
              ))}
            </div>
          ) : (
            <>
              <h2 className="text-3xl font-medium">What you&apos;ll take away</h2>
              <ul className="mt-6 space-y-4">
                {a.takeaways.map((t) => (
                  <li key={t} className="flex gap-4 text-xl">
                    <span className="mt-2.5 h-2.5 w-2.5 shrink-0 rounded-full bg-mint" aria-hidden />
                    {t}
                  </li>
                ))}
              </ul>
              <a
                href={a.source}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-10 inline-flex items-center gap-2 rounded-full bg-terracotta px-7 py-3.5 font-display font-semibold text-white hover:bg-terracotta-deep"
              >
                Read the full article
              </a>
            </>
          )}

          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-y border-ink/10 py-6">
            <p className="font-display font-semibold">Share this article</p>
            <ShareButtons title={a.title} path={`/articles/${a.slug}`} />
          </div>

          <aside className="mt-14 overflow-hidden rounded-[28px] bg-navy p-8 text-ivory sm:p-10">
            <p className="font-display text-mint">Liked this?</p>
            <h2 className="mt-1 text-3xl font-medium">Get the next one in your inbox</h2>
            <p className="mt-2 text-ivory/75">Subscribe to My Mind and Me, Coach Diddi&apos;s newsletter.</p>
            <Newsletter source={`article-${a.slug}`} className="mt-6 max-w-md" />
          </aside>
        </div>
      </article>

      <section className="bg-ivory-deep py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <h2 className="text-4xl font-medium">Keep reading</h2>
          <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((m) => (
              <ArticleCard key={m.slug} a={m} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
