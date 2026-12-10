import React, { useState } from 'react';
import { SIZE_TABLE } from '../data/mockData';
import { buildWhatsAppUrl } from '../constants/boutique';
import { Ruler, MessageCircle } from 'lucide-react';

export const SizeGuideSection: React.FC = () => {
  const [unit, setUnit] = useState<'cm' | 'in'>('cm');

  const [chestInput, setChestInput] = useState<number | ''>('');
  const [waistInput, setWaistInput] = useState<number | ''>('');
  const [hipsInput, setHipsInput] = useState<number | ''>('');
  const [calculatedSize, setCalculatedSize] = useState<string | null>(null);
  const [calcError, setCalcError] = useState<string | null>(null);

  const calculateRecommendedSize = (e: React.FormEvent) => {
    e.preventDefault();
    const chest = Number(chestInput);
    const waist = Number(waistInput);
    const hips = Number(hipsInput);

    if (!chest || !waist || !hips) {
      setCalcError(
        'Ingresa tus 3 medidas (pecho, cintura y cadera) para calcular tu talla sugerida.'
      );
      setCalculatedSize(null);
      return;
    }

    setCalcError(null);
    let rec = 'S / 36';
    if (chest <= 88 && waist <= 70 && hips <= 94) {
      rec = 'XS / 34';
    } else if (chest <= 92 && waist <= 74 && hips <= 98) {
      rec = 'S / 36';
    } else if (chest <= 96 && waist <= 78 && hips <= 102) {
      rec = 'M / 38';
    } else if (chest <= 102 && waist <= 84 && hips <= 108) {
      rec = 'L / 40';
    } else {
      rec = 'XL / 42';
    }

    setCalculatedSize(rec);
  };

  return (
    <div className="pt-12 sm:pt-16 pb-20 max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 text-white">
      <section className="mb-14 text-center max-w-2xl mx-auto">
        <span className="font-sans text-[10px] uppercase tracking-[0.32em] text-[#C5A572] mb-2 block font-semibold">
          Patronaje &amp; Sastrería
        </span>
        <h1 className="font-editorial text-4xl sm:text-5xl text-white mb-4 font-normal">
          Guía de <span className="italic text-[#BC72FF] font-light">Tallas</span>
        </h1>
        <p className="font-sans text-sm sm:text-base text-[#D0D0D8] font-light leading-relaxed">
          Encuentra el ajuste ideal para tus prendas JHARPE. Nuestros diseños respetan proporciones clásicas con caída estilizada.
        </p>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start mb-16">
        <div className="lg:col-span-5 relative rounded-3xl overflow-hidden aspect-[3/4] bg-[#0B0B12] border border-white/[0.08]">
          <img
            src="/images/community-detail.jpg"
            alt="Atelier JHARPE"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050508]/90 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 text-white">
            <span className="font-sans text-[10px] uppercase tracking-[0.26em] text-[#C5A572] font-semibold block mb-1">
              Atelier JHARPE
            </span>
            <p className="font-serif text-2xl italic">
              Confección de alta precisión sobre patronaje femenino.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col justify-center">
          <div className="flex justify-between items-end mb-5 border-b border-white/[0.08] pb-3">
            <h2 className="font-editorial text-2xl text-white font-normal">
              Tabla de Medidas
            </h2>

            <div className="flex gap-3">
              <button
                onClick={() => setUnit('cm')}
                className={`font-sans text-[11px] uppercase tracking-[0.2em] px-3.5 py-1.5 rounded-full transition-all cursor-pointer border ${
                  unit === 'cm'
                    ? 'btn-violet-glow border-[#D946EF]/50 font-semibold'
                    : 'bg-[#101018] border-white/10 text-[#92929E] hover:text-white'
                }`}
              >
                CM
              </button>
              <button
                onClick={() => setUnit('in')}
                className={`font-sans text-[11px] uppercase tracking-[0.2em] px-3.5 py-1.5 rounded-full transition-all cursor-pointer border ${
                  unit === 'in'
                    ? 'btn-violet-glow border-[#D946EF]/50 font-semibold'
                    : 'bg-[#101018] border-white/10 text-[#92929E] hover:text-white'
                }`}
              >
                Pulgadas
              </button>
            </div>
          </div>

          <div className="overflow-x-auto bg-[#0B0B12] border border-white/[0.08] rounded-2xl p-4 sm:p-6">
            <table className="w-full text-left font-sans">
              <thead>
                <tr className="text-[10px] uppercase text-[#BC72FF] tracking-[0.22em] border-b border-white/[0.08]">
                  <th className="py-3.5 pr-4 font-semibold">Talla</th>
                  <th className="py-3.5 pr-4 font-semibold">Pecho</th>
                  <th className="py-3.5 pr-4 font-semibold">Cintura</th>
                  <th className="py-3.5 pr-4 font-semibold">Cadera</th>
                  <th className="py-3.5 font-semibold">Manga</th>
                </tr>
              </thead>
              <tbody className="text-sm tabular-nums">
                {SIZE_TABLE.map((row) => (
                  <tr
                    key={row.sizeLabel}
                    className="border-b border-white/[0.06] last:border-none hover:bg-[#101018] transition-colors"
                  >
                    <td className="py-3.5 pr-4 font-semibold text-white">{row.sizeLabel}</td>
                    <td className="py-3.5 pr-4 text-[#D0D0D8]">
                      {unit === 'cm' ? row.chestCm : row.chestIn}
                    </td>
                    <td className="py-3.5 pr-4 text-[#D0D0D8]">
                      {unit === 'cm' ? row.waistCm : row.waistIn}
                    </td>
                    <td className="py-3.5 pr-4 text-[#D0D0D8]">
                      {unit === 'cm' ? row.hipsCm : row.hipsIn}
                    </td>
                    <td className="py-3.5 text-[#D0D0D8]">
                      {unit === 'cm' ? row.sleeveCm : row.sleeveIn}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Interactive Calculator */}
          <div className="mt-8 bg-[#0B0B12] p-6 sm:p-8 rounded-3xl border border-white/[0.08]">
            <div className="flex items-center gap-2 mb-2">
              <Ruler className="w-4 h-4 text-[#C5A572]" />
              <h3 className="font-editorial text-2xl text-white font-normal">
                Calculadora de Talla Recomendada
              </h3>
            </div>
            <p className="font-sans text-xs text-[#92929E] mb-5">
              Ingresa tus medidas en centímetros para recibir una sugerencia inmediata:
            </p>

            <form
              onSubmit={calculateRecommendedSize}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-3"
            >
              <div>
                <label className="font-sans text-[10px] uppercase tracking-[0.2em] text-[#92929E] font-semibold block mb-1.5">
                  Pecho (cm)
                </label>
                <input
                  type="number"
                  placeholder="Ej. 90"
                  value={chestInput}
                  onChange={(e) => setChestInput(e.target.value ? Number(e.target.value) : '')}
                  className="w-full bg-[#101018] border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#A020F0]"
                />
              </div>

              <div>
                <label className="font-sans text-[10px] uppercase tracking-[0.2em] text-[#92929E] font-semibold block mb-1.5">
                  Cintura (cm)
                </label>
                <input
                  type="number"
                  placeholder="Ej. 72"
                  value={waistInput}
                  onChange={(e) => setWaistInput(e.target.value ? Number(e.target.value) : '')}
                  className="w-full bg-[#101018] border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#A020F0]"
                />
              </div>

              <div>
                <label className="font-sans text-[10px] uppercase tracking-[0.2em] text-[#92929E] font-semibold block mb-1.5">
                  Cadera (cm)
                </label>
                <input
                  type="number"
                  placeholder="Ej. 96"
                  value={hipsInput}
                  onChange={(e) => setHipsInput(e.target.value ? Number(e.target.value) : '')}
                  className="w-full bg-[#101018] border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#A020F0]"
                />
              </div>

              <div className="sm:col-span-3 pt-1">
                <button
                  type="submit"
                  className="btn-violet-glow rounded-full w-full py-3.5 font-sans text-[11px] uppercase tracking-[0.2em] font-semibold cursor-pointer border border-[#D946EF]/40"
                >
                  Calcular mi Talla JHARPE
                </button>
              </div>
            </form>

            {calcError && <p className="font-sans text-xs text-[#D946EF] mt-2">{calcError}</p>}

            {calculatedSize && (
              <div className="mt-5 bg-[#101018] border border-[#A020F0]/60 rounded-2xl p-5 text-center shadow-[0_0_24px_rgba(160,32,240,0.2)]">
                <p className="font-sans text-[10px] uppercase tracking-[0.26em] text-[#BC72FF] font-semibold">
                  Tu Talla Sugerida
                </p>
                <p className="font-editorial text-3xl text-white font-normal mt-1">
                  {calculatedSize}
                </p>
                <p className="font-sans text-xs text-[#D0D0D8] mt-1.5">
                  Recomendado para un entalle cómodo y favorecedor. Si prefieres un ajuste más ceñido, consulta por WhatsApp según la tela.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Advice Strip */}
      <section className="bg-[#0B0B12] border border-white/[0.08] rounded-3xl py-14 px-6 md:px-12 mb-14">
        <div className="max-w-4xl mx-auto">
          <h3 className="font-editorial text-2xl sm:text-3xl text-center mb-10 text-white font-normal">
            Consejos de Sastrería
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center space-y-2.5">
              <span className="font-sans text-[10px] uppercase tracking-[0.24em] text-[#C5A572] font-semibold">
                01
              </span>
              <h4 className="font-serif text-xl text-white font-medium">Mide sobre la piel</h4>
              <p className="font-sans text-xs sm:text-sm text-[#92929E] leading-relaxed font-light">
                Toma las medidas directamente sobre tu cuerpo con cinta métrica sin ajustar en exceso.
              </p>
            </div>

            <div className="text-center space-y-2.5">
              <span className="font-sans text-[10px] uppercase tracking-[0.24em] text-[#C5A572] font-semibold">
                02
              </span>
              <h4 className="font-serif text-xl text-white font-medium">Entre dos tallas</h4>
              <p className="font-sans text-xs sm:text-sm text-[#92929E] leading-relaxed font-light">
                Si tus medidas están entre dos tallas, elige la menor para ajuste ceñido o la mayor para mayor soltura.
              </p>
            </div>

            <div className="text-center space-y-2.5">
              <span className="font-sans text-[10px] uppercase tracking-[0.24em] text-[#C5A572] font-semibold">
                03
              </span>
              <h4 className="font-serif text-xl text-white font-medium">Tipo de tejido</h4>
              <p className="font-sans text-xs sm:text-sm text-[#92929E] leading-relaxed font-light">
                Telas como scuba o tul licrado ofrecen mayor elasticidad que el satín clásico o paño.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="text-center py-4">
        <h3 className="font-editorial text-2xl sm:text-4xl text-white mb-4 font-normal">
          ¿Aún tienes dudas de tallaje?
        </h3>
        <p className="font-sans text-sm text-[#92929E] mb-7 max-w-md mx-auto font-light">
          Nuestras asesoras te orientan en tiempo real sobre medidas exactas y caída de cada modelo.
        </p>

        <div className="flex justify-center">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noreferrer"
            className="btn-violet-glow rounded-full px-8 py-4 font-sans text-[11px] uppercase tracking-[0.2em] font-semibold inline-flex items-center justify-center gap-2 border border-[#D946EF]/40"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Consultar Talla por WhatsApp</span>
          </a>
        </div>
      </section>
    </div>
  );
};
