import { Footer } from "@/components/nav/Footer";
import { Navbar } from "@/components/nav/Navbar";
import { Hero } from "@/components/hero/Hero";
import { LogoMarquee } from "@/components/sections/LogoMarquee";
import { BeamDivider } from "@/components/sections/BeamDivider";
import { Platform } from "@/components/sections/Platform";
import { FastestInference } from "@/components/sections/FastestInference";
import { ScaleFast } from "@/components/sections/ScaleFast";
import { Engineered } from "@/components/sections/Engineered";
import { Customers } from "@/components/sections/Customers";
import { CTA } from "@/components/sections/CTA";

export default function Home() {
  return (
    <main className="relative overflow-hidden bg-b-fills-100">
      <Navbar />
      <Hero />
      <LogoMarquee />
      <BeamDivider />
      <Platform />
      <FastestInference />
      <ScaleFast />
      <BeamDivider />
      <Engineered />
      <Customers />
      <CTA />
      <Footer />
    </main>
  );
}
