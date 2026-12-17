import About from "./components/About";
import Benefits from "./components/Benefits";
import Cta from "./components/Cta";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Pricing from "./components/Pricing";
import Testimonials from "./components/Testimonials";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col gap-6 md:gap-[3.33vw]">
      <Navbar />
      <main className="flex flex-col gap-6 md:gap-[3.33vw] px-6 md:px-[0.694vw]">
        <Hero />
        <About />
        <Benefits />
        <Pricing />
        <Testimonials />
        <Cta />
      </main>
      <Footer />
    </div>
  );
}
