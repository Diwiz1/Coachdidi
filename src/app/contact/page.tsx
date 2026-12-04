import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { PageIntro } from "@/components/ui";
import { contact } from "@/lib/data";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact",
  description: "Call, WhatsApp, email or visit Coach Diddi at UYK Hexahub, Area 11, Garki, Abuja.",
};

export default function ContactPage() {
  return (
    <>
      <PageIntro label="Contact" title={<>Let&apos;s talk about <span className="text-signal">what you need.</span></>}>
        Send a message and Coach Diddi&apos;s team will get back to you. For anything urgent, call.
      </PageIntro>
      <section className="py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:px-10">
          <ContactForm />
          <div className="space-y-6">
            <div className="rounded-[28px] bg-navy p-8 text-ivory">
              <dl className="space-y-5 font-display">
                <div>
                  <dt className="text-sm text-mint">Official phone and WhatsApp</dt>
                  <dd><a href={`tel:+${contact.phoneRaw}`} className="text-xl text-ivory hover:underline">{contact.phone}</a><p className="mt-1 text-sm text-ivory/60">For bookings, orders, trainings and event enquiries.</p></dd>
                </div>
                <div>
                  <dt className="text-sm text-mint">Email</dt>
                  <dd><a href={`mailto:${contact.email}`} className="text-xl text-ivory hover:underline">{contact.email}</a></dd>
                </div>
                <div>
                  <dt className="text-sm text-mint">Office</dt>
                  <dd className="text-xl text-ivory">{contact.address[0]}<br />{contact.address[1]}</dd>
                </div>
              </dl>
            </div>
            <div className="overflow-hidden rounded-[28px] border border-ink/10">
              <iframe
                title="Map showing Coach Diddi's office in Area 11, Garki, Abuja"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(contact.mapQuery)}&z=15&output=embed`}
                className="h-72 w-full grayscale-[30%]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
