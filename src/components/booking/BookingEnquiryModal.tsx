import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { X, Send, Copy, Check, Mail, Loader2, AlertTriangle } from 'lucide-react';
import { BUDGET_OPTIONS, ENQUIRY_CONFIG, STATUS_COPY } from '../../data/bookingData';
import { SundaySlot, formatSunday } from '../../utils/sundays';

export type EnquiryMode = 'book' | 'weird';

interface EnquiryForm {
  brand: string;
  experience: string;
  sunday: string;
  location: string;
  budget: string;
  name: string;
  email: string;
  phone: string;
}

type SubmitState =
  | { kind: 'idle' }
  | { kind: 'sending' }
  | { kind: 'sent' } // confirmed by the form service
  | { kind: 'handoff' } // handed to the visitor's email app
  | { kind: 'error'; message: string };

const FLEXIBLE = 'Flexible — any Sunday works';

/** Local dev has no Netlify Forms, so enquiries fall back to email there. */
const IS_LOCAL = ['localhost', '127.0.0.1', '[::1]'].includes(window.location.hostname);

function buildEnquiryText(f: EnquiryForm) {
  return [
    `Brand / organiser: ${f.brand}`,
    `Proposed experience: ${f.experience}`,
    `Preferred Sunday: ${f.sunday}`,
    `Location: ${f.location}`,
    `Budget: ${f.budget}`,
    '',
    `Contact: ${f.name}`,
    `Email: ${f.email}`,
    `Phone / WhatsApp: ${f.phone || '—'}`,
  ].join('\n');
}

const inputCls =
  'w-full bg-paper-surface border-2 border-ink rounded-sm px-3 py-2.5 font-sans text-base text-ink placeholder:text-ink/35 focus:outline-none focus:ring-0 focus:shadow-brutal-sm focus:-translate-y-px transition-all';
const labelCls = 'block font-mono text-[10px] font-bold uppercase tracking-widest text-ink/60 mb-1.5';

interface Props {
  mode: EnquiryMode;
  presetExperience?: string;
  sundays: SundaySlot[];
  onClose: () => void;
}

export const BookingEnquiryModal: React.FC<Props> = ({ mode, presetExperience, sundays, onClose }) => {
  const firstAvailable = sundays.find((s) => s.status === 'available');
  const [form, setForm] = useState<EnquiryForm>({
    brand: '',
    experience: presetExperience ? `${presetExperience} — ` : '',
    sunday: firstAvailable ? formatSunday(firstAvailable.date) : FLEXIBLE,
    location: '',
    budget: '',
    name: '',
    email: '',
    phone: '',
  });
  const [state, setState] = useState<SubmitState>({ kind: 'idle' });
  const [copied, setCopied] = useState(false);
  const [botField, setBotField] = useState(''); // spam trap: humans never see it
  const firstField = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    firstField.current?.focus({ preventScroll: true });
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const set = (k: keyof EnquiryForm) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const subject = `${ENQUIRY_CONFIG.subjectPrefix}: ${form.brand || 'New enquiry'} — ${form.sunday}`;
  const mailtoHref = `mailto:${ENQUIRY_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    `Hi,\n\n${buildEnquiryText(form)}\n`,
  )}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (ENQUIRY_CONFIG.method === 'email' || IS_LOCAL) {
      // No form backend here: hand the enquiry to the visitor's own email app.
      window.location.href = mailtoHref;
      setState({ kind: 'handoff' });
      return;
    }
    setState({ kind: 'sending' });
    try {
      // Netlify Forms: a urlencoded POST to the site root, named after the hidden form in index.html.
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          'form-name': ENQUIRY_CONFIG.netlifyFormName,
          subject,
          'bot-field': botField,
          ...form,
        }).toString(),
      });
      if (!res.ok) throw new Error(`the server replied ${res.status}`);
      setState({ kind: 'sent' });
    } catch (err) {
      setState({ kind: 'error', message: err instanceof Error ? err.message : 'something went wrong' });
    }
  };

  const copyEnquiry = async () => {
    try {
      await navigator.clipboard.writeText(`${subject}\n\n${buildEnquiryText(form)}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked — the email address is still shown */
    }
  };

  const done = state.kind === 'sent' || state.kind === 'handoff';

  return (
    <div className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-3 sm:p-6 overflow-y-auto" role="dialog" aria-modal="true" aria-labelledby="enquiry-title">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-ink/75 backdrop-blur-sm"
      />

      <motion.div
        initial={{ opacity: 0, y: 40, rotate: -2 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        exit={{ opacity: 0, y: 40, rotate: 2 }}
        transition={{ type: 'spring', damping: 24, stiffness: 280 }}
        className="relative z-10 w-full max-w-2xl my-auto"
      >
        {/* Ticket stub header */}
        <div className="relative bg-crayon-yellow border-[3px] border-ink rounded-t-sm px-5 sm:px-7 pt-5 pb-6">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close enquiry form"
            className="absolute top-3 right-3 p-1.5 bg-paper-surface border-2 border-ink rounded-sm shadow-brutal-sm hover:bg-crayon-pink hover:text-paper-surface transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-ink/60">
            Reservation request · Admit one human
          </div>
          <h3 id="enquiry-title" className="font-display text-3xl sm:text-4xl text-ink leading-none mt-2 pr-10">
            {mode === 'weird' ? 'PITCH ME SOMETHING WEIRD' : 'BOOK THIS HUMAN'}
          </h3>
          <p className="font-handwriting text-xl text-ink mt-1 -rotate-1">
            {mode === 'weird' ? 'the weirder, the better. probably.' : 'tell me what my Sunday looks like'}
          </p>
          {/* Perforation */}
          <div className="absolute -bottom-3 left-0 right-0 flex items-center">
            <span className="w-6 h-6 -ml-3 rounded-full bg-ink/75 border-[3px] border-ink" />
            <span className="flex-1 border-t-[3px] border-dashed border-ink" />
            <span className="w-6 h-6 -mr-3 rounded-full bg-ink/75 border-[3px] border-ink" />
          </div>
        </div>

        <div className="bg-paper border-[3px] border-t-0 border-ink rounded-b-sm shadow-brutal-xl px-5 sm:px-7 pt-7 pb-6 max-h-[calc(100dvh-12rem)] overflow-y-auto">
          {done ? (
            <div className="py-4 space-y-4">
              {state.kind === 'sent' ? (
                <>
                  <div className="font-display text-2xl text-ink">ENQUIRY RECEIVED ✉️</div>
                  <p className="font-sans text-ink-light">
                    Your enquiry reached me. I'll get back to you to talk deliverables and charges — your Sunday isn't
                    booked until I confirm it.
                  </p>
                </>
              ) : (
                <>
                  <div className="font-display text-2xl text-ink">ONE LAST STEP: HIT SEND 📮</div>
                  <p className="font-sans text-ink-light">
                    Your email app should have opened with the enquiry already written. <b className="text-ink">Send it from there</b> — this
                    page doesn't send anything by itself. Your Sunday isn't booked until I reply and confirm.
                  </p>
                  <div className="p-3 bg-paper-surface border-2 border-dashed border-ink/40 rounded-sm space-y-3">
                    <div className="font-mono text-xs text-ink/60">Nothing opened? Email it yourself:</div>
                    <div className="font-sans font-black text-ink break-all select-all">{ENQUIRY_CONFIG.email}</div>
                    <div className="flex flex-wrap gap-2">
                      <button type="button" onClick={copyEnquiry} className="inline-flex items-center gap-1.5 px-3 py-2 bg-crayon-yellow border-2 border-ink rounded-sm shadow-brutal-sm font-mono text-xs font-bold uppercase">
                        {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        {copied ? 'Copied' : 'Copy my enquiry'}
                      </button>
                      <a href={mailtoHref} className="inline-flex items-center gap-1.5 px-3 py-2 bg-paper-surface border-2 border-ink rounded-sm font-mono text-xs font-bold uppercase">
                        <Mail className="w-3.5 h-3.5" /> Try email app again
                      </a>
                    </div>
                  </div>
                </>
              )}
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setState({ kind: 'idle' })} className="px-4 py-2.5 border-2 border-ink rounded-sm font-mono text-xs font-bold uppercase bg-paper-surface">
                  Edit enquiry
                </button>
                <button type="button" onClick={onClose} className="px-4 py-2.5 border-2 border-ink rounded-sm font-mono text-xs font-bold uppercase bg-ink text-paper-surface">
                  Close
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="hidden" aria-hidden>
                <label>
                  Leave this empty: <input name="bot-field" tabIndex={-1} autoComplete="off" value={botField} onChange={(e) => setBotField(e.target.value)} />
                </label>
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="bk-brand" className={labelCls}>Brand / organiser *</label>
                  <input ref={firstField} id="bk-brand" required value={form.brand} onChange={set('brand')} className={inputCls} placeholder="Who's stealing my Sunday?" autoComplete="organization" />
                </div>
                <div>
                  <label htmlFor="bk-location" className={labelCls}>Location *</label>
                  <input id="bk-location" required value={form.location} onChange={set('location')} className={inputCls} placeholder="City, venue, a mountain…" />
                </div>
              </div>

              <div>
                <label htmlFor="bk-exp" className={labelCls}>Proposed experience *</label>
                <textarea
                  id="bk-exp"
                  required
                  rows={3}
                  value={form.experience}
                  onChange={set('experience')}
                  className={`${inputCls} resize-y`}
                  placeholder={
                    mode === 'weird'
                      ? 'Murder-mystery dinner? Midnight pottery? Goat yoga? Go on…'
                      : 'What happens, where the story is, what makes it fun'
                  }
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="bk-sunday" className={labelCls}>Preferred Sunday *</label>
                  <select id="bk-sunday" required value={form.sunday} onChange={set('sunday')} className={inputCls}>
                    {sundays.map((s) => (
                      <option key={s.iso} value={formatSunday(s.date)} disabled={s.status === 'booked'}>
                        {formatSunday(s.date)} — {STATUS_COPY[s.status].label.toLowerCase()}
                      </option>
                    ))}
                    <option value={FLEXIBLE}>{FLEXIBLE}</option>
                    <option value="A later Sunday (I'll mention it)">A later Sunday</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="bk-budget" className={labelCls}>Budget *</label>
                  <select id="bk-budget" required value={form.budget} onChange={set('budget')} className={inputCls}>
                    <option value="" disabled>Pick a range</option>
                    {BUDGET_OPTIONS.map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="pt-2 border-t border-dashed border-ink/25">
                <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-ink/45 mb-3 mt-2">Contact details</div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="bk-name" className={labelCls}>Your name *</label>
                    <input id="bk-name" required value={form.name} onChange={set('name')} className={inputCls} autoComplete="name" />
                  </div>
                  <div>
                    <label htmlFor="bk-email" className={labelCls}>Email *</label>
                    <input id="bk-email" type="email" required value={form.email} onChange={set('email')} className={inputCls} autoComplete="email" />
                  </div>
                  <div>
                    <label htmlFor="bk-phone" className={labelCls}>Phone / WhatsApp</label>
                    <input id="bk-phone" type="tel" value={form.phone} onChange={set('phone')} className={inputCls} autoComplete="tel" />
                  </div>
                </div>
              </div>

              {state.kind === 'error' && (
                <div className="flex items-start gap-2 p-3 bg-crayon-pink/10 border-2 border-crayon-pink rounded-sm text-sm text-ink">
                  <AlertTriangle className="w-4 h-4 text-crayon-pink shrink-0 mt-0.5" />
                  <span>
                    Couldn't send it ({state.message}). Try again, or{' '}
                    <a href={mailtoHref} className="underline font-bold">send it by email</a> instead.
                  </span>
                </div>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <p className="font-mono text-[11px] text-ink/55 leading-relaxed max-w-xs">
                  Bookings are subject to my confirmation. Sending this doesn't reserve the date — deliverables and
                  charges are agreed first.
                  {(ENQUIRY_CONFIG.method === 'email' || IS_LOCAL) && ' Opens your email app to send.'}
                </p>
                <motion.button
                  type="submit"
                  disabled={state.kind === 'sending'}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="shrink-0 inline-flex items-center justify-center gap-2 bg-ink text-paper-surface border-2 border-ink px-6 py-3.5 rounded-sm shadow-[4px_4px_0_#ff2e88] font-display text-base disabled:opacity-60"
                >
                  {state.kind === 'sending' ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4 text-crayon-yellow" />}
                  Send enquiry
                </motion.button>
              </div>
            </form>
          )}
        </div>
      </motion.div>
    </div>
  );
};
