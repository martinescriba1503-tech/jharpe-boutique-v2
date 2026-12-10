import React, { useState } from 'react';
import { ViewTab } from '../types';
import { STORE_INFO, buildWhatsAppUrl } from '../constants/boutique';
import {
  MessageCircle,
  Lock,
  MapPin,
  Clock,
  Mail,
  Send,
  Instagram,
  Facebook,
  CheckCircle2,
} from 'lucide-react';

interface FooterProps {
  onSelectTab: (tab: ViewTab) => void;
  onSelectCategory: (cat: string) => void;
  onOpenAdmin?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectTab,
  onSelectCategory,
  onOpenAdmin,
}) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
    setNewsletterEmail('');
    setTimeout(() => setSubscribed(false), 3500);
  };

  return (
    <footer
      id="footer-contacto"
      className="relative bg-[#050508] text-white pt-18 pb-24 md:pb-12 border-t border-[#A020F0]/35 overflow-hidden"
    >
      {/* Subtle Ambient Violet Silk Glow Waves matching reference */}
      <div className="pointer-events-none absolute -top-24 left-1/4 w-[480px] h-[240px] rounded-full bg-[#A020F0]/18 blur-[110px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 w-[420px] h-[220px] rounded-full bg-[#D946EF]/14 blur-[110px]" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-10 mb-14">
          {/* Maison Identity */}
          <div className="lg:col-span-4 space-y-5">
            <div>
              <span className="font-editorial text-3xl tracking-[0.3em] font-normal uppercase text-white block">
                JHARPE
              </span>
              <span className="inline-flex items-center gap-2 mt-1">
                <span className="w-5 h-[1px] bg-[#C5A572]" />
                <span className="font-sans text-[10px] uppercase tracking-[0.28em] text-[#C5A572] font-semibold">
                  Alta Costura &amp; Elegancia Femenina
                </span>
              </span>
            </div>

            <p className="font-sans text-xs text-[#D0D0D8] font-light leading-relaxed max-w-sm">
              Boutique femenina especializada en vestidos de gala, diseños importados y moda actual con atención personalizada en Lima y envíos a todo el Perú.
            </p>

            <div className="pt-1 flex items-center gap-3">
              <a
                href={STORE_INFO.tiktokUrl}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-[#101018] border border-white/10 hover:border-[#A020F0] hover:text-[#BC72FF] text-white flex items-center justify-center text-[10px] font-sans font-bold transition-all"
                title="TikTok JHARPE"
              >
                TT
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-[#101018] border border-white/10 hover:border-[#A020F0] hover:text-[#BC72FF] text-white flex items-center justify-center transition-all"
                title="Instagram JHARPE"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-[#101018] border border-white/10 hover:border-[#A020F0] hover:text-[#BC72FF] text-white flex items-center justify-center transition-all"
                title="Facebook JHARPE"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-[#101018] border border-white/10 hover:border-[#25D366] hover:text-[#25D366] text-white flex items-center justify-center transition-all"
                title="WhatsApp JHARPE"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-4 font-sans text-xs">
            <p className="font-semibold text-[#BC72FF] uppercase tracking-[0.22em] text-[11px]">
              Mi Cuenta
            </p>
            <ul className="space-y-2.5 text-[#D0D0D8]">
              <li>
                <button
                  onClick={() => onSelectTab('home')}
                  className="hover:text-[#BC72FF] transition-colors cursor-pointer bg-transparent border-none p-0 text-left"
                >
                  Inicio
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onSelectCategory('Todos');
                    onSelectTab('catalog');
                  }}
                  className="hover:text-[#BC72FF] transition-colors cursor-pointer bg-transparent border-none p-0 text-left"
                >
                  Colección completa
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('how-to-buy')}
                  className="hover:text-[#BC72FF] transition-colors cursor-pointer bg-transparent border-none p-0 text-left"
                >
                  Cómo comprar
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('size-guide')}
                  className="hover:text-[#BC72FF] transition-colors cursor-pointer bg-transparent border-none p-0 text-left"
                >
                  Guía de tallas
                </button>
              </li>
            </ul>
          </div>

          {/* Atención / Tienda Física */}
          <div className="lg:col-span-3 space-y-4 font-sans text-xs">
            <p className="font-semibold text-[#BC72FF] uppercase tracking-[0.22em] text-[11px]">
              Atención
            </p>
            <div className="space-y-2.5 text-[#D0D0D8] leading-relaxed">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C5A572] shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-white">{STORE_INFO.addressLine1}</p>
                  <p className="text-[#92929E]">{STORE_INFO.addressLine2} · {STORE_INFO.district}</p>
                  <p className="text-[11px] text-[#C5A572] pt-0.5">{STORE_INFO.reference}</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 text-[#D0D0D8]">
                <Clock className="w-4 h-4 text-[#C5A572] shrink-0" />
                <span>Envíos a todo el Perú (Lima &amp; Provincias)</span>
              </div>
              <div className="flex items-center gap-2.5 text-[#D0D0D8]">
                <Mail className="w-4 h-4 text-[#C5A572] shrink-0" />
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#BC72FF] transition-colors"
                >
                  WhatsApp Concierge: +51 934 050 183
                </a>
              </div>
            </div>
          </div>

          {/* Suscríbete / Concierge */}
          <div className="lg:col-span-3 space-y-4 font-sans text-xs">
            <p className="font-semibold text-[#BC72FF] uppercase tracking-[0.22em] text-[11px]">
              Suscríbete
            </p>
            <p className="text-[#D0D0D8] leading-relaxed font-light">
              Recibe nuestras novedades y colecciones exclusivas.
            </p>

            <form onSubmit={handleSubscribe} className="flex items-center bg-[#101018] border border-white/10 focus-within:border-[#A020F0] rounded-full p-1 transition-colors">
              <input
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Tu correo electrónico"
                className="flex-1 bg-transparent px-4 py-2 text-xs text-white placeholder-[#92929E] focus:outline-none min-w-0"
              />
              <button
                type="submit"
                className="btn-violet-glow w-9 h-9 rounded-full flex items-center justify-center shrink-0 cursor-pointer border-none"
                aria-label="Suscribirse"
              >
                {subscribed ? <CheckCircle2 className="w-4 h-4" /> : <Send className="w-3.5 h-3.5" />}
              </button>
            </form>

            {subscribed && (
              <p className="text-[11px] text-[#BC72FF]">
                ¡Gracias! Te mantendremos al tanto de nuevos lanzamientos.
              </p>
            )}
          </div>
        </div>

        {/* Policy */}
        <div className="border-t border-white/[0.08] pt-5 pb-4 text-center">
          <p className="font-sans text-[11px] text-[#92929E] max-w-2xl mx-auto leading-relaxed">
            <span className="text-[#C5A572] font-medium">Política de entrega:</span>{' '}
            {STORE_INFO.deliveryPolicy}
          </p>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/[0.06] pt-5 flex flex-col sm:flex-row justify-between items-center gap-3 text-[10px] uppercase tracking-[0.18em] text-[#92929E] font-sans">
          <p>© {new Date().getFullYear()} JHARPE BOUTIQUE. Todos los derechos reservados.</p>
          <div className="flex items-center gap-5">
            <span>Lima, Perú</span>
            {onOpenAdmin && (
              <button
                onClick={onOpenAdmin}
                className="inline-flex items-center gap-1 text-[#92929E] hover:text-[#BC72FF] transition-colors cursor-pointer bg-transparent border-none p-0 uppercase tracking-[0.18em]"
              >
                <Lock className="w-3 h-3" />
                <span>Administración</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};
