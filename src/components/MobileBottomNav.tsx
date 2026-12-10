import React from 'react';
import { ViewTab } from '../types';
import { Home, Sparkles, HelpCircle, ShoppingBag, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../constants/boutique';

interface MobileBottomNavProps {
  currentTab: ViewTab;
  onSelectTab: (tab: ViewTab) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenSearch: () => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  currentTab,
  onSelectTab,
  cartCount,
  onOpenCart,
}) => {
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#050508]/95 backdrop-blur-xl border-t border-white/[0.10] py-2 px-2 flex justify-around items-center">
      <button
        onClick={() => onSelectTab('home')}
        className={`flex flex-col items-center gap-1 py-1 px-2.5 rounded-xl text-[9px] font-sans tracking-[0.14em] uppercase transition-colors cursor-pointer bg-transparent border-none ${
          currentTab === 'home' ? 'text-[#BC72FF] font-semibold' : 'text-[#92929E]'
        }`}
      >
        <Home className="w-4 h-4 stroke-[1.75]" />
        <span>Inicio</span>
      </button>

      <button
        onClick={() => onSelectTab('catalog')}
        className={`flex flex-col items-center gap-1 py-1 px-2.5 rounded-xl text-[9px] font-sans tracking-[0.14em] uppercase transition-colors cursor-pointer bg-transparent border-none ${
          currentTab === 'catalog' ? 'text-[#BC72FF] font-semibold' : 'text-[#92929E]'
        }`}
      >
        <Sparkles className="w-4 h-4 stroke-[1.75]" />
        <span>Colección</span>
      </button>

      <button
        onClick={() => onSelectTab('how-to-buy')}
        className={`flex flex-col items-center gap-1 py-1 px-2.5 rounded-xl text-[9px] font-sans tracking-[0.14em] uppercase transition-colors cursor-pointer bg-transparent border-none ${
          currentTab === 'how-to-buy' ? 'text-[#BC72FF] font-semibold' : 'text-[#92929E]'
        }`}
      >
        <HelpCircle className="w-4 h-4 stroke-[1.75]" />
        <span>Comprar</span>
      </button>

      <button
        onClick={onOpenCart}
        className="flex flex-col items-center gap-1 py-1 px-2.5 text-[9px] font-sans tracking-[0.14em] uppercase text-[#D0D0D8] hover:text-[#BC72FF] relative transition-colors cursor-pointer bg-transparent border-none"
      >
        <ShoppingBag className="w-4 h-4 stroke-[1.75]" />
        {cartCount > 0 && (
          <span className="absolute -top-0.5 right-0.5 bg-gradient-to-r from-[#A020F0] to-[#D946EF] text-white font-sans text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-[0_0_8px_rgba(160,32,240,0.8)]">
            {cartCount}
          </span>
        )}
        <span>Bolsa</span>
      </button>

      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noreferrer"
        className="flex flex-col items-center gap-1 py-1 px-2.5 text-[9px] font-sans tracking-[0.14em] uppercase text-[#C5A572] font-semibold"
      >
        <MessageCircle className="w-4 h-4 stroke-[1.75]" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
};
