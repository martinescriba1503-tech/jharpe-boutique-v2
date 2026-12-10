import React, { useMemo } from 'react';
import { motion } from 'motion/react';
import { Product } from '../types';
import { ArrowRight } from 'lucide-react';

interface EditorialStatementProps {
  products?: Product[];
  onExploreGala?: () => void;
  onSelectProduct?: (product: Product) => void;
}

export const EditorialStatement: React.FC<EditorialStatementProps> = ({
  products = [],
  onExploreGala,
  onSelectProduct,
}) => {
  const editorialLook = useMemo(() => {
    const featured = products.filter((p) => p.isFeatured);
    return featured[2] || featured[1] || products[0] || null;
  }, [products]);

  return (
    <section className="bg-[#0B0B12] border-y border-white/[0.08] relative overflow-hidden">
      <div className="pointer-events-none absolute -top-24 right-0 w-96 h-96 rounded-full bg-[#A020F0]/10 blur-[110px]" />
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-16 sm:py-22 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Portrait Photography Spread */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            {editorialLook ? (
              <div
                onClick={() => onSelectProduct?.(editorialLook)}
                className="card-obsidian group relative aspect-[3/4] rounded-2xl overflow-hidden cursor-pointer"
              >
                <img
                  src={editorialLook.image}
                  alt={editorialLook.altText || editorialLook.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050508]/90 via-transparent to-transparent opacity-90" />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-white">
                  <div>
                    <span className="font-sans text-[9px] uppercase tracking-[0.26em] text-[#C5A572] block mb-0.5">
                      Pieza Editorial
                    </span>
                    <p className="font-serif text-xl">{editorialLook.name}</p>
                  </div>
                  <span className="font-sans text-xs tabular-nums text-[#BC72FF] font-semibold">
                    S/ {editorialLook.price.toFixed(2)}
                  </span>
                </div>
              </div>
            ) : (
              <div className="aspect-[3/4] rounded-2xl bg-[#101018] border border-white/10 overflow-hidden">
                <img
                  src="/images/community-detail.jpg"
                  alt="Atelier JHARPE"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </motion.div>

          {/* Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 lg:pl-8 space-y-6"
          >
            <div className="flex items-center gap-3">
              <span className="w-8 h-[1px] bg-[#C5A572]" />
              <span className="font-sans text-[10px] uppercase tracking-[0.32em] text-[#C5A572] font-semibold">
                Atelier &amp; Curaduría
              </span>
            </div>

            <h2 className="font-editorial text-3xl sm:text-5xl lg:text-[52px] text-white font-normal leading-[1.08] tracking-tight">
              Vestidos pensados para{' '}
              <span className="italic font-light text-[#BC72FF]">realzar tu silueta</span> con caída impecable.
            </h2>

            <p className="font-sans text-sm sm:text-base text-[#D0D0D8] font-light leading-relaxed max-w-xl">
              En JHARPE Boutique seleccionamos cada pieza por la nobleza de sus textiles —satín, tul licrado, scuba y paño italiano— logrando equilibrio entre estructura, comodidad y presencia en cada evento.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-6">
              {onExploreGala && (
                <button
                  onClick={onExploreGala}
                  className="btn-violet-glow rounded-full inline-flex items-center gap-3 px-7 py-3.5 font-sans text-[11px] uppercase tracking-[0.2em] font-semibold cursor-pointer border border-[#D946EF]/40"
                >
                  <span>Descubrir Colección</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}

              <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-[#C5A572]">
                Asesoría en tallas XS a XXL
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
