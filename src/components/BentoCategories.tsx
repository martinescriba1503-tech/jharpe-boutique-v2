import React from 'react';
import { motion } from 'motion/react';
import { Product } from '../types';
import { CATEGORY_TILES, PRODUCTS as DEFAULT_PRODUCTS } from '../data/mockData';
import { matchesCategory } from '../constants/boutique';
import { ArrowUpRight } from 'lucide-react';

interface BentoCategoriesProps {
  products?: Product[];
  onSelectCategory: (category: string) => void;
}

export const BentoCategories: React.FC<BentoCategoriesProps> = ({
  products = DEFAULT_PRODUCTS,
  onSelectCategory,
}) => {
  const hashCategory = (str: string): number => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    return Math.abs(hash);
  };

  const getCategoryInfo = (categoryName: string, fallbackUrl: string) => {
    const categoryProducts = products.filter((p) => matchesCategory(p.category, categoryName));

    if (categoryProducts.length > 0) {
      const featured = categoryProducts.find((p) => p.isFeatured);
      const chosen =
        featured || categoryProducts[hashCategory(categoryName) % categoryProducts.length];
      return {
        imageUrl: chosen.image,
        count: categoryProducts.length,
      };
    }

    return {
      imageUrl: fallbackUrl,
      count: 0,
    };
  };

  return (
    <section className="bg-[#050508] py-16 sm:py-22 px-4 sm:px-8 lg:px-12 border-t border-white/[0.06]">
      <div className="max-w-[1440px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4 border-b border-white/[0.08] pb-6"
        >
          <div>
            <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-[#C5A572] mb-2 block font-semibold">
              Universos JHARPE
            </span>
            <h2 className="font-editorial text-3xl sm:text-5xl text-white font-normal tracking-tight">
              Colecciones{' '}
              <span className="italic text-[#BC72FF] font-light">Exclusivas</span>
            </h2>
          </div>

          <p className="font-sans text-xs sm:text-sm text-[#92929E] max-w-sm font-light">
            Explora nuestras líneas curadas por ocasión, silueta y temporada.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-5">
          {CATEGORY_TILES.map((tile, idx) => {
            const { imageUrl, count } = getCategoryInfo(tile.category, tile.imageUrl);
            const indexLabel = String(idx + 1).padStart(2, '0');

            return (
              <motion.div
                key={tile.category}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.55,
                  delay: Math.min(idx * 0.035, 0.2),
                  ease: [0.22, 1, 0.36, 1],
                }}
                onClick={() => onSelectCategory(tile.category)}
                className={`card-obsidian relative group cursor-pointer rounded-2xl overflow-hidden aspect-[3/4] md:aspect-[4/4.6] ${
                  tile.colSpan || ''
                }`}
              >
                <img
                  src={imageUrl}
                  alt={tile.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050508]/90 via-[#050508]/25 to-transparent transition-opacity" />

                <span className="absolute top-3.5 left-4 font-sans text-[10px] tracking-[0.25em] text-[#E5C995]">
                  {indexLabel}
                </span>

                <div className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-[#050508]/75 border border-white/15 group-hover:bg-[#A020F0] group-hover:border-[#D946EF] text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>

                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6 flex flex-col justify-end text-left">
                  <span className="font-sans text-[9px] sm:text-[10px] uppercase tracking-[0.22em] text-[#BC72FF] font-semibold mb-1">
                    {count > 0 ? `${count} ${count === 1 ? 'diseño' : 'diseños'}` : 'Próximamente'}
                  </span>
                  <h3 className="font-editorial text-lg sm:text-2xl text-white font-normal leading-tight group-hover:text-[#E5C995] transition-colors">
                    {tile.title}
                  </h3>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
