import { motion } from "framer-motion";
import { Heart, Users, Crown, Check, ArrowUpRight } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { whatsappLink } from "../lib/translations";

const ICONS = [Heart, Users, Crown];

export const Services = () => {
  const { t } = useLanguage();

  return (
    <section
      id="services"
      data-testid="services-section"
      className="relative py-24 lg:py-32 bg-cream"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section header */}
        <div className="max-w-2xl">
          <div className="text-xs font-semibold tracking-[0.22em] uppercase text-gold-dark mb-4">
            — {t.services.eyebrow}
          </div>
          <h2 className="font-display text-charcoal text-4xl sm:text-5xl lg:text-6xl leading-[1.1] tracking-tight">
            {t.services.title}
          </h2>
          <p className="mt-6 text-base sm:text-lg text-charcoal-soft leading-relaxed">
            {t.services.subtitle}
          </p>
        </div>

        {/* Cards */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {t.services.items.map((item, i) => {
            const Icon = ICONS[i];
            const featured = i === 2;
            return (
              <motion.article
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                data-testid={`service-card-${i}`}
                className={`group relative flex flex-col p-8 lg:p-10 rounded-2xl transition-all duration-500 ${
                  featured
                    ? "bg-charcoal text-cream"
                    : "bg-white border border-gold/15 hover:border-gold/40 hover:-translate-y-1 hover:shadow-2xl"
                }`}
              >
                {featured && (
                  <span className="absolute top-6 right-6 text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full bg-gold text-charcoal">
                    Popular
                  </span>
                )}

                <div
                  className={`w-14 h-14 rounded-full flex items-center justify-center mb-7 ${
                    featured ? "bg-gold/20 text-gold" : "bg-gold/10 text-gold-dark"
                  }`}
                >
                  <Icon className="w-6 h-6" strokeWidth={1.5} />
                </div>

                <h3
                  className={`font-display text-2xl lg:text-3xl mb-4 ${
                    featured ? "text-cream" : "text-charcoal"
                  }`}
                >
                  {item.title}
                </h3>
                <p
                  className={`text-sm leading-relaxed mb-6 ${
                    featured ? "text-cream/75" : "text-charcoal-soft"
                  }`}
                >
                  {item.desc}
                </p>

                <ul className="space-y-2.5 mb-8">
                  {item.features.map((f, idx) => (
                    <li key={idx} className="flex items-center gap-2.5 text-sm">
                      <Check
                        className={`w-4 h-4 ${featured ? "text-gold" : "text-gold-dark"}`}
                        strokeWidth={2.5}
                      />
                      <span className={featured ? "text-cream/90" : "text-charcoal"}>{f}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={whatsappLink(
                    `Halo Eko Babang Project, saya tertarik dengan paket "${item.title}". Bisa info lebih lanjut?`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid={`service-cta-${i}`}
                  className={`mt-auto inline-flex items-center justify-between px-5 py-3.5 rounded-full text-sm font-semibold transition-all duration-300 group/btn ${
                    featured
                      ? "bg-gold text-charcoal hover:bg-gold-light"
                      : "bg-charcoal text-cream hover:bg-gold"
                  }`}
                >
                  {t.services.cta}
                  <ArrowUpRight
                    className="w-4 h-4 group-hover/btn:rotate-45 transition-transform duration-300"
                    strokeWidth={2}
                  />
                </a>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
