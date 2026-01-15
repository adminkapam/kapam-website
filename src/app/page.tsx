import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Metrics from "@/components/Metrics";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 font-sans selection:bg-kapam selection:text-white">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Metrics />
      <Footer />
    </main>
  );
}
