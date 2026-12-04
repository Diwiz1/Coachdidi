import type { Metadata } from "next";
import Link from "next/link";
import { EventsList } from "@/components/events-list";
import { PageIntro } from "@/components/ui";

export const metadata: Metadata = {
  alternates: { canonical: "/events" },
  title: "Events",
  description: "Workshops, summits, Mind Matters on 105.5 FM and Unhushed Conversations on Instagram Live with Coach Diddi.",
};

export default function EventsPage() {
  return (
    <>
      <PageIntro label="Events &amp; shows" title="Events, shows and gatherings">
        Workshops and summits through the year, plus two free shows every week. Past events move to the highlights on their own. Looking for the BREATHE Summit? <Link href="/breathe" className="text-gold underline underline-offset-4">Read its story and past editions</Link>.
      </PageIntro>
      <EventsList />
    </>
  );
}
