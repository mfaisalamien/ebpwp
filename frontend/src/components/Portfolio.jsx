import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { whatsappLink } from "../lib/translations";

const PORTFOLIO_IMAGES = [
  {
    url: "https://images.unsplash.com/photo-1677768061409-3d4fbd0250d1?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA2MjJ8MHwxfHNlYXJjaHwzfHx3ZWRkaW5nJTIwcmVjZXB0aW9uJTIwZGVjb3IlMjBzZXR1cHxlbnwwfHx8fDE3NzkwNzkyODd8MA&ixlib=rb-4.1.0&q=85",
    tag: 0,
    title: "Resepsi Elegan",
    place: "Jakarta",
    span: "lg:col-span-2 lg:row-span-2",
  },
  {
    url: "https://images.unsplash.com/photo-1583939413139-19eeeb3a198c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2OTV8MHwxfHNlYXJjaHw0fHxpbnRpbWF0ZSUyMHdlZGRpbmclMjBjZXJlbW9ueXxlbnwwfHx8fDE3NzkwNzkyODd8MA&ixlib=rb-4.1.0&q=85",
    tag: 1,
    title: "Intimate Garden",
    place: "Depok",
  },
  {
    url: "https://images.unsplash.com/photo-1723832348140-a2d9eb1753b1?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA2MjJ8MHwxfHNlYXJjaHw0fHx3ZWRkaW5nJTIwcmVjZXB0aW9uJTIwZGVjb3IlMjBzZXR1cHxlbnwwfHx8fDE3NzkwNzkyODd8MA&ixlib=rb-4.1.0&q=85",
    tag: 3,
    title: "Royal Decor",
    place: "Bekasi",
  },
  {
    url: "https://images.unsplash.com/photo-1576694667642-6f289dd54187?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2OTV8MHwxfHNlYXJjaHwxfHxpbnRpbWF0ZSUyMHdlZGRpbmclMjBjZXJlbW9ueXxlbnwwfHx8fDE3NzkwNzkyODd8MA&ixlib=rb-4.1.0&q=85",
    tag: 2,
    title: "Sacred Akad",
    place: "Bogor",
    span: "lg:col-span-2",
  },
];

export const Portfolio = () => {
  const { t } = useLanguage();

  return (
    <section
      id="portfolio"
      data-testid="portfolio-section"
      className="relative py-24 lg:py-32 bg-cream"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold tracking-[0.22em] uppercase text-gold-dark mb-4">
              — {t.portfolio.eyebrow}
            </div>
            <h2 className="font-display text-charcoal text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight">
              {t.portfolio.title}
            </h2>
          </div>
          <p className="text-base sm:text-lg text-charcoal-soft max-w-md leading-relaxed">
            {t.portfolio.subtitle}
          </p>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2 gap-4 lg:gap-5 lg:h-[680px]">
          {PORTFOLIO_IMAGES.map((img, i) => (
            <motion.a
              href={whatsappLink(
                `Halo Eko Babang Project, saya tertarik melihat portofolio "${img.title}". Boleh info lebih lanjut?`
              )}
              target="_blank"
              rel="noopener noreferrer"
              key={i}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              data-testid={`portfolio-item-${i}`}
              className={`group relative overflow-hidden rounded-2xl bg-charcoal min-h-[280px] ${
                img.span || ""
              }`}
            >
              <img
                src={img.url}
                alt={img.title}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/15 to-transparent" />

              <span className="absolute top-5 left-5 px-3 py-1 text-[10px] font-bold tracking-[0.18em] uppercase rounded-full bg-cream/95 text-charcoal">
                {t.portfolio.tags[img.tag]}
              </span>

              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-7 flex items-end justify-between gap-4">
                <div>
                  <h3 className="font-display text-cream text-2xl sm:text-3xl mb-1">
                    {img.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-cream/70 tracking-wide">
                    {img.place}
                  </p>
                </div>
                <div className="shrink-0 w-11 h-11 rounded-full bg-gold flex items-center justify-center text-charcoal opacity-0 group-hover:opacity-100 group-hover:rotate-45 transition-all duration-500">
                  <ArrowUpRight className="w-5 h-5" strokeWidth={2} />
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};
