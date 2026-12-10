import React, { useState, useEffect } from 'react';
import { Product } from '../types';
import { STORE_INFO, buildProductWhatsAppUrl } from '../constants/boutique';
import {
  X,
  ChevronLeft,
  ChevronRight,
  ShoppingBag,
  MessageCircle,
  Ruler,
  Check,
} from 'lucide-react';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (
    product: Product,
    selectedSize: string,
    selectedColor?: string,
    quantity?: number
  ) => void;
  onOpenSizeGuide: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onOpenSizeGuide,
}) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const cleanSize = (rawSize: string) => {
    if (!rawSize) return '';
    return rawSize.split('/')[0].trim();
  };

  const formattedSizes = product?.availableSizes?.map(cleanSize).filter(Boolean) || [];
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedColor, setSelectedColor] = useState('');

  useEffect(() => {
    if (product) {
      setActiveImageIndex(0);
      setQuantity(1);
      if (product.availableSizes && product.availableSizes.length > 0) {
        setSelectedSize(cleanSize(product.availableSizes[0]));
      }
      if (product.colors && product.colors.length > 0) {
        setSelectedColor(product.colors[0].name);
      }
    }
  }, [product]);

  if (!product) return null;

  const galleryImages =
    product.images && product.images.length > 0 ? product.images : [product.image];

  const handlePrevImage = () => {
    setActiveImageIndex((prev) => (prev === 0 ? galleryImages.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    setActiveImageIndex((prev) => (prev === galleryImages.length - 1 ? 0 : prev + 1));
  };

  const isAvailable = product.isAvailable !== false;
  const hasPromo = Boolean(product.previousPrice && product.previousPrice > product.price);

  return (
    <div
      className="fixed inset-0 z-50 bg-[#050508]/80 backdrop-blur-md flex items-center justify-center p-2 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[#0B0B12] text-white w-full max-w-5xl relative overflow-hidden my-auto rounded-3xl border border-white/[0.12] shadow-[0_24px_70px_-15px_rgba(160,32,240,0.3)]"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-30 p-2.5 rounded-full bg-[#050508]/85 border border-white/15 text-white hover:border-[#A020F0] hover:text-[#BC72FF] transition-colors cursor-pointer"
          aria-label="Cerrar detalle"
        >
          <X className="w-5 h-5 stroke-[1.75]" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Gallery Column */}
          <div className="lg:col-span-7 bg-[#050508] flex flex-col justify-between p-4 sm:p-6 border-b lg:border-b-0 lg:border-r border-white/[0.08]">
            <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-[#101018] border border-white/[0.06]">
              {galleryImages.map((imgUrl, idx) => (
                <img
                  key={idx}
                  src={imgUrl}
                  alt={`${product.altText || product.name} - Vista ${idx + 1}`}
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                    idx === activeImageIndex
                      ? 'opacity-100 z-10'
                      : 'opacity-0 z-0 pointer-events-none'
                  }`}
                />
              ))}

              {(product.tag || hasPromo) && (
                <span className="absolute top-4 left-4 z-20 px-3 py-1 rounded-full text-[10px] font-sans font-semibold tracking-wide bg-gradient-to-r from-[#A020F0] to-[#8000D7] text-white shadow-[0_0_16px_rgba(160,32,240,0.55)]">
                  {hasPromo ? 'Oferta' : product.tag}
                </span>
              )}

              {galleryImages.length > 1 && (
                <>
                  <button
                    onClick={handlePrevImage}
                    className="absolute left-3 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-[#050508]/75 hover:bg-[#A020F0] text-white border border-white/15 transition-colors cursor-pointer"
                    aria-label="Imagen anterior"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleNextImage}
                    className="absolute right-3 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-[#050508]/75 hover:bg-[#A020F0] text-white border border-white/15 transition-colors cursor-pointer"
                    aria-label="Siguiente imagen"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>

                  <span className="absolute bottom-3.5 right-3.5 z-20 rounded-full bg-[#050508]/80 border border-white/10 text-white text-[10px] font-sans px-3 py-1 uppercase tracking-[0.2em]">
                    {activeImageIndex + 1} / {galleryImages.length}
                  </span>
                </>
              )}
            </div>

            {galleryImages.length > 1 && (
              <div className="mt-4 flex items-center justify-center gap-2.5 overflow-x-auto py-1">
                {galleryImages.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative flex-shrink-0 w-16 h-20 sm:w-20 sm:h-24 rounded-xl overflow-hidden border transition-all cursor-pointer ${
                      idx === activeImageIndex
                        ? 'border-[#A020F0] shadow-[0_0_12px_rgba(160,32,240,0.45)] opacity-100'
                        : 'border-white/10 opacity-55 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={imgUrl}
                      alt={`Miniatura ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details Column */}
          <div className="lg:col-span-5 p-6 sm:p-9 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="font-sans text-[10px] uppercase tracking-[0.24em] text-[#BC72FF] font-semibold">
                  {product.category}
                </span>
                <span className="font-mono text-[10px] text-[#92929E]">{product.refCode}</span>
              </div>

              <h2 className="font-editorial text-3xl sm:text-4xl text-white font-normal mb-2 leading-tight">
                {product.name}
              </h2>

              <div className="flex items-baseline gap-3 mb-4">
                <span
                  className={`font-sans text-2xl font-semibold tabular-nums ${
                    hasPromo ? 'text-[#D946EF]' : 'text-white'
                  }`}
                >
                  S/ {product.price.toFixed(2)}
                </span>
                {hasPromo && (
                  <span className="font-sans text-sm text-[#92929E] line-through tabular-nums">
                    S/ {product.previousPrice!.toFixed(2)}
                  </span>
                )}
              </div>

              <div className="inline-flex items-center gap-1.5 text-[10px] font-sans uppercase tracking-[0.18em] mb-5 px-3 py-1 rounded-full bg-[#101018] border border-white/10 text-[#D0D0D8]">
                <Check className="w-3.5 h-3.5 text-[#BC72FF]" />
                <span>{isAvailable ? 'Disponible para pedido' : 'Consultar disponibilidad'}</span>
              </div>

              <p className="font-sans text-sm text-[#D0D0D8] leading-relaxed font-light mb-6 border-y border-white/[0.08] py-4">
                {product.description}
              </p>

              {/* Colors */}
              {product.colors && product.colors.length > 0 && (
                <div className="mb-5">
                  <label className="block font-sans text-[10px] uppercase tracking-[0.2em] text-[#92929E] mb-2.5 font-semibold">
                    Color: <span className="text-white">{selectedColor}</span>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {product.colors.map((c) => (
                      <button
                        key={c.name}
                        type="button"
                        onClick={() => setSelectedColor(c.name)}
                        className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-sans transition-all cursor-pointer ${
                          selectedColor === c.name
                            ? 'border-[#A020F0] bg-[#A020F0]/15 text-white font-medium shadow-[0_0_12px_rgba(160,32,240,0.3)]'
                            : 'border-white/10 bg-[#101018] text-[#D0D0D8] hover:border-[#A020F0]/50 hover:text-white'
                        }`}
                      >
                        <span
                          className="w-3 h-3 rounded-full border border-white/25 shrink-0"
                          style={{ backgroundColor: c.hex }}
                        />
                        <span>{c.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Sizes */}
              {formattedSizes.length > 0 && (
                <div className="mb-5">
                  <div className="flex justify-between items-center mb-2.5">
                    <label className="font-sans text-[10px] uppercase tracking-[0.2em] text-[#92929E] font-semibold">
                      Talla
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenSizeGuide();
                      }}
                      className="inline-flex items-center gap-1 font-sans text-[10px] text-[#C5A572] hover:text-[#E5C995] hover:underline uppercase tracking-[0.18em] font-semibold cursor-pointer bg-transparent border-none p-0"
                    >
                      <Ruler className="w-3.5 h-3.5" />
                      Guía de Tallas
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {formattedSizes.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSelectedSize(s)}
                        className={`min-w-[48px] px-4 py-2 rounded-full font-sans text-xs uppercase tracking-wider transition-all cursor-pointer border ${
                          selectedSize === s
                            ? 'btn-violet-glow border-[#D946EF]/50 font-semibold'
                            : 'bg-[#101018] text-[#D0D0D8] border-white/10 hover:border-[#A020F0]/60 hover:text-white'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity */}
              <div>
                <label className="block font-sans text-[10px] uppercase tracking-[0.2em] text-[#92929E] mb-2 font-semibold">
                  Cantidad
                </label>
                <div className="inline-flex items-center rounded-full border border-white/10 bg-[#101018] overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="px-4 py-2 text-sm text-white hover:bg-[#A020F0]/25 transition-colors cursor-pointer bg-transparent border-none"
                    aria-label="Disminuir cantidad"
                  >
                    −
                  </button>
                  <span className="px-4 text-xs font-semibold font-sans text-white tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="px-4 py-2 text-sm text-white hover:bg-[#A020F0]/25 transition-colors cursor-pointer bg-transparent border-none"
                    aria-label="Aumentar cantidad"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="space-y-3 pt-2">
              <button
                onClick={() => {
                  onAddToCart(product, selectedSize, selectedColor, quantity);
                  onClose();
                }}
                className="btn-violet-glow rounded-full w-full py-4 font-sans text-[11px] uppercase tracking-[0.22em] font-semibold flex items-center justify-center gap-2 cursor-pointer border border-[#D946EF]/40"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Añadir a la bolsa</span>
              </button>

              <a
                href={buildProductWhatsAppUrl(product, selectedSize, selectedColor, quantity)}
                target="_blank"
                rel="noreferrer"
                className="w-full rounded-full border border-[#C5A572]/45 bg-[#101018] hover:bg-[#C5A572]/10 hover:border-[#E5C995] text-[#E5C995] py-3.5 font-sans text-[11px] uppercase tracking-[0.2em] font-medium transition-all flex items-center justify-center gap-2 text-center"
              >
                <MessageCircle className="w-4 h-4 text-[#C5A572]" />
                <span>Consultar por WhatsApp</span>
              </a>

              <p className="font-sans text-[11px] text-[#92929E] text-center leading-relaxed pt-1">
                {STORE_INFO.deliveryPolicy}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
