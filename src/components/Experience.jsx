import React from 'react';
import { motion } from 'framer-motion';
import { EXPERIENCE_ITEMS } from '../data/siteContent.js';

export default function Experience() {
  return (
    <section
      id="experience"
      className="border-t border-light-grey bg-pure py-24 text-obsidian md:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14">
        {/* Section Header */}
        <div className="mb-16 grid grid-cols-1 items-end gap-8 border-b border-light-grey pb-10 lg:mb-24 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="editorial-label text-charcoal/65">02 / THE EXPERIENCE</p>
            <h2 className="mt-4 font-serif text-4xl font-normal leading-[1.02] text-obsidian sm:text-5xl lg:text-6xl">
              Four rituals of life
              <span className="block italic">above the valley.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-7 text-charcoal/75 md:text-[15px]">
              From your first morning pour to the final glider landing at dusk, Cafe 360 is shaped
              around unhurried hospitality, mountain comfort food, and open Himalayan horizons.
            </p>
          </div>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 gap-x-10 gap-y-16 lg:grid-cols-12 lg:gap-y-24">
          {EXPERIENCE_ITEMS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.85, delay: (idx % 2) * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className={`${item.layout} group flex flex-col`}
            >
              <div className={`photo-frame w-full ${item.aspect}`}>
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="mt-6 flex items-start justify-between gap-6 border-t border-light-grey pt-5">
                <div>
                  <span className="text-[10px] font-medium uppercase tracking-[0.26em] text-charcoal/50">
                    {item.index}
                  </span>
                  <h3 className="mt-1.5 font-serif text-2xl font-normal text-obsidian sm:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 max-w-md text-sm leading-relaxed text-charcoal/75">
                    {item.caption}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
