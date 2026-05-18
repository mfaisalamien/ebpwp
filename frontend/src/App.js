import "@/App.css";
import { LanguageProvider } from "./contexts/LanguageContext";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Services } from "./components/Services";
import { WhyChooseUs } from "./components/WhyChooseUs";
import { Portfolio } from "./components/Portfolio";
import { Testimonials } from "./components/Testimonials";
import { Footer } from "./components/Footer";
import { WhatsAppFloating } from "./components/WhatsAppFloating";

function App() {
  return (
    <LanguageProvider>
      <div className="App font-body bg-cream text-charcoal antialiased" data-testid="app-root">
        <Navbar />
        <main>
          <Hero />
          <Services />
          <WhyChooseUs />
          <Portfolio />
          <Testimonials />
        </main>
        <Footer />
        <WhatsAppFloating />
      </div>
    </LanguageProvider>
  );
}

export default App;
