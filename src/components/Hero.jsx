import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { HERO_CONTENT, BRAND } from '../data/siteContent.js';

export default function Hero() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.12]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.15]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen w-full items-end overflow-hidden bg-obsidian text-pure"
    >
      {/* Full-bleed natural-color mountain photography with scroll parallax */}
      <motion.div
        style={{ y: imageY, scale: imageScale }}
        className="pointer-events-none absolute inset-0"
      >
        <img
          src={HERO_CONTENT.image}
          alt={HERO_CONTENT.imageAlt}
          className="h-full w-full object-cover object-center"
        />
        {/* Clean monochrome readability veil — no colored tint */}
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/55 via-obsidian/30 to-obsidian/80" />
      </motion.div>

      {/* Editorial Foreground */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-[1400px] px-6 pb-16 pt-36 md:px-10 md:pb-24 lg:px-14 lg:pb-28"
      >
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-9">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="editorial-label mb-6 text-pure/80"
            >
              {HERO_CONTENT.eyebrow}
            </motion.p>

            <h1 className="font-serif text-[2.75rem] font-normal leading-[0.95] tracking-[-0.025em] text-pure sm:text-6xl md:text-7xl lg:text-[5.5rem] xl:text-[6.25rem]">
              {HERO_CONTENT.headlineLines.map((line, i) => (
                <span key={line} className="block overflow-hidden pb-1">
                  <motion.span
                    initial={{ y: '105%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: 0.85,
                      delay: 0.12 + i * 0.12,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="block"
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 max-w-xl text-base font-light leading-relaxed text-pure/85 sm:text-lg"
            >
              {HERO_CONTENT.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
            >
              <a
                href={HERO_CONTENT.primaryCta.href}
                className="inline-flex items-center justify-center gap-3 border border-pure bg-pure px-8 py-4 text-[11px] font-medium uppercase tracking-[0.24em] text-obsidian transition-colors duration-300 hover:bg-transparent hover:text-pure"
              >
                <span>{HERO_CONTENT.primaryCta.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href={HERO_CONTENT.secondaryCta.href}
                className="inline-flex items-center justify-center gap-3 border border-pure/55 bg-obsidian/25 px-8 py-4 text-[11px] font-medium uppercase tracking-[0.24em] text-pure backdrop-blur-xs transition-colors duration-300 hover:border-pure hover:bg-pure hover:text-obsidian"
              >
                <span>{HERO_CONTENT.secondaryCta.label}</span>
              </a>
            </motion.div>
          </div>

          {/* Right column editorial metadata & scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.8 }}
            className="hidden flex-col items-end justify-between gap-12 lg:col-span-3 lg:flex"
          >
            <div className="border-r border-pure/30 pr-5 text-right">
              <p className="text-[10px] uppercase tracking-[0.25em] text-pure/60">Open Daily</p>
              <p className="mt-1.5 text-xs font-medium tracking-[0.14em] text-pure">
                9:00 AM — 10:00 PM
              </p>
              <p className="mt-3 text-[11px] text-pure/70">{BRAND.landmark}</p>
            </div>

            <a
              href="#about"
              className="group flex flex-col items-center gap-3 text-[10px] uppercase tracking-[0.26em] text-pure/70 transition-colors hover:text-pure"
              aria-label="Scroll to Brand Introduction"
            >
              <span>Scroll</span>
              <span className="h-12 w-px bg-pure/35 transition-all duration-300 group-hover:h-16 group-hover:bg-pure" />
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
