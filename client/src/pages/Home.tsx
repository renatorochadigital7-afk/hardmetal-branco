import { Header, Hero } from "@/components/site/Hero";
import { Gallery } from "@/components/site/Gallery";
import {
  About,
  CtaBand,
  Location,
  Process,
  Services,
  TrustBar,
} from "@/components/site/Sections";
import { FloatingActions, Footer } from "@/components/site/Contact";

export default function Home() {
  return (
    <div className="min-h-screen bg-steel-950 pb-14 lg:pb-0">
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <Services />
        <Gallery />
        <CtaBand />
        <About />
        <Process />
        <Location />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
