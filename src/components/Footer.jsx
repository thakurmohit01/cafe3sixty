import React from 'react';
import { Instagram, Phone, MapPin, ArrowUpRight } from 'lucide-react';
import { BRAND, NAV_LINKS } from '../data/siteContent.js';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-obsidian text-pure">
      <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 lg:px-14 lg:py-24">
        <div className="grid grid-cols-1 gap-14 border-b border-pure/15 pb-16 lg:grid-cols-12">
          {/* Brand Column with Original Logo */}
          <div className="lg:col-span-5">
            <a href="#home" className="inline-flex items-center gap-4">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-pure/5 p-1 ring-1 ring-pure/15">
                <img
                  src={BRAND.logo}
                  alt="Cafe 3 Sixty Original Logo"
                  className="h-14 w-14 object-contain"
                />
              </span>
              <div>
                <p className="font-serif text-2xl font-normal tracking-[0.04em] text-pure">
                  {BRAND.displayName}
                </p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.26em] text-pure/55">
                  {BRAND.locationShort}
                </p>
              </div>
            </a>

            <p className="mt-7 max-w-sm text-sm leading-7 text-pure/65">{BRAND.tagline}</p>

            <div className="mt-8 flex items-center gap-4">
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border border-pure/25 px-4 py-2.5 text-[11px] uppercase tracking-[0.2em] text-pure transition-colors hover:bg-pure hover:text-obsidian"
                aria-label="Cafe 360 on Instagram"
              >
                <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{BRAND.instagramHandle}</span>
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3">
            <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-pure/45">
              Navigation
            </p>
            <ul className="mt-6 space-y-3.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-pure/75 transition-colors hover:text-pure"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Location Column */}
          <div className="lg:col-span-4">
            <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-pure/45">
              Visit &amp; Contact
            </p>
            <ul className="mt-6 space-y-5 text-sm text-pure/75">
              <li className="flex items-start gap-3">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-pure/55" aria-hidden="true" />
                <span>{BRAND.addressLine}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-pure/55" aria-hidden="true" />
                <a href={BRAND.phoneHref} className="transition-colors hover:text-pure">
                  {BRAND.phoneDisplay}
                </a>
              </li>
              <li className="text-pure/55">{BRAND.hours}</li>
            </ul>

            <a
              href={BRAND.mapsDirectionsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-pure underline underline-offset-4 transition-opacity hover:opacity-70"
            >
              <span>Get Directions</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 text-[11px] tracking-[0.14em] text-pure/45 sm:flex-row sm:items-center">
          <p>
            © {year} {BRAND.name} ({BRAND.displayName}). All rights reserved.
          </p>
          <p className="uppercase tracking-[0.22em]">Bir Billing · Himachal Pradesh, India</p>
        </div>
      </div>
    </footer>
  );
}
