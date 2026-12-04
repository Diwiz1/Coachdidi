import Image from "next/image";
import Link from "next/link";
import { articleMeta, type Article } from "@/lib/articles";

export function ArticleCard({ a, size = "md" }: { a: Article; size?: "md" | "lg" }) {
  const lg = size === "lg";
  return (
    <Link href={`/articles/${a.slug}`} className={`group grid gap-5 ${lg ? "lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-12" : ""}`}>
      <div className={`relative overflow-hidden rounded-[24px] bg-ivory-deep ${lg ? "aspect-[16/10]" : "aspect-[4/3]"}`}>
        <Image
          src={a.cover}
          alt={a.coverAlt}
          fill
          sizes={lg ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"}
          className="object-cover object-[center_25%] transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.04]"
        />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 font-display text-xs font-semibold text-navy backdrop-blur">{a.topic}</span>
      </div>
      <div>
        <p className="font-display text-sm text-ink-soft">
          {articleMeta(a)}
        </p>
        <h3 className={`mt-2 font-medium transition-colors group-hover:text-terracotta-ink ${lg ? "text-4xl sm:text-5xl" : "text-2xl"}`}>{a.title}</h3>
        <p className={`mt-3 text-ink-soft ${lg ? "text-xl" : ""}`}>{a.summary}</p>
        {lg && <span className="mt-6 inline-block font-display font-semibold text-terracotta-ink underline decoration-2 underline-offset-4">Read the article</span>}
      </div>
    </Link>
  );
}
