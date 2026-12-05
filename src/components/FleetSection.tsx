import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Users,
  Briefcase,
  Snowflake,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Phone,
} from 'lucide-react';
import { redirectToOwnerWhatsApp } from '../types/booking';

type VehicleKey = 'urbania' | 'crysta';

const fleet: { id: VehicleKey; name: string; image: string }[] = [
  {
    id: 'urbania',
    name: 'Force Urbania',
    image: '/force-urbania.avif',
  },
  {
    id: 'crysta',
    name: 'Toyota Innova Crysta',
    image: '/white-innova.png',
  },
];

const serviceDetails: Record<
  VehicleKey,
  {
    title: string;
    whatsappName: string;
    shortName: string;
    category: string;
    image: string;
    tagline: string;
    description: string;
    capacity: string;
    luggage: string;
    features: string[];
    pricing: {
      local: string;
      outstation: string;
    };
  }
> = {
  urbania: {
    title: 'Force Urbania Service',
    whatsappName: 'Force Urbania (17 Seater)',
    shortName: 'Urbania',
    category: '16+1 Luxury Minibus',
    image: '/force-urbania.avif',
    tagline: 'The Ultimate Group Travel Experience',
    description:
      'Experience airplane-like comfort for large families, corporate outings, and wedding groups with panoramic views and standing-height cabin.',
    capacity: '16+1 Seater',
    luggage: '15 Bags',
    features: [
      'Standing Height Cabin & Wide Aisle',
      'Individual AC Vents & USB Ports',
      'Panoramic UV-Cut Windows',
      'Premium Reclining Captain Seats',
      'Roof Luggage Carrier & Boot Space',
    ],
    pricing: {
      local: '₹8,400 (8 hrs & 80 kms)',
      outstation: '₹9,713 / day (250 kms)',
    },
  },
  crysta: {
    title: 'Toyota Innova Crysta Service',
    whatsappName: 'Toyota Innova Crysta (7 Seater)',
    shortName: 'Crysta',
    category: '6+1 Premium SUV',
    image: '/white-innova.png',
    tagline: 'The Gold Standard in Chauffeur Travel',
    description:
      'The preferred choice for corporate leaders, airport transfers, and VIP travel. Renowned for its silent cabin and supreme ride comfort.',
    capacity: '6+1 Seater',
    luggage: '4 Bags',
    features: [
      'Plush Captain Seats with Armrests',
      'Whisper-Quiet Insulated Cabin',
      'Dual-Zone Automatic Climate Control',
      'Smooth Highway Performance',
      'Dedicated Chauffeur & Sanitized Interior',
    ],
    pricing: {
      local: '₹2,414 (4 hrs & 40 kms)',
      outstation: '₹6,405 / day (300 kms)',
    },
  },
};

function FleetCard({
  vehicle,
  index,
  onSelect,
}: {
  vehicle: { id: VehicleKey; name: string; image: string };
  index: number;
  onSelect: (id: VehicleKey) => void;
}) {
  return (
    <motion.button
      type="button"
      onClick={() => onSelect(vehicle.id)}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.2, duration: 0.8 }}
      className="group relative bg-[#111] border border-white/5 hover:border-accent/40 rounded-2xl overflow-hidden hover:luxury-shadow transition-all duration-700 hover:-translate-y-2 flex flex-col text-left cursor-pointer w-full focus:outline-none focus:border-accent/60"
    >
      {/* Image Container */}
      <div className="relative h-56 sm:h-72 md:h-80 lg:h-96 w-full overflow-hidden">
        <img
          src={vehicle.image}
          alt={vehicle.name}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 grayscale-[20%] group-hover:grayscale-0"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 md:p-8 z-10 flex items-end justify-between gap-4">
          <div>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-heading text-white mb-1 drop-shadow-md">
              {vehicle.name}
            </h3>
            <div className="w-8 h-[2px] bg-accent mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
          <span className="inline-flex items-center gap-1 text-[10px] sm:text-xs uppercase tracking-widest text-accent/90 group-hover:text-white font-semibold transition-colors shrink-0 pb-1">
            <span>View Details</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </motion.button>
  );
}

export function FleetSection() {
  const [activeService, setActiveService] = useState<VehicleKey | null>(null);
  const modalBodyRef = useRef<HTMLDivElement>(null);
  const isUserInteractingRef = useRef<boolean>(false);
  const interactionTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveService(null);
    };

    if (activeService) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
      (window as any).lenis?.stop();
      document.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
      document.documentElement.style.overflow = 'unset';
      (window as any).lenis?.start();
    }

    return () => {
      document.body.style.overflow = 'unset';
      document.documentElement.style.overflow = 'unset';
      (window as any).lenis?.start();
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeService]);

  // Smooth auto-scroll inside vehicle details modal when open
  useEffect(() => {
    if (!activeService) return;

    let animationFrameId: number;
    let isPaused = false;
    let pauseTimer: ReturnType<typeof setTimeout> | null = null;

    if (modalBodyRef.current) {
      modalBodyRef.current.scrollTop = 0;
    }

    const initialDelay = setTimeout(() => {
      let lastTime = performance.now();

      const step = (time: number) => {
        const delta = time - lastTime;
        lastTime = time;

        const el = modalBodyRef.current;
        if (el && !isPaused && !isUserInteractingRef.current) {
          const maxScroll = el.scrollHeight - el.clientHeight;
          if (maxScroll > 10) {
            el.scrollTop += (38 * delta) / 1000;

            if (el.scrollTop >= maxScroll - 2) {
              isPaused = true;
              pauseTimer = setTimeout(() => {
                if (modalBodyRef.current) {
                  modalBodyRef.current.scrollTo({ top: 0, behavior: 'smooth' });
                }
                pauseTimer = setTimeout(() => {
                  isPaused = false;
                }, 1500);
              }, 2500);
            }
          }
        }

        animationFrameId = requestAnimationFrame(step);
      };

      animationFrameId = requestAnimationFrame(step);
    }, 1200);

    return () => {
      clearTimeout(initialDelay);
      if (pauseTimer) clearTimeout(pauseTimer);
      cancelAnimationFrame(animationFrameId);
      if (interactionTimeoutRef.current) clearTimeout(interactionTimeoutRef.current);
    };
  }, [activeService]);

  const handleUserInteraction = () => {
    isUserInteractingRef.current = true;
    if (interactionTimeoutRef.current) clearTimeout(interactionTimeoutRef.current);
    interactionTimeoutRef.current = setTimeout(() => {
      isUserInteractingRef.current = false;
    }, 2500);
  };

  const activeDetails = activeService ? serviceDetails[activeService] : null;

  return (
    <section id="fleet" className="pt-10 pb-12 sm:pt-12 sm:pb-16 md:py-24 bg-primary relative">
      <div className="container mx-auto px-4 sm:px-6 md:px-12">
        <div className="text-center mb-8 sm:mb-10 md:mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-accent text-sm tracking-[0.3em] uppercase mb-4 block"
          >
            The Fleet
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-heading text-white mb-4 sm:mb-6"
          >
            Arrive in <span className="text-gradient">Style</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-textSecondary max-w-2xl mx-auto text-sm sm:text-base"
          >
            Our meticulously maintained fleet offers unparalleled comfort and elegance for
            <br />
            <span className="text-accent font-medium">"every journey originating from Nagpur."</span>
          </motion.p>
        </div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 md:gap-12 items-stretch">
          {fleet.map((vehicle, index) => (
            <FleetCard
              key={vehicle.id}
              vehicle={vehicle}
              index={index}
              onSelect={setActiveService}
            />
          ))}
        </div>
      </div>

      {/* Vehicle Service Details Popup Modal */}
      <AnimatePresence>
        {activeDetails && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveService(null)}
            data-lenis-prevent
            className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/80 backdrop-blur-md p-3 sm:p-4 overscroll-contain"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className="bg-[#111111] border border-accent/30 rounded-2xl max-w-xl w-full overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.9)] relative max-h-[90vh] flex flex-col overscroll-contain"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setActiveService(null)}
                className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 p-1.5 sm:p-2 bg-black/70 hover:bg-white/20 text-white rounded-full transition-colors cursor-pointer border border-white/20 shadow-lg"
                aria-label="Close modal"
              >
                <X size={16} className="sm:hidden" />
                <X size={18} className="hidden sm:block" />
              </button>

              {/* Vehicle Image Header */}
              <div className="relative h-36 sm:h-44 md:h-52 w-full shrink-0 overflow-hidden bg-black/40">
                <img
                  src={activeDetails.image}
                  alt={activeDetails.title}
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/30 to-transparent" />
                <div className="absolute top-3 left-3 sm:top-4 sm:left-4">
                  <span className="bg-accent text-primary text-[9px] sm:text-[10px] font-bold uppercase tracking-widest px-2.5 sm:px-3 py-1 rounded-full shadow-lg">
                    {activeDetails.category}
                  </span>
                </div>
              </div>

              {/* Modal Scrollable Body */}
              <div
                ref={modalBodyRef}
                data-lenis-prevent
                onWheel={handleUserInteraction}
                onTouchStart={handleUserInteraction}
                onMouseEnter={() => {
                  isUserInteractingRef.current = true;
                }}
                onMouseLeave={() => {
                  if (interactionTimeoutRef.current) clearTimeout(interactionTimeoutRef.current);
                  interactionTimeoutRef.current = setTimeout(() => {
                    isUserInteractingRef.current = false;
                  }, 1200);
                }}
                className="p-4 sm:p-5 md:p-7 overflow-y-auto flex-1 overscroll-contain no-scrollbar [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                <h3 className="text-xl sm:text-2xl md:text-3xl font-heading text-white mb-1">
                  {activeDetails.title}
                </h3>
                <p className="text-accent text-[11px] sm:text-xs font-medium tracking-wider mb-2 sm:mb-3">
                  {activeDetails.tagline}
                </p>
                <p className="text-textSecondary text-xs sm:text-sm leading-relaxed mb-4 sm:mb-5">
                  {activeDetails.description}
                </p>

                {/* Specs Pill row */}
                <div className="grid grid-cols-4 gap-1.5 sm:gap-2 mb-4 sm:mb-5">
                  <div className="bg-white/5 border border-white/10 rounded-lg p-2 sm:p-2.5 text-center">
                    <Users size={14} className="text-accent mx-auto mb-0.5 sm:mb-1" />
                    <span className="text-[10px] sm:text-[11px] font-medium text-white block">
                      {activeDetails.capacity}
                    </span>
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded-lg p-2 sm:p-2.5 text-center">
                    <Briefcase size={14} className="text-accent mx-auto mb-0.5 sm:mb-1" />
                    <span className="text-[10px] sm:text-[11px] font-medium text-white block">
                      {activeDetails.luggage}
                    </span>
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded-lg p-2 sm:p-2.5 text-center">
                    <Snowflake size={14} className="text-accent mx-auto mb-0.5 sm:mb-1" />
                    <span className="text-[10px] sm:text-[11px] font-medium text-white block">
                      Dual AC
                    </span>
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded-lg p-2 sm:p-2.5 text-center">
                    <ShieldCheck size={14} className="text-accent mx-auto mb-0.5 sm:mb-1" />
                    <span className="text-[10px] sm:text-[11px] font-medium text-white block">
                      Verified
                    </span>
                  </div>
                </div>

                {/* Features List */}
                <div className="mb-4 sm:mb-5 bg-white/[0.03] border border-white/10 rounded-xl p-3 sm:p-4">
                  <h4 className="text-[10px] uppercase tracking-widest text-accent font-semibold mb-2 sm:mb-3">
                    Service Highlights &amp; Amenities
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-2">
                    {activeDetails.features.map((feat) => (
                      <div
                        key={feat}
                        className="flex items-center space-x-2 text-textSecondary text-[11px] sm:text-xs"
                      >
                        <CheckCircle2 size={12} className="text-accent shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Pricing Snapshot */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between bg-accent/10 border border-accent/20 rounded-xl p-3 sm:p-3.5 mb-5 sm:mb-6 gap-1.5 sm:gap-2">
                  <div>
                    <span className="text-[9px] uppercase tracking-widest text-gray-400 block">
                      Starting Rates
                    </span>
                    <span className="text-[11px] sm:text-xs text-white">
                      Local:{' '}
                      <strong className="text-accent font-sans">
                        {activeDetails.pricing.local}
                      </strong>
                    </span>
                  </div>
                  <div className="text-left sm:text-right">
                    <span className="text-[11px] sm:text-xs text-white">
                      Outstation:{' '}
                      <strong className="text-accent font-sans">
                        {activeDetails.pricing.outstation}
                      </strong>
                    </span>
                  </div>
                </div>

                {/* Actions - Direct Owner WhatsApp Redirect & Call */}
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      redirectToOwnerWhatsApp({ vehicle: activeDetails.whatsappName });
                      setActiveService(null);
                    }}
                    className="flex-1 py-2.5 sm:py-3 px-4 bg-accent text-primary hover:bg-white transition-colors text-[11px] sm:text-xs uppercase tracking-widest font-bold flex items-center justify-center space-x-2 rounded-sm shadow-md cursor-pointer"
                  >
                    <span>Book {activeDetails.shortName}</span>
                    <ArrowRight size={14} />
                  </button>
                  <a
                    href="tel:+919823959770"
                    className="flex-1 py-2.5 sm:py-3 px-4 border border-accent/60 text-accent hover:bg-accent/10 transition-colors text-[11px] sm:text-xs uppercase tracking-widest font-bold flex items-center justify-center space-x-2 rounded-sm cursor-pointer"
                  >
                    <Phone size={14} />
                    <span>Call to Book</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
