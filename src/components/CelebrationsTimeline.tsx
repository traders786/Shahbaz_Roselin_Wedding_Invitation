import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { WEDDING_EVENTS, type WeddingEvent } from '../data/wedding';

const EventMotifIcon: React.FC<{ motif: WeddingEvent['motif'] }> = ({ motif }) => {
  return (
    <div className="flex h-32 items-center justify-center bg-gradient-to-b from-[#711d24] to-[#4e1218] text-[#e5b964] relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'radial-gradient(#e5b964 1px, transparent 1px)',
          backgroundSize: '16px 16px',
        }}
      />
      <svg
        width="56"
        height="56"
        viewBox="0 0 64 64"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        className="relative z-10"
        aria-hidden="true"
      >
        {motif === 'quran' && (
          <>
            <path d="M12 18c8 0 16 3 20 8 4-5 12-8 20-8v30c-8 0-16 3-20 8-4-5-12-8-20-8V18z" />
            <line x1="32" y1="26" x2="32" y2="56" />
          </>
        )}
        {motif === 'haldi' && (
          <>
            <circle cx="32" cy="32" r="10" />
            <path d="M32 10v8M32 46v8M10 32h8M46 32h8M17 17l6 6M41 41l6 6M47 17l-6 6M23 41l-6 6" />
          </>
        )}
        {motif === 'baraat' && (
          <>
            <path d="M14 42h36l-4-16H18l-4 16z" />
            <circle cx="22" cy="46" r="5" />
            <circle cx="42" cy="46" r="5" />
            <path d="M26 26c0-5 12-5 12 0" />
          </>
        )}
        {motif === 'nikah' && (
          <>
            <path d="M38 14a16 16 0 1 0 12 27 13 13 0 1 1-12-27z" />
            <polygon points="44,18 46,23 51,23 47,26 48,31 44,28 40,31 41,26 37,23 42,23" />
          </>
        )}
        {motif === 'return' && (
          <>
            <path d="M14 34L32 16l18 18" />
            <path d="M20 30v18h24V30" />
            <path d="M28 48V37h8v11" />
          </>
        )}
        {motif === 'walima' && (
          <>
            <path d="M32 10l4 8h10l-3 8 6 6-6 6 3 8H36l-4 8-4-8H18l3-8-6-6 6-6-3-8h10l4-8z" />
            <circle cx="32" cy="32" r="5" />
          </>
        )}
      </svg>
    </div>
  );
};

export const CelebrationsTimeline: React.FC = () => {
  const [selectedEvent, setSelectedEvent] = useState<WeddingEvent | null>(null);

  return (
    <section id="events" className="bg-[#fff8e8] py-20 sm:py-24 px-5 text-center border-t border-[#cfaa69]/35">
      <div className="mx-auto max-w-[1100px]">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
        >
          <p className="font-cinzel text-xs font-semibold uppercase tracking-[0.25em] text-[#711d24]">
            JANUARY 26–29, 2027
          </p>
          <h2 className="mt-2 font-cormorant text-4xl sm:text-6xl font-medium text-[#4c241f]">
            Wedding Celebrations
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-base sm:text-lg text-[#664547]">
            Join us for days of love, duas, and blessings across Dhanbad &amp; Bardhaman.
          </p>
        </motion.div>

        {/* 3-Column Event Card Grid (No Couple Photos) */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-[520px] md:max-w-none mx-auto">
          {WEDDING_EVENTS.map((event, idx) => (
            <motion.button
              key={event.id}
              type="button"
              onClick={() => setSelectedEvent(event)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: (idx % 3) * 0.08 }}
              whileHover={{ y: -7 }}
              className="group overflow-hidden rounded-[18px] border border-[#d4ad72] bg-[#fffdf6] text-center shadow-[0_16px_36px_rgba(90,33,23,0.12)] transition-shadow hover:shadow-[0_22px_48px_rgba(90,33,23,0.2)] cursor-pointer"
            >
              <EventMotifIcon motif={event.motif} />

              <div className="flex flex-col items-center px-5 py-6">
                <p className="font-cinzel text-[12px] font-semibold uppercase tracking-[0.16em] text-[#a56c29]">
                  {event.dateShort} · {event.time}
                </p>
                <h3 className="mt-2 font-cormorant text-3xl sm:text-[34px] font-semibold leading-tight text-[#741c28]">
                  {event.title}
                </h3>
                <span className="mt-3 text-base text-[#3d2021] font-medium">
                  {event.location}
                </span>
                <small className="mt-1.5 text-sm text-[#664547] leading-snug">
                  {event.subtitle}
                </small>
                <i className="mt-4 not-italic font-cinzel text-[11px] tracking-[0.14em] uppercase text-[#8d1f2c]">
                  View Details &rarr;
                </i>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Event Detail Modal */}
      <AnimatePresence>
        {selectedEvent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedEvent(null)}
            className="fixed inset-0 z-50 grid place-items-center bg-[#21080c]/85 backdrop-blur-sm p-4"
            role="dialog"
            aria-modal="true"
            aria-label={selectedEvent.title}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-2xl border border-[#d4ad72] bg-[#fff9ec] p-8 text-center shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedEvent(null)}
                aria-label="Close"
                className="absolute top-4 right-4 grid h-9 w-9 place-items-center rounded-full border border-[#d4ad72]/60 text-[#711d24] hover:bg-[#711d24] hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="font-cinzel text-xs font-semibold uppercase tracking-[0.2em] text-[#a56c29]">
                {selectedEvent.dateShort} · {selectedEvent.time}
              </p>
              <h3 className="mt-3 font-cormorant text-4xl font-semibold text-[#711d24]">
                {selectedEvent.title}
              </h3>
              <p className="mt-3 text-base text-[#4c241f]/90 leading-relaxed">
                {selectedEvent.subtitle}
              </p>
              <strong className="mt-5 block font-cinzel text-xs tracking-[0.16em] uppercase text-[#711d24]">
                {selectedEvent.location}
              </strong>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
