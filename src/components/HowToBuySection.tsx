import React, { useState } from 'react';
import { ChevronDown, MessageCircle, MapPin, Receipt, ArrowRight } from 'lucide-react';
import { STORE_INFO, buildWhatsAppUrl } from '../constants/boutique';

interface HowToBuySectionProps {
  onGoToCatalog: () => void;
  onGoToReceipt: () => void;
}

export const HowToBuySection: React.FC<HowToBuySectionProps> = ({
  onGoToCatalog,
  onGoToReceipt,
}) => {
  const [openSteps, setOpenSteps] = useState<number[]>([1, 2, 3]);

  const toggleStep = (num: number) => {
    if (openSteps.includes(num)) {
      setOpenSteps(openSteps.filter((n) => n !== num));
    } else {
      setOpenSteps([...openSteps, num]);
    }
  };

  const steps = [
    {
      num: 1,
      title: 'Añadir Vestidos a la Bolsa',
      blocks: [
        {
          subtitle: 'Explora y Elige',
          items: [
            'Navega por nuestro catálogo de Alta Costura.',
            'Haz clic en cualquier prenda para abrir su vista de detalle.',
            'Selecciona tu talla sugerida (basándote en nuestra Guía de Tallas).',
            'Selecciona el color deseado y presiona "Añadir a la bolsa".',
          ],
        },
      ],
    },
    {
      num: 2,
      title: 'Generar Comprobante Oficial',
      blocks: [
        {
          subtitle: 'Completa tus Datos',
          items: [
            'Abre tu bolsa y presiona "Finalizar Pedido".',
            'Completa el formulario con tus datos (Nombre, Celular, Correo y Dirección de Entrega).',
            'Selecciona tu método de entrega: Envío a Domicilio/Provincia o Recojo en Tienda.',
            'Presiona "Generar Resumen del Pedido" para crear tu comprobante digital.',
          ],
        },
      ],
    },
    {
      num: 3,
      title: 'Finalizar Coordinación por WhatsApp',
      blocks: [
        {
          subtitle: 'Asesoría y Confirmación',
          items: [
            'Haz clic en "Enviar pedido por WhatsApp" en la parte inferior del resumen generado.',
            'Te conectarás directamente con una de nuestras asesoras en Lima.',
            'Validaremos tus medidas finales, métodos de pago (Yape, Plin, Transferencias BCP/BBVA) y fecha de despacho.',
          ],
          customQuote:
            'En JHARPE cada compra es una experiencia personalizada para asegurar que brilles en tu evento.',
        },
      ],
    },
    {
      num: 4,
      title: 'Métodos de Pago & Envíos',
      blocks: [
        {
          subtitle: 'Medios de pago',
          items: [
            'Coordinación de pago segura directamente con nuestra asesora por WhatsApp.',
            'Transferencias directas en Perú sin comisiones bancarias.',
          ],
        },
        {
          subtitle: 'Despachos y Entregas',
          items: [
            'Lima Metropolitana: Despacho motorizado a domicilio con rango horario coordinado.',
            'Provincias del Perú: Envíos diarios a través de Shalom, Olva Courier, Flores o Cruz del Sur.',
            'El paquete se envía con pago en destino (la clienta cancela el envío al recoger en agencia).',
          ],
        },
      ],
    },
  ];

  return (
    <section className="pt-12 sm:pt-16 pb-20 max-w-4xl mx-auto px-5 sm:px-8 text-white">
      <div className="text-center mb-12">
        <span className="font-sans text-[10px] uppercase tracking-[0.32em] text-[#C5A572] font-semibold mb-2 block">
          Concierge &amp; Compra
        </span>
        <h1 className="font-editorial text-4xl sm:text-5xl text-white font-normal mb-4">
          ¿Cómo <span className="italic text-[#BC72FF] font-light">comprar</span>?
        </h1>
        <p className="font-sans text-sm sm:text-base text-[#D0D0D8] max-w-2xl mx-auto font-light leading-relaxed">
          Tu pieza exclusiva de JHARPE está a pocos pasos. Despliega cada etapa para conocer el proceso.
        </p>
      </div>

      {/* Accordion */}
      <div className="divide-y divide-white/[0.08] border-y border-white/[0.08] mb-14">
        {steps.map((s) => {
          const isOpen = openSteps.includes(s.num);

          return (
            <div key={s.num} className="bg-[#050508]">
              <button
                type="button"
                onClick={() => toggleStep(s.num)}
                className="w-full py-5 px-2 sm:px-4 flex items-center justify-between gap-4 text-left cursor-pointer bg-transparent border-none outline-none"
                aria-expanded={isOpen}
              >
                <div className="flex items-center gap-4 flex-1">
                  <span className="font-sans text-xs font-semibold text-[#BC72FF] tracking-[0.2em]">
                    0{s.num}
                  </span>
                  <h2 className="font-editorial text-xl sm:text-2xl text-white font-normal">
                    {s.title}
                  </h2>
                </div>

                <ChevronDown
                  className={`w-4 h-4 text-[#92929E] transition-transform duration-300 ${
                    isOpen ? 'rotate-180 text-[#BC72FF]' : 'rotate-0'
                  }`}
                />
              </button>

              <div
                className={`grid transition-all duration-300 ease-in-out ${
                  isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <div className="px-2 sm:px-10 pb-6 space-y-4">
                    {s.blocks.map((b, idx) => (
                      <div
                        key={idx}
                        className="bg-[#0B0B12] border border-white/[0.08] rounded-2xl p-5"
                      >
                        <h3 className="font-serif text-lg text-[#E5C995] font-medium mb-2.5">
                          {b.subtitle}
                        </h3>

                        <ul className="space-y-2 text-xs sm:text-sm text-[#D0D0D8] font-light">
                          {b.items.map((item, itemIdx) => (
                            <li key={itemIdx} className="flex items-start gap-2.5">
                              <span className="text-[#BC72FF] font-bold mt-0.5 text-xs">·</span>
                              <span className="leading-relaxed">{item}</span>
                            </li>
                          ))}
                        </ul>

                        {b.customQuote && (
                          <p className="text-xs sm:text-sm text-white italic bg-[#101018] border-l-2 border-[#A020F0] p-3.5 mt-3 rounded-r-xl leading-relaxed">
                            &ldquo;{b.customQuote}&rdquo;
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Physical Boutique Card */}
      <div className="mb-12 bg-[#0B0B12] border border-white/[0.08] rounded-3xl p-6 sm:p-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 text-[#C5A572] text-[10px] font-sans font-semibold uppercase tracking-[0.22em]">
              <MapPin className="w-3.5 h-3.5" />
              <span>Tienda Física &amp; Recojo Presencial</span>
            </div>
            <h3 className="font-editorial text-2xl text-white font-normal">
              Visita Nuestra Boutique en Lima
            </h3>
            <div className="text-[#D0D0D8] font-sans text-xs sm:text-sm space-y-1 pt-1">
              <p className="font-semibold text-white">{STORE_INFO.addressLine1}</p>
              <p>
                {STORE_INFO.addressLine2} · {STORE_INFO.district}
              </p>
              <p className="text-[#BC72FF] text-xs font-medium">
                Referencia: {STORE_INFO.reference}
              </p>
            </div>
          </div>

          <a
            href={buildWhatsAppUrl(
              '¡Hola! 👋✨ Bienvenida a Jharpe Boutique.👗👠\n\nQuisiera consultar los horarios de atención y visitarlos en su tienda física en Los Olivos. 💖'
            )}
            target="_blank"
            rel="noreferrer"
            className="w-full md:w-auto rounded-full bg-[#101018] hover:border-[#A020F0] border border-white/15 text-white px-6 py-3.5 font-sans text-[10px] uppercase tracking-[0.2em] font-semibold transition-colors inline-flex items-center justify-center gap-2"
          >
            <MapPin className="w-4 h-4 text-[#C5A572]" />
            <span>Consultar Horarios</span>
          </a>
        </div>
      </div>

      {/* CTA Box */}
      <div className="bg-[#0B0B12] rounded-3xl p-8 md:p-10 text-center border border-[#A020F0]/35 shadow-[0_18px_50px_-15px_rgba(160,32,240,0.22)]">
        <h3 className="font-editorial text-2xl sm:text-3xl text-white mb-3 font-normal">
          ¿Lista para encontrar tu próximo vestido?
        </h3>
        <p className="font-sans text-sm text-[#D0D0D8] mb-8 max-w-md mx-auto font-light">
          Nuestro equipo está disponible por WhatsApp para ayudarte a elegir talla, modelo y envío.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-3.5">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-[#C5A572]/45 bg-[#101018] hover:border-[#E5C995] text-[#E5C995] px-7 py-3.5 font-sans text-[11px] uppercase tracking-[0.18em] font-semibold transition-colors inline-flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-4 h-4 text-[#C5A572]" />
            <span>Comprar por WhatsApp</span>
          </a>

          <button
            onClick={onGoToReceipt}
            className="btn-violet-glow rounded-full px-7 py-3.5 font-sans text-[11px] uppercase tracking-[0.18em] font-semibold inline-flex items-center justify-center gap-2 cursor-pointer border border-[#D946EF]/40"
          >
            <Receipt className="w-4 h-4" />
            <span>Ver Comprobante Oficial</span>
          </button>

          <button
            onClick={onGoToCatalog}
            className="rounded-full border border-white/15 text-[#D0D0D8] hover:border-[#A020F0] hover:text-white px-7 py-3.5 font-sans text-[11px] uppercase tracking-[0.18em] font-semibold transition-colors inline-flex items-center justify-center gap-2 cursor-pointer bg-transparent"
          >
            <span>Seguir Explorando</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
