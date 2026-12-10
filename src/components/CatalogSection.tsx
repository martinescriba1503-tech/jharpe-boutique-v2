import React, { useState, useMemo } from 'react';
import { Product } from '../types';
import { CATEGORIES as DEFAULT_CATEGORIES } from '../data/mockData';
import { matchesCategory } from '../constants/boutique';
import { ProductCard } from './ProductCard';
import {
  Search,
  ArrowUpDown,
  SlidersHorizontal,
  X,
  Sparkles,
} from 'lucide-react';

interface CatalogSectionProps {
  products: Product[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  wishlist: string[];
  onToggleWishlist: (productId: string) => void;
  categories?: string[];
}

type PriceRange = 'all' | 'under-200' | '200-300' | 'over-300';

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  products,
  selectedCategory,
  onSelectCategory,
  onSelectProduct,
  onAddToCart,
  wishlist,
  onToggleWishlist,
  categories: propCategories,
}) => {
  const [sortBy, setSortBy] = useState<'featured' | 'name' | 'price-asc' | 'price-desc'>('featured');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSize, setSelectedSize] = useState<string>('Todas');
  const [selectedColor, setSelectedColor] = useState<string>('Todos');
  const [priceRange, setPriceRange] = useState<PriceRange>('all');
  const [onlyFeatured, setOnlyFeatured] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const categories =
    propCategories && propCategories.length > 0 ? propCategories : DEFAULT_CATEGORIES;

  const availableSizeOptions = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => {
      p.availableSizes?.forEach((s) => {
        const clean = s.split('/')[0].trim();
        if (clean) set.add(clean);
      });
    });
    const order = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Única'];
    return [
      'Todas',
      ...Array.from(set).sort((a, b) => {
        const ia = order.indexOf(a);
        const ib = order.indexOf(b);
        if (ia !== -1 && ib !== -1) return ia - ib;
        if (ia !== -1) return -1;
        if (ib !== -1) return 1;
        return a.localeCompare(b);
      }),
    ];
  }, [products]);

  const availableColorOptions = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => {
      p.colors?.forEach((c) => {
        if (c.name && c.name.toLowerCase() !== 'consultar disponibilidad') {
          set.add(c.name.trim());
        }
      });
    });
    return ['Todos', ...Array.from(set).sort((a, b) => a.localeCompare(b))];
  }, [products]);

  const hasActiveFilters =
    selectedCategory !== 'Todos' ||
    searchQuery.trim() !== '' ||
    selectedSize !== 'Todas' ||
    selectedColor !== 'Todos' ||
    priceRange !== 'all' ||
    onlyFeatured;

  const clearAllFilters = () => {
    onSelectCategory('Todos');
    setSearchQuery('');
    setSelectedSize('Todas');
    setSelectedColor('Todos');
    setPriceRange('all');
    setOnlyFeatured(false);
  };

  const filteredProducts = useMemo(() => {
    let result = products;

    if (selectedCategory && selectedCategory !== 'Todos') {
      result = result.filter((p) => matchesCategory(p.category, selectedCategory));
    }

    if (onlyFeatured) {
      result = result.filter((p) => p.isFeatured);
    }

    if (selectedSize !== 'Todas') {
      result = result.filter((p) =>
        p.availableSizes?.some(
          (s) => s.split('/')[0].trim().toLowerCase() === selectedSize.toLowerCase()
        )
      );
    }

    if (selectedColor !== 'Todos') {
      result = result.filter((p) =>
        p.colors?.some((c) => c.name.toLowerCase() === selectedColor.toLowerCase())
      );
    }

    if (priceRange === 'under-200') {
      result = result.filter((p) => p.price < 200);
    } else if (priceRange === '200-300') {
      result = result.filter((p) => p.price >= 200 && p.price <= 300);
    } else if (priceRange === 'over-300') {
      result = result.filter((p) => p.price > 300);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.refCode.toLowerCase().includes(q)
      );
    }

    if (sortBy === 'featured') {
      result = [...result].sort((a, b) => Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured)));
    } else if (sortBy === 'price-asc') {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result = [...result].sort((a, b) => b.price - a.price);
    } else if (sortBy === 'name') {
      result = [...result].sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [
    products,
    selectedCategory,
    onlyFeatured,
    selectedSize,
    selectedColor,
    priceRange,
    searchQuery,
    sortBy,
  ]);

  return (
    <div className="min-h-screen bg-[#050508] text-white pt-10 sm:pt-12 pb-24 px-4 sm:px-8 lg:px-12">
      <div className="max-w-[1440px] mx-auto">
        {/* Editorial Intro Header */}
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/[0.08] pb-6">
          <div>
            <span className="font-sans text-[10px] uppercase tracking-[0.32em] text-[#C5A572] font-semibold block mb-2">
              JHARPE Boutique &nbsp;·&nbsp; Colección
            </span>
            <h1 className="font-editorial text-4xl sm:text-5xl text-white font-normal tracking-tight">
              {selectedCategory === 'Todos' ? 'Catálogo Completo' : selectedCategory}
            </h1>
            <p className="text-[#92929E] text-xs sm:text-sm mt-2 max-w-xl font-sans font-light">
              Prendas seleccionadas por su silueta, caída y acabados para ocasiones especiales y temporada.
            </p>
          </div>

          <span className="font-sans text-[11px] uppercase tracking-[0.22em] text-[#BC72FF] font-semibold shrink-0 tabular-nums">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'pieza' : 'piezas'}
          </span>
        </div>

        {/* Sticky Filter Bar */}
        <div className="sticky top-[88px] sm:top-[96px] z-30 bg-[#050508]/92 backdrop-blur-xl py-3.5 -mx-4 px-4 sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12 border-b border-white/[0.08] mb-10">
          {/* Pill Categories */}
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-3 border-b border-white/[0.06]">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => onSelectCategory(cat)}
                  className={`flex-shrink-0 px-4 py-2 rounded-full font-sans text-xs transition-all cursor-pointer border ${
                    isActive
                      ? 'btn-violet-glow border-[#D946EF]/50 font-semibold text-white'
                      : 'bg-[#0B0B12] border-white/[0.09] text-[#D0D0D8] hover:border-[#A020F0]/60 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Search, Filter Toggle & Sort Row */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-3">
            <div className="flex flex-1 min-w-[220px] items-center gap-3">
              <div className="relative flex-1 max-w-xs">
                <input
                  type="text"
                  placeholder="Buscar prenda o código..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-8 py-2 rounded-full font-sans text-xs bg-[#101018] border border-white/10 text-white placeholder-[#92929E] focus:outline-none focus:border-[#A020F0] transition-colors"
                />
                <Search className="w-3.5 h-3.5 text-[#BC72FF] absolute left-3 top-1/2 -translate-y-1/2" />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#92929E] hover:text-white cursor-pointer"
                    aria-label="Limpiar búsqueda"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <button
                onClick={() => setShowFilters((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full border font-sans text-[11px] uppercase tracking-[0.14em] transition-all cursor-pointer shrink-0 ${
                  showFilters ||
                  selectedSize !== 'Todas' ||
                  selectedColor !== 'Todos' ||
                  priceRange !== 'all' ||
                  onlyFeatured
                    ? 'btn-violet-glow border-[#D946EF]/50 font-semibold'
                    : 'bg-[#101018] border-white/10 text-[#D0D0D8] hover:border-[#A020F0]/60 hover:text-white'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Filtros</span>
              </button>
            </div>

            <div className="flex items-center gap-3">
              {hasActiveFilters && (
                <button
                  onClick={clearAllFilters}
                  className="font-sans text-[11px] uppercase tracking-[0.14em] text-[#BC72FF] hover:text-[#D946EF] hover:underline cursor-pointer bg-transparent border-none"
                >
                  Limpiar
                </button>
              )}

              <div className="flex items-center gap-2 border border-white/10 rounded-full px-3.5 py-2 bg-[#101018]">
                <ArrowUpDown className="w-3.5 h-3.5 text-[#C5A572]" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="bg-transparent font-sans text-[11px] uppercase tracking-wider text-white focus:outline-none cursor-pointer"
                  aria-label="Ordenar productos"
                >
                  <option value="featured" className="bg-[#0B0B12] text-white">
                    Destacados
                  </option>
                  <option value="name" className="bg-[#0B0B12] text-white">
                    Nombre: A - Z
                  </option>
                  <option value="price-asc" className="bg-[#0B0B12] text-white">
                    Precio: Menor a Mayor
                  </option>
                  <option value="price-desc" className="bg-[#0B0B12] text-white">
                    Precio: Mayor a Menor
                  </option>
                </select>
              </div>
            </div>
          </div>

          {/* Expandable Filters Panel */}
          {showFilters && (
            <div className="mt-3 pt-3 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs font-sans">
              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-[#92929E] mb-1.5 font-semibold">
                  Talla
                </label>
                <select
                  value={selectedSize}
                  onChange={(e) => setSelectedSize(e.target.value)}
                  className="w-full bg-[#101018] border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#A020F0]"
                >
                  {availableSizeOptions.map((sz) => (
                    <option key={sz} value={sz} className="bg-[#0B0B12] text-white">
                      {sz === 'Todas' ? 'Todas las tallas' : `Talla ${sz}`}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-[#92929E] mb-1.5 font-semibold">
                  Precio
                </label>
                <select
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value as PriceRange)}
                  className="w-full bg-[#101018] border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#A020F0]"
                >
                  <option value="all" className="bg-[#0B0B12] text-white">
                    Todos los precios
                  </option>
                  <option value="under-200" className="bg-[#0B0B12] text-white">
                    Menos de S/ 200
                  </option>
                  <option value="200-300" className="bg-[#0B0B12] text-white">
                    S/ 200 - S/ 300
                  </option>
                  <option value="over-300" className="bg-[#0B0B12] text-white">
                    Más de S/ 300
                  </option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-[#92929E] mb-1.5 font-semibold">
                  Color
                </label>
                <select
                  value={selectedColor}
                  onChange={(e) => setSelectedColor(e.target.value)}
                  className="w-full bg-[#101018] border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#A020F0]"
                >
                  {availableColorOptions.map((col) => (
                    <option key={col} value={col} className="bg-[#0B0B12] text-white">
                      {col === 'Todos' ? 'Todos los colores' : col}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-end">
                <button
                  type="button"
                  onClick={() => setOnlyFeatured((v) => !v)}
                  className={`w-full py-2 px-3 rounded-xl border text-[11px] uppercase tracking-[0.16em] flex items-center justify-center gap-2 transition-all cursor-pointer ${
                    onlyFeatured
                      ? 'btn-violet-glow border-[#D946EF]/50 font-semibold'
                      : 'bg-[#101018] border-white/10 text-[#D0D0D8] hover:border-[#A020F0]/60'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Solo destacados</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-24 rounded-3xl border border-white/[0.08] bg-[#0B0B12] px-6">
            <Sparkles className="w-7 h-7 text-[#BC72FF] mx-auto mb-3" />
            <p className="font-editorial text-2xl sm:text-3xl text-white mb-2">
              Sin coincidencias en la colección
            </p>
            <p className="text-[#92929E] text-xs sm:text-sm mb-6 font-sans">
              Ajusta los filtros o explora todas las categorías disponibles.
            </p>
            <button
              onClick={clearAllFilters}
              className="btn-violet-glow rounded-full px-7 py-3.5 font-sans text-[11px] font-semibold uppercase tracking-[0.2em] cursor-pointer border-none"
            >
              Ver todo el catálogo
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlisted={wishlist.includes(product.id)}
                onToggleWishlist={onToggleWishlist}
                onSelectProduct={onSelectProduct}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
