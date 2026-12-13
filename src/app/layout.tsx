import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Mrs_Saint_Delafield, Reenie_Beanie, Schibsted_Grotesk } from "next/font/google";
import { CartProvider } from "@/components/cart";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { RevealObserver, ScrollProgress } from "@/components/motion";
import { NewsletterPrompt } from "@/components/newsletter-prompt";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { siteUrl } from "@/lib/site-url";
import "./globals.css";

// Headlines: Bodoni Moda, a magazine Didone (the Forbes and Vogue cover feel), with optical sizing.
const heading = Bodoni_Moda({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"], variable: "--font-bodoni", display: "swap" });
// Body and interface: Schibsted Grotesk, a newspaper grotesk with more character than the usual SaaS sans.
const body = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font-schibsted", display: "swap" });
// Felt-pen handwriting, used sparingly (hero and book only).
const hand = Reenie_Beanie({ subsets: ["latin"], weight: "400", variable: "--font-reenie", display: "swap" });
// Her signature.
const script = Mrs_Saint_Delafield({ subsets: ["latin"], weight: "400", variable: "--font-delafield", display: "swap" });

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
