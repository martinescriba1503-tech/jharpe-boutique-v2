import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Product } from '../types';
import { CATEGORIES as DEFAULT_CATEGORIES } from '../data/mockData';
import { matchesCategory } from '../constants/boutique';
import { ProductCard } from './ProductCard';
import {
  ArrowRight,
  LayoutGrid,
  Sparkles,
  ShoppingBag,
  Scissors,
  HeartHandshake,
  Sun,
  Layers,
  Plane,
  Snowflake,
  Gem,
} from 'lucide-react';

interface FeaturedCarouselProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  wishlist: string[];
  onToggleWishlist: (productId: string) => void;
  onViewAll: () => void;
  onSelectCategory: (category: string) => void;
  categories?: string[];
}

function getCategoryIcon(cat: string) {
  const lower = cat.toLowerCase();
  if (lower === 'todos') return <LayoutGrid className="w-3.5 h-3.5" />;
  if (lower.includes('fiesta')) return <Sparkles className="w-3.5 h-3.5" />;
  if (lower.includes('accesorio') || lower.includes('cartera')) return <ShoppingBag className="w-3.5 h-3.5" />;
  if (lower.includes('corto')) return <Scissors className="w-3.5 h-3.5" />;
  if (lower.includes('curvy')) return <HeartHandshake className="w-3.5 h-3.5" />;
  if (lower.includes('verano')) return <Sun className="w-3.5 h-3.5" />;
  if (lower.includes('conjunto')) return <Layers className="w-3.5 h-3.5" />;
  if (lower.includes('importado')) return <Plane className="w-3.5 h-3.5" />;
  if (lower.includes('invierno')) return <Snowflake className="w-3.5 h-3.5" />;
  return <Gem className="w-3.5 h-3.5" />;
}

export const FeaturedCarousel: React.FC<FeaturedCarouselProps> = ({
  products,
  onSelectProduct,
  onAddToCart,
  wishlist,
  onToggleWishlist,
  onViewAll,
  onSelectCategory,
  categories: propCategories,
}) => {
  const [activePill, setActivePill] = useState<string>('Todos');
  const categories =
    propCategories && propCategories.length > 0 ? propCategories : DEFAULT_CATEGORIES;

  const displayedProducts = useMemo(() => {
    const pool =
      activePill === 'Todos'
        ? products.filter((p) => p.isFeatured)
        : products.filter((p) => matchesCategory(p.category, activePill));
    const source = pool.length > 0 ? pool : products;

    if (activePill === 'Todos') {
      const picked: Product[] = [];
      const seenCategories = new Set<string>();
      for (const p of source) {
        const key = p.category.toLowerCase().trim();
        if (!seenCategories.has(key)) {
          picked.push(p);
          seenCategories.add(key);
        }
        if (picked.length >= 8) break;
      }
      for (const p of source) {
        if (picked.length >= 8) break;
        if (!picked.some((x) => x.id === p.id)) picked.push(p);
      }
      return picked;
    }

    return source.slice(0, 8);
  }, [products, activePill]);

  if (products.length === 0) return null;

  return (
    <section id="productos-destacados" className="bg-[#050508] pb-16 sm:pb-20 pt-2">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Category Pill Strip (matching visual reference) */}
        <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-8">
          {categories.map((cat) => {
            const isActive = activePill === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActivePill(cat)}
                className={`flex-shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-full font-sans text-xs transition-all cursor-pointer border ${
                  isActive
                    ? 'btn-violet-glow border-[#D946EF]/50 font-semibold text-white'
                    : 'bg-[#0B0B12] border-white/[0.10] text-[#D0D0D8] hover:border-[#A020F0]/60 hover:text-white'
                }`}
              >
                <span className={isActive ? 'text-white' : 'text-[#D0D0D8]'}>
                  {getCategoryIcon(cat)}
                </span>
                <span className="whitespace-nowrap">{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 gap-4"
        >
          <div>
            <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-[#C5A572] mb-1.5 block font-semibold">
              Selección Exclusiva
            </span>
            <h2 className="font-editorial text-2xl sm:text-4xl text-white font-normal tracking-tight">
              {activePill === 'Todos' ? 'Piezas Destacadas' : activePill}
            </h2>
          </div>

          <button
            onClick={() => {
              if (activePill !== 'Todos') {
                onSelectCategory(activePill);
              } else {
                onViewAll();
              }
            }}
            className="group inline-flex items-center gap-2 font-sans text-xs uppercase tracking-[0.2em] text-[#BC72FF] hover:text-[#D946EF] transition-colors cursor-pointer bg-transparent border-none p-0"
          >
            <span>Ver catálogo completo</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>

        {/* 4-Column Responsive Obsidian Card Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {displayedProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isWishlisted={wishlist.includes(product.id)}
              onToggleWishlist={onToggleWishlist}
              onSelectProduct={onSelectProduct}
              onAddToCart={onAddToCart}
              onSelectCategory={onSelectCategory}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
