import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { INCLUDED_DATA } from '../../data/bookingData';
import { CREATOR } from '../../data/portfolioData';
import { CurvedArrow } from '../common/HandDoodles';
import type { EnquiryMode } from './BookingEnquiryModal';

/** Zig-zag torn edge for the receipt. */
const TornEdge: React.FC<{ flip?: boolean }> = ({ flip }) => (
  <svg
    className={`block w-full h-3 text-paper-surface ${flip ? 'rotate-180' : ''}`}
    viewBox="0 0 200 10"
    preserveAspectRatio="none"
    aria-hidden
  >
    <path
      d={`M0 10 ${Array.from({ length: 20 }).map((_, i) => `L${i * 10 + 5} 0 L${i * 10 + 10} 10`).join(' ')} Z`}
      fill="currentColor"
    />
  </svg>
);

/** Decorative barcode. */
const Barcode: React.FC = () => (
  <div className="flex items-end justify-center gap-[2px] h-10" aria-hidden>
    {'3121413121132141213112314121'.split('').map((w, i) => (
      <span key={i} className="bg-ink h-full" style={{ width: `${Number(w) * 1.5}px`, opacity: i % 2 ? 0 : 1 }} />
    ))}
  </div>
);

interface Props {
  onEnquire: (mode: EnquiryMode) => void;
}

export const WhatsInItForYou: React.FC<Props> = ({ onEnquire }) => {
  const today = new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });

  return (
    <section id="included" className="py-20 md:py-28 px-4 md:px-8 max-w-6xl mx-auto scroll-mt-20">
      <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-12 lg:gap-16 items-center">
        {/* ── Pitch ─────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <span className="inline-block font-handwriting text-3xl md:text-4xl font-bold text-crayon-pink -rotate-2">
            {INCLUDED_DATA.eyebrow}
          </span>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl leading-[0.95] text-ink">
            {INCLUDED_DATA.heading[0]}
            <br />
            <span className="inline-block mt-2 bg-crayon-yellow px-3 py-1 border-2 border-ink shadow-brutal -rotate-1">
              {INCLUDED_DATA.heading[1]}
            </span>
          </h2>
          <p className="font-sans text-base sm:text-lg text-ink-light leading-relaxed max-w-xl">{INCLUDED_DATA.body}</p>

          {/* Host → experience → discover */}
          <ol className="space-y-2 pt-2">
            {INCLUDED_DATA.flow.map((step, i) => (
              <motion.li
                key={step}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 + i * 0.12 }}
                className="flex items-center gap-4"
                style={{ paddingLeft: `${i * 1.5}rem` }}
              >
                <span
                  className={`shrink-0 w-9 h-9 flex items-center justify-center rounded-full border-2 border-ink font-display text-sm shadow-brutal-sm ${
                    ['bg-crayon-cyan', 'bg-crayon-pink text-paper-surface', 'bg-crayon-mint'][i]
                  }`}
                >
                  {i + 1}
                </span>
                <span className="font-display text-xl sm:text-2xl text-ink">{step}</span>
              </motion.li>
            ))}
          </ol>

          <div className="relative p-4 sm:p-5 bg-ink text-paper-surface rounded-sm border-2 border-ink shadow-[5px_5px_0_#ffd60a] max-w-xl rotate-[0.5deg]">
            <p className="font-sans text-base sm:text-lg font-bold leading-snug">{INCLUDED_DATA.notAnAd}</p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-2">
            <motion.button
              type="button"
              onClick={() => onEnquire('book')}
              data-cursor="open"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center gap-2 bg-crayon-pink text-paper-surface border-2 border-ink px-6 py-4 rounded-sm shadow-brutal hover:shadow-brutal-md transition-shadow font-display text-base sm:text-lg"
            >
              {INCLUDED_DATA.cta}
              <ArrowRight className="w-5 h-5" />
            </motion.button>
            <span className="hidden sm:inline-flex items-center gap-1 font-handwriting text-xl text-ink/70 -rotate-3">
              <CurvedArrow direction="right" className="w-10 h-6 rotate-180" />
              no pressure. (some pressure.)
            </span>
          </div>

          <p className="font-mono text-[11px] text-ink/55 leading-relaxed max-w-xl">* {INCLUDED_DATA.disclaimer}</p>
        </motion.div>

        {/* ── Receipt ───────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 40, rotate: 0 }}
          whileInView={{ opacity: 1, y: 0, rotate: 2 }}
          whileHover={{ rotate: 0, y: -4 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ type: 'spring', stiffness: 120, damping: 16 }}
          className="relative max-w-sm w-full mx-auto drop-shadow-[8px_8px_0_rgba(24,21,17,0.9)]"
        >
          <TornEdge flip />
          <div className="bg-paper-surface px-6 py-6 font-mono text-ink">
            <div className="text-center space-y-1 pb-4 border-b-2 border-dashed border-ink/40">
              <div className="font-display text-2xl tracking-wide">{CREATOR.displayName} &amp; CO.</div>
              <div className="text-[10px] uppercase tracking-widest text-ink/55">Sunday Experiences Dept. · {CREATOR.location}</div>
              <div className="text-[10px] uppercase tracking-widest text-ink/55">{today} · Till #07 · Cashier: me</div>
            </div>

            <div className="py-4 text-xs font-bold uppercase tracking-wider">{INCLUDED_DATA.receiptTitle}</div>

            <ul className="space-y-2.5 text-[13px]">
              {INCLUDED_DATA.items.map((it, i) => (
                <motion.li
                  key={it.item}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.25 + i * 0.08 }}
                  className="flex items-baseline gap-2"
                >
                  <span className="leading-snug">{it.item}</span>
                  <span className="flex-1 min-w-[1.5rem] border-b-2 border-dotted border-ink/30 translate-y-[-3px]" />
                  <span className="font-bold uppercase whitespace-nowrap">{it.price}</span>
                </motion.li>
              ))}
            </ul>

            <div className="mt-5 pt-4 border-t-2 border-dashed border-ink/40 space-y-1.5 text-[13px]">
              <div className="flex justify-between"><span>Boring ads</span><span className="font-bold">0</span></div>
              <div className="flex justify-between"><span>Storyline</span><span className="font-bold">YOUR PROGRAMME</span></div>
              <div className="flex justify-between text-base font-bold pt-1">
                <span>TOTAL</span>
                <span>AGREED FIRST*</span>
              </div>
            </div>

            <div className="mt-5 text-center space-y-2">
              <Barcode />
              <div className="text-[10px] tracking-[0.3em]">SUN-DAY-0001</div>
              <div className="font-handwriting text-lg text-crayon-pink font-bold -rotate-2">thank u, come again 💖</div>
            </div>
          </div>
          <TornEdge />

          {/* Paid-style stamp */}
          <div className="absolute bottom-20 -right-3 sm:-right-6 rotate-[14deg] px-3 py-1 border-[3px] border-crayon-mint text-[#0f8a4a] bg-paper-surface/80 font-display text-sm pointer-events-none">
            CAMERA INCLUDED
          </div>
        </motion.div>
      </div>
    </section>
  );
};
