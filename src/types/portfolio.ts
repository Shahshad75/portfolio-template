/** Content for a poster-style reel thumbnail. */
export interface PosterData {
  /** Background colour (hex). White text sits on it, so keep it fairly dark/saturated. */
  color: string;
  /** Small lowercase line above the title. */
  kicker: string;
  /** Big chunky title, one entry per line. */
  title: string[];
  /** Line under the title. */
  tagline: string;
  /** Cut-out PNG (transparent background) in public/assets/cutouts/ */
  cutout: string;
  /** Original photo (a frame from the reel). When set, the card shows this instead of the poster art. */
  photo?: string;
  /** View count badge, e.g. "1.4M". */
  views?: string;
}

export interface ProjectItem {
  id: string;
  projectNumber: string;
  title: string;
  category: string;
  date: string;
  shortDescription: string;
  cardTheme: 'dark' | 'yellow' | 'white' | 'mint';
  rotation: string;
  tags: string[];
  metrics?: { label: string; value: string }[];
  /** Quick facts shown in the detail modal (e.g. Client, Format, Deliverables). */
  facts: { label: string; value: string }[];
  overview: string;
  /** The brief / idea behind the piece. */
  problem: string;
  /** The creative concept / how it was made. */
  approach: string;
  process: string[];
  result: string;
  /** Tools, formats or platforms used. */
  technologies: string[];
  /** Link to the live post / reel. */
  link: string;
  /** Poster-style thumbnail content. */
  poster: PosterData;
  imagePlaceholderId: string;
}

export interface ExperimentItem {
  id: string;
  number: string;
  title: string;
  category: string;
  year: string;
  note: string;
  rotation: string;
  link: string;
  /** Poster-style thumbnail content. */
  poster: PosterData;
}

export interface SkillCategory {
  categoryName: string;
  accentColor: string;
  skills: string[];
}

export interface CapabilityItem {
  number: string;
  title: string;
  tagline: string;
  accentColor: string;
  rotation: string;
}

export interface BrandItem {
  name: string;
  type: string;
  url: string;
  /** Logo image in public/assets/brands/ */
  logo: string;
}
