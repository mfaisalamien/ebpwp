import { Instagram, MapPin, Phone, Mail } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { whatsappLink } from "../lib/translations";

// TikTok icon (lucide doesn't ship one)
const TikTokIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5.8 20.1a6.34 6.34 0 0 0 10.86-4.43V7.83a8.16 8.16 0 0 0 4.77 1.52V5.91a4.85 4.85 0 0 1-1.84-.22z" />
  </svg>
);

export const Footer = () => {
  const { t } = useLanguage();

  const navLinks = [
    { key: "home", href: "#home" },
    { key: "services", href: "#services" },
    { key: "whyUs", href: "#why" },
    { key: "portfolio", href: "#portfolio" },
    { key: "stories", href: "#stories" },
  ];

  return (
    <footer id="contact" data-testid="footer" className="relative bg-cream-dark border-t border-gold/20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Brand */}
          <div className="lg:col-span-5">
            <a href="#home" className="inline-flex items-baseline gap-2" data-testid="footer-logo">
              <span className="font-display text-3xl text-charcoal">Eko Babang</span>
              <span className="font-display italic text-xl text-gold">Project</span>
            </a>
            <p className="mt-5 text-base text-charcoal-soft max-w-md leading-relaxed font-display italic">
              {t.footer.tagline}
            </p>

            {/* Social */}
            <div className="mt-8 flex items-center gap-3">
              <a
                href="https://instagram.com/ekobabangproject"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                data-testid="footer-social-instagram"
                className="w-11 h-11 rounded-full border border-gold/30 flex items-center justify-center text-charcoal hover:bg-gold hover:text-white hover:border-gold transition-all duration-300"
              >
                <Instagram className="w-4.5 h-4.5" strokeWidth={1.6} />
              </a>
              <a
                href="https://tiktok.com/@ekobabangproject"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                data-testid="footer-social-tiktok"
                className="w-11 h-11 rounded-full border border-gold/30 flex items-center justify-center text-charcoal hover:bg-gold hover:text-white hover:border-gold transition-all duration-300"
              >
                <TikTokIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-semibold tracking-[0.22em] uppercase text-gold-dark mb-5">
              {t.footer.sections.nav}
            </h4>
            <ul className="space-y-3">
              {navLinks.map((l) => (
                <li key={l.key}>
                  <a
                    href={l.href}
                    data-testid={`footer-nav-${l.key}`}
                    className="text-sm text-charcoal-soft hover:text-gold transition-colors"
                  >
                    {t.nav[l.key]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-4">
            <h4 className="text-xs font-semibold tracking-[0.22em] uppercase text-gold-dark mb-5">
              {t.footer.sections.contact}
            </h4>
            <ul className="space-y-4 text-sm text-charcoal-soft">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 text-gold-dark shrink-0" strokeWidth={1.6} />
                <span>{t.footer.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 mt-0.5 text-gold-dark shrink-0" strokeWidth={1.6} />
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="footer-phone"
                  className="hover:text-gold transition-colors"
                >
                  {t.footer.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 mt-0.5 text-gold-dark shrink-0" strokeWidth={1.6} />
                <a
                  href="mailto:hello@ekobabangproject.com"
                  data-testid="footer-email"
                  className="hover:text-gold transition-colors"
                >
                  hello@ekobabangproject.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* SEO keywords + copyright */}
        <div className="mt-16 pt-8 border-t border-gold/20 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <p className="text-xs text-charcoal-soft tracking-wide">
            © {new Date().getFullYear()} Eko Babang Project. {t.footer.rights}
          </p>
          <p className="text-[10px] uppercase tracking-[0.2em] text-charcoal-soft/70">
            {t.footer.keywords}
          </p>
        </div>
      </div>
    </footer>
  );
};
