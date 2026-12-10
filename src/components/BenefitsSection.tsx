import React from 'react';
import { motion } from 'motion/react';

export const BenefitsSection: React.FC = () => {
  const benefits = [
    {
      num: '01',
      title: 'Compra Oficial & Segura',
      desc: 'Generación instantánea de comprobante digital verificable y coordinación directa con nuestra boutique.',
    },
    {
      num: '02',
      title: 'Asesoría de Estilismo',
      desc: 'Acompañamiento personalizado vía WhatsApp para resolver dudas de tallaje, textiles y caída de cada prenda.',
    },
    {
      num: '03',
      title: 'Envíos a Todo el Perú',
      desc: 'Despacho motorizado en Lima Metropolitana y envíos garantizados a provincias por Shalom, Cruz del Sur y Flores.',
    },
  ];

  return (
    <section className="bg-[#050508] border-b border-white/[0.08]">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/[0.08]">
        {benefits.map((b, idx) => (
          <motion.div
            key={b.num}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="px-6 sm:px-10 py-12 sm:py-16 space-y-3 hover:bg-[#0B0B12]/70 transition-colors"
          >
            <span className="font-sans text-[10px] uppercase tracking-[0.28em] text-[#BC72FF] font-semibold block">
              {b.num} · <span className="text-[#C5A572]">JHARPE</span>
            </span>
            <h3 className="font-editorial text-2xl text-white font-normal">
              {b.title}
            </h3>
            <p className="font-sans text-xs sm:text-sm text-[#92929E] leading-relaxed font-light max-w-sm">
              {b.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
