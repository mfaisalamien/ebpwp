import { motion } from "framer-motion";
import { ShieldCheck, Wallet, Compass } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

const ICONS = [ShieldCheck, Wallet, Compass];

export const WhyChooseUs = () => {
  const { t } = useLanguage();

  return (
    <section
      id="why"
      data-testid="why-section"
      className="relative py-24 lg:py-32 bg-cream-dark overflow-hidden"
    >
      {/* Decorative ring */}
      <div className="absolute -top-32 -left-32 w-96 h-96 border border-gold/15 rounded-full pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-[28rem] h-[28rem] border border-gold/10 rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left column: header */}
          <div className="lg:col-span-5 lg:sticky lg:top-32">
            <div className="text-xs font-semibold tracking-[0.22em] uppercase text-gold-dark mb-4">
              — {t.why.eyebrow}
            </div>
            <h2 className="font-display text-charcoal text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight">
              {t.why.title}
            </h2>
            <p className="mt-6 text-base sm:text-lg text-charcoal-soft leading-relaxed max-w-md">
              {t.why.subtitle}
            </p>

            <div className="mt-10 inline-flex items-center gap-3 px-5 py-3 bg-white rounded-full border border-gold/20">
              <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-gold-dark">
                Amanah · Detail · Transparan
              </span>
            </div>
          </div>

          {/* Right column: list */}
          <div className="lg:col-span-7 space-y-5">
            {t.why.items.map((item, i) => {
              const Icon = ICONS[i];
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.55, delay: i * 0.1 }}
                  data-testid={`why-item-${i}`}
                  className="group flex gap-5 sm:gap-7 p-6 sm:p-8 bg-white rounded-2xl border border-gold/15 hover:border-gold/40 hover:shadow-xl transition-all duration-500"
                >
                  <div className="shrink-0">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-gold/15 to-gold/5 flex items-center justify-center text-gold-dark group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500">
                      <Icon className="w-6 h-6 sm:w-7 sm:h-7" strokeWidth={1.4} />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-baseline gap-3 mb-2">
                      <span className="font-display italic text-gold text-lg">
                        0{i + 1}
                      </span>
                      <h3 className="font-display text-charcoal text-2xl sm:text-3xl">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-sm sm:text-base text-charcoal-soft leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
