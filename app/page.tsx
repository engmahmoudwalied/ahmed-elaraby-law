import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About, Areas, Facts, Footer, Services, Steps, WhatsAppFloat } from "@/components/Sections";
import { Contact } from "@/components/Contact";
import { GoldDust } from "@/components/GoldDust";

export default function Home() {
  return (
    <>
      <GoldDust />
      <Navbar />
      <main>
        <Hero />
        <Facts />
        <About />
        <Areas />
        <Services />
        <Steps />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
