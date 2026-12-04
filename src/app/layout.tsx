import type { Metadata, Viewport } from "next";
import { Allura, Caveat, DM_Serif_Display, Plus_Jakarta_Sans } from "next/font/google";
import { CartProvider } from "@/components/cart";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { RevealObserver, ScrollProgress } from "@/components/motion";
import { NewsletterPrompt } from "@/components/newsletter-prompt";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { siteUrl } from "@/lib/site-url";
import "./globals.css";

// Headlines: DM Serif Display, elegant high-contrast serif.
const heading = DM_Serif_Display({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-dmserif", display: "swap" });
// Body and interface: Plus Jakarta Sans, clean and warm.
const body = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });
// Handwritten notes, like annotations in her own hand.
const hand = Caveat({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-caveat", display: "swap" });
// Her signature.
const script = Allura({ subsets: ["latin"], weight: "400", variable: "--font-allura", display: "swap" });

export const metadata: Metadata = {
  // Set NEXT_PUBLIC_SITE_URL=https://www.coachingwithdiddi.com in Vercel once the domain points here.
  metadataBase: new URL(siteUrl),
  title: {
    default: "Coach Diddi | Mind management coach in Abuja",
    template: "%s | Coaching with Diddi",
  },
  description:
    "Coach Diddi (Maimuna Ummi Abdullahi) is a Forbes Coaches Council member and NLP Master Practitioner offering mind management coaching, corporate training and speaking in Abuja and online.",
  openGraph: {
    type: "website",
    siteName: "Coaching with Diddi",
    url: "/",
    images: [{ url: "/img/portrait-pink.webp", width: 704, height: 880, alt: "Coach Diddi in a pink hijab, smiling with her hand at her chin" }],
  },
};

export const viewport: Viewport = { themeColor: "#13234a" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-NG" className={`${heading.variable} ${body.variable} ${hand.variable} ${script.variable}`} suppressHydrationWarning>
      <head>
        {/* Enables scroll reveals before first paint; without JS everything stays visible. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <CartProvider>
          <RevealObserver />
          <ScrollProgress />
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <NewsletterPrompt />
          <WhatsAppButton />
        </CartProvider>
      </body>
    </html>
  );
}
