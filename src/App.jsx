import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SearchBox from "./components/SearchBox";
import Destinations from "./components/Destinations";
import Packages from "./components/Packages";
import WhyChooseUs from "./components/WhyChooseUs";
import Testimonials from "./components/Testimonials";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <SearchBox />
        <Destinations />
        <Packages />
        <WhyChooseUs />
        <Testimonials />
        <CTA />
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
}

export default App;