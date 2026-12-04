import type { Metadata } from "next";
import { Suspense } from "react";
import { Booking } from "@/components/booking";
import { PageIntro } from "@/components/ui";

export const metadata: Metadata = {
  alternates: { canonical: "/book" },
  title: "Book a session",
  description: "Book a free discovery call, one-to-one coaching, group coaching or a training enquiry with Coach Diddi.",
};

export default function BookPage() {
  return (
    <>
      <PageIntro label="Book a session" title={<>Let&apos;s get you <span className="text-signal">started.</span></>}>
        Pick a session and a time that suits you. It takes about a minute, and your first 15-minute call is free.
      </PageIntro>
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <Suspense fallback={<div className="h-[32rem] animate-pulse rounded-[28px] bg-ivory-deep" />}>
            <Booking />
          </Suspense>
        </div>
      </section>
    </>
  );
}
