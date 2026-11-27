import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CalendarDays } from 'lucide-react';
import { STATUS_COPY, SundayStatus } from '../../data/bookingData';
import { SundaySlot, formatSunday, formatSundayShort, daysUntil } from '../../utils/sundays';

const statusStyle: Record<SundayStatus, { dot: string; chip: string; badge: string }> = {
  available: { dot: 'bg-crayon-mint', chip: 'bg-crayon-mint/25', badge: 'bg-crayon-mint text-ink' },
  reserved: { dot: 'bg-crayon-orange', chip: 'bg-crayon-orange/20', badge: 'bg-crayon-orange text-ink' },
  booked: { dot: 'bg-crayon-pink', chip: 'bg-crayon-pink/15 line-through', badge: 'bg-ink text-paper-surface' },
};

/** Little pulsing indicator. Only "available" pings. */
export const StatusDot: React.FC<{ status: SundayStatus; className?: string }> = ({ status, className = '' }) => (
  <span className={`relative inline-flex w-2.5 h-2.5 ${className}`}>
    {status === 'available' && (
      <span className={`absolute inset-0 rounded-full ${statusStyle[status].dot} animate-ping opacity-75`} />
    )}
    <span className={`relative inline-flex w-2.5 h-2.5 rounded-full border border-ink ${statusStyle[status].dot}`} />
  </span>
);

interface AvailabilityCardProps {
  sundays: SundaySlot[];
}

export const AvailabilityCard: React.FC<AvailabilityCardProps> = ({ sundays }) => {
  const [selected, setSelected] = useState(0);
  const slot = sundays[selected];
  const days = daysUntil(slot.date);
  const countdown = days === 0 ? "that's TODAY" : days === 1 ? 'tomorrow!' : `in ${days} days`;

  return (
    <div className="relative bg-paper-surface border-2 border-ink rounded-sm shadow-brutal-md">
      {/* Header strip */}
      <div className="flex items-center justify-between px-4 py-2 border-b-2 border-ink bg-ink text-paper-surface">
        <span className="font-mono text-[10px] font-bold tracking-widest uppercase flex items-center gap-2">
          <CalendarDays className="w-3.5 h-3.5 text-crayon-yellow" />
          Weekend availability
        </span>
        <span className="font-mono text-[10px] tracking-widest uppercase text-paper-surface/60">
          {selected === 0 ? 'Next Sunday' : `Sunday +${selected}`}
        </span>
      </div>

      <div className="p-4 sm:p-5">
        <AnimatePresence mode="wait">
          <motion.div
            key={slot.iso}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="flex items-start justify-between gap-4"
          >
            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-ink/50">Sunday</div>
              <div className="font-display text-3xl sm:text-4xl leading-none text-ink mt-1">
                {formatSunday(slot.date)}
              </div>
              <div className="font-handwriting text-lg text-ink/60 mt-1 -rotate-1">({countdown})</div>
            </div>
            <span
              className={`shrink-0 inline-flex items-center gap-2 px-2.5 py-1 border-2 border-ink rounded-full font-mono text-[11px] font-bold tracking-wider shadow-brutal-sm ${statusStyle[slot.status].badge}`}
            >
              <StatusDot status={slot.status} />
              {STATUS_COPY[slot.status].label}
            </span>
          </motion.div>
        </AnimatePresence>

        <p className="mt-3 font-sans text-lg font-bold text-ink">“{STATUS_COPY[slot.status].line}”</p>

        {/* Upcoming Sundays */}
        <div className="mt-4 pt-3 border-t border-dashed border-ink/25">
          <div className="font-mono text-[10px] uppercase tracking-widest text-ink/50 mb-2">Upcoming Sundays</div>
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Upcoming Sundays">
            {sundays.map((s, i) => (
              <button
                key={s.iso}
                type="button"
                role="tab"
                aria-selected={i === selected}
                aria-label={`${formatSunday(s.date)}: ${STATUS_COPY[s.status].label}`}
                onClick={() => setSelected(i)}
                className={`inline-flex items-center gap-1.5 px-2 py-1 border-2 rounded-sm font-mono text-[11px] font-bold transition-all ${
                  i === selected
                    ? 'border-ink shadow-brutal-sm -translate-y-0.5 bg-crayon-yellow'
                    : `border-ink/30 hover:border-ink ${statusStyle[s.status].chip}`
                }`}
              >
                <StatusDot status={s.status} className="scale-75" />
                {formatSundayShort(s.date)}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
