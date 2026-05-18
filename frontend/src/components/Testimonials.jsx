import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

const AVATARS = [
  "https://images.unsplash.com/photo-1770582071285-e5d2ef206180?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NjZ8MHwxfHNlYXJjaHw0fHxlbGVnYW50JTIwd2VkZGluZyUyMGNvdXBsZSUyMHBvcnRyYWl0fGVufDB8fHx8MTc3OTA3OTI4N3ww&ixlib=rb-4.1.0&q=85",
  "https://images.unsplash.com/photo-1765292783735-9ec7213b1df1?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NjZ8MHwxfHNlYXJjaHwzfHxlbGVnYW50JTIwd2VkZGluZyUyMGNvdXBsZSUyMHBvcnRyYWl0fGVufDB8fHx8MTc3OTA3OTI4N3ww&ixlib=rb-4.1.0&q=85",
  "https://images.unsplash.com/photo-1683238085829-f571c9097d66?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NjZ8MHwxfHNlYXJjaHwyfHxlbGVnYW50JTIwd2VkZGluZyUyMGNvdXBsZSUyMHBvcnRyYWl0fGVufDB8fHx8MTc3OTA3OTI4N3ww&ixlib=rb-4.1.0&q=85",
];

export const Testimonials = () => {
  const { t } = useLanguage();

  return (
    <section
      id="stories"
      data-testid="testimonials-section"
      className="relative py-24 lg:py-32 bg-charcoal text-cream overflow-hidden"
    >
      {/* Background ornaments */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-[0.05]">
        <div className="absolute top-20 left-10 w-72 h-72 border border-gold rounded-full" />
        <div className="absolute bottom-10 right-20 w-96 h-96 border border-gold rounded-full" />
      </div>

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <div className="text-xs font-semibold tracking-[0.22em] uppercase text-gold mb-4">
            — {t.testimonials.eyebrow}
          </div>
          <h2 className="font-display text-cream text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight">
            {t.testimonials.title}
          </h2>
          <p className="mt-6 text-base sm:text-lg text-cream/70 leading-relaxed">
            {t.testimonials.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {t.testimonials.items.map((item, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              data-testid={`testimonial-${i}`}
              className={`relative p-8 lg:p-10 rounded-2xl border border-gold/15 hover:border-gold/40 transition-all duration-500 ${
                i === 1 ? "bg-cream text-charcoal md:-translate-y-4" : "bg-charcoal/40 backdrop-blur"
              }`}
            >
              <Quote
                className={`absolute top-7 right-7 w-8 h-8 ${
                  i === 1 ? "text-gold/40" : "text-gold/25"
                }`}
                strokeWidth={1.2}
              />

              <div className="flex gap-1 mb-5">
                {[...Array(5)].map((_, s) => (
                  <Star
                    key={s}
                    className="w-4 h-4 fill-gold text-gold"
                    strokeWidth={1}
                  />
                ))}
              </div>

              <blockquote
                className={`text-base lg:text-lg leading-relaxed font-display italic ${
                  i === 1 ? "text-charcoal" : "text-cream/90"
                }`}
              >
                "{item.quote}"
              </blockquote>

              <figcaption className="mt-8 flex items-center gap-4">
                <img
                  src={AVATARS[i]}
                  alt={item.name}
                  loading="lazy"
                  className="w-12 h-12 rounded-full object-cover border-2 border-gold/40"
                />
                <div>
                  <div
                    className={`font-display text-lg ${
                      i === 1 ? "text-charcoal" : "text-cream"
                    }`}
                  >
                    {item.name}
                  </div>
                  <div
                    className={`text-xs tracking-wide ${
                      i === 1 ? "text-charcoal-soft" : "text-cream/60"
                    }`}
                  >
                    {item.role}
                  </div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
};
