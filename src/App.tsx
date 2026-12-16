import Hero from "./components/Hero";
import Navbar from "./components/Navbar";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col gap-6 lg:gap-12">
      <Navbar />
      <main className="px-6 lg:px-10">
        <Hero />
      </main>
      {/* <Footer />  */}
    </div>
  );
}
