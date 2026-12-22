import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MENU_CATEGORIES, MENU_NOTE } from '../data/siteContent.js';

export default function Menu() {
  const [activeId, setActiveId] = useState(MENU_CATEGORIES[0].id);
  const activeCategory =
    MENU_CATEGORIES.find((cat) => cat.id === activeId) || MENU_CATEGORIES[0];

  return (
    <section id="menu" className="bg-obsidian py-24 text-pure md:py-32 lg:py-40">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14">
        {/* Section Header */}
        <div className="grid grid-cols-1 items-end gap-8 border-b border-pure/15 pb-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="editorial-label text-pure/55">03 / THE MENU</p>
            <h2 className="mt-4 font-serif text-4xl font-normal leading-[1.02] text-pure sm:text-5xl lg:text-6xl">
              Crafted for crisp mornings
              <span className="block italic text-pure/85">&amp; mountain evenings.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-7 text-pure/65">{MENU_NOTE}</p>
          </div>
        </div>

        {/* Category Tabs */}
        <div
          className="mt-10 flex flex-wrap gap-2 border-b border-pure/15 pb-6 md:gap-3"
          role="tablist"
          aria-label="Menu Categories"
        >
          {MENU_CATEGORIES.map((category) => {
            const isActive = category.id === activeId;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`menu-panel-${category.id}`}
                id={`menu-tab-${category.id}`}
                onClick={() => setActiveId(category.id)}
                className={`border px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.22em] transition-all duration-300 ${
                  isActive
                    ? 'border-pure bg-pure text-obsidian'
                    : 'border-pure/20 bg-transparent text-pure/70 hover:border-pure/60 hover:text-pure'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Active Category Editorial Split */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory.id}
            id={`menu-panel-${activeCategory.id}`}
            role="tabpanel"
            aria-labelledby={`menu-tab-${activeCategory.id}`}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mt-14 grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16"
          >
            {/* Natural-color Culinary Photograph */}
            <div className="lg:col-span-5">
              <div className="photo-frame aspect-[4/3] w-full lg:aspect-[4/4.6]">
                <img
                  src={activeCategory.image}
                  alt={activeCategory.imageAlt}
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="mt-4 text-[11px] uppercase tracking-[0.2em] text-pure/45">
                Illustrative culinary photography · {activeCategory.label}
              </p>
            </div>

            {/* Editorial Menu Typography List */}
            <div className="lg:col-span-7">
              <div className="mb-10">
                <h3 className="font-serif text-3xl font-normal text-pure sm:text-4xl">
                  {activeCategory.label}
                </h3>
                <p className="mt-2 text-sm text-pure/60">{activeCategory.subtitle}</p>
              </div>

              <ul className="divide-y divide-pure/15 border-y border-pure/15">
                {activeCategory.items.map((item, idx) => (
                  <li
                    key={item.name}
                    className="group flex flex-col justify-between gap-3 py-7 sm:flex-row sm:items-baseline"
                  >
                    <div className="max-w-xl">
                      <div className="flex items-baseline gap-3">
                        <span className="font-sans text-[10px] tracking-[0.22em] text-pure/40">
                          0{idx + 1}
                        </span>
                        <h4 className="font-serif text-2xl font-normal text-pure transition-opacity group-hover:opacity-80">
                          {item.name}
                        </h4>
                      </div>
                      <p className="mt-2 pl-6 text-sm leading-relaxed text-pure/65">
                        {item.description}
                      </p>
                    </div>
                    <span className="pl-6 text-[10px] font-medium uppercase tracking-[0.24em] text-pure/55 sm:shrink-0 sm:pl-0">
                      {item.tag}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col justify-between gap-4 border border-pure/15 p-6 sm:flex-row sm:items-center">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-pure">
                    In-Cafe Menu &amp; Seasonal Pricing
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-pure/60">
                    Exact item prices are updated seasonally on our counter &amp; table QR menu at
                    Bir Billing.
                  </p>
                </div>
                <a
                  href="#location"
                  className="inline-flex shrink-0 items-center justify-center border border-pure/40 px-5 py-2.5 text-[10px] font-medium uppercase tracking-[0.24em] text-pure transition-colors hover:bg-pure hover:text-obsidian"
                >
                  Visit Counter
                </a>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
