import Hero from "../components/home/Hero";
import PlatformPreview from "../components/home/PlatformPreview";
import Features from "../components/home/Features";
import HowItWorks from "../components/home/HowItWorks";
import Integrations from "../components/home/Integrations";
import Security from "../components/home/Security";
import CTA from "../components/home/CTA";
import About from "../components/home/About";
import Contact from "../components/home/Contact";


export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">

      <Hero />

      <PlatformPreview />

      <Features />

      <HowItWorks />

      <Integrations />

      <Security />

      <CTA />

      <About />

      <Contact />

    </main>
  );
}