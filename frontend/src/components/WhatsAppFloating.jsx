import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { whatsappLink } from "../lib/translations";

export const WhatsAppFloating = () => {
  const { t } = useLanguage();
  const [showTip, setShowTip] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 200);
    window.addEventListener("scroll", onScroll, { passive: true });
    const tipTimer = setTimeout(() => setShowTip(true), 2200);
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(tipTimer);
    };
  }, []);

  return (
    <div className="fixed bottom-20 right-5 sm:bottom-24 sm:right-6 z-50 flex items-end gap-3">
      <AnimatePresence>
        {showTip && (
          <motion.div
            initial={{ opacity: 0, x: 20, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            data-testid="whatsapp-tip"
            className="relative max-w-[240px] px-4 py-3 bg-white rounded-2xl rounded-br-sm shadow-2xl border border-gold/20 mb-1"
          >
            <button
              onClick={() => setShowTip(false)}
              data-testid="whatsapp-tip-close"
              className="absolute -top-2 -left-2 w-6 h-6 bg-charcoal text-cream rounded-full flex items-center justify-center hover:bg-gold transition-colors"
              aria-label="Close"
            >
              <X className="w-3.5 h-3.5" />
            </button>
            <p className="text-xs text-charcoal-soft leading-relaxed font-medium">
              <span className="font-display text-sm text-charcoal block mb-0.5">
                Halo! 👋
              </span>
              {t.wa.floating} — konsultasi gratis hari ini.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        data-testid="whatsapp-floating-btn"
        aria-label="Chat on WhatsApp"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.8, type: "spring", stiffness: 200, damping: 18 }}
        className="wa-pulse w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-xl hover:scale-110 hover:bg-[#1ebe5d] transition-all duration-300"
      >
        <MessageCircle className="w-7 h-7 sm:w-8 sm:h-8" strokeWidth={1.8} fill="currentColor" />
      </motion.a>

      {/* Always show small visible indicator */}
      {visible && (
        <span className="sr-only">Floating WhatsApp button visible</span>
      )}
    </div>
  );
};
