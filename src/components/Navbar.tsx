import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ViewTab } from '../types';
import {
  Menu,
  Search,
  ShoppingBag,
  MessageCircle,
  User,
  Home,
  ChevronDown,
  Truck,
  ShieldCheck,
  Headphones,
  Instagram,
  Facebook,
} from 'lucide-react';
import { STORE_INFO, buildWhatsAppUrl } from '../constants/boutique';

interface NavbarProps {
  currentTab: ViewTab;
  onSelectTab: (tab: ViewTab) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenSearch: () => void;
  onOpenMenu: () => void;
  theme?: 'light' | 'dark';
  onToggleTheme?: () => void;
  onOpenAdmin?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  onSelectTab,
  cartCount,
  onOpenCart,
  onOpenSearch,
  onOpenMenu,
  onOpenAdmin,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToFooter = () => {
    const footerEl = document.getElementById('footer-contacto');
    if (footerEl) {
      footerEl.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.open(buildWhatsAppUrl(), '_blank');
    }
  };

  const navItems: { id: ViewTab; label: string; icon?: React.ReactNode; hasChevron?: boolean }[] = [
    { id: 'home', label: 'Inicio', icon: <Home className="w-3.5 h-3.5" /> },
    { id: 'catalog', label: 'Colección', hasChevron: true },
    { id: 'how-to-buy', label: 'Cómo Comprar' },
    { id: 'size-guide', label: 'Tallas' },
  ];

  return (
    <div className="sticky top-0 w-full z-50">
      {/* Slim Luxury Utility Bar */}
      <div className="bg-[#050508] text-[#D0D0D8] border-b border-white/[0.06] px-4 sm:px-8 lg:px-12 py-1.5">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-4">
          <div className="hidden sm:block w-16" />
          <div className="flex items-center justify-center gap-4 sm:gap-6 text-[10px] font-sans tracking-[0.14em] text-[#D0D0D8] truncate mx-auto">
            <span className="inline-flex items-center gap-1.5">
              <Truck className="w-3 h-3 text-[#C5A572]" />
              <span>Envíos a todo el Perú</span>
            </span>
            <span className="text-white/20 hidden sm:inline">|</span>
            <span className="hidden sm:inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3 h-3 text-[#C5A572]" />
              <span>Compra segura</span>
            </span>
            <span className="text-white/20 hidden md:inline">|</span>
            <span className="hidden md:inline-flex items-center gap-1.5">
              <Headphones className="w-3 h-3 text-[#C5A572]" />
              <span>Atención personalizada</span>
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-3 text-white/80">
            <a
              href={STORE_INFO.tiktokUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="TikTok JHARPE"
              className="text-[10px] font-sans uppercase tracking-wider hover:text-[#BC72FF] transition-colors"
            >
              TikTok
            </a>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram & WhatsApp JHARPE"
              className="hover:text-[#BC72FF] transition-colors"
            >
              <Instagram className="w-3.5 h-3.5" />
            </a>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook JHARPE"
              className="hover:text-[#BC72FF] transition-colors"
            >
              <Facebook className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Obsidian Header */}
      <header
        className={`w-full transition-all duration-300 border-b border-white/[0.08] backdrop-blur-xl ${
          isScrolled
            ? 'bg-[#050508]/95 py-2.5 shadow-[0_10px_35px_-10px_rgba(160,32,240,0.22)]'
            : 'bg-[#050508]/90 py-3.5'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 flex items-center justify-between gap-4">
          {/* Left: Mobile Drawer Button + Brand Wordmark */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <button
              onClick={onOpenMenu}
              className="lg:hidden text-white hover:text-[#BC72FF] transition-colors p-1.5 cursor-pointer bg-transparent border-none"
              aria-label="Abrir menú"
            >
              <Menu className="w-5 h-5 stroke-[1.75]" />
            </button>

            <button
              onClick={() => onSelectTab('home')}
              className="group flex flex-col items-start text-left cursor-pointer bg-transparent border-none outline-none p-0"
            >
              <span className="font-editorial text-2xl sm:text-[28px] tracking-[0.26em] text-white group-hover:text-[#E5C995] transition-colors font-normal uppercase leading-none">
                JHARPE
              </span>
              <span className="flex items-center gap-1.5 mt-1">
                <span className="w-3.5 h-[1px] bg-[#C5A572]" />
                <span className="font-sans text-[8px] sm:text-[9px] uppercase tracking-[0.34em] text-[#C5A572] font-medium">
                  BOUTIQUE
                </span>
                <span className="w-3.5 h-[1px] bg-[#C5A572]" />
              </span>
            </button>
          </div>

          {/* Center: Clean Editorial Navigation with Active Violet Pill */}
          <nav className="hidden lg:flex items-center gap-2 xl:gap-4">
            {navItems.map((item) => {
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onSelectTab(item.id)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-sans text-xs tracking-[0.06em] transition-all cursor-pointer border whitespace-nowrap ${
                    isActive
                      ? 'btn-violet-glow border-[#D946EF]/40 font-semibold text-white'
                      : 'bg-transparent border-transparent text-[#D0D0D8] hover:text-[#BC72FF] hover:bg-white/[0.04]'
                  }`}
                >
                  {isActive && item.icon}
                  <span>{item.label}</span>
                  {item.hasChevron && <ChevronDown className="w-3.5 h-3.5 opacity-75" />}
                </button>
              );
            })}

            <button
              onClick={scrollToFooter}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-sans text-xs tracking-[0.06em] text-[#D0D0D8] hover:text-[#BC72FF] hover:bg-white/[0.04] transition-all cursor-pointer bg-transparent border border-transparent whitespace-nowrap"
            >
              Contacto
            </button>
          </nav>

          {/* Right: Pill Search + Admin/Account + Cart Badge */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Desktop Search Trigger Pill */}
            <button
              onClick={onOpenSearch}
              className="hidden md:flex items-center justify-between gap-6 bg-[#101018] hover:bg-[#151520] border border-white/[0.10] hover:border-[#A020F0]/60 rounded-full px-4 py-2 text-xs text-[#92929E] hover:text-[#D0D0D8] transition-all cursor-pointer min-w-[200px] xl:min-w-[230px]"
              aria-label="Buscar prendas"
            >
              <span className="font-sans">Buscar prendas...</span>
              <Search className="w-3.5 h-3.5 text-white/80" />
            </button>

            {/* Mobile Search Icon */}
            <button
              onClick={onOpenSearch}
              className="md:hidden text-white hover:text-[#BC72FF] transition-colors p-2 cursor-pointer bg-transparent border-none"
              aria-label="Buscar"
            >
              <Search className="w-[18px] h-[18px] stroke-[1.75]" />
            </button>

            {/* User / Admin Panel Shortcut */}
            {onOpenAdmin && (
              <button
                onClick={onOpenAdmin}
                className="text-white/90 hover:text-[#BC72FF] hover:bg-white/[0.05] p-2 rounded-full transition-colors cursor-pointer bg-transparent border border-transparent hover:border-[#A020F0]/40"
                aria-label="Acceso Administrativo"
                title="Panel Administrativo JHARPE"
              >
                <User className="w-[18px] h-[18px] stroke-[1.75]" />
              </button>
            )}

            {/* Shopping Bag */}
            <button
              onClick={onOpenCart}
              className="text-white hover:text-[#BC72FF] hover:bg-white/[0.05] p-2 rounded-full relative flex items-center cursor-pointer bg-transparent border border-transparent hover:border-[#A020F0]/40 transition-colors"
              aria-label="Bolsa de compras"
              title="Bolsa de compras"
            >
              <ShoppingBag className="w-[18px] h-[18px] stroke-[1.75]" />
              <motion.span
                key={cartCount}
                initial={{ scale: 0.7 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 450, damping: 20 }}
                className="absolute -top-0.5 -right-0.5 font-sans text-[10px] font-bold tabular-nums bg-gradient-to-r from-[#A020F0] to-[#D946EF] text-white min-w-[18px] h-[18px] px-1 rounded-full flex items-center justify-center shadow-[0_0_12px_rgba(160,32,240,0.75)]"
              >
                {cartCount}
              </motion.span>
            </button>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noreferrer"
              className="hidden xl:inline-flex items-center gap-1.5 pl-3 ml-1 border-l border-white/10 text-[#E5C995] hover:text-[#BC72FF] font-sans text-[10px] uppercase tracking-[0.2em] transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#C5A572]" />
              <span>Asesoría</span>
            </a>
          </div>
        </div>
      </header>
    </div>
  );
};
