import Link from "next/link";
import { contact } from "@/lib/data";
import { Logo } from "./header";
import { Newsletter } from "./newsletter";
import { Year } from "./year";

export function Footer() {
  return (
    <footer className="tone-night">
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-20 sm:px-6 lg:px-10">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
          <div>
            <div className="inline-block rounded-2xl bg-white px-4 py-2"><Logo className="h-12 w-auto" /></div>
            <h2 className="mt-10 max-w-md text-3xl sm:text-4xl">Fresh thinking for your mind, every month.</h2>
            <p className="mt-3 max-w-md text-ink-soft">My Mind and Me: honest notes, tools to try and first word on events.</p>
            <Newsletter source="footer" />
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div>
              <h3 className="eyebrow mb-5 text-ink-soft">Explore</h3>
              <ul className="space-y-2.5">
                {[
                  ["/about", "About Coach Diddi"],
                  ["/services", "Coaching & training"],
                  ["/events", "Events"],
                  ["/breathe", "BREATHE Summit"],
                  ["/articles", "Articles"],
                  ["/newsletter", "Newsletter"],
                  ["/shop", "Shop"],
                  ["/book", "Book a session"],
                ].map(([h, l]) => (
                  <li key={h}>
                    <Link href={h} className="link-sweep transition-colors hover:text-signal">{l}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="eyebrow mb-5 text-ink-soft">Follow</h3>
              <ul className="space-y-2.5">
                {Object.entries({ Instagram: contact.social.instagram, Facebook: contact.social.facebook, Threads: contact.social.threads, X: contact.social.x, LinkedIn: contact.social.linkedin }).map(([l, h]) => (
                  <li key={l}>
                    <a href={h} target="_blank" rel="noopener noreferrer" className="link-sweep transition-colors hover:text-signal">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2">
              <h3 className="eyebrow mb-5 text-ink-soft">Visit or call</h3>
              <address className="not-italic">
                {contact.address[0]}, {contact.address[1]}
                <br />
                <a href={`tel:+${contact.phoneRaw}`} className="hover:text-signal">{contact.phone}</a>
                {" · "}
                <a href={`mailto:${contact.email}`} className="hover:text-signal">{contact.email}</a>
              </address>
            </div>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-2 border-t border-ink/10 pt-6 text-sm text-ink-soft sm:flex-row sm:justify-between">
          <p>© <Year /> Coaching with Diddi. All rights reserved.</p>
          <p>Coaching is not a substitute for medical care. In a crisis, contact your nearest hospital.</p>
        </div>
      </div>
    </footer>
  );
}
