import { Hero } from "@/components/home/hero";
import { QuoteBar } from "@/components/home/quote-bar";
import { ProblemPicker } from "@/components/home/problem-picker";
import { Coupons } from "@/components/home/coupons";
import { Guarantee } from "@/components/home/guarantee";
import { Comparison } from "@/components/home/comparison";
import { StorySection } from "@/components/home/story-section";
import { AreaSection } from "@/components/home/area-section";
import { FinalCta } from "@/components/home/final-cta";
import { TrustWall } from "@/components/site/trust-wall";
import { TeamSection } from "@/components/site/team-section";
import { HowItWorks } from "@/components/site/how-it-works";
import { Faq } from "@/components/site/faq";
import { JsonLd, localBusinessJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  // Names the main towns, so the homepage can rank for "pest control Lakeland" and similar.
  fullTitle: "Pest Control in Lakeland, Bartow & Winter Haven FL | McDonald Exterminators",
  description:
    "Family owned pest control in Lakeland, Bartow, Winter Haven and all of Polk County since 1959. No contracts. Same day service. Call 863-533-1294.",
  path: "/",
});

// Rooms: cream hero, white trust wall, cream pests, white coupons, cream guarantee,
// white comparison, cream how it works, green story, white FAQ, cream area, orange CTA.
const belowFold = [
  { key: "pests", Section: ProblemPicker },
  { key: "coupons", Section: Coupons },
  { key: "guarantee", Section: Guarantee },
  { key: "comparison", Section: Comparison },
  { key: "how", Section: () => <HowItWorks className="grain bg-cream" /> },
  { key: "story", Section: StorySection },
  { key: "faq", Section: () => <Faq className="bg-white" /> },
  { key: "areas", Section: AreaSection },
  { key: "cta", Section: FinalCta },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={localBusinessJsonLd()} />
      <Hero />
      <QuoteBar />
      {/* Extra top padding makes room for the quote bar that overlaps this section. */}
      <TrustWall className="pt-28 md:pt-36" />
      <TeamSection className="bg-cream-dark/60" />
      {belowFold.map(({ key, Section }) => (
        <Section key={key} />
      ))}
    </>
  );
}
