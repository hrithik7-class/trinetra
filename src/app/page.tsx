import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import Clients from "@/components/sections/Clients";
import Services from "@/components/sections/Services";
import Work from "@/components/sections/Work";
import WhyItMatters from "@/components/sections/WhyItMatters";
import Partnerships from "@/components/sections/Partnerships";
import Talent from "@/components/sections/Talent";
import About from "@/components/sections/About";
import FAQ from "@/components/sections/FAQ";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import Intro from "@/components/intro/Intro";
import { IntroProvider } from "@/components/intro/IntroContext";

export default function Home() {
  return (
    <IntroProvider>
      <main className="relative">
        <Intro />
        <Navbar />
        <Hero />
        <Clients />
        <Services />
        <Work />
        <WhyItMatters />
        <Partnerships />
        <Talent />
        <About />
        <FAQ />
        <Contact />
        <Footer />
      </main>
    </IntroProvider>
  );
}
