import React, { useMemo, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, ArrowRight, MessageCircle } from 'lucide-react';
import { Product } from '../types';

interface HeroSectionProps {
  products?: Product[];
  onVerColeccion: () => void;
  onComprarWhatsApp: () => void;
  onSelectProduct?: (product: Product) => void;
}

const HERO_SLIDES = [
  {
    eyebrow: 'JHARPE BOUTIQUE',
    titleLine1: 'Moda que resalta',
    titleHighlight: 'tu esencia',
    subtitle: 'Diseños exclusivos, calidad y elegancia para cada ocasión.',
    ctaLabel: 'Ver Colección',
  },
  {
    eyebrow: 'FIESTA & ALTA COSTURA',
    titleLine1: 'Siluetas que',
    titleHighlight: 'cautivan la noche',
    subtitle: 'Vestidos de gala en satín, tul y brillos curados para momentos inolvidables.',
    ctaLabel: 'Explorar Gala',
  },
  {
    eyebrow: 'EDICIÓN LIMITADA · LIMA',
    titleLine1: 'Lujo femenino',
    titleHighlight: 'en cada detalle',
    subtitle: 'Colecciones exclusivas con asesoría privada y envíos a todo el Perú.',
    ctaLabel: 'Descubrir Piezas',
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  products = [],
  onVerColeccion,
  onComprarWhatsApp,
  onSelectProduct,
}) => {
  const [slideIdx, setSlideIdx] = useState(0);

  const featuredGallery = useMemo(() => {
    const featured = products.filter((p) => p.isFeatured);
    const pool = featured.length >= 3 ? featured : products;
    return pool.slice(0, 4);
  }, [products]);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[slideIdx];
  const activeLook = featuredGallery[slideIdx % Math.max(featuredGallery.length, 1)] || null;

  const handlePrev = () => {
    setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section className="bg-[#050508] pt-4 sm:pt-6 pb-8 px-4 sm:px-8 lg:px-12">
      <div className="max-w-[1440px] mx-auto">
        <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-white/[0.10] ambient-violet-silk min-h-[460px] sm:min-h-[520px] lg:min-h-[560px] flex items-center shadow-[0_24px_64px_-20px_rgba(160,32,240,0.28)]">
          {/* Subtle Ambient Video Backdrop */}
          <div className="absolute inset-0 z-0 overflow-hidden">
            <video
              autoPlay
              loop
              muted
              playsInline
              poster={activeLook?.image || '/images/cta-bg.jpg'}
              className="w-full h-full object-cover object-center opacity-30 mix-blend-lighten scale-[1.03]"
              src="/images/hero-principal.mp4"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#050508] via-[#050508]/88 to-[#050508]/45" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050508] via-transparent to-[#050508]/40" />
            {/* Silk Ambient Violet Glow Waves */}
            <div className="pointer-events-none absolute -bottom-28 -left-20 w-[440px] h-[280px] rounded-full bg-[#A020F0]/25 blur-[95px]" />
            <div className="pointer-events-none absolute -top-24 right-1/4 w-[360px] h-[240px] rounded-full bg-[#D946EF]/15 blur-[95px]" />
          </div>

          {/* Right Protagonist Collection Showcase */}
          {activeLook && (
            <div className="hidden md:block absolute right-0 top-0 bottom-0 w-[48%] lg:w-[45%] z-0 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeLook.id}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="relative w-full h-full"
                >
                  <img
                    src={activeLook.image}
                    alt={activeLook.altText || activeLook.name}
                    className="w-full h-full object-cover object-top"
                  />
                  {/* Seamless Dark Fade Blend into Left Editorial Copy */}
                  <div className="absolute inset-0 bg-gradient-to-r from-[#050508] via-[#050508]/40 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050508]/90 via-transparent to-[#050508]/30" />
                </motion.div>
              </AnimatePresence>

              {/* Minimal Boutique Neon-Glass Look Label */}
              <button
                type="button"
                onClick={() => onSelectProduct?.(activeLook)}
                className="absolute bottom-8 right-8 z-20 bg-[#0B0B12]/80 hover:bg-[#101018] backdrop-blur-md border border-white/15 hover:border-[#A020F0]/70 rounded-2xl px-4 py-3 text-left transition-all group cursor-pointer shadow-[0_12px_32px_rgba(0,0,0,0.65)]"
              >
                <span className="font-sans text-[9px] uppercase tracking-[0.26em] text-[#C5A572] block">
                  En Portada · {activeLook.category}
                </span>
                <div className="flex items-center gap-4 mt-1">
                  <div>
                    <p className="font-serif text-lg text-white leading-tight group-hover:text-[#BC72FF] transition-colors">
                      {activeLook.name}
                    </p>
                    <p className="font-sans text-xs text-[#D0D0D8] tabular-nums">
                      S/ {activeLook.price.toFixed(2)}
                    </p>
                  </div>
                  <span className="w-8 h-8 rounded-full bg-white/10 group-hover:bg-[#A020F0] text-white flex items-center justify-center transition-colors">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </button>
            </div>
          )}

          {/* Left Editorial Content */}
          <div className="relative z-10 w-full px-7 sm:px-14 lg:px-20 py-12 sm:py-16">
            <AnimatePresence mode="wait">
              <motion.div
                key={slideIdx}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-xl"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.34em] text-[#C5A572] font-semibold">
                    {currentSlide.eyebrow}
                  </span>
                  <span className="w-10 h-[1px] bg-gradient-to-r from-[#C5A572] to-transparent" />
                </div>

                <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[64px] font-normal leading-[1.02] tracking-[-0.015em] text-white mb-5">
                  {currentSlide.titleLine1}
                  <br />
                  <span className="bg-gradient-to-r from-[#BC72FF] via-[#A020F0] to-[#D946EF] bg-clip-text text-transparent font-medium">
                    {currentSlide.titleHighlight}
                  </span>
                </h1>

                <p className="font-sans text-sm sm:text-base text-[#D0D0D8] max-w-md mb-8 font-light leading-relaxed">
                  {currentSlide.subtitle}
                </p>

                <div className="flex flex-wrap items-center gap-3.5">
                  <button
                    onClick={onVerColeccion}
                    className="btn-violet-glow rounded-full px-7 py-3.5 font-sans text-xs uppercase tracking-[0.2em] font-semibold flex items-center gap-2.5 cursor-pointer border border-[#D946EF]/40"
                  >
                    <span>{currentSlide.ctaLabel}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>

                  <button
                    onClick={onComprarWhatsApp}
                    className="rounded-full border border-[#C5A572]/45 bg-[#0B0B12]/70 hover:bg-[#C5A572]/15 hover:border-[#E5C995] text-[#E5C995] px-6 py-3.5 font-sans text-xs uppercase tracking-[0.18em] font-medium transition-all flex items-center gap-2 cursor-pointer backdrop-blur-sm"
                  >
                    <MessageCircle className="w-4 h-4 text-[#C5A572]" />
                    <span>Asesoría Privada</span>
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Left/Right Carousel Arrows */}
          <button
            type="button"
            onClick={handlePrev}
            className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-[#050508]/65 hover:bg-[#A020F0]/80 border border-white/15 hover:border-[#D946EF] text-white items-center justify-center transition-all cursor-pointer backdrop-blur-md"
            aria-label="Slide anterior"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-[#050508]/65 hover:bg-[#A020F0]/80 border border-white/15 hover:border-[#D946EF] text-white items-center justify-center transition-all cursor-pointer backdrop-blur-md"
            aria-label="Siguiente slide"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          {/* Bottom Carousel Pagination Dots */}
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
            {HERO_SLIDES.map((_, idx) => {
              const active = idx === slideIdx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSlideIdx(idx)}
                  className={`h-2 rounded-full transition-all cursor-pointer border-none ${
                    active
                      ? 'w-6 bg-gradient-to-r from-[#A020F0] to-[#D946EF] shadow-[0_0_10px_rgba(160,32,240,0.8)]'
                      : 'w-2 bg-white/25 hover:bg-white/50'
                  }`}
                  aria-label={`Ir al banner ${idx + 1}`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
