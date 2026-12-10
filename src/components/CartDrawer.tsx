import React from 'react';
import { CartItem } from '../types';
import { X, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (cartItemId: string, quantity: number) => void;
  onUpdateSize?: (cartItemId: string, newSize: string) => void;
  onRemoveItem: (cartItemId: string) => void;
  onStartCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onUpdateSize,
  onRemoveItem,
  onStartCheckout,
}) => {
  if (!isOpen) return null;

  const total = items.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-[#050508]/75 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="relative w-full max-w-md bg-[#0B0B12] text-white border-l border-white/[0.10] h-full flex flex-col justify-between p-6 sm:p-8 z-10 overflow-y-auto shadow-[0_0_50px_rgba(160,32,240,0.22)]">
        <div>
          <div className="flex justify-between items-center border-b border-white/[0.08] pb-5 mb-6">
            <div className="flex items-center gap-2.5">
              <ShoppingBag className="w-4 h-4 text-[#BC72FF]" />
              <h3 className="font-editorial text-2xl text-white font-normal">
                Bolsa de Compras
              </h3>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-[#92929E] hover:text-white transition-colors cursor-pointer bg-transparent border-none"
              aria-label="Cerrar bolsa"
            >
              <X className="w-5 h-5 stroke-[1.75]" />
            </button>
          </div>

          {items.length === 0 ? (
            <div className="text-center py-20 space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-[#101018] border border-white/10 flex items-center justify-center mx-auto text-[#BC72FF]">
                <ShoppingBag className="w-6 h-6 stroke-[1.5]" />
              </div>
              <p className="font-editorial text-2xl text-white">Tu bolsa está vacía</p>
              <p className="font-sans text-xs text-[#92929E] max-w-xs mx-auto leading-relaxed font-light">
                Explora nuestra colección y selecciona tus piezas favoritas para continuar con tu pedido.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-white/[0.08] max-h-[58vh] overflow-y-auto pr-1 no-scrollbar">
              {items.map((item) => {
                const itemId = item.id || item.product.id;
                const colorDisplay =
                  item.selectedColor || item.product.colors?.[0]?.name;
                const matchedColorObj =
                  item.product.colors?.find(
                    (c) =>
                      c.name.toLowerCase() === (colorDisplay || '').toLowerCase()
                  ) || item.product.colors?.[0];
                const cleanSizes =
                  item.product.availableSizes
                    ?.map((s) => s.split('/')[0].trim())
                    .filter(Boolean) || [];

                return (
                  <div key={itemId} className="flex gap-4 py-4">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-20 h-26 object-cover rounded-xl shrink-0 bg-[#101018] border border-white/10"
                    />
                    <div className="flex-1 flex flex-col justify-between min-w-0">
                      <div>
                        <div className="flex justify-between items-start gap-2">
                          <h4 className="font-serif text-lg text-white font-normal leading-tight truncate">
                            {item.product.name}
                          </h4>
                          <button
                            onClick={() => onRemoveItem(itemId)}
                            className="text-[#92929E] hover:text-[#D946EF] transition-colors p-0.5 cursor-pointer shrink-0 bg-transparent border-none"
                            title="Eliminar del pedido"
                            aria-label={`Eliminar ${item.product.name}`}
                          >
                            <Trash2 className="w-4 h-4 stroke-[1.5]" />
                          </button>
                        </div>

                        <p className="font-mono text-[10px] text-[#92929E] uppercase tracking-wider mt-0.5">
                          {item.product.refCode}
                        </p>

                        <div className="flex flex-wrap items-center gap-2 mt-2">
                          <span className="font-sans text-[11px] text-[#92929E]">Talla:</span>
                          {onUpdateSize && cleanSizes.length > 1 ? (
                            <select
                              value={item.selectedSize}
                              onChange={(e) => onUpdateSize(itemId, e.target.value)}
                              className="bg-[#101018] border border-white/15 rounded-lg px-2 py-0.5 text-[11px] font-sans font-semibold text-white focus:outline-none focus:border-[#A020F0] cursor-pointer"
                              aria-label="Seleccionar talla"
                            >
                              {cleanSizes.map((sz) => (
                                <option key={sz} value={sz} className="bg-[#0B0B12] text-white">
                                  {sz}
                                </option>
                              ))}
                            </select>
                          ) : (
                            <span className="font-sans text-[11px] font-semibold text-white">
                              {item.selectedSize}
                            </span>
                          )}
                        </div>

                        {colorDisplay && colorDisplay !== 'Consultar disponibilidad' && (
                          <div className="flex items-center gap-1.5 mt-1 font-sans text-[11px] text-[#92929E]">
                            <span
                              className="w-2.5 h-2.5 rounded-full border border-white/25 shrink-0 inline-block"
                              style={{
                                backgroundColor: matchedColorObj?.hex || '#E0E0E0',
                              }}
                            />
                            <span className="truncate">{colorDisplay}</span>
                          </div>
                        )}
                      </div>

                      <div className="flex justify-between items-center mt-3">
                        <div className="flex items-center rounded-full border border-white/15 bg-[#101018] overflow-hidden">
                          <button
                            onClick={() => onUpdateQuantity(itemId, item.quantity - 1)}
                            className="px-2.5 py-0.5 text-xs text-white hover:bg-[#A020F0]/25 cursor-pointer bg-transparent border-none"
                            aria-label="Disminuir"
                          >
                            −
                          </button>
                          <span className="px-2.5 text-xs font-semibold font-sans text-white tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(itemId, item.quantity + 1)}
                            className="px-2.5 py-0.5 text-xs text-white hover:bg-[#A020F0]/25 cursor-pointer bg-transparent border-none"
                            aria-label="Aumentar"
                          >
                            +
                          </button>
                        </div>

                        <div className="text-right">
                          <span className="font-sans text-sm font-semibold text-[#BC72FF] tabular-nums block">
                            S/ {(item.product.price * item.quantity).toFixed(2)}
                          </span>
                          {item.quantity > 1 && (
                            <span className="font-sans text-[10px] text-[#92929E] tabular-nums">
                              S/ {item.product.price.toFixed(2)} c/u
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-white/[0.08] pt-5 space-y-3 mt-4">
            <div className="flex justify-between items-baseline font-sans">
              <span className="uppercase tracking-[0.22em] text-[10px] text-[#92929E]">
                Total Estimado
              </span>
              <span className="font-editorial text-2xl font-normal text-white tabular-nums">
                S/ {total.toFixed(2)}
              </span>
            </div>

            <button
              onClick={() => {
                onClose();
                onStartCheckout();
              }}
              className="btn-violet-glow rounded-full w-full py-4 font-sans text-[11px] uppercase tracking-[0.2em] font-semibold flex items-center justify-center gap-2 cursor-pointer border border-[#D946EF]/40"
            >
              <span>Finalizar Pedido</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onClose}
              className="w-full rounded-full border border-white/15 bg-transparent text-[#D0D0D8] py-3 font-sans text-[10px] uppercase tracking-[0.2em] hover:border-[#A020F0] hover:text-white transition-colors cursor-pointer"
            >
              Seguir Explorando
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
