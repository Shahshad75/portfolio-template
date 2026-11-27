import React from 'react';
import { Play } from 'lucide-react';
import { PosterData } from '../../types/portfolio';

interface PosterThumbnailProps {
  poster: PosterData;
  handle: string;
  className?: string;
}

/** Wavy background lines, like a retro poster. */
const WavyLines: React.FC = () => (
  <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 200 250" aria-hidden>
    {Array.from({ length: 16 }).map((_, i) => {
      const x = i * 14 - 10;
      return (
        <path
          key={i}
          d={`M${x} -10 C ${x + 18} 40, ${x - 18} 80, ${x} 125 S ${x + 18} 210, ${x} 260`}
          fill="none"
          stroke="rgba(0,0,0,0.16)"
          strokeWidth="5"
        />
      );
    })}
  </svg>
);

/** Three little "ray" marks used as hand-made accents. */
const Rays: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 60 60" className={className} aria-hidden>
    <path d="M6 44 L22 34 L26 41 L10 52 Z" fill="#e5e7eb" />
    <path d="M22 22 L36 14 L40 22 L26 30 Z" fill="#d1d5db" />
    <path d="M40 6 L54 2 L56 10 L42 14 Z" fill="#e5e7eb" />
  </svg>
);

/**
 * Poster-style reel thumbnail: solid colour + wavy lines, chunky display type,
 * a black & white cut-out with a white sticker outline, and a views badge.
 * Font sizes use container units so it scales from small cards to the modal.
 */
export const PosterThumbnail: React.FC<PosterThumbnailProps> = ({ poster, handle, className = 'aspect-[4/5]' }) => {
  if (poster.photo) {
    // Original photo from the reel — no poster art.
    return (
      <div
        className={`relative w-full overflow-hidden border-[3px] border-ink bg-ink select-none ${className}`}
        style={{ containerType: 'inline-size' }}
      >
        <img src={poster.photo} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/55 to-transparent pointer-events-none" />
        {poster.views && (
          <div
            className="absolute left-[5%] bottom-[5%] flex items-center gap-[1.2cqw] bg-white text-ink border-2 border-ink rounded-full shadow-brutal-sm"
            style={{ padding: '1.4cqw 3cqw' }}
          >
            <Play className="fill-crayon-pink text-crayon-pink" style={{ width: '4cqw', height: '4cqw' }} />
            <span className="font-display" style={{ fontSize: '5cqw' }}>{poster.views}</span>
            <span className="font-mono font-bold uppercase" style={{ fontSize: '3.2cqw' }}>views</span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      className={`relative w-full overflow-hidden border-[3px] border-ink select-none ${className}`}
      style={{ backgroundColor: poster.color, containerType: 'inline-size' }}
    >
      <WavyLines />

      {/* Handle mark (top-right) */}
      <div
        className="absolute top-[4%] right-[5%] font-display text-white/90 lowercase"
        style={{ fontSize: '4.2cqw' }}
      >
        {handle}
      </div>

      {/* Text block */}
      <div className="absolute inset-x-0 top-[8%] px-[6%] text-white text-center z-10">
        <div className="font-display leading-none" style={{ fontSize: '6.2cqw' }}>
          {poster.kicker}
        </div>
        <div className="relative inline-block mt-[2%]">
          {poster.title.map((line) => (
            <div
              key={line}
              className="font-display uppercase leading-[0.92] tracking-tight drop-shadow-[0.6cqw_0.6cqw_0_rgba(24,21,17,0.35)]"
              style={{ fontSize: poster.title.join('').length > 16 ? '11cqw' : '12.5cqw' }}
            >
              {line}
            </div>
          ))}
          <Rays className="absolute -right-[11cqw] -top-[2cqw] w-[11cqw] h-[11cqw]" />
        </div>
        <div className="font-display mt-[3%] leading-tight" style={{ fontSize: '4.8cqw' }}>
          {poster.tagline}
        </div>
      </div>

      {/* Cut-out photo */}
      <div className="absolute inset-x-0 -bottom-[2%] h-[55%] flex items-end justify-center">
        <Rays className="absolute left-[10%] top-[6%] w-[13cqw] h-[13cqw] -rotate-12 z-10" />
        <img
          src={poster.cutout}
          alt=""
          loading="lazy"
          className="h-full w-auto max-w-[100%] object-contain object-bottom drop-shadow-[0_0.8cqw_1.4cqw_rgba(0,0,0,0.35)]"
        />
      </div>

      {/* Views badge */}
      {poster.views && (
        <div
          className="absolute left-[5%] bottom-[5%] flex items-center gap-[1.2cqw] bg-white text-ink border-2 border-ink rounded-full shadow-brutal-sm -rotate-3"
          style={{ padding: '1.4cqw 3cqw' }}
        >
          <Play className="fill-crayon-pink text-crayon-pink" style={{ width: '4cqw', height: '4cqw' }} />
          <span className="font-display" style={{ fontSize: '5cqw' }}>
            {poster.views}
          </span>
          <span className="font-mono font-bold uppercase" style={{ fontSize: '3.2cqw' }}>
            views
          </span>
        </div>
      )}
    </div>
  );
};
