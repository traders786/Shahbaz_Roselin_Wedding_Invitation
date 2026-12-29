import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, Music, VolumeX, X } from 'lucide-react';
import { WEDDING_INFO } from '../data/wedding';

interface HeroSectionProps {
  isPlaying: boolean;
  onToggleMusic: () => void;
}

const NAV_LINKS = [
  { href: '#reveal', label: 'Save the Date' },
  { href: '#events', label: 'Events' },
  { href: '#venue', label: 'Venue' },
  { href: '#blessings', label: 'Blessings' },
];

export const HeroSection: React.FC<HeroSectionProps> = ({ isPlaying, onToggleMusic }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const id = href.replace('#', '');
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header
      id="home"
      className="relative min-h-[100svh] grid place-items-center overflow-hidden bg-[#421016] text-white"
    >
      {/* Royal Maroon Atmospheric Backdrop (No Couple Photos) */}
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(113,29,36,0.92)_0%,rgba(42,10,17,0.98)_72%)]"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'radial-gradient(#e5b964 1px, transparent 1px)',
          backgroundSize: '26px 26px',
        }}
        aria-hidden="true"
      />

      {/* Top Desktop Navigation Bar */}
      <nav
        aria-label="Main navigation"
        className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-5 sm:px-[6vw] py-5 bg-gradient-to-b from-[#26080d]/85 to-transparent text-white"
      >
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="font-cormorant text-2xl sm:text-[26px] tracking-[0.16em] text-white no-underline"
        >
          {WEDDING_INFO.monogramLeft}{' '}
          <i className="not-italic text-[#e8c57e]">&infin;</i>{' '}
          {WEDDING_INFO.monogramRight}
        </a>

        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-base tracking-wide text-white/90 hover:text-[#e8c57e] transition-colors no-underline"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleMusic}
            aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
            aria-pressed={isPlaying}
            title="Song will be added soon"
            className="grid h-10 w-10 place-items-center rounded-full border border-[#f4dca5]/65 bg-[#52101a]/75 text-white hover:border-[#f4dca5] transition-colors cursor-pointer"
          >
            {isPlaying ? <Music className="h-4 w-4 text-[#e8c57e]" /> : <VolumeX className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
            className="md:hidden grid h-10 w-10 place-items-center rounded-full border border-[#f4dca5]/65 bg-[#52101a]/75 text-white cursor-pointer"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </nav>

      {/* Mobile Slide-Out Menu */}
      {mobileMenuOpen && (
        <aside
          className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-6 bg-[#2a080e]/98 text-white p-8"
          aria-label="Mobile navigation"
        >
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close menu"
            className="absolute top-5 right-5 grid h-11 w-11 place-items-center rounded-full border border-[#e8c57e]/50 text-white cursor-pointer"
          >
            <X className="h-6 w-6" />
          </button>

          <p className="font-cormorant text-3xl tracking-[0.2em] text-[#e8c57e]">
            {WEDDING_INFO.monogramLeft} &infin; {WEDDING_INFO.monogramRight}
          </p>

          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="font-cormorant text-3xl text-white hover:text-[#e8c57e] no-underline"
            >
              {link.label}
            </a>
          ))}
        </aside>
      )}

      {/* Formal Invite Center Panel */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto max-w-3xl px-5 pt-24 pb-12 text-center drop-shadow-[0_2px_18px_rgba(33,5,12,0.8)]"
      >
        <p className="font-arabic text-2xl sm:text-3xl text-[#e5b964]">
          {WEDDING_INFO.bismillahArabic}
        </p>
        <p className="mt-1 text-xs sm:text-sm text-white/80">
          {WEDDING_INFO.bismillahEnglish}
        </p>

        <p className="mt-6 font-cinzel text-xs sm:text-[13px] font-semibold uppercase tracking-[0.25em] text-[#f4d18d]">
          Assalamu Alaikum · We are getting married
        </p>

        <div className="mt-4 space-y-1">
          <h1 className="font-cormorant text-5xl sm:text-7xl md:text-8xl font-medium leading-[0.95] text-white">
            {WEDDING_INFO.groom.fullName}
          </h1>
          <p className="text-sm sm:text-base text-white/85">
            {WEDDING_INFO.groom.parents} · {WEDDING_INFO.groom.city}
          </p>

          <span className="block py-2 font-cormorant italic text-3xl sm:text-4xl text-[#e5b964]">
            with
          </span>

          <p className="font-cormorant text-5xl sm:text-7xl md:text-8xl font-medium leading-[0.95] text-white">
            {WEDDING_INFO.bride.fullName}
          </p>
          <p className="text-sm sm:text-base text-white/85">
            {WEDDING_INFO.bride.parents} · {WEDDING_INFO.bride.city}
          </p>
        </div>

        <p className="mt-6 text-base sm:text-lg text-white/90 leading-relaxed">
          {WEDDING_INFO.blessingLines.map((line, i) => (
            <React.Fragment key={line}>
              {line}
              {i < WEDDING_INFO.blessingLines.length - 1 && <br />}
            </React.Fragment>
          ))}
        </p>

        <p className="mt-5 font-cinzel text-sm sm:text-base font-semibold tracking-[0.22em] text-[#f4d18d]">
          {WEDDING_INFO.datesSummary}
        </p>

        <a
          href="#reveal"
          onClick={(e) => handleNavClick(e, '#reveal')}
          className="mt-6 inline-block border-b border-[#e8c274] px-3 py-2 text-base text-white hover:text-[#e8c274] transition-colors no-underline"
        >
          Begin our story &darr;
        </a>
      </motion.div>
    </header>
  );
};
