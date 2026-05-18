import { useEffect } from "react";
import "@/App.css";
import { LanguageProvider, useLanguage } from "./contexts/LanguageContext";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Services } from "./components/Services";
import { WhyChooseUs } from "./components/WhyChooseUs";
import { Portfolio } from "./components/Portfolio";
import { Testimonials } from "./components/Testimonials";
import { Footer } from "./components/Footer";
import { WhatsAppFloating } from "./components/WhatsAppFloating";

const TITLES = {
  id: "Eko Babang Project — Wedding Organizer Terbaik & Terpercaya",
  en: "Eko Babang Project — Best & Trusted Wedding Organizer",
};

const DocumentTitle = () => {
  const { lang } = useLanguage();
  useEffect(() => {
    document.title = TITLES[lang];
    document.documentElement.lang = lang;
  }, [lang]);
  return null;
};

function App() {
  return (
    <LanguageProvider>
      <DocumentTitle />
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
