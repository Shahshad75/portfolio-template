import React, { useCallback, useMemo, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { getUpcomingSundays } from '../../utils/sundays';
import { BookMe } from './BookMe';
import { WhatsInItForYou } from './WhatsInItForYou';
import { BookingEnquiryModal, EnquiryMode } from './BookingEnquiryModal';

/** "BOOK ME" + "What's in it for you?" sharing one enquiry form. */
export const BookingSections: React.FC = () => {
  const sundays = useMemo(() => getUpcomingSundays(), []);
  const [enquiry, setEnquiry] = useState<{ mode: EnquiryMode; preset?: string } | null>(null);

  const open = useCallback((mode: EnquiryMode, preset?: string) => setEnquiry({ mode, preset }), []);
  const close = useCallback(() => setEnquiry(null), []);

  return (
    <>
      <BookMe sundays={sundays} onEnquire={open} />
      <WhatsInItForYou onEnquire={open} />
      <AnimatePresence>
        {enquiry && (
          <BookingEnquiryModal
            key="enquiry"
            mode={enquiry.mode}
            presetExperience={enquiry.preset}
            sundays={sundays}
            onClose={close}
          />
        )}
      </AnimatePresence>
    </>
  );
};
