import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ScenarioCards from "./components/ScenarioCards";
import HowItWorks from "./components/HowItWorks";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ScenarioCards />
        <HowItWorks />
      </main>
      <Footer />
    </>
  );
}
