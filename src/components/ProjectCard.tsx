import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { ProjectItem } from '../types/portfolio';
import { TapeStrip } from './common/TapeStrip';
import { PosterThumbnail } from './common/PosterThumbnail';
import { CREATOR } from '../data/portfolioData';

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
  index: number;
}

const themeStyles = {
  dark: {
    card: 'bg-ink text-paper-surface border-2 border-ink',
    eyebrow: 'text-crayon-yellow',
    date: 'text-paper-surface/60',
    title: 'text-paper-surface group-hover:text-crayon-yellow transition-colors',
    desc: 'text-paper-surface/80',
    tag: 'bg-paper-surface/10 text-paper-surface border-paper-surface/20',
    btn: 'bg-crayon-yellow text-ink border-ink hover:bg-crayon-pink hover:text-white',
    imageBg: 'bg-stone-800',
    tapeColor: 'pink' as const,
  },
  yellow: {
    card: 'bg-crayon-yellow text-ink border-2 border-ink',
    eyebrow: 'text-ink/70',
    date: 'text-ink/60',
    title: 'text-ink group-hover:text-crayon-blue transition-colors',
    desc: 'text-ink/90',
    tag: 'bg-paper-surface text-ink border-ink/40',
    btn: 'bg-ink text-paper-surface border-ink hover:bg-crayon-pink hover:text-white',
    imageBg: 'bg-amber-100',
    tapeColor: 'cyan' as const,
  },
  white: {
    card: 'bg-paper-surface text-ink border-2 border-ink',
    eyebrow: 'text-crayon-pink',
    date: 'text-ink/50',
    title: 'text-ink group-hover:text-crayon-pink transition-colors',
    desc: 'text-ink-light',
    tag: 'bg-paper text-ink border-ink/30',
    btn: 'bg-crayon-yellow text-ink border-ink hover:bg-ink hover:text-paper-surface',
    imageBg: 'bg-paper-dark',
    tapeColor: 'yellow' as const,
  },
  mint: {
    card: 'bg-[#bbf7d0] text-ink border-2 border-ink',
    eyebrow: 'text-ink/70',
    date: 'text-ink/60',
    title: 'text-ink group-hover:text-ink transition-colors',
    desc: 'text-ink/80',
    tag: 'bg-paper-surface text-ink border-ink/40',
    btn: 'bg-ink text-paper-surface border-ink hover:bg-crayon-pink hover:text-white',
    imageBg: 'bg-emerald-100',
    tapeColor: 'pink' as const,
  },
};

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onSelect, index }) => {
  const theme = themeStyles[project.cardTheme];
  const label = project.projectNumber.split('·').pop()!.trim();
  const headline = project.metrics?.[0];

  return (
    <motion.button
      type="button"
      data-cursor="view"
      onClick={() => onSelect(project)}
      whileHover={{ y: -5 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={`group relative w-full text-left rounded-sm p-3 sm:p-4 shadow-brutal hover:shadow-brutal-lg transition-shadow ${theme.card} ${project.rotation}`}
      aria-label={`${label}: ${project.title}`}
    >
      <TapeStrip
        color={theme.tapeColor}
        position={index % 2 === 0 ? 'top-right' : 'top-left'}
        rotation={index % 2 === 0 ? 'rotate-6' : '-rotate-6'}
        label={label}
      />

      <PosterThumbnail poster={project.poster} handle={CREATOR.handle} />

      <div className="pt-3 space-y-1.5">
        <div className={`font-mono text-[10px] uppercase font-bold tracking-widest ${theme.eyebrow}`}>
          {project.projectNumber}
        </div>
        <h3 className={`font-sans text-base sm:text-lg font-black uppercase tracking-tight leading-tight line-clamp-2 ${theme.title}`}>
          {project.title}
        </h3>
        <div className="flex items-center justify-between gap-2 pt-1">
          {headline && (
            <span className="font-mono text-[11px] font-bold uppercase">
              {headline.value} <span className="opacity-60">{headline.label}</span>
            </span>
          )}
          <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-sm border-2 font-mono text-[10px] font-bold uppercase ${theme.btn}`}>
            Details <ArrowUpRight className="w-3 h-3" />
          </span>
        </div>
      </div>
    </motion.button>
  );
};
