import React, { useState } from 'react';
import { Product } from '../types';
import { Search, X } from 'lucide-react';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  products,
  onSelectProduct,
}) => {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const results = query.trim()
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase()) ||
          p.refCode.toLowerCase().includes(query.toLowerCase()) ||
          p.description.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const popularTags = [
    'Fiesta y gala',
    'Curvy',
    'Satín',
    'Cortos',
    'Enterizos',
    'Verano',
  ];

  return (
    <div
      className="fixed inset-0 z-50 bg-[#050508]/80 backdrop-blur-md flex items-start justify-center pt-16 sm:pt-24 px-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[#0B0B12] text-white w-full max-w-2xl p-6 md:p-9 relative rounded-3xl border border-white/[0.12] shadow-[0_24px_70px_-15px_rgba(160,32,240,0.3)]"
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-[#92929E] hover:text-white transition-colors cursor-pointer bg-transparent border-none"
          aria-label="Cerrar buscador"
        >
          <X className="w-5 h-5 stroke-[1.75]" />
        </button>

        <span className="font-sans text-[10px] uppercase tracking-[0.28em] text-[#C5A572] block mb-1">
          Buscador JHARPE
        </span>
        <h3 className="font-editorial text-2xl sm:text-3xl text-white mb-6 font-normal">
          Buscar en JHARPE
        </h3>

        <div className="relative mb-6">
          <input
            type="text"
            autoFocus
            placeholder="Nombre del vestido, categoría o código..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-[#101018] border border-white/15 rounded-full pl-11 pr-5 py-3 font-sans text-sm text-white placeholder-[#92929E] focus:outline-none focus:border-[#A020F0] transition-colors"
          />
          <Search className="w-4 h-4 text-[#BC72FF] absolute left-4 top-1/2 -translate-y-1/2" />
        </div>

        {!query && (
          <div>
            <p className="font-sans text-[10px] uppercase tracking-[0.24em] text-[#92929E] font-semibold mb-3">
              Búsquedas Sugeridas
            </p>
            <div className="flex flex-wrap gap-2">
              {popularTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setQuery(tag)}
                  className="px-4 py-1.5 rounded-full bg-[#101018] border border-white/10 hover:border-[#A020F0] hover:text-[#BC72FF] transition-colors font-sans text-[11px] uppercase tracking-wider text-[#D0D0D8] cursor-pointer"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        )}

        {query && (
          <div className="max-h-80 overflow-y-auto no-scrollbar divide-y divide-white/[0.08]">
            <p className="font-sans text-[10px] uppercase tracking-[0.22em] text-[#BC72FF] font-semibold pb-2">
              {results.length} {results.length === 1 ? 'resultado' : 'resultados'}
            </p>

            {results.length === 0 ? (
              <p className="font-serif text-lg text-[#92929E] italic text-center py-8">
                No encontramos coincidencias para &ldquo;{query}&rdquo;.
              </p>
            ) : (
              results.map((product) => (
                <div
                  key={product.id}
                  onClick={() => {
                    onSelectProduct(product);
                    onClose();
                  }}
                  className="flex items-center gap-4 py-3 hover:bg-[#101018] rounded-xl transition-colors cursor-pointer px-2"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-12 h-16 object-cover rounded-lg shrink-0 bg-[#101018]"
                  />
                  <div className="min-w-0 flex-1">
                    <h4 className="font-serif text-lg text-white font-normal truncate">
                      {product.name}
                    </h4>
                    <p className="font-sans text-[11px] text-[#92929E] truncate">
                      {product.category} &nbsp;·&nbsp; {product.refCode}
                    </p>
                  </div>
                  <span className="font-sans text-xs font-semibold text-[#BC72FF] tabular-nums shrink-0">
                    S/ {product.price.toFixed(2)}
                  </span>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};
