import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { whatsappLink } from "../lib/translations";

const HERO_BG =
  "https://images.unsplash.com/photo-1683238085829-f571c9097d66?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NjZ8MHwxfHNlYXJjaHwyfHxlbGVnYW50JTIwd2VkZGluZyUyMGNvdXBsZSUyMHBvcnRyYWl0fGVufDB8fHx8MTc3OTA3OTI4N3ww&ixlib=rb-4.1.0&q=85";

export const Hero = () => {
  const { t } = useLanguage();

  return (
    <section
      id="home"
      data-testid="hero-section"
      className="relative min-h-screen flex items-center overflow-hidden grain-overlay bg-cream"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={HERO_BG}
          alt="Elegant wedding moment"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-cream via-cream/95 to-cream/20 md:via-cream/80 md:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-cream via-cream/40 to-transparent md:from-cream/90 md:via-transparent" />
      </div>

      {/* Decorative ornaments */}
      <div className="absolute top-32 right-10 hidden lg:block opacity-30">
        <div className="w-40 h-40 border border-gold rounded-full" />
      </div>
      <div className="absolute bottom-20 left-8 hidden lg:block opacity-20">
        <div className="w-24 h-24 border border-gold rounded-full" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-12 pt-32 pb-20 lg:pt-24">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold/10 border border-gold/30 mb-7"
            data-testid="hero-eyebrow"
          >
            <Sparkles className="w-3.5 h-3.5 text-gold-dark" strokeWidth={1.5} />
            <span className="text-xs font-semibold tracking-[0.18em] text-gold-dark uppercase">
              {t.hero.eyebrow}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: "easeOut" }}
            data-testid="hero-title"
            className="font-display text-charcoal text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-[1.05] tracking-tight"
          >
            {t.hero.title1}{" "}
            <span className="italic gold-gradient-text">{t.hero.title2}</span>
            <br />
            <span className="text-charcoal-soft text-3xl sm:text-4xl lg:text-5xl font-normal italic">
              {t.hero.title3}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-8 text-base sm:text-lg text-charcoal-soft max-w-xl leading-relaxed"
            data-testid="hero-subtitle"
          >
            {t.hero.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="mt-10 flex flex-col sm:flex-row gap-4"
          >
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="hero-cta-whatsapp"
              className="group inline-flex items-center justify-center gap-2 px-7 py-4 bg-gold text-white font-semibold tracking-wide rounded-full hover:bg-gold-dark hover:-translate-y-0.5 hover:shadow-xl transition-all duration-300"
            >
              <MessageCircle className="w-5 h-5" strokeWidth={1.8} />
              {t.hero.ctaPrimary}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" strokeWidth={2} />
            </a>
            <a
              href="#services"
              data-testid="hero-cta-services"
              className="inline-flex items-center justify-center px-7 py-4 border border-charcoal/30 text-charcoal font-semibold tracking-wide rounded-full hover:border-gold hover:text-gold transition-all duration-300"
            >
              {t.hero.ctaSecondary}
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-16 grid grid-cols-3 gap-6 sm:gap-10 max-w-2xl border-t border-gold/20 pt-8"
            data-testid="hero-stats"
          >
            {[
              { value: "200+", label: t.hero.stat1 },
              { value: "8+", label: t.hero.stat2 },
              { value: "4.9★", label: t.hero.stat3 },
            ].map((s, i) => (
              <div key={i}>
                <div className="font-display text-3xl sm:text-4xl text-charcoal">{s.value}</div>
                <div className="mt-1 text-xs sm:text-sm text-charcoal-soft tracking-wide">
                  {s.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
