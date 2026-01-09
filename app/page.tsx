import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Portfolio from "@/components/Portfolio";
import Services from "@/components/Services";
import About from "@/components/About";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-black min-h-screen text-white overflow-x-hidden selection:bg-accent selection:text-black">
      <Navbar />
      <Hero />
      <Marquee />
      <Portfolio />
      <Services />
      <About />
      <Footer />
    </main>
  );
}
