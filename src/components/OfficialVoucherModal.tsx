import React, { useState, useRef } from 'react';
import { toPng } from 'html-to-image';
import html2canvas from 'html2canvas';
import { CartItem, CustomerDetails } from '../types';
import { STORE_INFO, WHATSAPP_NUMBER } from '../constants/boutique';
import { ShoppingBag, Download, MessageCircle, Edit3, CheckCircle2, X } from 'lucide-react';

interface OfficialVoucherModalProps {
  cartItems: CartItem[];
  onClose?: () => void;
  isStandaloneView?: boolean;
  onGoToCatalog?: () => void;
  onOpenCart?: () => void;
  theme?: 'light' | 'dark';
}

export const OfficialVoucherModal: React.FC<OfficialVoucherModalProps> = ({
  cartItems,
  onClose,
  isStandaloneView = false,
  onGoToCatalog,
  onOpenCart,
  theme = 'light',
}) => {
  const receiptCardRef = useRef<HTMLDivElement>(null);
  const [isCapturing, setIsCapturing] = useState(false);
  const [step, setStep] = useState<'form' | 'summary'>('form');

  const [customerDetails, setCustomerDetails] = useState<CustomerDetails>({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    deliveryMethod: 'envio',
    notes: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const totalAmount = cartItems.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );

  const formattedTotal = totalAmount.toLocaleString('es-PE', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  const handleDownloadPhoto = async () => {
    if (!receiptCardRef.current) return;
    try {
      setIsCapturing(true);
      const captureBg = '#050508';

      let dataUrl = '';
      try {
        dataUrl = await toPng(receiptCardRef.current, {
          quality: 0.98,
          pixelRatio: 3,
          backgroundColor: captureBg,
          cacheBust: true,
          filter: (node) => {
            if (
              node instanceof HTMLElement &&
              node.getAttribute('data-html2canvas-ignore') === 'true'
            ) {
              return false;
            }
            return true;
          },
        });
      } catch (primaryErr) {
        console.warn('Primary html-to-image capture failed, trying html2canvas fallback:', primaryErr);
        const canvas = await html2canvas(receiptCardRef.current, {
          scale: 3,
          useCORS: true,
          allowTaint: true,
          backgroundColor: captureBg,
          logging: false,
          onclone: (clonedDoc) => {
            const styles = Array.from(clonedDoc.querySelectorAll('style'));
            styles.forEach((s) => {
              if (s.textContent && /oklch|oklab/i.test(s.textContent)) {
                const cleanedCss = s.textContent
                  .replace(/oklch\((?:[^()]+|\([^()]*\))*\)/gi, '#171717')
                  .replace(/oklab\((?:[^()]+|\([^()]*\))*\)/gi, '#171717');
                const newStyle = clonedDoc.createElement('style');
                newStyle.textContent = cleanedCss;
                if (s.parentNode) {
                  s.parentNode.replaceChild(newStyle, s);
                }
              }
            });
            const allElements = Array.from(clonedDoc.querySelectorAll('*'));
            allElements.forEach((el) => {
              if (el instanceof HTMLElement) {
                el.style.backdropFilter = 'none';
                (el.style as unknown as Record<string, string>).webkitBackdropFilter = 'none';
              }
            });
          },
        });
        dataUrl = canvas.toDataURL('image/png', 1.0);
      }

      if (!dataUrl) {
        throw new Error('No se pudo generar la imagen');
      }

      const link = document.createElement('a');
      link.download = 'Comprobante-Pedido-JHARPE.png';
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error('Error al capturar foto del comprobante:', error);
    } finally {
      setIsCapturing(false);
    }
  };

  const handleValidateAndProceed = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!customerDetails.fullName.trim()) {
      newErrors.fullName = 'Por favor ingresa tu nombre completo';
    }
    if (!customerDetails.phone.trim()) {
      newErrors.phone = 'Por favor ingresa tu número de celular o WhatsApp';
    }
    if (!customerDetails.email.trim()) {
      newErrors.email = 'Por favor ingresa tu correo electrónico';
    }
    if (!customerDetails.address.trim()) {
      newErrors.address = 'Por favor ingresa tu distrito o dirección de entrega';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setStep('summary');
  };

  const handleSendWhatsApp = () => {
    const deliveryText =
      customerDetails.deliveryMethod === 'envio'
        ? 'Envío a Domicilio'
        : 'Recojo en Tienda / Boutique';

    const productListStr = cartItems
      .map(
        (item) =>
          `• ${item.product.name} (${item.product.refCode})%0A  - Talla: ${
            item.selectedSize
          } | Cant: ${item.quantity} | P. Unit: S/ ${item.product.price.toFixed(
            2
          )}%0A  - Subtotal: S/ ${(item.product.price * item.quantity).toFixed(2)}`
      )
      .join('%0A%0A');

    const notesStr = customerDetails.notes?.trim()
      ? `%0A• Observaciones: ${encodeURIComponent(customerDetails.notes.trim())}`
      : '';

    const msg = `*RESUMEN DE PEDIDO JHARPE*%0A%0A*DATOS DEL CLIENTE:*%0A• Nombre: ${encodeURIComponent(
      customerDetails.fullName
    )}%0A• Celular: ${encodeURIComponent(
      customerDetails.phone
    )}%0A• Correo: ${encodeURIComponent(
      customerDetails.email
    )}%0A• Dirección/Distrito: ${encodeURIComponent(
      customerDetails.address
    )}%0A• Entrega: ${encodeURIComponent(deliveryText)}${notesStr}%0A%0A*DETALLE DEL PEDIDO:*%0A${productListStr}%0A%0A*MONTO TOTAL:* S/ ${formattedTotal}%0A%0AHola JHARPE, adjunto los datos de mi pedido para proceder con la confirmación y pago.`;

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank');
  };

  if (cartItems.length === 0) {
    return (
      <div
        className={`${
          isStandaloneView ? 'pt-14 pb-20 px-4' : 'p-6'
        } max-w-xl mx-auto font-sans text-center`}
      >
        <div className="bg-[#0B0B12] border border-white/[0.10] rounded-3xl p-8 sm:p-12 space-y-6">
          <div className="w-14 h-14 rounded-2xl bg-[#101018] border border-white/10 flex items-center justify-center mx-auto text-[#BC72FF]">
            <ShoppingBag className="w-6 h-6 stroke-[1.5]" />
          </div>
          <h2 className="font-editorial text-2xl sm:text-3xl text-white">
            Tu bolsa de compras está vacía
          </h2>
          <p className="font-sans text-xs sm:text-sm text-[#92929E] max-w-md mx-auto leading-relaxed font-light">
            Para realizar un pedido y generar el comprobante oficial, primero selecciona una prenda de nuestro catálogo.
          </p>
          {onGoToCatalog && (
            <button
              onClick={onGoToCatalog}
              className="btn-violet-glow rounded-full py-3.5 px-8 font-sans text-[11px] uppercase tracking-[0.2em] font-semibold cursor-pointer border border-[#D946EF]/40"
            >
              Explorar Colección JHARPE
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      className={`${
        isStandaloneView ? 'pt-12 pb-20 px-4' : 'p-4'
      } max-w-2xl mx-auto font-sans`}
    >
      {!isStandaloneView && onClose && (
        <div className="flex justify-end mb-4">
          <button
            onClick={onClose}
            className="p-2 text-theme-text hover:opacity-60 transition-opacity cursor-pointer"
            title="Cerrar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      )}

      <div className="bg-[#0B0B12] text-white rounded-3xl border border-white/[0.10] p-6 sm:p-9 relative overflow-hidden shadow-[0_24px_60px_-15px_rgba(160,32,240,0.22)]">
        <div className="space-y-6">
          <div className="text-center space-y-1.5 border-b border-white/[0.08] pb-6">
            <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-[#C5A572] font-semibold block">
              JHARPE Boutique &nbsp;·&nbsp; Alta Costura
            </span>
            <h1 className="font-editorial text-3xl sm:text-4xl tracking-[0.26em] font-normal uppercase text-white">
              JHARPE
            </h1>
            <p className="font-sans text-[11px] tracking-[0.22em] text-[#92929E] uppercase">
              Proceso de Compra Oficial
            </p>

            <div className="flex items-center justify-center gap-3 pt-4 font-sans text-[10px] uppercase tracking-[0.18em] font-semibold">
              <span
                className={`flex items-center gap-1.5 ${
                  step === 'form' ? 'text-[#BC72FF]' : 'text-emerald-400'
                }`}
              >
                <span className="w-5 h-5 rounded-full border border-current flex items-center justify-center text-[10px]">
                  1
                </span>
                Datos del Cliente
              </span>
              <span className="text-[#92929E] opacity-40">→</span>
              <span
                className={`flex items-center gap-1.5 ${
                  step === 'summary' ? 'text-[#BC72FF]' : 'text-[#92929E]'
                }`}
              >
                <span className="w-5 h-5 rounded-full border border-current flex items-center justify-center text-[10px]">
                  2
                </span>
                Resumen &amp; WhatsApp
              </span>
            </div>
          </div>

          {step === 'form' && (
            <form onSubmit={handleValidateAndProceed} className="space-y-6">
              <div className="bg-[#101018] p-4 rounded-2xl border border-white/[0.08] flex items-center justify-between gap-4">
                <div>
                  <p className="font-sans text-[11px] font-semibold text-white uppercase tracking-[0.16em]">
                    Resumen ({cartItems.length}{' '}
                    {cartItems.length === 1 ? 'prenda' : 'prendas'})
                  </p>
                  <p className="font-sans text-xs text-[#92929E] mt-0.5 tabular-nums">
                    Subtotal estimado:{' '}
                    <strong className="text-[#BC72FF]">S/ {formattedTotal}</strong>
                  </p>
                </div>
                {onOpenCart && (
                  <button
                    type="button"
                    onClick={onOpenCart}
                    className="font-sans text-[11px] text-[#C5A572] hover:text-[#E5C995] hover:underline uppercase tracking-[0.16em] font-semibold cursor-pointer bg-transparent border-none p-0"
                  >
                    Editar prendas
                  </button>
                )}
              </div>

              <div className="space-y-4">
                <h2 className="font-editorial text-xl text-white font-normal border-b border-white/[0.08] pb-2">
                  Formulario de Datos del Cliente
                </h2>

                <div>
                  <label className="block font-sans text-[10px] uppercase tracking-[0.18em] text-[#92929E] font-semibold mb-1.5">
                    Nombre Completo <span className="text-[#D946EF]">*</span>
                  </label>
                  <input
                    type="text"
                    value={customerDetails.fullName}
                    onChange={(e) =>
                      setCustomerDetails({ ...customerDetails, fullName: e.target.value })
                    }
                    placeholder="Ej. Valeria Mendoza Rossi"
                    className={`w-full bg-[#101018] border rounded-xl ${
                      errors.fullName ? 'border-[#D946EF]' : 'border-white/10'
                    } px-4 py-3 font-sans text-sm text-white placeholder-[#92929E] focus:outline-none focus:border-[#A020F0]`}
                  />
                  {errors.fullName && (
                    <p className="text-[#D946EF] font-sans text-[11px] mt-1">{errors.fullName}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-sans text-[10px] uppercase tracking-[0.18em] text-[#92929E] font-semibold mb-1.5">
                      Celular / WhatsApp <span className="text-[#D946EF]">*</span>
                    </label>
                    <input
                      type="tel"
                      value={customerDetails.phone}
                      onChange={(e) =>
                        setCustomerDetails({ ...customerDetails, phone: e.target.value })
                      }
                      placeholder="Ej. +51 987 654 321"
                      className={`w-full bg-[#101018] border rounded-xl ${
                        errors.phone ? 'border-[#D946EF]' : 'border-white/10'
                      } px-4 py-3 font-sans text-sm text-white placeholder-[#92929E] focus:outline-none focus:border-[#A020F0]`}
                    />
                    {errors.phone && (
                      <p className="text-[#D946EF] font-sans text-[11px] mt-1">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label className="block font-sans text-[10px] uppercase tracking-[0.18em] text-[#92929E] font-semibold mb-1.5">
                      Correo Electrónico <span className="text-[#D946EF]">*</span>
                    </label>
                    <input
                      type="email"
                      value={customerDetails.email}
                      onChange={(e) =>
                        setCustomerDetails({ ...customerDetails, email: e.target.value })
                      }
                      placeholder="Ej. cliente@correo.com"
                      className={`w-full bg-[#101018] border rounded-xl ${
                        errors.email ? 'border-[#D946EF]' : 'border-white/10'
                      } px-4 py-3 font-sans text-sm text-white placeholder-[#92929E] focus:outline-none focus:border-[#A020F0]`}
                    />
                    {errors.email && (
                      <p className="text-[#D946EF] font-sans text-[11px] mt-1">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block font-sans text-[10px] uppercase tracking-[0.18em] text-[#92929E] font-semibold mb-1.5">
                    Distrito / Dirección de Entrega <span className="text-[#D946EF]">*</span>
                  </label>
                  <input
                    type="text"
                    value={customerDetails.address}
                    onChange={(e) =>
                      setCustomerDetails({ ...customerDetails, address: e.target.value })
                    }
                    placeholder="Ej. Av. Primavera 1230 - Miraflores, Lima"
                    className={`w-full bg-[#101018] border rounded-xl ${
                      errors.address ? 'border-[#D946EF]' : 'border-white/10'
                    } px-4 py-3 font-sans text-sm text-white placeholder-[#92929E] focus:outline-none focus:border-[#A020F0]`}
                  />
                  {errors.address && (
                    <p className="text-[#D946EF] font-sans text-[11px] mt-1">{errors.address}</p>
                  )}
                </div>

                <div>
                  <label className="block font-sans text-[10px] uppercase tracking-[0.18em] text-[#92929E] font-semibold mb-2">
                    Método de Entrega <span className="text-[#D946EF]">*</span>
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <label
                      onClick={() =>
                        setCustomerDetails({ ...customerDetails, deliveryMethod: 'envio' })
                      }
                      className={`cursor-pointer p-4 rounded-2xl border flex items-start gap-3 transition-all ${
                        customerDetails.deliveryMethod === 'envio'
                          ? 'border-[#A020F0] bg-[#A020F0]/10 shadow-[0_0_16px_rgba(160,32,240,0.2)]'
                          : 'border-white/10 bg-[#101018] hover:border-white/25'
                      }`}
                    >
                      <input
                        type="radio"
                        name="deliveryMethod"
                        checked={customerDetails.deliveryMethod === 'envio'}
                        onChange={() => {}}
                        className="accent-[#A020F0] mt-0.5"
                      />
                      <div>
                        <p className="font-sans text-xs font-semibold text-white">
                          Envío a Domicilio / Provincias
                        </p>
                        <p className="font-sans text-[11px] text-[#92929E] mt-0.5">
                          Lima (motorizado) o Provincias (Shalom / Cruz del Sur / Flores)
                        </p>
                      </div>
                    </label>

                    <label
                      onClick={() =>
                        setCustomerDetails({ ...customerDetails, deliveryMethod: 'recojo' })
                      }
                      className={`cursor-pointer p-4 rounded-2xl border flex items-start gap-3 transition-all ${
                        customerDetails.deliveryMethod === 'recojo'
                          ? 'border-[#A020F0] bg-[#A020F0]/10 shadow-[0_0_16px_rgba(160,32,240,0.2)]'
                          : 'border-white/10 bg-[#101018] hover:border-white/25'
                      }`}
                    >
                      <input
                        type="radio"
                        name="deliveryMethod"
                        checked={customerDetails.deliveryMethod === 'recojo'}
                        onChange={() => {}}
                        className="accent-[#A020F0] mt-0.5"
                      />
                      <div>
                        <p className="font-sans text-xs font-semibold text-white">
                          Recojo en Tienda Física
                        </p>
                        <p className="font-sans text-[11px] text-[#92929E] mt-0.5">
                          {STORE_INFO.addressLine1}, {STORE_INFO.addressLine2}, Los Olivos
                        </p>
                      </div>
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block font-sans text-[10px] uppercase tracking-[0.18em] text-[#92929E] font-semibold mb-1.5">
                    Observaciones o Indicaciones Especiales{' '}
                    <span className="font-normal">(Opcional)</span>
                  </label>
                  <textarea
                    rows={2}
                    value={customerDetails.notes}
                    onChange={(e) =>
                      setCustomerDetails({ ...customerDetails, notes: e.target.value })
                    }
                    placeholder="Ej. Horario preferido de recepción o fecha de evento..."
                    className="w-full bg-[#101018] border border-white/10 rounded-xl px-4 py-3 font-sans text-sm text-white placeholder-[#92929E] focus:outline-none focus:border-[#A020F0]"
                  />
                </div>
              </div>

              <div className="pt-2 space-y-3">
                <button
                  type="submit"
                  className="btn-violet-glow rounded-full w-full py-4 font-sans text-[11px] uppercase tracking-[0.2em] font-semibold flex items-center justify-center gap-2 cursor-pointer border border-[#D946EF]/40"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Generar Resumen del Pedido</span>
                </button>

                {onOpenCart && (
                  <button
                    type="button"
                    onClick={onOpenCart}
                    className="w-full rounded-full border border-white/15 bg-[#101018] text-[#D0D0D8] py-3 font-sans text-[10px] uppercase tracking-[0.2em] hover:border-[#A020F0] hover:text-white transition-colors cursor-pointer"
                  >
                    Volver a la Bolsa de Compras
                  </button>
                )}
              </div>
            </form>
          )}

          {step === 'summary' && (
            <div className="space-y-6">
              <div className="bg-[#101018] p-4 rounded-2xl border border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-3">
                <div>
                  <p className="font-semibold text-white uppercase tracking-[0.16em] text-[11px]">
                    Guardar Foto del Pedido
                  </p>
                  <p className="text-[#92929E] text-xs">
                    Descarga tu comprobante oficial en imagen
                  </p>
                </div>
                <button
                  onClick={handleDownloadPhoto}
                  disabled={isCapturing}
                  className="btn-violet-glow rounded-full w-full sm:w-auto py-3 px-5 font-sans text-[10px] uppercase tracking-[0.18em] font-semibold flex items-center justify-center gap-2 cursor-pointer border border-[#D946EF]/40"
                >
                  <Download className="w-4 h-4" />
                  <span>{isCapturing ? 'Generando...' : 'Descargar Comprobante'}</span>
                </button>
              </div>

              <div
                ref={receiptCardRef}
                className="bg-[#050508] text-white rounded-2xl border border-[#A020F0]/45 p-5 sm:p-7 space-y-5"
              >
                <div className="text-center space-y-1 pb-4 border-b border-white/[0.08]">
                  <span className="font-sans text-[10px] uppercase tracking-[0.28em] text-[#C5A572] font-semibold block">
                    JHARPE Boutique &nbsp;·&nbsp; Alta Costura
                  </span>
                  <h2 className="font-editorial text-2xl sm:text-3xl tracking-[0.26em] font-normal uppercase text-white">
                    JHARPE
                  </h2>
                  <p className="font-sans text-[10px] tracking-[0.2em] text-[#92929E] uppercase">
                    Comprobante Oficial de Pedido
                  </p>
                </div>

                <div className="border border-white/[0.08] rounded-2xl space-y-3 font-sans text-xs bg-[#0B0B12] p-4 sm:p-5">
                  <div className="flex justify-between items-center mb-1">
                    <p className="font-sans text-[10px] uppercase tracking-[0.22em] text-[#BC72FF] font-semibold">
                      1. Datos del Cliente
                    </p>
                    <span className="text-[11px] text-[#92929E] font-mono">
                      {new Date().toLocaleDateString('es-PE', {
                        day: '2-digit',
                        month: '2-digit',
                        year: 'numeric',
                      })}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-xs">
                    <div className="py-1 border-b border-white/[0.06]">
                      <span className="uppercase tracking-widest text-[#92929E] text-[10px] block mb-0.5">
                        Cliente:
                      </span>
                      <span className="font-semibold text-white uppercase">
                        {customerDetails.fullName || 'No registrado'}
                      </span>
                    </div>

                    <div className="py-1 border-b border-white/[0.06]">
                      <span className="uppercase tracking-widest text-[#92929E] text-[10px] block mb-0.5">
                        Celular / WhatsApp:
                      </span>
                      <span className="font-semibold text-white">
                        {customerDetails.phone || 'No registrado'}
                      </span>
                    </div>

                    <div className="py-1 border-b border-white/[0.06]">
                      <span className="uppercase tracking-widest text-[#92929E] text-[10px] block mb-0.5">
                        Correo Electrónico:
                      </span>
                      <span className="font-semibold text-white">
                        {customerDetails.email || 'No registrado'}
                      </span>
                    </div>

                    <div className="py-1 border-b border-white/[0.06]">
                      <span className="uppercase tracking-widest text-[#92929E] text-[10px] block mb-0.5">
                        Método de Entrega:
                      </span>
                      <span className="font-semibold text-[#C5A572] uppercase">
                        {customerDetails.deliveryMethod === 'envio'
                          ? 'Envío a Domicilio'
                          : 'Recojo en Tienda'}
                      </span>
                    </div>

                    <div className="py-1 border-b border-white/[0.06] sm:col-span-2">
                      <span className="uppercase tracking-widest text-[#92929E] text-[10px] block mb-0.5">
                        Dirección / Distrito:
                      </span>
                      <span className="font-semibold text-white">
                        {customerDetails.address || 'No registrada'}
                      </span>
                    </div>
                  </div>

                  {customerDetails.notes && (
                    <div className="pt-2 text-[#D0D0D8] italic border-t border-white/[0.08] text-xs">
                      <strong className="not-italic text-white font-semibold">
                        Observaciones:{' '}
                      </strong>
                      &ldquo;{customerDetails.notes}&rdquo;
                    </div>
                  )}
                </div>

                <div className="space-y-3">
                  <p className="font-sans text-[10px] uppercase tracking-[0.22em] text-[#BC72FF] font-semibold">
                    2. Detalle de Prendas Seleccionadas
                  </p>

                  {cartItems.map((item, idx) => {
                    const colorName =
                      item.selectedColor ||
                      item.product.colors?.[0]?.name ||
                      'Por consultar';
                    const matchedColorObj =
                      item.product.colors?.find(
                        (c) => c.name.toLowerCase() === colorName.toLowerCase()
                      ) || item.product.colors?.[0];

                    return (
                      <div
                        key={idx}
                        className="flex flex-row items-center gap-4 bg-[#0B0B12] rounded-2xl p-3.5 border border-white/[0.08]"
                      >
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          crossOrigin="anonymous"
                          className="w-16 h-20 object-cover rounded-xl border border-white/10 shrink-0"
                        />
                        <div className="flex-1 space-y-1">
                          <div className="flex justify-between items-start gap-2">
                            <h3 className="font-serif text-base text-white font-medium leading-tight">
                              {item.product.name}
                            </h3>
                            <span className="font-semibold text-[#BC72FF] text-sm shrink-0 tabular-nums">
                              S/ {(item.product.price * item.quantity).toFixed(2)}
                            </span>
                          </div>

                          <div className="flex flex-wrap items-center gap-2 font-sans text-[11px] text-[#92929E]">
                            <span className="uppercase">{item.product.refCode}</span>
                            <span>•</span>
                            <span>
                              Talla:{' '}
                              <strong className="text-white">
                                {item.selectedSize.split('/')[0].trim()}
                              </strong>
                            </span>
                          </div>

                          <div className="flex items-center gap-2 pt-0.5 text-[11px] text-[#92929E]">
                            <span>Color:</span>
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#101018] border border-white/10 text-[10px] font-medium text-white">
                              <span
                                className="w-2.5 h-2.5 rounded-full border border-white/25"
                                style={{
                                  backgroundColor: matchedColorObj?.hex || '#E0E0E0',
                                }}
                              />
                              <span>{colorName}</span>
                            </span>
                          </div>

                          <div className="flex justify-between items-center text-[11px] text-[#92929E] pt-1 border-t border-white/[0.06] tabular-nums">
                            <span>
                              Cantidad:{' '}
                              <strong className="text-white">
                                {String(item.quantity).padStart(2, '0')}
                              </strong>
                            </span>
                            <span>P. Unit: S/ {item.product.price.toFixed(2)}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="text-center space-y-1 py-4 rounded-2xl bg-[#101018] border border-[#A020F0]/50">
                  <p className="font-sans text-[10px] uppercase tracking-[0.26em] text-[#BC72FF] font-semibold">
                    Monto Total del Pedido
                  </p>
                  <p className="font-editorial text-3xl sm:text-4xl font-normal text-white tabular-nums">
                    S/ {formattedTotal}
                  </p>
                </div>

                <div className="text-center pt-2 border-t border-white/[0.08] space-y-1.5 font-sans">
                  <p className="text-[10px] text-[#92929E] leading-relaxed">
                    <strong className="text-white">Nota de entrega:</strong>{' '}
                    {STORE_INFO.deliveryPolicy}
                  </p>
                  <p className="text-[10px] text-[#C5A572] font-medium">
                    Tienda Física: {STORE_INFO.addressLine1}, {STORE_INFO.addressLine2}, Los Olivos
                  </p>
                  <div className="font-serif italic text-xs text-[#92929E] pt-0.5">
                    ¡Gracias por tu preferencia! • JHARPE Boutique
                  </div>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <button
                  onClick={handleSendWhatsApp}
                  className="btn-violet-glow rounded-full w-full py-4 px-6 font-sans text-[11px] uppercase tracking-[0.2em] font-semibold flex items-center justify-center gap-2 cursor-pointer border border-[#D946EF]/40"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Enviar pedido por WhatsApp</span>
                </button>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    onClick={() => setStep('form')}
                    className="w-full rounded-full border border-white/15 bg-[#101018] text-[#D0D0D8] py-3.5 px-4 font-sans text-[10px] uppercase tracking-[0.18em] font-medium hover:border-[#A020F0] hover:text-white transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Modificar Datos</span>
                  </button>

                  {onOpenCart && (
                    <button
                      onClick={onOpenCart}
                      className="w-full rounded-full border border-white/15 bg-[#101018] text-[#D0D0D8] py-3.5 px-4 font-sans text-[10px] uppercase tracking-[0.18em] font-medium hover:border-[#A020F0] hover:text-white transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Volver a la Bolsa</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
