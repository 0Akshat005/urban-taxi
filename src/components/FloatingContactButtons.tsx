import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, CalendarCheck } from 'lucide-react';
import { cn } from '../lib/utils';
import {
  OWNER_PHONE_DISPLAY,
  OWNER_PHONE_TEL,
  buildWhatsAppBookingUrl,
} from '../types/booking';

// Magnetic Link Wrapper
function MagneticLink({
  children,
  className,
  href,
  external = false,
  ariaLabel,
}: {
  children: React.ReactNode;
  className?: string;
  href: string;
  external?: boolean;
  ariaLabel?: string;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current!.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    setPosition({ x: middleX * 0.3, y: middleY * 0.3 });
  };

  const reset = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      aria-label={ariaLabel}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.1 }}
      className={cn(
        'relative z-50 flex items-center justify-center rounded-full transition-shadow hover:shadow-lg cursor-pointer',
        className
      )}
    >
      {children}
    </motion.a>
  );
}

export function FloatingContactButtons() {
  const whatsappUrl = buildWhatsAppBookingUrl();

  return (
    <div className="fixed bottom-4 right-3 sm:bottom-6 sm:right-6 md:bottom-8 md:right-8 z-50 flex flex-col space-y-2.5 sm:space-y-3 md:space-y-4 items-end">
      {/* Direct Booking via WhatsApp */}
      <MagneticLink
        href={whatsappUrl}
        external
        ariaLabel="Book via WhatsApp"
        className="bg-accent text-primary p-2.5 sm:p-3.5 md:p-4 shadow-glass hover:bg-white"
      >
        <CalendarCheck size={18} className="sm:hidden" />
        <CalendarCheck size={22} className="hidden sm:block md:hidden" />
        <CalendarCheck size={24} className="hidden md:block" />
      </MagneticLink>

      {/* Direct 1-Tap Call */}
      <MagneticLink
        href={OWNER_PHONE_TEL}
        ariaLabel={`Call ${OWNER_PHONE_DISPLAY}`}
        className="bg-[#111] border border-white/10 text-white p-2.5 sm:p-3.5 md:p-4 shadow-glass hover:border-accent hover:text-accent"
      >
        <Phone size={18} className="sm:hidden" />
        <Phone size={22} className="hidden sm:block md:hidden" />
        <Phone size={24} className="hidden md:block" />
      </MagneticLink>

      {/* Direct 1-Tap WhatsApp Chat */}
      <MagneticLink
        href={whatsappUrl}
        external
        ariaLabel={`WhatsApp ${OWNER_PHONE_DISPLAY}`}
        className="bg-[#25D366] text-white p-2.5 sm:p-3.5 md:p-4 shadow-glass hover:bg-[#1ebe57]"
      >
        <svg
          viewBox="0 0 24 24"
          className="w-[18px] h-[18px] sm:w-[22px] sm:h-[22px] md:w-6 md:h-6"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
        </svg>
      </MagneticLink>
    </div>
  );
}
