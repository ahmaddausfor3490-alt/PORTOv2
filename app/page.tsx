import About from "@/components/About";
import Contact from "@/components/Contact";
import Gallery from "@/components/Gallery";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import PortfolioIntro from "@/components/PortfolioIntro";
import TopoBackground from "@/components/TopoBackground";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <div className="relative isolate overflow-x-clip">
          <TopoBackground />
          <About />
          <div id="portfolio">
            <PortfolioIntro />
            <Gallery />
          </div>
        </div>
        <Contact />
      </main>
    </>
  );
}
