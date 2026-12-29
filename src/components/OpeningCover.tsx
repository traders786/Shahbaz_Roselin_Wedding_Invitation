import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { WEDDING_INFO } from '../data/wedding';
import { burstConfetti } from '../utils/confetti';

interface OpeningCoverProps {
  isOpen: boolean;
  onOpen: () => void;
}

export const OpeningCover: React.FC<OpeningCoverProps> = ({ isOpen, onOpen }) => {
  const handleOpen = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    burstConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2);
    onOpen();
  };

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          key="rj-opening"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-50 grid place-items-center bg-[#21080c] p-4 overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Open wedding invitation"
        >
          {/* Royal Maroon Radial Glow & Subtle Blur Shade */}
          <div
            className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(113,29,36,0.68),rgba(33,8,12,0.98)_72%)]"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-[#fff8e6]/[0.03] backdrop-blur-[3px]"
            aria-hidden="true"
          />

          {/* Arched Formal Opening Button */}
          <motion.button
            type="button"
            onClick={handleOpen}
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex w-[min(640px,92vw)] flex-col items-center gap-3 rounded-t-[180px] rounded-b-[18px] border border-[#e7c886]/80 bg-[#4c1019]/85 px-6 py-12 sm:px-10 sm:py-14 text-center text-[#fff7df] outline outline-1 outline-[#e7c886]/60 -outline-offset-8 shadow-[0_24px_70px_rgba(0,0,0,0.65)] cursor-pointer"
          >
            <p className="font-arabic text-xl sm:text-2xl text-[#e6be76]">
              {WEDDING_INFO.bismillahArabic}
            </p>

            <span className="font-cormorant text-4xl sm:text-6xl font-medium leading-[1.08] tracking-wide">
              Shahbaz <i className="italic text-[#e6be76]">&amp;</i> Roselin
            </span>

            <small className="font-cormorant italic text-lg sm:text-xl text-[#fff7df]/85">
              A story for a lifetime
            </small>

            <b className="mt-3 rounded-full bg-[#f4d792] px-7 py-2.5 font-cinzel text-xs font-semibold tracking-[0.2em] text-[#52101a] shadow-md transition-transform">
              OPEN INVITATION
            </b>
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
