import Hero from "@/components/Hero";
import AboutSection from "@/components/About";
import QuoteSection from "@/components/quoteSection";
import KeyFeaturesSection from "@/components/Features";
import GlimpseSection from "@/components/GlimpseSection";
import ProgramsSection from "@/components/Programs";
import ConnectivitySection from "@/components/ConnectivitySection";
import ProfessionalsSection from "@/components/Professionals";
import Facilities from "@/components/Facilities";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "SportsActivityLocation",
  name: "Signature Slam Academy",
  description:
    "World-class tennis academy in Hunter Valley offering professional coaching, training camps, facilities, events, and athlete development programs.",
  sport: "Tennis",
  url: "https://www.signatureslamacademy.com",
};

export default function Home() {
  return (
    <>
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />

      <main>
        <Hero />
        <AboutSection />
        <QuoteSection />
        <KeyFeaturesSection />
        <GlimpseSection />
        <ProgramsSection />
        <ConnectivitySection />
        <ProfessionalsSection />
        <Facilities />
        <CTASection />
        <Footer />
      </main>
    </>
  );
}