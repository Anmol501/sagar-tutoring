import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Subjects from "@/components/Subjects";
import HowITeach from "@/components/HowITeach";
import About from "@/components/About";
import SocialProof from "@/components/SocialProof";
import ToolsTeaser from "@/components/ToolsTeaser";
import FAQ from "@/components/FAQ";
import Booking from "@/components/Booking";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <Hero />
        <Subjects />
        <HowITeach />
        <About />
        <SocialProof />
        <ToolsTeaser />
        <FAQ />
        <Booking />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
