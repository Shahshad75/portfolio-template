import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Star, Camera, Package, RefreshCw, Sparkles, ArrowRight, Zap } from 'lucide-react';
import { BOOKING_DATA } from '../../data/bookingData';
import { CREATOR } from '../../data/portfolioData';
import { SundaySlot } from '../../utils/sundays';
import { AvailabilityCard } from './AvailabilityCard';
import { TapeStrip } from '../common/TapeStrip';
import { CurvedArrow } from '../common/HandDoodles';
import type { EnquiryMode } from './BookingEnquiryModal';

const stockIcons = [Package, RefreshCw, Zap, Camera];

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.5, ease: 'easeOut' },
} as const;

/** Endless "product announcement" ticker. */
const Ticker: React.FC = () => {
  const items = [...BOOKING_DATA.ticker, ...BOOKING_DATA.ticker];
  return (
    <div className="relative -mx-4 md:mx-0 -rotate-1 border-y-2 border-ink bg-crayon-yellow overflow-hidden" aria-hidden>
      <div className="flex w-max animate-marquee motion-reduce:animate-none">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0">
            {items.map((t, i) => (
              <span key={`${copy}-${i}`} className="flex items-center gap-4 px-4 py-2 font-display text-sm sm:text-base text-ink whitespace-nowrap">
                {t}
                <Star className="w-3.5 h-3.5 fill-ink" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

interface BookMeProps {
  sundays: SundaySlot[];
  onEnquire: (mode: EnquiryMode, preset?: string) => void;
}

export const BookMe: React.FC<BookMeProps> = ({ sundays, onEnquire }) => {
  return (
    <section id="book" className="py-20 md:py-28 px-4 md:px-8 max-w-6xl mx-auto scroll-mt-20">
      <Ticker />

      <div className="mt-12 md:mt-16 grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-14 items-start">
        {/* ── Product photo ─────────────────────────────────────────── */}
        <motion.div {...reveal} className="relative max-w-md mx-auto w-full lg:sticky lg:top-24">
          <div className="relative bg-crayon-pink border-[3px] border-ink rounded-sm shadow-brutal-lg p-3 sm:p-4 rotate-[-1.5deg]">
            <TapeStrip color="yellow" position="top-left" rotation="-rotate-12" label="FRESH STOCK" />
            <div className="relative aspect-[4/5] overflow-hidden border-2 border-ink bg-paper-dark">
              <img
                src={CREATOR.profileImage}
                alt={`${CREATOR.displayName}, the product`}
                className="w-full h-full object-cover"
              />
              {/* "Not for sale" stamp */}
              <div className="absolute bottom-3 left-3 right-3 flex justify-center pointer-events-none">
                <span className="px-3 py-1 border-[3px] border-crayon-pink text-crayon-pink bg-paper-surface/90 font-display text-xs sm:text-sm rotate-[-4deg] tracking-wide">
                  NOT ACTUALLY FOR SALE
                </span>
              </div>
            </div>
            <div className="flex items-center justify-between mt-3 px-1 font-mono text-[10px] sm:text-xs font-bold uppercase tracking-widest text-paper-surface">
              <span>SKU: SUN-DAY-001</span>
              <span>{CREATOR.handle}</span>
            </div>
          </div>

          {/* Starburst sticker */}
          <motion.div
            whileHover={{ rotate: 20, scale: 1.08 }}
            className="absolute -top-6 -right-3 sm:-right-6 w-24 h-24 sm:w-28 sm:h-28 z-20"
          >
            <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full animate-spin-slow motion-reduce:animate-none drop-shadow-[3px_3px_0_#181511]" aria-hidden>
              <polygon
                fill="#ffd60a"
                stroke="#181511"
                strokeWidth="2.5"
                points={Array.from({ length: 28 })
                  .map((_, i) => {
                    const r = i % 2 === 0 ? 49 : 40;
                    const a = (Math.PI * 2 * i) / 28;
                    return `${50 + r * Math.cos(a)},${50 + r * Math.sin(a)}`;
                  })
                  .join(' ')}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-ink rotate-12">
              <span className="font-display text-2xl sm:text-3xl leading-none">1</span>
              <span className="font-mono text-[9px] sm:text-[10px] font-bold uppercase leading-tight">left in<br />stock</span>
            </div>
          </motion.div>

          {/* Handwritten annotation */}
          <div className="hidden sm:flex absolute -bottom-12 -left-2 items-center gap-1 rotate-[-4deg]">
            <CurvedArrow direction="up-right" className="w-10 h-8 text-ink/70" />
            <span className="font-handwriting text-xl font-bold text-ink">yes, this is the product</span>
          </div>
        </motion.div>

        {/* ── Product info ─────────────────────────────────────────── */}
        <motion.div {...reveal} transition={{ ...reveal.transition, delay: 0.1 }} className="space-y-6 lg:pt-2">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center flex-wrap gap-1 font-mono text-[11px] uppercase tracking-wider text-ink/50">
            {BOOKING_DATA.breadcrumb.map((b, i) => (
              <React.Fragment key={b}>
                {i > 0 && <ChevronRight className="w-3 h-3" />}
                <span className={i === BOOKING_DATA.breadcrumb.length - 1 ? 'text-ink font-bold' : ''}>{b}</span>
              </React.Fragment>
            ))}
          </nav>

          <div>
            <h2 className="font-display text-[13vw] sm:text-6xl lg:text-7xl leading-[0.9] text-ink tracking-tight">
              BOOK<br />
              <span className="relative inline-block">
                ME.
                <svg className="absolute -bottom-2 left-0 w-full h-3" viewBox="0 0 300 12" preserveAspectRatio="none" aria-hidden>
                  <path d="M2 8 C 60 2, 120 12, 180 5 S 270 3, 298 8" fill="none" stroke="#ff2e88" strokeWidth="5" strokeLinecap="round" />
                </svg>
              </span>
            </h2>
            <p className="mt-5 font-sans text-lg sm:text-xl font-bold text-ink leading-snug max-w-lg">
              {BOOKING_DATA.subtitle}
            </p>
          </div>

          {/* Rating + price, e-commerce style */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <div className="flex items-center gap-1.5">
              <div className="flex">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className={`w-4 h-4 ${i < 4 ? 'fill-crayon-yellow' : 'fill-crayon-yellow/30'} text-ink`} />
                ))}
              </div>
              <span className="font-mono text-xs text-ink/60">4.5 · “would book again” — my mom</span>
            </div>
          </div>

          <div className="flex items-baseline flex-wrap gap-x-3 gap-y-1 pb-5 border-b-2 border-ink/15">
            <span className="font-mono text-sm text-ink/40 line-through">₹∞</span>
            <span className="font-display text-3xl text-ink">Let's talk</span>
            <span className="font-handwriting text-lg text-crayon-pink font-bold -rotate-2">*depends on how weird</span>
          </div>

          <p className="font-sans text-base text-ink-light leading-relaxed max-w-lg">{BOOKING_DATA.intro}</p>

          {/* Stock lines */}
          <ul className="space-y-2">
            {BOOKING_DATA.stockLines.map((line, i) => {
              const Icon = stockIcons[i % stockIcons.length];
              return (
                <li key={line} className="flex items-center gap-3 font-sans text-sm sm:text-base text-ink">
                  <span className="shrink-0 w-7 h-7 flex items-center justify-center border-2 border-ink rounded-full bg-paper-surface">
                    <Icon className="w-3.5 h-3.5" />
                  </span>
                  <span className={i === 0 ? 'font-bold text-crayon-pink' : ''}>{line}</span>
                </li>
              );
            })}
          </ul>

          <AvailabilityCard sundays={sundays} />

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3">
            <motion.button
              type="button"
              onClick={() => onEnquire('book')}
              data-cursor="open"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.97 }}
              className="flex-1 inline-flex items-center justify-center gap-2 bg-ink text-paper-surface border-2 border-ink px-6 py-4 rounded-sm shadow-[4px_4px_0_#ff2e88] hover:shadow-[6px_6px_0_#ff2e88] transition-shadow font-display text-lg"
            >
              {BOOKING_DATA.primaryCta}
              <ArrowRight className="w-5 h-5 text-crayon-yellow" />
            </motion.button>
            <motion.button
              type="button"
              onClick={() => onEnquire('weird')}
              data-cursor="open"
              whileHover={{ y: -3, rotate: -1 }}
              whileTap={{ scale: 0.97 }}
              className="flex-1 inline-flex items-center justify-center gap-2 bg-crayon-yellow text-ink border-2 border-ink px-6 py-4 rounded-sm shadow-brutal hover:shadow-brutal-md transition-shadow font-display text-lg"
            >
              <Sparkles className="w-5 h-5" />
              {BOOKING_DATA.secondaryCta}
            </motion.button>
          </div>
          <p className="font-mono text-[11px] text-ink/55 leading-relaxed">
            {BOOKING_DATA.notForSale} Every booking is subject to my confirmation — sending an enquiry doesn't reserve a Sunday.
          </p>

          {/* Specs */}
          <dl className="border-2 border-ink rounded-sm bg-paper-surface divide-y divide-ink/10">
            <div className="px-4 py-2 font-mono text-[10px] font-bold tracking-widest uppercase text-ink/50">Product specs</div>
            {BOOKING_DATA.specs.map((s) => (
              <div key={s.label} className="flex items-center justify-between gap-4 px-4 py-2 text-sm">
                <dt className="font-mono text-xs uppercase text-ink/55">{s.label}</dt>
                <dd className="font-sans font-bold text-ink text-right">{s.value}</dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>

      {/* ── What can you book me for? ─────────────────────────────── */}
      <motion.div {...reveal} className="mt-16 md:mt-20 text-center">
        <h3 className="font-display text-2xl sm:text-3xl text-ink">{BOOKING_DATA.bookableHeading}</h3>
        <div className="mt-6 flex flex-wrap justify-center gap-2.5 sm:gap-3">
          {BOOKING_DATA.bookable.map((b, i) => (
            <motion.button
              key={b.label}
              type="button"
              onClick={() => onEnquire('book', b.label)}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.96 }}
              className={`inline-flex items-center gap-2 px-4 py-2 border-2 border-ink rounded-full shadow-brutal-sm hover:shadow-brutal font-sans font-bold text-sm sm:text-base text-ink transition-shadow ${
                ['bg-paper-surface', 'bg-crayon-yellowLight', 'bg-crayon-pinkSoft/60'][i % 3]
              }`}
              aria-label={`Enquire about: ${b.label}`}
            >
              <span aria-hidden>{b.emoji}</span>
              {b.label}
            </motion.button>
          ))}
        </div>
        <p className="mt-6 font-handwriting text-2xl sm:text-3xl font-bold text-crayon-pink -rotate-1">
          {BOOKING_DATA.funnyLine}
        </p>
      </motion.div>
    </section>
  );
};
