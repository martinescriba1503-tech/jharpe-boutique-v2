import React, { useState } from 'react';
import { Product } from '../types';
import { Heart, ShoppingBag, Eye, CheckCircle2 } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onSelectCategory?: (category: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isWishlisted,
  onToggleWishlist,
  onSelectProduct,
  onAddToCart,
  onSelectCategory,
}) => {
  const [justAdded, setJustAdded] = useState(false);

  const secondaryImage =
    product.images && product.images.length > 1 ? product.images[1] : null;
  const cleanSizes =
    product.availableSizes?.map((s) => s.split('/')[0].trim()).filter(Boolean) || [];
  const hasPromo = Boolean(product.previousPrice && product.previousPrice > product.price);
  const badgeText = hasPromo
    ? 'Oferta'
    : product.tag
    ? product.tag
    : product.isFeatured
    ? 'Nuevo'
    : null;

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1600);
  };

  return (
    <article className="card-obsidian rounded-2xl overflow-hidden flex flex-col justify-between group">
      {/* Portrait Gallery Image */}
      <div>
        <div
          onClick={() => onSelectProduct(product)}
          className="relative aspect-[3/4] overflow-hidden bg-[#101018] cursor-pointer"
        >
          <img
            src={product.image}
            alt={product.altText || product.name}
            loading="lazy"
            className={`w-full h-full object-cover transition-all duration-700 ease-out ${
              secondaryImage ? 'group-hover:opacity-0' : 'group-hover:scale-[1.05]'
            }`}
          />
          {secondaryImage && (
            <img
              src={secondaryImage}
              alt={`${product.name} vista alternativa`}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 group-hover:scale-[1.05] transition-all duration-700 ease-out"
            />
          )}

          {/* Subtle bottom ambient dark vignette */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0B0B12]/70 to-transparent opacity-80" />

          {/* Badge: Nuevo / Oferta / Tag */}
          {badgeText && (
            <span className="absolute top-3 left-3 z-10 px-3 py-1 rounded-full text-[10px] font-sans font-semibold tracking-wide bg-gradient-to-r from-[#A020F0] to-[#8000D7] text-white shadow-[0_0_16px_rgba(160,32,240,0.55)]">
              {badgeText}
            </span>
          )}

          {/* Top-right Heart Wishlist Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleWishlist(product.id);
            }}
            className={`absolute top-3 right-3 z-10 w-8 h-8 rounded-full backdrop-blur-md border flex items-center justify-center transition-all active:scale-90 cursor-pointer ${
              isWishlisted
                ? 'bg-[#A020F0]/25 border-[#D946EF] text-[#D946EF] shadow-[0_0_12px_rgba(217,70,239,0.5)]'
                : 'bg-[#050508]/65 border-white/15 text-white hover:border-[#A020F0] hover:text-[#BC72FF]'
            }`}
            aria-label="Añadir a favoritos"
          >
            <Heart
              className={`w-4 h-4 stroke-[1.75] ${
                isWishlisted ? 'fill-[#D946EF] text-[#D946EF]' : ''
              }`}
            />
          </button>

          {/* Subtle Quick-View Pill on Hover (Desktop) */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelectProduct(product);
            }}
            className="hidden sm:inline-flex items-center gap-1.5 absolute bottom-3 right-3 z-10 px-3 py-1.5 rounded-full bg-[#050508]/80 hover:bg-[#A020F0] backdrop-blur-md border border-white/15 text-[10px] font-sans uppercase tracking-[0.14em] text-white opacity-0 group-hover:opacity-100 transition-all duration-300 cursor-pointer"
          >
            <Eye className="w-3 h-3" />
            <span>Vista rápida</span>
          </button>
        </div>

        {/* Details Block */}
        <div className="p-3.5 sm:p-4 space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            {onSelectCategory ? (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectCategory(product.category);
                }}
                className="font-sans text-[10px] uppercase tracking-[0.16em] text-[#BC72FF] hover:text-[#D946EF] font-semibold truncate text-left bg-transparent border-none p-0 cursor-pointer transition-colors"
              >
                {product.category}
              </button>
            ) : (
              <span className="font-sans text-[10px] uppercase tracking-[0.16em] text-[#BC72FF] font-semibold truncate">
                {product.category}
              </span>
            )}
            <span className="hidden sm:inline font-mono text-[9px] text-[#92929E] truncate">
              {product.refCode}
            </span>
          </div>

          <div className="flex items-baseline justify-between gap-2">
            <h3
              onClick={() => onSelectProduct(product)}
              className="font-serif text-base sm:text-lg text-white group-hover:text-[#E5C995] transition-colors cursor-pointer truncate font-medium"
              title={product.name}
            >
              {product.name}
            </h3>

            <div className="text-right shrink-0 flex items-baseline gap-1.5">
              {hasPromo && (
                <span className="font-sans text-[11px] text-[#92929E] line-through tabular-nums">
                  S/ {product.previousPrice!.toFixed(2)}
                </span>
              )}
              <span
                className={`font-sans text-xs sm:text-sm font-semibold tabular-nums ${
                  hasPromo ? 'text-[#D946EF]' : 'text-white'
                }`}
              >
                S/ {product.price.toFixed(2)}
              </span>
            </div>
          </div>

          {cleanSizes.length > 0 && (
            <p className="font-sans text-[11px] text-[#92929E] tracking-wide truncate">
              Tallas: {cleanSizes.join(' - ')}
            </p>
          )}
        </div>
      </div>

      {/* Add to Cart Pill Button */}
      <div className="px-3.5 sm:px-4 pb-3.5 sm:pb-4 pt-1">
        <button
          type="button"
          onClick={handleAdd}
          className={`w-full py-2.5 px-3 rounded-full font-sans text-xs font-medium tracking-wide transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer border ${
            justAdded
              ? 'btn-violet-glow border-[#D946EF] text-white'
              : 'bg-[#101018] border-white/15 text-white hover:bg-gradient-to-r hover:from-[#A020F0] hover:to-[#8000D7] hover:border-transparent hover:shadow-[0_0_20px_rgba(160,32,240,0.45)]'
          }`}
        >
          {justAdded ? (
            <>
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Añadido</span>
            </>
          ) : (
            <>
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Agregar al carrito</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
};
