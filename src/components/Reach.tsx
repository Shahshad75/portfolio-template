import React from 'react';
import { INSIGHTS_DATA } from '../data/portfolioData';
import { TapeStrip } from './common/TapeStrip';

/** Reach & audience — the numbers brands and agencies ask for first. */
export const Reach: React.FC = () => {
  return (
    <section id="reach" className="py-16 md:py-24 px-4 md:px-8 max-w-6xl mx-auto scroll-mt-20">
      <div className="mb-8 pb-4 border-b-2 border-ink/20 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="font-handwriting text-2xl md:text-3xl font-bold text-crayon-pink block transform -rotate-1">
            the numbers brands ask for
          </span>
          <h2 className="font-sans text-4xl sm:text-5xl font-black uppercase text-ink mt-1">REACH & AUDIENCE</h2>
        </div>
        <div className="font-mono text-xs text-ink/60">// FROM INSTAGRAM INSIGHTS</div>
      </div>

      {/* Account insights (media kit numbers) */}
      <div className="relative mb-10 md:mb-14 p-6 sm:p-8 bg-paper-surface border-2 border-ink rounded-sm shadow-brutal-md">
        <TapeStrip color="pink" position="top-right" rotation="rotate-3" label="INSIGHTS" />
        <div className="flex flex-wrap items-end justify-between gap-2 mb-5">
          <h3 className="font-sans text-2xl sm:text-3xl font-black uppercase text-ink">Instagram insights</h3>
          <span className="font-mono text-[10px] sm:text-xs font-bold uppercase tracking-wider text-ink/60">
            {INSIGHTS_DATA.period}
          </span>
        </div>

        {/* Headline stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {INSIGHTS_DATA.stats.map((s, i) => (
            <div
              key={s.label}
              className={`p-3 sm:p-4 border-2 border-ink rounded-sm shadow-brutal-sm ${
                i === 0 ? 'bg-insta-gradient text-white' : ['bg-crayon-yellow', 'bg-crayon-mint', 'bg-crayon-cyan', 'bg-crayon-pinkSoft'][i % 4]
              }`}
            >
              <div className="font-sans text-2xl sm:text-3xl font-black tracking-tight">{s.value}</div>
              <div className="font-mono text-[10px] uppercase font-bold tracking-wider opacity-80">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Audience breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8 pt-6 border-t border-dashed border-ink/25">
          {/* Age */}
          <div>
            <div className="font-mono text-xs font-bold uppercase text-ink/60 mb-3">Age range</div>
            <div className="space-y-1.5">
              {INSIGHTS_DATA.ageRanges.map((a) => (
                <div key={a.label} className="flex items-center gap-2 font-mono text-[11px] text-ink">
                  <span className="w-10 shrink-0">{a.label}</span>
                  <div className="flex-1 h-3 bg-paper-dark border border-ink/30 rounded-sm overflow-hidden">
                    <div className="h-full bg-crayon-pink" style={{ width: `${a.value}%` }} />
                  </div>
                  <span className="w-11 text-right font-bold">{a.value}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Gender */}
          <div>
            <div className="font-mono text-xs font-bold uppercase text-ink/60 mb-3">Gender</div>
            <div className="flex h-8 border-2 border-ink rounded-sm overflow-hidden font-mono text-[11px] font-bold">
              <div className="bg-crayon-cyan flex items-center justify-center" style={{ width: `${INSIGHTS_DATA.gender.men}%` }}>
                MEN {INSIGHTS_DATA.gender.men}%
              </div>
              <div className="bg-crayon-pinkSoft flex items-center justify-center border-l-2 border-ink" style={{ width: `${INSIGHTS_DATA.gender.women}%` }}>
                {INSIGHTS_DATA.gender.women}%
              </div>
            </div>
            <div className="mt-1 text-right font-mono text-[10px] uppercase text-ink/60">women</div>
          </div>

          {/* Locations */}
          <div className="grid grid-cols-2 gap-3 font-mono text-[11px] text-ink">
            <div>
              <div className="text-xs font-bold uppercase text-ink/60 mb-2">Top cities</div>
              <ol className="space-y-1">
                {INSIGHTS_DATA.topCities.map((c, i) => (
                  <li key={c}>{i + 1}. {c}</li>
                ))}
              </ol>
            </div>
            <div>
              <div className="text-xs font-bold uppercase text-ink/60 mb-2">Top countries</div>
              <ol className="space-y-1">
                {INSIGHTS_DATA.topCountries.map((c, i) => (
                  <li key={c}>{i + 1}. {c}</li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
};
