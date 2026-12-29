import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { WEDDING_INFO } from '../data/wedding';

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  started: boolean;
}

function calculateTimeRemaining(): TimeRemaining {
  const targetMs = new Date(WEDDING_INFO.celebrationStartISO).getTime();
  const diff = targetMs - Date.now();

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, started: true };
  }

  return {
    days: Math.floor(diff / 864e5),
    hours: Math.floor((diff % 864e5) / 36e5),
    minutes: Math.floor((diff % 36e5) / 6e4),
    seconds: Math.floor((diff % 6e4) / 1e3),
    started: false,
  };
}

export const CountdownSection: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState<TimeRemaining>(calculateTimeRemaining);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(calculateTimeRemaining());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const units = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Mins', value: timeLeft.minutes },
    { label: 'Secs', value: timeLeft.seconds },
  ];

  return (
    <section id="countdown" className="paper-texture py-20 sm:py-24 px-5 text-center border-t border-[#cfaa69]/35">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7 }}
        className="mx-auto max-w-3xl"
      >
        <p className="font-cinzel text-xs font-semibold uppercase tracking-[0.25em] text-[#711d24]">
          COUNTING DOWN TO OUR FOREVER
        </p>
        <h2 className="mt-2 font-cormorant text-4xl sm:text-6xl font-medium text-[#4c241f]">
          Until the celebrations begin
        </h2>

        {timeLeft.started ? (
          <div className="mx-auto mt-8 max-w-xl border-y border-[#cfaa69] py-6">
            <p className="font-cormorant text-3xl text-[#711d24]">
              The Wedding Celebrations Have Begun
            </p>
          </div>
        ) : (
          <div className="mx-auto mt-9 grid grid-cols-2 sm:grid-cols-4 max-w-[720px] border-y border-[#cfaa69]">
            {units.map((u, idx) => (
              <div
                key={u.label}
                className={`py-6 px-4 ${
                  idx < 3 ? 'sm:border-r sm:border-[#dfc89d]' : ''
                } ${idx % 2 === 0 ? 'border-r border-[#dfc89d] sm:border-r' : ''} ${
                  idx < 2 ? 'border-b border-[#dfc89d] sm:border-b-0' : ''
                }`}
              >
                <b className="block font-cormorant text-5xl sm:text-[54px] font-semibold leading-none text-[#711d24] tabular-nums">
                  {String(u.value).padStart(2, '0')}
                </b>
                <span className="mt-2 block font-cinzel text-[11px] uppercase tracking-[0.2em] text-[#4c241f]/80">
                  {u.label}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Quranic Ayat Block */}
        <blockquote className="mx-auto mt-14 max-w-2xl border-l-2 border-[#bd8842] bg-[#f8eedc]/70 px-6 py-5 text-left sm:text-center sm:border-l-0 sm:border-y sm:border-[#cfaa69]/50">
          <p className="font-cormorant italic text-xl sm:text-2xl text-[#4c241f]">
            &ldquo;{WEDDING_INFO.ayat.text}&rdquo;
          </p>
          <cite className="mt-2 block not-italic font-cinzel text-xs tracking-[0.2em] text-[#711d24]">
            {WEDDING_INFO.ayat.reference}
          </cite>
        </blockquote>
      </motion.div>
    </section>
  );
};
