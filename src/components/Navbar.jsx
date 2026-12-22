import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu as MenuIcon, X, ArrowUpRight } from 'lucide-react';
import { BRAND, NAV_LINKS } from '../data/siteContent.js';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-pure/95 backdrop-blur-md border-b border-light-grey text-obsidian py-3'
            : 'bg-transparent text-pure py-5'
        }`}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 md:px-10 lg:px-14">
          {/* Original Cafe 360 Logo — preserved unmodified */}
          <a
            href="#home"
            className="group flex items-center gap-3.5 focus-visible:outline-offset-4"
            aria-label="Cafe 360 Home"
          >
            <span
              className={`flex h-12 w-12 items-center justify-center rounded-full p-0.5 transition-colors duration-300 ${
                scrolled ? 'bg-pure' : 'bg-obsidian/45 backdrop-blur-sm'
              }`}
            >
              <img
                src={BRAND.logo}
                alt="Cafe 3 Sixty Original Logo"
                className="h-11 w-11 object-contain"
              />
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-serif text-lg font-medium tracking-[0.06em]">
                {BRAND.displayName}
              </span>
              <span
                className={`mt-1 text-[10px] uppercase tracking-[0.26em] transition-colors ${
                  scrolled ? 'text-charcoal/70' : 'text-pure/75'
                }`}
              >
                Bir Billing
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-7 xl:gap-9 lg:flex" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`relative text-[11px] font-medium uppercase tracking-[0.2em] transition-opacity duration-300 hover:opacity-65 after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:transition-all after:duration-300 hover:after:w-full ${
                  scrolled ? 'after:bg-obsidian' : 'after:bg-pure'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA + Mobile Toggle */}
          <div className="flex items-center gap-4">
            <a
              href="#location"
              className={`hidden lg:inline-flex items-center gap-2 border px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.22em] transition-all duration-300 ${
                scrolled
                  ? 'border-obsidian bg-obsidian text-pure hover:bg-pure hover:text-obsidian'
                  : 'border-pure bg-pure text-obsidian hover:bg-transparent hover:text-pure'
              }`}
            >
              <span>Visit Us</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className={`inline-flex h-11 w-11 items-center justify-center border transition-colors lg:hidden ${
                scrolled
                  ? 'border-obsidian/20 text-obsidian hover:bg-obsidian hover:text-pure'
                  : 'border-pure/35 text-pure hover:bg-pure hover:text-obsidian'
              }`}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Editorial Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-obsidian px-6 pb-10 pt-28 text-pure lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <nav className="flex flex-col border-t border-pure/15" aria-label="Mobile Menu Links">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.35 }}
                  className="flex items-center justify-between border-b border-pure/15 py-4 font-serif text-3xl font-light tracking-wide transition-opacity hover:opacity-65"
                >
                  <span>{link.label}</span>
                  <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-pure/45">
                    0{idx + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="space-y-5 pt-8">
              <a
                href="#location"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 bg-pure px-6 py-4 text-xs font-medium uppercase tracking-[0.24em] text-obsidian"
              >
                <span>Visit Us in Bir Billing</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-pure/55">
                <span>{BRAND.hours}</span>
                <a href={BRAND.instagramUrl} target="_blank" rel="noreferrer" className="underline">
                  {BRAND.instagramHandle}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
