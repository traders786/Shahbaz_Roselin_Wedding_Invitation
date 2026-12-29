import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { burstConfetti } from '../utils/confetti';

export const ScratchReveal: React.FC = () => {
  const cardRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scratchingRef = useRef(false);
  const movesRef = useRef(0);
  const [revealed, setRevealed] = useState(false);

  const triggerReveal = () => {
    if (revealed) return;
    setRevealed(true);
    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      burstConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2);
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const card = cardRef.current;
    if (!canvas || !card || revealed) return;

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const drawFoil = () => {
      const r = card.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = r.width * dpr;
      canvas.height = r.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const grad = ctx.createLinearGradient(0, 0, r.width, r.height);
      grad.addColorStop(0, '#7a2029');
      grad.addColorStop(0.5, '#a73d45');
      grad.addColorStop(1, '#611720');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, r.width, r.height);

      ctx.fillStyle = '#fff0cf';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = 'italic 30px "Cormorant Garamond", Georgia, serif';
      ctx.fillText('Scratch Here', r.width / 2, r.height / 2);
      ctx.globalCompositeOperation = 'destination-out';
    };

    drawFoil();
    window.addEventListener('resize', drawFoil);
    return () => window.removeEventListener('resize', drawFoil);
  }, [revealed]);

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const r = canvas.getBoundingClientRect();
    ctx.beginPath();
    ctx.arc(clientX - r.left, clientY - r.top, 28, 0, Math.PI * 2);
    ctx.fill();

    movesRef.current += 1;
    if (movesRef.current > 36) {
      triggerReveal();
    }
  };

  return (
    <section id="reveal" className="paper-texture relative py-20 sm:py-24 px-5 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7 }}
        className="mx-auto max-w-2xl"
      >
        <p className="font-cinzel text-xs font-semibold uppercase tracking-[0.25em] text-[#711d24]">
          SOMETHING BEAUTIFUL IS ON THE WAY
        </p>
        <h2 className="mt-2 font-cormorant text-4xl sm:text-6xl font-medium text-[#4c241f]">
          Scratch to reveal
        </h2>

        {/* Interactive Scratch Card */}
        <div
          ref={cardRef}
          className="relative mx-auto mt-8 aspect-[1.65] w-[min(470px,92vw)] overflow-hidden rounded-[20px] border border-[#bb8e4c] shadow-[0_18px_45px_rgba(83,32,20,0.16)] touch-none select-none"
        >
          {/* Revealed Content Underneath */}
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[radial-gradient(circle,#8f2833,#54131a)] px-5 text-white">
            <small className="text-[#e7c47b] tracking-[0.28em] text-xs uppercase">
              &#10022; Save the Date &#10022;
            </small>
            <strong className="mt-2 font-cormorant text-4xl sm:text-5xl font-semibold text-[#ebca83] leading-none">
              27–29 Jan 2027
            </strong>
            <span className="mt-3 font-cinzel text-xs sm:text-sm tracking-[0.14em] text-white/95">
              Nikah · Wed, 27 Jan · 8:00 PM
            </span>
            <em className="mt-1 font-cinzel text-xs sm:text-sm not-italic tracking-[0.12em] text-[#f4d18d]">
              Walima · Fri, 29 Jan · 7:00 PM
            </em>
          </div>

          {/* Scratchable Foil Canvas */}
          <canvas
            ref={canvasRef}
            tabIndex={0}
            aria-label="Scratch to reveal the wedding date"
            onPointerDown={(e) => {
              scratchingRef.current = true;
              e.currentTarget.setPointerCapture(e.pointerId);
              scratchAt(e.clientX, e.clientY);
            }}
            onPointerMove={(e) => {
              if (scratchingRef.current) scratchAt(e.clientX, e.clientY);
            }}
            onPointerUp={() => {
              scratchingRef.current = false;
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                triggerReveal();
              }
            }}
            className={`absolute inset-0 h-full w-full cursor-crosshair transition-opacity duration-700 ${
              revealed ? 'pointer-events-none opacity-0' : 'opacity-100'
            }`}
          />
        </div>

        <p className="mt-3 font-cormorant italic text-base text-[#835044]">
          {revealed ? 'Mubarak! We look forward to celebrating with you.' : 'Swipe your finger across the card'}
        </p>

        {!revealed && (
          <button
            type="button"
            onClick={triggerReveal}
            className="mt-2 text-xs font-cinzel tracking-[0.18em] uppercase text-[#711d24]/80 underline underline-offset-4 hover:text-[#711d24] cursor-pointer"
          >
            Tap to reveal
          </button>
        )}
      </motion.div>
    </section>
  );
};
