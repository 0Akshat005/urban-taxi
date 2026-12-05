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
  Info,
  Award,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { OWNER_PHONE_TEL, VEHICLE_TARIFFS, buildWhatsAppBookingUrl } from '../types/booking';
import type { VehicleKey } from '../types/booking';

interface GallerySlide {
  src: string;
  shortLabel: string;
  caption: string;
}

const fleet: { id: VehicleKey; name: string; image: string }[] = [
  {
    id: 'urbania',
    name: 'Force Urbania',
    image: '/force-urbania-real.jpg',
  },
  {
    id: 'crysta',
    name: 'Toyota Innova Crysta',
    image: '/innova-crysta-real.jpg',
  },
];

const serviceDetails: Record<
  VehicleKey,
  {
    title: string;
    whatsappName: string;
    shortName: string;
    category: string;
    slides: GallerySlide[];
    tagline: string;
    description: string;
    specs: { icon: typeof Users; label: string }[];
    specialFeatures: string[];
  }
> = {
  urbania: {
    title: 'Force Urbania Service',
    whatsappName: VEHICLE_TARIFFS.urbania.whatsappName,
    shortName: 'Urbania',
    category: '16+1 Luxury Minibus',
    slides: [
      {
        src: '/force-urbania-real.jpg',
        shortLabel: 'Exterior',
        caption: 'Exterior • MH31GD1521 Signature Stance',
      },
      {
        src: '/urbania-cabin.jpg',
        shortLabel: 'Cabin & USB',
        caption: 'Interior • Reclining Seats & Every-Seat USB Charging',
      },
      {
        src: '/urbania-sofa-bed.jpg',
        shortLabel: 'Sofa Bed',
        caption: 'Special Feature • Convertible Last-Row Sofa-Cum-Bed',
      },
      {
        src: '/urbania-icebox.jpg',
        shortLabel: 'Ice Box',
        caption: 'Special Feature • Chilled Ice Box & Clean Drinking Water',
      },
    ],
    tagline: 'Built for Effortless Long-Distance Group Luxury',
    description:
      'Airplane-style standing-height comfort for family tours, corporate delegations, and wedding travel with thoughtful cabin amenities.',
    specs: [
      { icon: Users, label: '16+1 Seater' },
      { icon: Briefcase, label: 'Ample Luggage' },
      { icon: Snowflake, label: 'Dual AC' },
      { icon: ShieldCheck, label: 'Verified' },
    ],
    specialFeatures: [
      'Ice Box with Clean Drinking Water',
      'Charging Point on Every Seat',
      'Luxury Reclining Seats',
      'Last-Row Sofa-Cum-Bed',
    ],
  },
  crysta: {
    title: 'Toyota Innova Crysta Service',
    whatsappName: VEHICLE_TARIFFS.crysta.whatsappName,
    shortName: 'Crysta',
    category: '6+1 VIP Protocol SUV',
    slides: [
      {
        src: '/innova-crysta-real.jpg',
        shortLabel: 'Exterior',
        caption: 'Exterior • Pearl-White MH31GD1763 Protocol Fleet',
      },
      {
        src: '/crysta-protocol-cabin.jpg',
        shortLabel: 'Protocol Row',
        caption: 'Protocol Duty • Plush White-Towel Executive Cabin',
      },
      {
        src: '/crysta-cockpit.jpg',
        shortLabel: 'Cockpit',
        caption: 'Cockpit • Executive Dashboard & Clean Chauffeur Bay',
      },
      {
        src: '/crysta-rear.jpg',
        shortLabel: 'Rear View',
        caption: 'Rear Profile • Full Protocol Stance',
      },
    ],
    tagline: 'Trusted Fleet for VIP & Protocol Duties',
    description:
      'Preferred for official protocol duties, corporate leadership, and smooth airport transfers from Nagpur.',
    specs: [
      { icon: Award, label: 'Protocol Duty' },
      { icon: Users, label: '6+1 Seater' },
      { icon: Snowflake, label: 'Dual AC' },
      { icon: ShieldCheck, label: 'Sanitized' },
    ],
    specialFeatures: [
      'Vehicle Used in Protocol Duties',
      'Plush Captain Seats',
      'Whisper-Quiet Chauffeur Cabin',
      '24×7 Punctual Airport Transfers',
    ],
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
      <div className="relative h-56 sm:h-64 md:h-72 w-full overflow-hidden">
        <img
          src={vehicle.image}
          alt={vehicle.name}
          className="w-full h-full object-cover object-center transition-transform duration-1000 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-black/15 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 md:p-8 z-10 flex items-end justify-between gap-4">
          <div>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-heading text-white mb-1 drop-shadow-md">
              {vehicle.name}
            </h3>
            <div className="w-8 h-[2px] bg-accent mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
          <span className="inline-flex items-center gap-1 text-[10px] sm:text-xs uppercase tracking-widest text-accent/90 group-hover:text-white font-semibold transition-colors shrink-0 pb-1">
            <span>View Gallery &amp; Specs</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </motion.button>
  );
}

export function FleetSection() {
  const [activeService, setActiveService] = useState<VehicleKey | null>(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const modalBodyRef = useRef<HTMLDivElement>(null);
  const isUserInteractingRef = useRef<boolean>(false);
  const interactionTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const swipeStartXRef = useRef<number | null>(null);

  const activeDetails = activeService ? serviceDetails[activeService] : null;
  const activeTariff = activeService ? VEHICLE_TARIFFS[activeService] : null;
  const slideCount = activeDetails ? activeDetails.slides.length : 0;

  const handleUserInteraction = () => {
    isUserInteractingRef.current = true;
    if (interactionTimeoutRef.current) clearTimeout(interactionTimeoutRef.current);
    interactionTimeoutRef.current = setTimeout(() => {
      isUserInteractingRef.current = false;
    }, 3000);
  };

  const handleOpenService = (service: VehicleKey) => {
    setActiveSlideIndex(0);
    setActiveService(service);
  };

  const goPrevSlide = () => {
    if (!slideCount) return;
    handleUserInteraction();
    setActiveSlideIndex((prev) => (prev - 1 + slideCount) % slideCount);
  };

  const goNextSlide = () => {
    if (!slideCount) return;
    handleUserInteraction();
    setActiveSlideIndex((prev) => (prev + 1) % slideCount);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveService(null);
      } else if (e.key === 'ArrowLeft' && slideCount > 1) {
        handleUserInteraction();
        setActiveSlideIndex((prev) => (prev - 1 + slideCount) % slideCount);
      } else if (e.key === 'ArrowRight' && slideCount > 1) {
        handleUserInteraction();
        setActiveSlideIndex((prev) => (prev + 1) % slideCount);
      }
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
  }, [activeService, slideCount]);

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
            el.scrollTop += (34 * delta) / 1000;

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
    }, 1800);

    return () => {
      clearTimeout(initialDelay);
      if (pauseTimer) clearTimeout(pauseTimer);
      cancelAnimationFrame(animationFrameId);
      if (interactionTimeoutRef.current) clearTimeout(interactionTimeoutRef.current);
    };
  }, [activeService]);

  const currentSlide = activeDetails
    ? activeDetails.slides[activeSlideIndex] || activeDetails.slides[0]
    : null;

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
              onSelect={handleOpenService}
            />
          ))}
        </div>
      </div>

      {/* Vehicle Service Details Popup Modal with Multi-Perspective Carousel */}
      <AnimatePresence>
        {activeDetails && activeTariff && currentSlide && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveService(null)}
            data-lenis-prevent
            className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/85 backdrop-blur-md p-2.5 sm:p-4 overscroll-contain"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className="bg-[#111111] border border-accent/30 rounded-2xl max-w-2xl w-full overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.9)] relative max-h-[92vh] flex flex-col overscroll-contain"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setActiveService(null)}
                className="absolute top-3 right-3 sm:top-4 sm:right-4 z-30 p-1.5 sm:p-2 bg-black/75 hover:bg-white/25 text-white rounded-full transition-colors cursor-pointer border border-white/25 shadow-lg"
                aria-label="Close modal"
              >
                <X size={16} className="sm:hidden" />
                <X size={18} className="hidden sm:block" />
              </button>

              {/* Multi-Perspective Carousel Main Image */}
              <div
                className="relative aspect-video max-h-[220px] sm:max-h-[260px] md:max-h-[290px] w-full shrink-0 overflow-hidden bg-black"
                onTouchStart={(e) => {
                  swipeStartXRef.current = e.touches[0].clientX;
                  handleUserInteraction();
                }}
                onTouchEnd={(e) => {
                  if (swipeStartXRef.current === null) return;
                  const diff = e.changedTouches[0].clientX - swipeStartXRef.current;
                  if (diff > 40) goPrevSlide();
                  else if (diff < -40) goNextSlide();
                  swipeStartXRef.current = null;
                }}
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentSlide.src}
                    src={currentSlide.src}
                    alt={currentSlide.caption}
                    initial={{ opacity: 0.2, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.2 }}
                    transition={{ duration: 0.25 }}
                    className="w-full h-full object-cover object-center"
                  />
                </AnimatePresence>

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-black/35" />

                {/* Top Left Category Pill */}
                <div className="absolute top-3 left-3 sm:top-4 sm:left-4 z-20">
                  <span className="bg-accent text-primary text-[9px] sm:text-[10px] font-bold uppercase tracking-widest px-2.5 sm:px-3 py-1 rounded-full shadow-lg">
                    {activeDetails.category}
                  </span>
                </div>

                {/* Prev / Next Controls */}
                <button
                  type="button"
                  onClick={goPrevSlide}
                  aria-label="Previous vehicle photo"
                  className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-black/65 hover:bg-accent hover:text-primary text-white border border-white/25 flex items-center justify-center backdrop-blur-md transition-colors cursor-pointer shadow-lg"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={goNextSlide}
                  aria-label="Next vehicle photo"
                  className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-black/65 hover:bg-accent hover:text-primary text-white border border-white/25 flex items-center justify-center backdrop-blur-md transition-colors cursor-pointer shadow-lg"
                >
                  <ChevronRight size={18} />
                </button>

                {/* Bottom Caption & Slide Counter */}
                <div className="absolute bottom-2.5 left-3 right-3 sm:left-4 sm:right-4 z-20 flex items-center justify-between gap-2">
                  <span className="text-[11px] sm:text-xs text-white/95 font-medium bg-black/60 backdrop-blur-md border border-white/15 px-2.5 py-1 rounded-md truncate">
                    {currentSlide.caption}
                  </span>
                  <span className="text-[10px] sm:text-[11px] font-bold text-accent bg-black/65 backdrop-blur-md border border-accent/30 px-2 py-1 rounded-md shrink-0 tabular-nums">
                    {activeSlideIndex + 1} / {activeDetails.slides.length}
                  </span>
                </div>
              </div>

              {/* Interactive Perspective Thumbnail Strip */}
              <div className="grid grid-cols-4 gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 bg-[#0b0b0b] border-b border-white/10 shrink-0">
                {activeDetails.slides.map((slide, idx) => {
                  const isActive = idx === activeSlideIndex;
                  return (
                    <button
                      key={slide.src}
                      type="button"
                      onClick={() => {
                        handleUserInteraction();
                        setActiveSlideIndex(idx);
                      }}
                      className={`group relative rounded-lg overflow-hidden border transition-all cursor-pointer text-left ${
                        isActive
                          ? 'border-accent ring-1 ring-accent/50 opacity-100'
                          : 'border-white/10 opacity-60 hover:opacity-95'
                      }`}
                    >
                      <div className="aspect-video w-full overflow-hidden bg-black">
                        <img
                          src={slide.src}
                          alt={slide.shortLabel}
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="px-1.5 py-1 bg-black/85 text-center">
                        <span
                          className={`text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider block truncate ${
                            isActive ? 'text-accent' : 'text-gray-300'
                          }`}
                        >
                          {slide.shortLabel}
                        </span>
                      </div>
                    </button>
                  );
                })}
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
                  }, 1500);
                }}
                className="p-4 sm:p-5 md:p-6 overflow-y-auto flex-1 overscroll-contain no-scrollbar [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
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

                {/* Concise 4-Tile Core Spec Row */}
                <div className="grid grid-cols-4 gap-1.5 sm:gap-2 mb-4 sm:mb-5">
                  {activeDetails.specs.map((spec) => {
                    const Icon = spec.icon;
                    return (
                      <div
                        key={spec.label}
                        className="bg-white/5 border border-white/10 rounded-lg p-2 sm:p-2.5 text-center"
                      >
                        <Icon size={14} className="text-accent mx-auto mb-0.5 sm:mb-1" />
                        <span className="text-[10px] sm:text-[11px] font-medium text-white block">
                          {spec.label}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Symmetrical 2x2 Pareto Special Features Grid */}
                <div className="mb-4 sm:mb-5 bg-white/[0.03] border border-white/10 rounded-xl p-3 sm:p-4">
                  <h4 className="text-[10px] uppercase tracking-widest text-accent font-semibold mb-2.5">
                    Special Features
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {activeDetails.specialFeatures.map((feat) => (
                      <div
                        key={feat}
                        className="flex items-center space-x-2 text-gray-200 text-xs"
                      >
                        <CheckCircle2 size={13} className="text-accent shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Structured Tariff & Extra Charges Card */}
                <div className="bg-accent/10 border border-accent/25 rounded-xl p-3.5 mb-5 sm:mb-6">
                  <div className="grid grid-cols-3 gap-2 text-center sm:text-left">
                    <div>
                      <span className="text-[9px] uppercase tracking-wider text-gray-400 block">
                        Airport (NAG)
                      </span>
                      <strong className="text-sm sm:text-base text-accent font-sans font-bold">
                        {activeTariff.airport}
                      </strong>
                    </div>
                    <div>
                      <span className="text-[9px] uppercase tracking-wider text-gray-400 block">
                        Local ({activeTariff.localKm})
                      </span>
                      <strong className="text-sm sm:text-base text-accent font-sans font-bold">
                        {activeTariff.localPrice}
                      </strong>
                    </div>
                    <div>
                      <span className="text-[9px] uppercase tracking-wider text-gray-400 block">
                        Outstation
                      </span>
                      <strong className="text-sm sm:text-base text-accent font-sans font-bold">
                        {activeTariff.outstation}
                      </strong>
                    </div>
                  </div>

                  <div className="mt-2.5 pt-2.5 border-t border-white/10 flex items-start gap-1.5 text-[11px] text-gray-300">
                    <Info size={13} className="text-accent shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-white font-medium">Extra Charges:</strong>{' '}
                      {activeTariff.extraCharges.join(' • ')}
                    </span>
                  </div>
                </div>

                {/* Actions - Native Owner WhatsApp Link & Call */}
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                  <a
                    href={buildWhatsAppBookingUrl({ vehicle: activeDetails.whatsappName })}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setActiveService(null)}
                    className="flex-1 py-2.5 sm:py-3 px-4 bg-accent text-primary hover:bg-white transition-colors text-[11px] sm:text-xs uppercase tracking-widest font-bold flex items-center justify-center space-x-2 rounded-sm shadow-md cursor-pointer"
                  >
                    <span>Book {activeDetails.shortName}</span>
                    <ArrowRight size={14} />
                  </a>
                  <a
                    href={OWNER_PHONE_TEL}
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
