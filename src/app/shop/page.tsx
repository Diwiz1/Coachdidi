import type { Metadata } from "next";
import { Suspense } from "react";
import { BookFeature } from "@/components/book-feature";
import { ProductShowcase } from "@/components/product-showcase";
import { ShopGrid } from "@/components/shop-grid";
import { PageIntro } from "@/components/ui";

export const metadata: Metadata = {
  title: "Shop",
  description: "Coaching card decks for adults, parents, teachers and children, and Coach Diddi's book Diary of a Broken Woman.",
  alternates: { canonical: "/shop" },
};

export default function ShopPage() {
  return (
    <>
      <PageIntro label="Shop" title={<>Tools to keep the <span className="text-signal">conversation going.</span></>}>
        Card decks for home, work and the classroom, and Coach Diddi&apos;s book. Add what you need to your basket and send the order on WhatsApp. Payment and delivery are confirmed with you there.
      </PageIntro>
      <BookFeature />
      <ProductShowcase />
      <section className="py-20 lg:py-28" aria-labelledby="all-products">
        <h2 id="all-products" className="sr-only">All products</h2>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <Suspense>
            <ShopGrid />
          </Suspense>
        </div>
      </section>
    </>
  );
}
