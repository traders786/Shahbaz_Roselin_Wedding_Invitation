import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy } from 'lucide-react';
import { VENUE_DETAILS } from '../data/wedding';

export const VenueSection: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(VENUE_DETAILS.walima.fullAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = VENUE_DETAILS.walima.fullAddress;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <section id="venue" className="paper-texture py-20 sm:py-24 px-5 text-center border-t border-[#cfaa69]/35">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
        >
          <p className="font-cinzel text-xs font-semibold uppercase tracking-[0.25em] text-[#711d24]">
            DIRECTIONS &amp; HOSPITALITY
          </p>
          <h2 className="mt-2 font-cormorant text-4xl sm:text-6xl font-medium text-[#4c241f]">
            Where we&apos;ll celebrate
          </h2>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Walima Main Venue */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="rounded-2xl border border-[#d4ad72] bg-[#fffdf6] p-8 shadow-[0_14px_34px_rgba(90,33,23,0.1)]"
          >
            <span className="text-[#bd8842] text-xl">&#10022;</span>
            <p className="mt-1 font-cinzel text-[11px] font-semibold tracking-[0.2em] text-[#a56c29]">
              {VENUE_DETAILS.walima.badge}
            </p>
            <h3 className="mt-2 font-cormorant text-3xl sm:text-4xl font-semibold text-[#711d24]">
              {VENUE_DETAILS.walima.name}
            </h3>
            <p className="mt-3 text-base text-[#4c241f]">
              <b>{VENUE_DETAILS.walima.date}</b> · {VENUE_DETAILS.walima.time}
              <br />
              {VENUE_DETAILS.walima.addressLines[0]}
              <br />
              {VENUE_DETAILS.walima.addressLines[1]}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href={VENUE_DETAILS.walima.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-full bg-[#711d24] px-6 py-2.5 font-cinzel text-xs font-semibold tracking-[0.16em] text-[#fff9ec] hover:bg-[#421016] transition-colors no-underline"
              >
                FIND THE VENUE &#8599;
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#bd8842] bg-[#fff9ec] px-5 py-2.5 font-cinzel text-xs font-semibold tracking-[0.14em] text-[#4c241f] hover:bg-[#f8eedc] transition-colors cursor-pointer"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-[#711d24]" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'COPIED' : 'COPY ADDRESS'}</span>
              </button>
            </div>
          </motion.article>

          {/* Nikah Venue */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="rounded-2xl border border-[#d4ad72] bg-[#fffdf6] p-8 shadow-[0_14px_34px_rgba(90,33,23,0.1)] flex flex-col justify-between"
          >
            <div>
              <span className="text-[#bd8842] text-xl">&#10022;</span>
              <p className="mt-1 font-cinzel text-[11px] font-semibold tracking-[0.2em] text-[#a56c29]">
                {VENUE_DETAILS.nikah.badge}
              </p>
              <h3 className="mt-2 font-cormorant text-3xl sm:text-4xl font-semibold text-[#711d24]">
                Nikah Ceremony
              </h3>
              <p className="mt-3 text-base text-[#4c241f]">
                <b>{VENUE_DETAILS.nikah.date}</b> · {VENUE_DETAILS.nikah.time}
                <br />
                {VENUE_DETAILS.nikah.location}
              </p>
            </div>

            <div className="mt-6">
              <a
                href={VENUE_DETAILS.nikah.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-full border border-[#711d24] px-6 py-2.5 font-cinzel text-xs font-semibold tracking-[0.16em] text-[#711d24] hover:bg-[#711d24] hover:text-white transition-colors no-underline"
              >
                VIEW BARDHAMAN &#8599;
              </a>
            </div>
          </motion.article>
        </div>
      </div>

      {copied && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 rounded-full border border-[#e7c886] bg-[#421016] px-5 py-2.5 font-cinzel text-xs tracking-[0.14em] text-[#fff7df] shadow-xl"
        >
          Address copied to clipboard
        </div>
      )}
    </section>
  );
};
