import Image from "next/image";
import Link from "next/link";
import { naira, products } from "@/lib/data";
import { Button } from "./ui";

/** "Diary of a Broken Woman" feature. Lives on the shop page. */
export function BookFeature() {
  const book = products.find((p) => p.id === "diary")!;
  return (
    <section className="overflow-hidden py-20 lg:py-28" aria-labelledby="book-title">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-10">
        <div className="relative mx-auto w-[70%] max-w-sm">
          <div className="transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-2 hover:rotate-[-2deg]">
            <Image src={book.image} alt="Cover of Diary of a Broken Woman by Coach Diddi: two women's faces over a green landscape" width={400} height={400} className="w-full mix-blend-multiply" />
          </div>
        </div>
        <div>
          <p className="font-display font-medium text-navy">The book, out now</p>
          <h2 id="book-title" className="mt-2 text-5xl font-medium sm:text-6xl lg:text-7xl">Diary of a Broken Woman</h2>
          <p className="mt-6 max-w-lg text-xl text-ink-soft">
            A guide to healing and reclaiming strength after life&apos;s deepest wounds. Coach Diddi invites you into her own journey of restoration, and shows that being broken is not the end of the story.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button href="/shop?c=Book">Get the book, {naira(book.price)}</Button>
            <Link href="/articles" className="font-display font-medium underline decoration-terracotta decoration-2 underline-offset-4 hover:text-terracotta-ink">
              Read her writing
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
