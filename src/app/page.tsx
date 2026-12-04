import {
  BookSection,
  BreatheTeaser,
  CoachingCards,
  FinalCta,
  HomeHero,
  LatestArticles,
  OnAirBlock,
  Partners,
  ProgrammesRow,
  ServicesGrid,
  Voices,
} from "@/components/home";
import { MobileBookBar } from "@/components/mobile-book-bar";

export const metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <HomeHero />
      <ServicesGrid />
      <Partners />
      <Voices />
      <ProgrammesRow />
      <CoachingCards />
      <BreatheTeaser />
      <OnAirBlock />
      <BookSection />
      <LatestArticles fadeFrom="#fbf3e6" />
      <FinalCta />
      <MobileBookBar />
    </>
  );
}
