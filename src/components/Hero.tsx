import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, Users, Play, Heart, Handshake } from 'lucide-react';
import { CREATOR, HERO_DATA } from '../data/portfolioData';
import { StickyNote } from './common/StickyNote';
import {
  CurvedArrow,
  HandDrawnStar,
  HandDrawnUnderline,
  DoodleRays,
  DoodleReturnArrow,
} from './common/HandDoodles';
import { TapeStrip } from './common/TapeStrip';

export const Hero: React.FC = () => {
  return (
    <section
      id="hero"
      className="relative pt-20 sm:pt-24 pb-4 sm:pb-6 px-4 sm:px-6 max-w-5xl mx-auto overflow-visible"
    >
      {/* 1. Sub-Header Status Row */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        {/* Status Pill */}
        <div className="inline-flex items-center space-x-2 bg-paper-surface border-2 border-ink px-3 py-1 rounded-sm shadow-brutal-sm">
          <span className="w-2.5 h-2.5 rounded-full bg-[#45C98A] border border-ink animate-pulse"></span>
          <span className="font-mono text-[11px] font-bold text-ink tracking-wider uppercase">
            STATUS: {CREATOR.availability}
          </span>
        </div>

        {/* Location & Year */}
        <div className="font-mono text-[11px] font-bold text-ink/75 flex items-center space-x-1.5 tracking-wider">
          <span>📍</span>
          <span>{CREATOR.location} · {CREATOR.year}</span>
        </div>
      </div>

      {/* 2. "my name is" Handwritten Eyebrow */}
      <div className="flex items-center space-x-2 mb-1.5 ml-2">
        <span className="font-handwriting text-2xl text-ink font-bold transform -rotate-1">
          {HERO_DATA.label}
        </span>
        <CurvedArrow direction="down-right" className="w-10 h-6 text-[#FF8FCB]" />
      </div>

      {/* 3. Main Hero Frame */}
      <div className="relative w-full">
        {/* Yellow Washi Tape on Top-Left */}
        <TapeStrip color="yellow" position="top-left" rotation="-rotate-6" className="w-24 z-30" />

        {/* Main Canvas Box */}
        <div
          className="relative bg-paper-surface/85 backdrop-blur-[2px] border-[3px] border-ink rounded-sm shadow-brutal-md overflow-hidden"
          style={{
            backgroundImage: `radial-gradient(circle, rgba(24, 21, 17, 0.08) 1.5px, transparent 1.5px)`,
            backgroundSize: '20px 20px',
          }}
        >
          {/* Main Content: Two Columns (Left Content, Right Portrait) */}
          <div className="grid grid-cols-1 md:grid-cols-12 items-end pt-6 sm:pt-8 md:pt-10 px-6 sm:px-8 md:px-10 pb-0 relative">
            {/* Left Column (~55% width) */}
            <div className="md:col-span-7 z-20 space-y-3 pb-6 md:pb-8">
              {/* Name Typography */}
              <div className="space-y-0.5 select-none">
                <h1 className="font-sans font-black text-4xl sm:text-5xl lg:text-[3.9rem] text-ink uppercase tracking-tight leading-[0.92]">
                  {CREATOR.firstName}
                </h1>

                <div className="flex items-center space-x-3">
                <div className="relative inline-block">
                  <h1 className="font-sans font-black text-4xl sm:text-5xl lg:text-[3.9rem] text-ink uppercase tracking-tight leading-[0.92]">
                    {CREATOR.lastName}
                  </h1>
                  {/* Hand-drawn underline under last name */}
                  <div className="w-full -mt-1 sm:-mt-2 mb-1">
                    <HandDrawnUnderline color="#FF2E88" />
                  </div>
                </div>
                  <HandDrawnStar size={34} color="#FFD60A" className="animate-spin-slow" />
                </div>

              </div>

              {/* Role Line */}
              <div className="flex items-center space-x-2.5 pt-2">
                <span className="bg-[#FFD33D] text-ink font-mono text-[11px] font-bold px-2.5 py-0.5 rounded-sm border border-ink shadow-brutal-sm tracking-wider uppercase">
                  {CREATOR.niche}
                </span>
                <span className="font-mono text-xs text-ink/40 font-bold">|</span>
                <span className="font-mono text-[11px] font-bold text-ink uppercase tracking-wider">
                  {CREATOR.handle}
                </span>
              </div>

              {/* Short Introduction (approx 2 lines) */}
              <p className="font-sans text-xs sm:text-sm text-ink-light leading-relaxed max-w-md pt-1">
                {HERO_DATA.intro}
              </p>

              {/* CTA Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-3">
                <motion.a
                  href="#work"
                  data-cursor="open"
                  whileHover={{ scale: 1.04, y: -1 }}
                  whileTap={{ scale: 0.96 }}
                  className="inline-flex items-center space-x-2 bg-ink text-paper-surface border-2 border-ink px-4 py-2 rounded-sm shadow-brutal-sm hover:bg-[#FF8FCB] hover:shadow-brutal transition-all font-mono text-xs font-bold uppercase tracking-wider"
                >
                  <span>SEE MY WORK</span>
                  <span>→</span>
                </motion.a>

                <motion.a
                  href="#contact"
                  data-cursor="open"
                  whileHover={{ scale: 1.04, y: -1 }}
                  whileTap={{ scale: 0.96 }}
                  className="inline-flex items-center space-x-2 bg-crayon-yellow text-ink border-2 border-ink px-4 py-2 rounded-sm shadow-brutal-sm hover:shadow-brutal transition-all font-mono text-xs font-bold uppercase tracking-wider"
                >
                  <span>COLLAB WITH ME</span>
                </motion.a>

                <div className="flex items-center space-x-2">
                  <motion.a
                    href={CREATOR.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    whileHover={{ scale: 1.04, y: -1 }}
                    whileTap={{ scale: 0.96 }}
                    className="inline-flex items-center space-x-1.5 bg-paper-surface text-ink border-2 border-ink px-4 py-2 rounded-sm shadow-brutal-sm hover:bg-paper transition-all font-mono text-xs font-bold uppercase tracking-wider"
                  >
                    <Instagram className="w-3.5 h-3.5" />
                    <span>FOLLOW</span>
                  </motion.a>

                  {/* Pink doodle rays next to about button */}
                  <div className="pointer-events-none">
                    <DoodleRays color="#FF8FCB" size={18} angle={35} />
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column (~45% width): Instagram profile card with colorful aura */}
            <div className="md:col-span-5 flex justify-center md:justify-end items-end relative overflow-visible z-10">
              <div className="relative w-full max-w-[300px] sm:max-w-[340px] md:max-w-[380px] flex items-end justify-center">
                {/* Yellow organic background aura blob */}
                <div
                  className="absolute bottom-2 right-4 sm:right-6 w-[230px] sm:w-[280px] md:w-[310px] h-[220px] sm:h-[260px] md:h-[290px] rounded-[55%_45%_50%_50%/60%_50%_50%_40%] bg-insta-gradient -z-0 opacity-95 transform rotate-3"
                ></div>

                {/* Doodle action lines around hair */}
                <div className="absolute top-2 left-6 z-10 pointer-events-none">
                  <DoodleRays color="#181511" size={18} angle={-45} />
                </div>
                <div className="absolute top-4 right-8 z-10 pointer-events-none">
                  <DoodleRays color="#181511" size={20} angle={40} />
                </div>

                {/* Instagram-style profile card (placeholder photo) */}
                <div className="relative z-10 w-[230px] sm:w-[250px] mb-6 bg-paper-surface border-[3px] border-ink rounded-2xl shadow-brutal-md overflow-hidden rotate-2">
                  <div className="h-2 bg-insta-gradient" />
                  <div className="p-4 space-y-3">
                    <div className="flex items-center space-x-3">
                      <div className="p-[3px] rounded-full bg-insta-gradient shrink-0">
                        <img
                          src={CREATOR.profileImage}
                          alt={`${CREATOR.displayName} profile photo`}
                          className="w-16 h-16 rounded-full object-cover border-2 border-paper-surface bg-paper-dark"
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="font-sans font-black text-sm text-ink truncate">{CREATOR.handle}</div>
                        <div className="font-mono text-[10px] text-ink/60 uppercase">{CREATOR.platform}</div>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-1 text-center">
                      {HERO_DATA.stats.slice(0, 3).map((s) => (
                        <div key={s.label}>
                          <div className="font-sans font-black text-sm text-ink">{s.value}</div>
                          <div className="font-mono text-[8px] uppercase text-ink/60 leading-tight">{s.label}</div>
                        </div>
                      ))}
                    </div>
                    <div className="grid grid-cols-3 gap-1">
                      {['bg-crayon-yellow', 'bg-crayon-pink', 'bg-crayon-cyan', 'bg-crayon-mint', 'bg-crayon-orange', 'bg-crayon-purple'].map((c, i) => (
                        <div key={i} className={`aspect-square ${c} border border-ink/40 flex items-center justify-center`}>
                          {i % 2 === 0 && <Play className="w-3.5 h-3.5 text-ink/70" />}
                        </div>
                      ))}
                    </div>
                    <a
                      href={CREATOR.instagramUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="block text-center bg-insta-gradient text-white font-mono text-[11px] font-bold uppercase tracking-wider py-1.5 rounded-md border-2 border-ink"
                    >
                      Follow
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Horizontal Capability Strip */}
          <div className="relative z-20 border-t-2 border-ink/20 bg-paper-surface/85 px-4 sm:px-8 py-3 grid grid-cols-2 sm:grid-cols-5 items-center gap-3 text-ink">
            {HERO_DATA.stats.map((stat, i) => {
              const Icon = [Users, Play, Heart, Handshake][i] ?? Users;
              return (
                <div key={stat.label} className={`flex items-center space-x-2 ${i > 0 ? 'border-l border-ink/15 pl-3' : ''}`}>
                  <Icon className="w-4 h-4 text-crayon-pink shrink-0" />
                  <div className="font-mono text-[11px] leading-tight">
                    <span className="font-black block">{stat.value}</span>
                    <span className="text-ink/60">{stat.label}</span>
                  </div>
                </div>
              );
            })}

            {/* Handwritten footnote */}
            <div className="col-span-2 sm:col-span-1 flex items-center justify-end space-x-1 sm:border-l sm:border-ink/15 sm:pl-3">
              <span className="font-handwriting text-base font-bold text-ink/75">
                {HERO_DATA.footnote}
              </span>
              <span className="font-handwriting text-base font-bold text-ink/75">↘</span>
            </div>
          </div>
        </div>

        {/* 4. Sticky Notes Around the Frame */}
        {/* Top-Right Yellow Sticky Note */}
        <div className="hidden lg:block absolute -top-8 -right-6 z-30">
          <StickyNote
            text={HERO_DATA.stickyNotes[0].text}
            color={HERO_DATA.stickyNotes[0].color}
            rotation="rotate-3"
            tag={HERO_DATA.stickyNotes[0].tag}
            showPin={true}
          />
        </div>

        {/* Middle-Right Blue/Cyan Sticky Note + Return Arrow */}
        <div className="hidden lg:block absolute top-[44%] -right-10 -translate-y-1/2 z-30">
          <div className="flex flex-col items-start space-y-1">
            <StickyNote
              text={HERO_DATA.stickyNotes[1].text}
              color={HERO_DATA.stickyNotes[1].color}
              rotation="-rotate-2"
              tag={HERO_DATA.stickyNotes[1].tag}
              showPin={true}
            />
            <div className="pl-4 pointer-events-none">
              <DoodleReturnArrow color="#181511" />
            </div>
          </div>
        </div>

        {/* Bottom-Left Pink Sticky Note */}
        <div className="hidden lg:block absolute -bottom-6 -left-6 z-30">
          <StickyNote
            text={HERO_DATA.stickyNotes[2].text}
            color={HERO_DATA.stickyNotes[2].color}
            rotation="-rotate-3"
            tag={HERO_DATA.stickyNotes[2].tag}
            showPin={true}
          />
        </div>
      </div>

      {/* Mobile Sticky Notes (Organized cleanly below the frame to prevent horizontal scroll) */}
      <div className="flex lg:hidden flex-wrap gap-2 mt-4 justify-center">
        {HERO_DATA.stickyNotes.map((n, i) => (
          <StickyNote key={n.text} text={n.text} color={n.color} rotation={i % 2 ? 'rotate-1' : '-rotate-1'} tag={n.tag} showPin={false} />
        ))}
      </div>
    </section>
  );
};
