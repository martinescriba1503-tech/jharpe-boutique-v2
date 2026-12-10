import React from 'react';
import { motion } from 'motion/react';
import { MessageCircle, ArrowRight } from 'lucide-react';

interface FinalCtaSectionProps {
  onOpenWhatsApp: () => void;
  onGoToCatalog: () => void;
}

export const FinalCtaSection: React.FC<FinalCtaSectionProps> = ({
  onOpenWhatsApp,
  onGoToCatalog,
}) => {
  return (
    <section className="relative py-22 md:py-28 overflow-hidden text-center text-white ambient-violet-silk border-b border-white/[0.08]">
      <div className="absolute inset-0 z-0">
        <img
          src="/images/cta-bg.jpg"
          alt="JHARPE Boutique"
          loading="lazy"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050508] via-[#050508]/75 to-[#050508]/90" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-3xl mx-auto px-5"
      >
        <span className="font-sans text-[10px] uppercase tracking-[0.34em] text-[#C5A572] font-semibold mb-4 block">
          Concierge JHARPE
        </span>

        <h2 className="font-editorial text-3xl sm:text-5xl lg:text-6xl mb-5 font-normal leading-[1.08] text-white">
          ¿Lista para brillar en tu{' '}
          <span className="italic font-light text-[#BC72FF]">próximo evento</span>?
        </h2>

        <p className="font-sans text-sm sm:text-base text-[#D0D0D8] mb-10 max-w-lg mx-auto font-light leading-relaxed">
          Agenda tu asesoría personalizada por WhatsApp o recorre el catálogo completo de alta costura.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-3.5">
          <button
            onClick={onOpenWhatsApp}
            className="rounded-full border border-[#C5A572]/50 text-[#E5C995] hover:bg-[#C5A572]/15 px-8 py-3.5 font-sans text-[11px] uppercase tracking-[0.2em] font-medium transition-all flex items-center justify-center gap-2.5 cursor-pointer bg-[#0B0B12]/70"
          >
            <MessageCircle className="w-4 h-4 text-[#C5A572]" />
            <span>Asesoría por WhatsApp</span>
          </button>

          <button
            onClick={onGoToCatalog}
            className="btn-violet-glow rounded-full px-8 py-3.5 font-sans text-[11px] uppercase tracking-[0.2em] font-semibold flex items-center justify-center gap-2.5 cursor-pointer border border-[#D946EF]/40"
          >
            <span>Ver Catálogo Completo</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </section>
  );
};
