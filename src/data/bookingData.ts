/**
 * ⭐ BOOK ME — everything for the Sunday booking sections ⭐
 *
 * HOW TO MANAGE YOUR SUNDAYS
 * ─────────────────────────
 * The site works out the upcoming Sundays by itself (past Sundays drop off).
 * Every Sunday is "available" unless you list it in SUNDAY_STATUS below.
 *
 *   'available' → This human is available.
 *   'reserved'  → Someone stole my Sunday.      (a hold, not confirmed yet)
 *   'booked'    → Sunday's plot has been decided.
 *
 * Enquiries NEVER change these — only you do, by editing this list.
 * Dates are "YYYY-MM-DD" and must be Sundays.
 */
export type SundayStatus = 'available' | 'reserved' | 'booked';

export const SUNDAY_STATUS: Record<string, SundayStatus> = {
  // Example: '2026-12-06': 'reserved',
};

/** How many upcoming Sundays to show in the availability card and the form. */
export const SUNDAYS_TO_SHOW = 6;

export const STATUS_COPY: Record<SundayStatus, { label: string; line: string }> = {
  available: { label: 'AVAILABLE', line: 'This human is available.' },
  reserved: { label: 'RESERVED', line: 'Someone stole my Sunday.' },
  booked: { label: 'BOOKED', line: "Sunday's plot has been decided." },
};

/**
 * Where enquiries go.
 *
 * method 'netlify' (default) — on the live Netlify site, enquiries are saved in your
 *   Netlify dashboard → Forms → "booking-enquiry" (only you can see them), and Netlify
 *   can email you each one. Free plan: 100 enquiries / month.
 *   On localhost (npm run dev) there is no Netlify, so the form falls back to email.
 * method 'email' — "Send enquiry" opens the visitor's email app, addressed to `email`.
 *
 * The hidden <form name="booking-enquiry"> in index.html must keep the same field
 * names as the enquiry form, or Netlify won't store them.
 */
export const ENQUIRY_CONFIG = {
  method: 'netlify' as 'netlify' | 'email',
  netlifyFormName: 'booking-enquiry',
  email: 'you@example.com',
  subjectPrefix: 'BOOK ME',
};

export const BOOKING_DATA = {
  breadcrumb: ['Home', 'Humans', 'Weekend Edition'],
  heading: 'BOOK ME.',
  subtitle: 'Your day job on weekdays. Professionally curious human on Sundays.',
  intro:
    "I work six days a week. Sunday is my only free day — so I'm putting it up for grabs. Book my Sunday for an experience worth telling, and I'll turn it into a reel.",
  stockLines: [
    '1 human left in stock.',
    'Limited edition. Restocks every Sunday.',
    'Currently unemployed on Sundays.',
    'Comes with a camera and questionable decisions.',
  ],
  notForSale: 'Not actually for sale. Open for creative collaborations.',
  specs: [
    { label: 'Model', value: 'You v1 (hometown edition)' },
    { label: 'Weekday mode', value: 'Your day job' },
    { label: 'Sunday mode', value: 'Professionally curious' },
    { label: 'Ships to', value: 'Your region. Further? Ask.' },
    { label: 'Battery', value: 'Runs on chai and curiosity' },
  ],
  bookableHeading: 'What can you book me for?',
  bookable: [
    { emoji: '🕵️', label: 'Mystery games' },
    { emoji: '🏺', label: 'Workshops' },
    { emoji: '🎸', label: 'Concerts & events' },
    { emoji: '🧗', label: 'Adventures' },
    { emoji: '🤝', label: 'Meetups' },
    { emoji: '✨', label: 'Something new' },
  ],
  funnyLine: "Got a weird or fun plan? I'm probably in.",
  primaryCta: 'Book this human',
  secondaryCta: 'Pitch me something weird',
  ticker: [
    'LIMITED EDITION',
    'RESTOCKS EVERY SUNDAY',
    '1 LEFT IN STOCK',
    'CAMERA INCLUDED',
    'QUESTIONABLE DECISIONS INCLUDED',
  ],
};

export const INCLUDED_DATA = {
  eyebrow: "what's in it for you?",
  heading: ['You bring the plan.', 'I bring the camera.'],
  body:
    "Invite me to your event, workshop or unique experience. I'll show up, experience it, create a vlog and introduce your programme to my audience through engaging storytelling.",
  receiptTitle: "What's included when you book me?",
  items: [
    { item: 'One curious human', price: 'x1' },
    { item: 'An entertaining experience-based vlog', price: 'x1' },
    { item: 'Creative promotion of your programme', price: 'yes' },
    { item: 'Authentic storytelling with humour', price: 'always' },
    { item: 'Exposure to my Instagram audience', price: '20.7K+' },
    { item: 'Potentially embarrassing moments at my own expense', price: 'free' },
  ],
  flow: ['You host it.', 'I experience it.', 'My audience discovers it.'],
  notAnAd:
    'This is not a boring advertisement. Your programme becomes the storyline of my next weekend episode.',
  cta: "Book me — Let's make content!",
  disclaimer:
    'Content deliverables, promotional requirements and collaboration charges are agreed with you before any booking is confirmed.',
};

export const BUDGET_OPTIONS = [
  'Under ₹10,000',
  '₹10,000 – ₹25,000',
  '₹25,000 – ₹50,000',
  '₹50,000+',
  "Not sure yet — let's talk",
];
