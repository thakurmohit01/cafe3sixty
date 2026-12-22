import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Instagram, MapPin, ArrowUpRight } from 'lucide-react';
import { BRAND } from '../data/siteContent.js';

export default function Contact() {
  const contactCards = [
    {
      label: 'Call the Cafe',
      value: BRAND.phoneDisplay,
      note: 'Table enquiries & directions · 9 AM – 10 PM',
      href: BRAND.phoneHref,
      external: false,
      cta: 'Call Now',
      icon: Phone,
    },
    {
      label: 'Instagram',
      value: BRAND.instagramHandle,
      note: 'Daily sunsets, mountain pours & Bir stories',
      href: BRAND.instagramUrl,
      external: true,
      cta: 'Follow @cafe_3sixty',
      icon: Instagram,
    },
    {
      label: 'Find Us in Bir',
      value: 'Paragliding Landing Site',
      note: 'Bir Colony Road, Suja, Bir, Himachal Pradesh 176077',
      href: BRAND.mapsDirectionsUrl,
      external: true,
      cta: 'Open Directions',
      icon: MapPin,
    },
  ];

  return (
    <section
      id="contact"
      className="border-t border-light-grey bg-off-white py-24 text-obsidian md:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14">
        <div className="mb-14 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="editorial-label text-charcoal/65">06 / CONNECT</p>
            <h2 className="mt-4 font-serif text-4xl font-normal leading-[1.02] text-obsidian sm:text-5xl lg:text-6xl">
              Pull up a chair
              <span className="block italic">in the valley.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-7 text-charcoal/75">
              Walk-ins are always welcome. Reach out directly by phone or follow our daily life at
              the Bir Billing landing site on Instagram.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 divide-y divide-light-grey border-y border-light-grey md:grid-cols-3 md:divide-x md:divide-y-0">
          {contactCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.a
                key={card.label}
                href={card.href}
                target={card.external ? '_blank' : undefined}
                rel={card.external ? 'noreferrer' : undefined}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.7, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="group flex flex-col justify-between bg-off-white px-6 py-10 transition-colors duration-300 hover:bg-pure md:px-8"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-medium uppercase tracking-[0.26em] text-charcoal/55">
                      {card.label}
                    </span>
                    <Icon className="h-4 w-4 text-obsidian/70" aria-hidden="true" />
                  </div>
                  <p className="mt-6 font-serif text-2xl font-normal text-obsidian sm:text-3xl">
                    {card.value}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal/70">{card.note}</p>
                </div>

                <div className="mt-10 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-obsidian">
                  <span>{card.cta}</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
