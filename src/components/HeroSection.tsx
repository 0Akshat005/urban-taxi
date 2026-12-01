import { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, CheckCircle2, Clock, ShieldCheck, ArrowRight, Play, Phone } from 'lucide-react';
import { QuickBookingBar } from './QuickBookingBar';
import {
  NAGPUR_AIRPORT_SHORT,
  getTodayIsoDate,
  redirectToOwnerWhatsApp,
} from '../types/booking';
import type { QuickTripDraft } from '../types/booking';

export function HeroSection() {
  const [quickDraft, setQuickDraft] = useState<QuickTripDraft>({
    tripType: 'airport',
    airportDirection: 'pickup',
    pickup: NAGPUR_AIRPORT_SHORT,
    drop: '',
    date: getTodayIsoDate(),
    time: '10:00',
  });

  const handleDraftChange = (patch: Partial<QuickTripDraft>) => {
    setQuickDraft((prev) => ({ ...prev, ...patch }));
  };

  return (
    <section className="relative min-h-[100svh] md:min-h-screen flex items-center pt-20 pb-20 sm:pt-24 sm:pb-16 md:pt-24 md:pb-10 overflow-hidden bg-primary">
      {/* Background Image */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src="/hero-bg.png"
          alt="Luxury Urban Taxi"
          className="w-full h-full object-cover object-[95%_center] md:object-left scale-110 lg:scale-[1.15] origin-center transition-transform duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-black/90 via-black/60 to-black/30 md:from-black/55 md:via-black/15 md:to-transparent" />
      </div>

      <div className="w-full px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col justify-between h-full min-h-[calc(100svh-5rem)] md:min-h-[calc(100vh-6rem)]">
        <div className="flex-1 flex items-center my-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="w-full max-w-[360px] sm:max-w-md md:max-w-xl xl:max-w-2xl relative z-20 flex flex-col items-center md:items-start text-center md:text-left mx-auto md:mx-0 py-2 md:py-0"
          >
            {/* Main Heading */}
            <h1 className="text-3xl sm:text-4xl md:text-[2.75rem] lg:text-[3.1rem] font-heading text-white mb-1 sm:mb-1.5 leading-[1.12] drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
              Travel Together.
            </h1>

            {/* Concise Tagline */}
            <p className="text-sm sm:text-base md:text-lg text-accent font-heading tracking-wider italic drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] mb-3.5 sm:mb-4">
              "Anywhere from Nagpur. Everywhere with Comfort."
            </p>

            {/* Minimal Airport / Outstation / Local Trip Strip */}
            <QuickBookingBar draft={quickDraft} onChange={handleDraftChange} />

            {/* Vehicle Cards - One Tap Redirect Straight to Owner WhatsApp */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3.5 w-full mb-3.5 sm:mb-4">
              {/* Force Urbania */}
              <div className="bg-black/60 backdrop-blur-md border border-accent/25 hover:border-accent/50 rounded-2xl p-3 sm:p-4 shadow-[0_4px_24px_rgba(0,0,0,0.5)] transition-all duration-300 flex flex-col justify-between text-left">
                <div>
                  <h4 className="text-accent text-sm sm:text-[15px] font-heading font-bold uppercase tracking-wider mb-1.5">
                    Force Urbania
                  </h4>
                  <div className="space-y-0.5 text-xs sm:text-[13px]">
                    <div>
                      <span className="text-gray-300 font-light">Local: </span>
                      <strong className="text-accent font-sans font-bold text-sm">₹8,400</strong>
                      <span className="text-gray-400 font-light text-[11px] ml-1">(8h / 80km)</span>
                    </div>
                    <div>
                      <span className="text-gray-300 font-light">Outstation: </span>
                      <strong className="text-accent font-sans font-bold text-sm">₹9,713</strong>
                      <span className="text-gray-400 font-light text-[11px]">/day</span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    redirectToOwnerWhatsApp({
                      vehicle: 'Force Urbania (17 Seater)',
                      draft: quickDraft,
                    })
                  }
                  className="w-full mt-2.5 sm:mt-3 py-2.5 px-4 bg-accent text-primary font-bold uppercase tracking-widest text-[11px] sm:text-xs hover:bg-white transition-all flex items-center justify-center space-x-2 rounded-lg shadow-md cursor-pointer"
                >
                  <span>Book Urbania</span>
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </button>
              </div>

              {/* Innova Crysta */}
              <div className="bg-black/60 backdrop-blur-md border border-accent/25 hover:border-accent/50 rounded-2xl p-3 sm:p-4 shadow-[0_4px_24px_rgba(0,0,0,0.5)] transition-all duration-300 flex flex-col justify-between text-left">
                <div>
                  <h4 className="text-accent text-sm sm:text-[15px] font-heading font-bold uppercase tracking-wider mb-1.5">
                    Innova Crysta
                  </h4>
                  <div className="space-y-0.5 text-xs sm:text-[13px]">
                    <div>
                      <span className="text-gray-300 font-light">Local: </span>
                      <strong className="text-accent font-sans font-bold text-sm">₹2,414</strong>
                      <span className="text-gray-400 font-light text-[11px] ml-1">(4h / 40km)</span>
                    </div>
                    <div>
                      <span className="text-gray-300 font-light">Outstation: </span>
                      <strong className="text-accent font-sans font-bold text-sm">₹6,405</strong>
                      <span className="text-gray-400 font-light text-[11px]">/day</span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    redirectToOwnerWhatsApp({
                      vehicle: 'Toyota Innova Crysta (7 Seater)',
                      draft: quickDraft,
                    })
                  }
                  className="w-full mt-2.5 sm:mt-3 py-2.5 px-4 bg-accent text-primary font-bold uppercase tracking-widest text-[11px] sm:text-xs hover:bg-white transition-all flex items-center justify-center space-x-2 rounded-lg shadow-md cursor-pointer"
                >
                  <span>Book Crysta</span>
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </button>
              </div>
            </div>

            {/* Compact Trust Strip */}
            <div className="grid grid-cols-4 gap-2 w-full mb-3 sm:mb-4 text-center md:text-left">
              <div className="flex flex-col items-center md:items-start">
                <div className="flex items-center gap-1 text-accent">
                  <Star className="w-3.5 h-3.5" fill="currentColor" />
                  <span className="text-xs sm:text-sm font-bold text-white">4.9</span>
                </div>
                <span className="text-[10px] text-gray-400">Rating</span>
              </div>
              <div className="flex flex-col items-center md:items-start">
                <div className="flex items-center gap-1 text-accent">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span className="text-xs sm:text-sm font-bold text-white">5000+</span>
                </div>
                <span className="text-[10px] text-gray-400">Trips</span>
              </div>
              <div className="flex flex-col items-center md:items-start">
                <div className="flex items-center gap-1 text-accent">
                  <Clock className="w-3.5 h-3.5" />
                  <span className="text-xs sm:text-sm font-bold text-white">24/7</span>
                </div>
                <span className="text-[10px] text-gray-400">Support</span>
              </div>
              <div className="flex flex-col items-center md:items-start">
                <div className="flex items-center gap-1 text-accent">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span className="text-xs sm:text-sm font-bold text-white">100%</span>
                </div>
                <span className="text-[10px] text-gray-400">Sanitized</span>
              </div>
            </div>

            {/* Concise Contact Pills */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 sm:gap-3 w-full">
              <a
                href="tel:+919823959770"
                className="inline-flex items-center space-x-2 bg-black/60 hover:bg-black/80 backdrop-blur-sm border border-accent/30 hover:border-accent py-1.5 px-3 rounded-full group transition-all shadow-md"
              >
                <div className="w-5 h-5 rounded-full bg-accent/20 border border-accent/40 flex items-center justify-center shrink-0">
                  <Phone size={11} className="text-accent" />
                </div>
                <span className="text-white text-[11px] sm:text-xs font-medium tracking-wide group-hover:text-accent transition-colors">
                  +91 98239 59770
                </span>
              </a>
              <a
                href="tel:+919811612383"
                className="inline-flex items-center space-x-2 bg-black/60 hover:bg-black/80 backdrop-blur-sm border border-accent/30 hover:border-accent py-1.5 px-3 rounded-full group transition-all shadow-md"
              >
                <div className="w-5 h-5 rounded-full bg-accent/20 border border-accent/40 flex items-center justify-center shrink-0">
                  <Phone size={11} className="text-accent" />
                </div>
                <span className="text-white text-[11px] sm:text-xs font-medium tracking-wide group-hover:text-accent transition-colors">
                  +91 98116 12383
                </span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom Watch Experience Link */}
        <div className="flex items-end justify-end mt-4 hidden lg:flex">
          <a
            href="#gallery"
            className="flex items-center space-x-3 text-white hover:text-accent transition-colors group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-full border border-current flex items-center justify-center group-hover:bg-accent group-hover:text-primary transition-all">
              <Play size={14} className="ml-1" fill="currentColor" />
            </div>
            <span className="text-[10px] uppercase tracking-widest font-bold">Watch Experience</span>
          </a>
        </div>
      </div>
    </section>
  );
}
