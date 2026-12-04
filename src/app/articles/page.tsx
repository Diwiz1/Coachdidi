import type { Metadata } from "next";
import { ArticlesBrowser } from "@/components/articles-browser";
import { Newsletter } from "@/components/newsletter";

export const metadata: Metadata = {
  alternates: { canonical: "/articles" },
  title: "Articles",
  description: "My Mind and Me: Coach Diddi's articles on mindset, self-acceptance and women's mental health.",
};

export default function ArticlesPage() {
  return (
    <>
      <section className="border-b border-ink/10 pb-16 pt-36 lg:pb-24 lg:pt-48">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:px-10">
          <div>
            <p className="eyebrow text-signal">My Mind and Me</p>
            <h1 className="mt-5 text-5xl sm:text-6xl lg:text-7xl">The <span className="text-signal">journal.</span></h1>
            <p className="mt-5 max-w-xl text-lg text-ink-soft">
              Honest writing from Coach Diddi on mindset, self-acceptance and women&apos;s mental health. Read here, or get new pieces in your inbox.
            </p>
          </div>
          <div className="rounded-[2rem] bg-paper p-7">
            <p className="font-display font-semibold">Get new articles by email</p>
            <Newsletter tone="light" source="articles-index" className="mt-3" />
          </div>
        </div>
      </section>
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <ArticlesBrowser />
        </div>
      </section>
    </>
  );
}
