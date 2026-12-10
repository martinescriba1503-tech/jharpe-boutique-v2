import React, { useState, useEffect, useRef } from 'react';

interface BrandIntroProps {
  onComplete: () => void;
}

export const BrandIntro: React.FC<BrandIntroProps> = ({ onComplete }) => {
  const [stage, setStage] = useState<0 | 1 | 2>(0);
  const [isFadingOut, setIsFadingOut] = useState(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const t1 = setTimeout(() => setStage(1), 40);
    const t2 = setTimeout(() => setStage(2), 260);
    const tFade = setTimeout(() => setIsFadingOut(true), 1100);
    const tComplete = setTimeout(() => onCompleteRef.current(), 1500);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(tFade);
      clearTimeout(tComplete);
    };
  }, []);

  const handleSkip = () => {
    setIsFadingOut(true);
    setTimeout(() => {
      onCompleteRef.current();
    }, 250);
  };

  return (
    <div
      onClick={handleSkip}
      className={`fixed inset-0 z-[10000] flex flex-col items-center justify-center ambient-violet-silk text-white overflow-hidden cursor-pointer select-none transition-opacity duration-500 ease-out ${
        isFadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      aria-label="Introducción JHARPE"
    >
      <div className="relative z-10 flex flex-col items-center text-center px-6">
        <span
          className={`font-sans text-[10px] uppercase tracking-[0.48em] text-[#C5A572] mb-4 transition-all duration-700 ${
            stage >= 1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
          }`}
        >
          Lima • Perú
        </span>

        <h1
          className={`font-editorial text-4xl sm:text-6xl font-normal tracking-[0.42em] uppercase text-white transition-all duration-700 ${
            stage >= 1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
          }`}
        >
          JHARPE
        </h1>

        <div className="mt-6 w-44 h-[1px] bg-white/15 overflow-hidden">
          <div
            className={`h-full bg-gradient-to-r from-[#C5A572] via-[#A020F0] to-[#D946EF] transition-all duration-700 ease-out ${
              stage >= 2 ? 'w-full' : 'w-0'
            }`}
          />
        </div>

        <span
          className={`mt-4 font-sans text-[10px] uppercase tracking-[0.38em] text-[#BC72FF] transition-opacity duration-500 ${
            stage >= 2 ? 'opacity-100' : 'opacity-0'
          }`}
        >
          Boutique Alta Costura
        </span>
      </div>

      <span className="absolute bottom-7 right-7 font-sans text-[10px] uppercase tracking-[0.26em] text-[#92929E] hover:text-white transition-colors">
        Entrar &rarr;
      </span>
    </div>
  );
};
