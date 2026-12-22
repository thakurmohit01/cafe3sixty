import React from 'react';
import { motion } from 'framer-motion';
import { ABOUT_CONTENT } from '../data/siteContent.js';

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function About() {
  return (
    <section id="about" className="bg-off-white py-24 text-obsidian md:py-32 lg:py-40">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Text Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              className="editorial-label text-charcoal/65"
            >
              {ABOUT_CONTENT.eyebrow}
            </motion.p>

            <motion.h2
              variants={fadeUp}
              custom={0.1}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              className="mt-5 font-serif text-4xl font-normal leading-[1.02] text-obsidian sm:text-5xl lg:text-[3.5rem]"
            >
              {ABOUT_CONTENT.headlineLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </motion.h2>

            <motion.div
              variants={fadeUp}
              custom={0.2}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              className="mt-8 space-y-5 border-t border-light-grey pt-8"
            >
              <p className="text-lg font-normal leading-relaxed text-obsidian">
                {ABOUT_CONTENT.lead}
              </p>
              <p className="text-sm leading-7 text-charcoal/80 md:text-[15px]">
                {ABOUT_CONTENT.body}
              </p>
            </motion.div>

            {/* Minimal Architectural Facts */}
            <motion.dl
              variants={fadeUp}
              custom={0.3}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              className="mt-10 grid grid-cols-1 gap-6 border-t border-light-grey pt-8 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3"
            >
              {ABOUT_CONTENT.highlights.map((item) => (
                <div key={item.label}>
                  <dt className="text-[10px] font-medium uppercase tracking-[0.24em] text-charcoal/55">
                    {item.label}
                  </dt>
                  <dd className="mt-2 font-serif text-lg font-medium text-obsidian">
                    {item.value}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </div>

          {/* Editorial Dual Photography Column */}
          <div className="lg:col-span-7">
            <motion.figure
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-3"
            >
              <div className="photo-frame aspect-[4/3] w-full">
                <img
                  src={ABOUT_CONTENT.primaryImage}
                  alt={ABOUT_CONTENT.primaryImageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-charcoal/60">
                <span>Mountain Cafe Culture · Slow Afternoons</span>
                <span>01 / 02</span>
              </figcaption>
            </motion.figure>

            <motion.figure
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 ml-auto w-full space-y-3 sm:w-4/5"
            >
              <div className="photo-frame aspect-[16/10] w-full">
                <img
                  src={ABOUT_CONTENT.secondaryImage}
                  alt={ABOUT_CONTENT.secondaryImageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-charcoal/60">
                <span>Bir Billing Skies · Steps from the Landing Site</span>
                <span>02 / 02</span>
              </figcaption>
            </motion.figure>
          </div>
        </div>
      </div>
    </section>
  );
}
