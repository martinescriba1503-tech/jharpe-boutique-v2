import React from 'react';
import { ViewTab } from '../types';
import { CATEGORIES } from '../data/mockData';
import { X, MessageCircle, MapPin } from 'lucide-react';
import { STORE_INFO, buildWhatsAppUrl } from '../constants/boutique';

interface NavigationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  currentTab: ViewTab;
  onSelectTab: (tab: ViewTab) => void;
  onSelectCategory: (category: string) => void;
  theme?: 'light' | 'dark';
  onToggleTheme?: () => void;
  categories?: string[];
}

export const NavigationDrawer: React.FC<NavigationDrawerProps> = ({
  isOpen,
  onClose,
  currentTab,
  onSelectTab,
  onSelectCategory,
  categories: propCategories,
}) => {
  if (!isOpen) return null;

  const categories = (propCategories || CATEGORIES).filter((c) => c !== 'Todos');

  const handleNavClick = (tab: ViewTab) => {
    onSelectTab(tab);
    onClose();
  };

  const handleCategoryClick = (cat: string) => {
    onSelectCategory(cat);
    onSelectTab('catalog');
    onClose();
  };

  const navLinks: { id: ViewTab; label: string }[] = [
    { id: 'home', label: 'Inicio' },
    { id: 'catalog', label: 'Colección Completa' },
    { id: 'how-to-buy', label: 'Cómo Comprar' },
    { id: 'size-guide', label: 'Guía de Tallas' },
    { id: 'receipt', label: 'Comprobante Oficial' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex">
      <div
        className="fixed inset-0 bg-[#050508]/75 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="relative w-full max-w-md bg-[#0B0B12] text-white h-full border-r border-white/[0.10] flex flex-col justify-between p-7 sm:p-10 z-10 overflow-y-auto shadow-[0_0_50px_rgba(160,32,240,0.2)]">
        <div>
          <div className="flex justify-between items-center border-b border-white/[0.08] pb-6 mb-8">
            <div>
              <span className="font-editorial text-2xl tracking-[0.32em] font-normal uppercase text-white block">
                JHARPE
              </span>
              <span className="font-sans text-[10px] tracking-[0.26em] uppercase text-[#C5A572]">
                Boutique Alta Costura
              </span>
            </div>

            <button
              onClick={onClose}
              className="p-2 text-[#92929E] hover:text-[#BC72FF] transition-colors cursor-pointer bg-transparent border-none"
              aria-label="Cerrar menú"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex flex-col gap-3 mb-9">
            <p className="font-sans text-[10px] uppercase tracking-[0.28em] text-[#C5A572] font-semibold mb-1">
              Explorar
            </p>
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`text-left font-serif text-2xl tracking-wide transition-colors cursor-pointer bg-transparent border-none py-0.5 ${
                  currentTab === link.id
                    ? 'text-[#BC72FF] italic'
                    : 'text-white hover:text-[#BC72FF]'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="border-t border-white/[0.08] pt-7">
            <p className="font-sans text-[10px] uppercase tracking-[0.28em] text-[#C5A572] font-semibold mb-4">
              Categorías
            </p>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleCategoryClick(cat)}
                  className="text-left font-sans text-xs text-[#D0D0D8] hover:text-[#BC72FF] py-1.5 border-b border-transparent hover:border-[#A020F0]/60 transition-colors cursor-pointer bg-transparent"
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/[0.08] pt-6 space-y-5">
          <div className="text-xs text-[#92929E] font-sans space-y-1">
            <p className="text-[#C5A572] font-semibold uppercase tracking-[0.22em] text-[10px] flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" />
              Boutique Lima
            </p>
            <p className="text-white font-medium">{STORE_INFO.addressLine1}</p>
            <p>
              {STORE_INFO.addressLine2}, {STORE_INFO.district}
            </p>
            <p className="text-[11px] opacity-80">({STORE_INFO.reference})</p>
          </div>

          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noreferrer"
            className="btn-violet-glow rounded-full inline-flex items-center justify-center gap-2.5 w-full py-3.5 px-6 font-sans text-[11px] uppercase tracking-[0.22em] font-semibold"
          >
            <MessageCircle className="w-4 h-4" />
            Atención por WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
};
