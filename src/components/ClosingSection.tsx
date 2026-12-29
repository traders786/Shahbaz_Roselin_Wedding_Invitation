import React from 'react';
import { motion } from 'framer-motion';
import { WEDDING_INFO } from '../data/wedding';

export const ClosingSection: React.FC = () => {
  return (
    <>
      {/* Blessings Section */}
      <section
        id="blessings"
        className="bg-[#f6ead7] py-20 sm:py-24 px-5 text-center border-t border-[#cfaa69]/35"
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-2xl"
        >
          <p className="font-cinzel text-xs font-semibold uppercase tracking-[0.25em] text-[#711d24]">
            WITH LOVE, THE ANSARI &amp; AHMED FAMILIES
          </p>
          <h2 className="mt-3 font-cormorant text-4xl sm:text-6xl font-medium leading-tight text-[#4c241f]">
            We&apos;d be delighted
            <br />
            to celebrate with you
          </h2>
          <p className="mt-4 text-lg text-[#664547]">
            Your presence and duas will make our celebration complete.
          </p>
        </motion.div>
      </section>

      {/* Dark Maroon Closing Banner (No Couple Photo) */}
      <footer className="relative bg-[#2a080e] py-20 px-5 text-center text-[#fff7df] overflow-hidden">
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(113,29,36,0.65),rgba(33,8,12,0.98)_75%)]"
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto max-w-xl">
          <p className="font-arabic text-2xl sm:text-3xl text-[#e5b964]">
            {WEDDING_INFO.bismillahArabic}
          </p>
          <h2 className="mt-4 font-cormorant text-5xl sm:text-6xl font-medium text-white">
            {WEDDING_INFO.closing.heading}
          </h2>
          <p className="mt-2 font-cormorant italic text-xl text-[#fff7df]/85">
            {WEDDING_INFO.closing.subheading}
          </p>
          <strong className="mt-6 block font-cormorant text-3xl sm:text-4xl font-semibold text-[#e5b964]">
            {WEDDING_INFO.closing.couple}
          </strong>
          <span className="mt-2 block text-2xl text-[#e5b964]">&infin;</span>
          <p className="mt-4 font-cinzel text-xs tracking-[0.2em] text-[#fff7df]/70">
            {WEDDING_INFO.closing.dates}
          </p>
        </div>
      </footer>
    </>
  );
};
