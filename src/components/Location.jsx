import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, ArrowUpRight, Clock, Compass } from 'lucide-react';
import { BRAND, LOCATION_CONTENT } from '../data/siteContent.js';

export default function Location() {
  return (
    <section
      id="location"
      className="border-t border-light-grey bg-pure py-24 text-obsidian md:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Editorial Location Story & Details */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <p className="editorial-label text-charcoal/65">{LOCATION_CONTENT.eyebrow}</p>
            <h2 className="mt-4 font-serif text-4xl font-normal leading-[1.02] text-obsidian sm:text-5xl lg:text-[3.5rem]">
              {LOCATION_CONTENT.headlineLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>

            <p className="mt-7 text-sm leading-7 text-charcoal/80 md:text-[15px]">
              {LOCATION_CONTENT.description}
            </p>

            <dl className="mt-10 divide-y divide-light-grey border-y border-light-grey">
              <div className="flex items-start gap-4 py-5">
                <Compass className="mt-0.5 h-4 w-4 shrink-0 text-obsidian" aria-hidden="true" />
                <div>
                  <dt className="text-[10px] font-medium uppercase tracking-[0.24em] text-charcoal/55">
                    Landmark
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-obsidian">{BRAND.landmark}</dd>
                </div>
              </div>

              <div className="flex items-start gap-4 py-5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-obsidian" aria-hidden="true" />
                <div>
                  <dt className="text-[10px] font-medium uppercase tracking-[0.24em] text-charcoal/55">
                    Destination
                  </dt>
                  <dd className="mt-1 text-sm text-charcoal/85">{BRAND.addressLine}</dd>
                </div>
              </div>

              <div className="flex items-start gap-4 py-5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-obsidian" aria-hidden="true" />
                <div>
                  <dt className="text-[10px] font-medium uppercase tracking-[0.24em] text-charcoal/55">
                    Opening Hours
                  </dt>
                  <dd className="mt-1 text-sm text-charcoal/85">{BRAND.hours}</dd>
                </div>
              </div>
            </dl>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href={BRAND.mapsDirectionsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 border border-obsidian bg-obsidian px-8 py-4 text-[11px] font-medium uppercase tracking-[0.24em] text-pure transition-colors duration-300 hover:bg-pure hover:text-obsidian"
              >
                <span>Get Directions</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Mountain Photography + Monochrome Google Map */}
          <div className="space-y-8 lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="photo-frame aspect-[16/9] w-full"
            >
              <img
                src={LOCATION_CONTENT.image}
                alt={LOCATION_CONTENT.imageAlt}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.85, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border border-light-grey bg-off-white"
            >
              <div className="flex items-center justify-between border-b border-light-grey px-5 py-3">
                <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-charcoal/65">
                  Google Maps · Bir Billing
                </span>
                <a
                  href={BRAND.mapsDirectionsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[10px] font-medium uppercase tracking-[0.2em] text-obsidian underline underline-offset-4 hover:opacity-65"
                >
                  <span>Open in Maps</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
              <iframe
                title="Cafe 360 Bir Billing Location Map"
                src={BRAND.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-72 w-full border-0 grayscale contrast-110 transition-all duration-500 hover:grayscale-0 md:h-80"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
