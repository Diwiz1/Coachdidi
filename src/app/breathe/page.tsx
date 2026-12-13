import type { Metadata } from "next";
import Image from "next/image";
import { BreatheSection } from "@/components/home";
import { Button, Fade } from "@/components/ui";
import { whatsappLink } from "@/lib/data";
import { tone } from "@/lib/tone";

export const metadata: Metadata = {
  alternates: { canonical: "/breathe" },
  title: "BREATHE Emotional Wellness Summit",
  description:
    "BREATHE is the annual emotional wellness summit convened by Coach Diddi in Abuja since 2022. See the 2026 Workplace Psychology summit, its speakers and every past edition.",
};

export default function BreathePage() {
  return (
    <>
      <section className="tone-navy spotlight relative overflow-hidden pb-16 pt-36 lg:pb-20 lg:pt-44">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:px-10">
          <div>
            <p data-reveal className="eyebrow text-sun">Coaching with Diddi · Awesome Valley Consult</p>
            <h1 data-reveal="mask" className="mt-5 text-5xl sm:text-6xl lg:text-7xl">
              <span className="mask-line"><span>The BREATHE <em>Summit</em></span></span>
            </h1>
            <p data-reveal className="aside mt-3 text-2xl text-gold">breathe, reset, grow</p>
            <p data-reveal className="mt-6 max-w-xl text-lg text-ink-soft">
              BREATHE is an annual emotional wellness summit, established by Coach Diddi in 2022 to encourage practical conversations about emotional well-being and healthier workplaces. Each November it brings leaders, clinicians, public servants and professionals together in Abuja for a day of honest talks, panels and tools they can use.
            </p>
            <div data-reveal className="mt-10 flex flex-wrap gap-4">
              <Button href={whatsappLink("Hello Coach Diddi, please let me know when registration opens for the next BREATHE Summit.")} external>
                Register interest for 2027
              </Button>
            </div>
          </div>
          <div data-reveal="scale" className="relative mx-auto aspect-[4/3] w-full max-w-lg overflow-hidden rounded-[2rem] ring-1 ring-white/10">
            <Image src="/img/events/breathe-2025-group.webp" alt="Participants of the BREATHE Summit 2025 in a group photo" fill priority sizes="(min-width: 1024px) 32rem, 90vw" className="object-cover" />
          </div>
        </div>
      </section>

      <BreatheSection />

      <Fade from={tone.navy} to={tone.mist} />
      <section className="py-20 text-center lg:py-28">
        <div className="mx-auto max-w-2xl px-4">
          <p data-reveal className="aside text-2xl text-signal">see you in November</p>
          <h2 data-reveal className="mt-3 text-4xl sm:text-5xl">Be part of BREATHE 2027</h2>
          <p data-reveal className="mx-auto mt-5 max-w-lg text-lg text-ink-soft">
            Register your interest, sponsor a session or bring your team. We&apos;ll share dates and the theme as soon as they&apos;re confirmed.
          </p>
          <div data-reveal className="mt-9 flex flex-wrap justify-center gap-4">
            <Button href={whatsappLink("Hello Coach Diddi, I'd like to attend or sponsor the next BREATHE Summit.")} external>Talk to the team</Button>
            <Button href="/events" variant="ghost">See all events</Button>
          </div>
        </div>
      </section>
    </>
  );
}
