import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/siteContent.js';

export default function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);
  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  }, []);
  const showNext = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % GALLERY_ITEMS.length));
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const activePhoto = selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  return (
    <section id="gallery" className="bg-off-white py-24 text-obsidian md:py-32 lg:py-40">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14">
        {/* Header */}
        <div className="mb-16 flex flex-col justify-between gap-6 border-b border-light-grey pb-10 md:flex-row md:items-end lg:mb-20">
          <div>
            <p className="editorial-label text-charcoal/65">04 / VISUAL JOURNAL</p>
            <h2 className="mt-4 font-serif text-4xl font-normal leading-[1.02] text-obsidian sm:text-5xl lg:text-6xl">
              Moments in light
              <span className="block italic">&amp; mountain air.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-7 text-charcoal/75">
            A curated visual essay pairing real Bir Billing valley photography with cafe lifestyle
            scenes. Select any frame to inspect full screen.
          </p>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-12">
          {GALLERY_ITEMS.map((photo, idx) => (
            <motion.figure
              key={photo.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, delay: (idx % 2) * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className={`${photo.span} group`}
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className="relative block w-full text-left focus-visible:outline-offset-4"
                aria-label={`Open ${photo.caption} in lightbox`}
              >
                <div className={`photo-frame relative w-full ${photo.aspect}`}>
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <span className="pointer-events-none absolute right-4 top-4 flex h-9 w-9 items-center justify-center bg-obsidian/75 text-pure opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
                <figcaption className="mt-3.5 flex items-center justify-between gap-4 border-t border-light-grey pt-3">
                  <span className="text-xs font-medium tracking-[0.04em] text-obsidian">
                    {photo.caption}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.22em] text-charcoal/55">
                    {photo.category}
                  </span>
                </figcaption>
              </button>
            </motion.figure>
          ))}
        </div>
      </div>

      {/* Monochrome Editorial Lightbox */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/95 p-4 backdrop-blur-sm md:p-10"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.caption}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90vh] w-full max-w-5xl flex-col"
            >
              <div className="mb-4 flex items-center justify-between text-pure">
                <span className="text-[11px] uppercase tracking-[0.24em] text-pure/65">
                  0{selectedIndex + 1} / 0{GALLERY_ITEMS.length} · {activePhoto.category}
                </span>
                <button
                  type="button"
                  onClick={closeLightbox}
                  className="inline-flex h-10 w-10 items-center justify-center border border-pure/25 text-pure transition-colors hover:bg-pure hover:text-obsidian"
                  aria-label="Close lightbox"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative flex items-center justify-center overflow-hidden bg-obsidian">
                <img
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  className="max-h-[72vh] w-auto max-w-full object-contain"
                />
              </div>

              <div className="mt-5 flex items-center justify-between gap-4 text-pure">
                <p className="font-serif text-xl font-normal text-pure/90">
                  {activePhoto.caption}
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={showPrev}
                    className="inline-flex h-10 w-10 items-center justify-center border border-pure/25 text-pure transition-colors hover:bg-pure hover:text-obsidian"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    className="inline-flex h-10 w-10 items-center justify-center border border-pure/25 text-pure transition-colors hover:bg-pure hover:text-obsidian"
                    aria-label="Next image"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
