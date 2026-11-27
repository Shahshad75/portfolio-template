import React from 'react';
import { TapeStrip } from './common/TapeStrip';
import { BRANDS_DATA } from '../data/portfolioData';

export const TrustedSection: React.FC = () => {

  return (
    <section id="collabs" className="py-12 md:py-16 px-4 md:px-8 max-w-6xl mx-auto">
      <div className="relative bg-paper-surface border-2 border-ink p-6 md:p-8 rounded-sm shadow-brutal">
        {/* Decorative Tape Strip */}
        <TapeStrip color="mint" position="top-center" rotation="rotate-1" label="BRAND COLLABS" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="shrink-0 text-center md:text-left">
            <span className="font-handwriting text-xl font-bold text-crayon-pink block transform -rotate-2">
              brands i've worked with
            </span>
            <span className="font-mono text-xs uppercase tracking-widest font-bold text-ink">
              [COLLABS]
            </span>
          </div>

          {/* Logo Blocks Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 w-full">
            {BRANDS_DATA.map((logo) => (
              <a
                key={logo.name}
                href={logo.url}
                target="_blank"
                rel="noreferrer"
                className="h-28 bg-paper border border-ink/40 rounded-sm flex flex-col items-center justify-center gap-1.5 p-2 text-center hover:bg-crayon-yellowLight/50 hover:border-ink hover:-rotate-1 transition-all group"
              >
                <span className="h-11 w-full max-w-[140px] bg-white border border-ink/15 rounded-sm flex items-center justify-center p-1.5 overflow-hidden">
                  <img
                    src={logo.logo}
                    alt={`${logo.name} logo`}
                    loading="lazy"
                    className="max-h-full max-w-full object-contain"
                  />
                </span>
                <span className="font-mono text-xs font-bold tracking-wider text-ink group-hover:text-crayon-pink transition-colors">
                  {logo.name}
                </span>
                <span className="font-mono text-[9px] text-ink/40 uppercase tracking-widest">
                  {logo.type}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
