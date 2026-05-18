import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Languages } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { whatsappLink } from "../lib/translations";

const NAV_ITEMS = [
  { key: "home", href: "#home" },
  { key: "services", href: "#services" },
  { key: "whyUs", href: "#why" },
  { key: "portfolio", href: "#portfolio" },
  { key: "stories", href: "#stories" },
];

export const Navbar = () => {
  const { t, lang, toggle } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-testid="navbar"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled
          ? "bg-cream/85 backdrop-blur-md border-b border-gold/15 shadow-[0_2px_30px_-12px_rgba(0,0,0,0.12)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 h-20 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" data-testid="logo-link" className="group flex items-center gap-2">
          <span className="font-display text-xl sm:text-2xl text-charcoal tracking-tight leading-none">
            Eko Babang
          </span>
          <span className="font-display italic text-sm sm:text-base text-gold mt-1">Project</span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-9">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.key}
              href={item.href}
              data-testid={`nav-link-${item.key}`}
              className="text-sm font-medium text-charcoal-soft hover:text-gold transition-colors duration-200 tracking-wide"
            >
              {t.nav[item.key]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {/* Language toggle */}
          <button
            data-testid="lang-toggle"
            onClick={toggle}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold tracking-widest text-charcoal-soft border border-gold/30 rounded-full hover:border-gold hover:text-gold transition-all duration-300"
            aria-label="Toggle language"
          >
            <Languages className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span data-testid="lang-current">{lang.toUpperCase()}</span>
          </button>

          {/* CTA */}
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="nav-cta-whatsapp"
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold rounded-full bg-charcoal text-cream hover:bg-gold hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300"
          >
            {t.nav.cta}
          </a>

          {/* Mobile menu */}
          <button
            data-testid="mobile-menu-toggle"
            className="lg:hidden p-2 text-charcoal"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden bg-cream/95 backdrop-blur-md border-t border-gold/15"
            data-testid="mobile-menu"
          >
            <div className="px-6 py-6 flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  data-testid={`mobile-nav-link-${item.key}`}
                  className="py-3 text-base font-medium text-charcoal border-b border-gold/10"
                >
                  {t.nav[item.key]}
                </a>
              ))}
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="mobile-cta-whatsapp"
                onClick={() => setOpen(false)}
                className="mt-5 inline-flex items-center justify-center px-5 py-3 text-sm font-semibold rounded-full bg-charcoal text-cream"
              >
                {t.nav.cta}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
