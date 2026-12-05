import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plane,
  PlaneLanding,
  PlaneTakeoff,
  MapPin,
  Clock,
  ArrowLeftRight,
  Calendar,
  Navigation,
} from 'lucide-react';
import {
  NAGPUR_AIRPORT_SHORT,
  NAGPUR_HUB_SUGGESTIONS,
  OUTSTATION_SUGGESTIONS,
  getTodayIsoDate,
} from '../types/booking';
import type { QuickTripDraft, TripType } from '../types/booking';

interface QuickBookingBarProps {
  draft: QuickTripDraft;
  onChange: (patch: Partial<QuickTripDraft>) => void;
}

const MODE_TABS: { id: TripType; label: string; icon: typeof Plane }[] = [
  { id: 'airport', label: 'Airport', icon: Plane },
  { id: 'outstation', label: 'Outstation', icon: Navigation },
  { id: 'local', label: 'Local', icon: Clock },
];

export function QuickBookingBar({ draft, onChange }: QuickBookingBarProps) {
  const [cityInputFocused, setCityInputFocused] = useState(false);
  const [swapSpin, setSwapSpin] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const today = getTodayIsoDate();
  const isAirport = draft.tripType === 'airport';
  const isAirportPickup = isAirport && draft.airportDirection === 'pickup';
  const isAirportDrop = isAirport && draft.airportDirection === 'drop';

  useEffect(() => {
    const handlePointerOutside = (e: Event) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setCityInputFocused(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCityInputFocused(false);
    };
    document.addEventListener('mousedown', handlePointerOutside);
    document.addEventListener('touchstart', handlePointerOutside, { passive: true });
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerOutside);
      document.removeEventListener('touchstart', handlePointerOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleModeSwitch = (mode: TripType) => {
    setCityInputFocused(false);
    if (mode === 'airport') {
      const isPickup = draft.airportDirection === 'pickup';
      onChange({
        tripType: 'airport',
        pickup: isPickup ? NAGPUR_AIRPORT_SHORT : '',
        drop: isPickup ? '' : NAGPUR_AIRPORT_SHORT,
      });
    } else if (mode === 'outstation') {
      onChange({
        tripType: 'outstation',
        pickup: 'Nagpur',
        drop: draft.drop === NAGPUR_AIRPORT_SHORT ? '' : draft.drop,
      });
    } else {
      onChange({
        tripType: 'local',
        pickup: 'Anywhere in Nagpur',
        drop: '',
      });
    }
  };

  const handleSwap = () => {
    setSwapSpin((prev) => !prev);
    if (isAirport) {
      const nextDir = isAirportPickup ? 'drop' : 'pickup';
      const cityVal = isAirportPickup
        ? draft.drop !== NAGPUR_AIRPORT_SHORT ? draft.drop : ''
        : draft.pickup !== NAGPUR_AIRPORT_SHORT ? draft.pickup : '';

      onChange({
        airportDirection: nextDir,
        pickup: nextDir === 'pickup' ? NAGPUR_AIRPORT_SHORT : cityVal,
        drop: nextDir === 'pickup' ? cityVal : NAGPUR_AIRPORT_SHORT,
      });
    } else if (draft.tripType === 'outstation') {
      onChange({
        pickup: draft.drop || 'Nagpur',
        drop: draft.pickup || '',
      });
    }
  };

  const activeSuggestions =
    draft.tripType === 'outstation' ? OUTSTATION_SUGGESTIONS : NAGPUR_HUB_SUGGESTIONS;

  return (
    <div ref={containerRef} className="w-full mb-3 sm:mb-3.5">
      <div className="bg-black/65 backdrop-blur-xl border border-accent/25 rounded-2xl p-2.5 sm:p-3 shadow-[0_8px_28px_rgba(0,0,0,0.55)]">
        {/* Minimal Mode Tabs + Context Tag */}
        <div className="flex items-center justify-between gap-2 mb-2">
          <div
            role="tablist"
            aria-label="Ride Type"
            className="inline-flex items-center bg-white/[0.06] border border-white/10 rounded-xl p-0.5 w-full sm:w-auto"
          >
            {MODE_TABS.map((tab) => {
              const Icon = tab.icon;
              const active = draft.tripType === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleModeSwitch(tab.id)}
                  className={`flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-semibold tracking-wider uppercase transition-all cursor-pointer ${
                    active ? 'bg-accent text-primary shadow-sm' : 'text-gray-300 hover:text-white'
                  }`}
                >
                  <Icon className="w-3 h-3 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {isAirport && (
            <button
              type="button"
              onClick={handleSwap}
              className="hidden sm:inline-flex items-center gap-1 text-[11px] font-medium text-accent/90 hover:text-accent cursor-pointer transition-colors"
              title="Click to switch Airport Pickup / Drop"
            >
              {isAirportPickup ? <PlaneLanding className="w-3.5 h-3.5" /> : <PlaneTakeoff className="w-3.5 h-3.5" />}
              <span>{isAirportPickup ? 'Airport Pickup' : 'Airport Drop'}</span>
            </button>
          )}
        </div>

        {/* Route + Schedule Compact Fields */}
        <div className="space-y-1.5">
          {draft.tripType !== 'local' ? (
            <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {/* FROM */}
              <div className="relative bg-white/[0.05] border border-white/10 focus-within:border-accent/55 rounded-xl px-3 py-1.5 text-left transition-colors">
                <span className="text-[9px] uppercase tracking-[0.16em] text-gray-400 block">
                  {isAirportPickup ? 'Pickup (Airport)' : 'From'}
                </span>
                {isAirportPickup ? (
                  <div className="flex items-center gap-1.5 pr-8 sm:pr-3 min-h-[22px]">
                    <PlaneLanding className="w-3.5 h-3.5 text-accent shrink-0" />
                    <span className="text-xs sm:text-[13px] font-medium text-white truncate">
                      {NAGPUR_AIRPORT_SHORT}
                    </span>
                  </div>
                ) : (
                  <div className="flex items-center gap-1.5 pr-8 sm:pr-3">
                    <MapPin className="w-3.5 h-3.5 text-accent shrink-0" />
                    <input
                      type="text"
                      value={draft.pickup}
                      onFocus={() => isAirportDrop && setCityInputFocused(true)}
                      onChange={(e) => onChange({ pickup: e.target.value })}
                      placeholder={isAirportDrop ? 'Nagpur area (e.g. Civil Lines)' : 'Nagpur pickup'}
                      className="w-full bg-transparent text-xs sm:text-[13px] text-white placeholder-gray-400 focus:outline-none min-h-[22px]"
                    />
                  </div>
                )}

                <AnimatePresence>
                  {isAirportDrop && cityInputFocused && (
                    <QuickSuggestionPopover
                      suggestions={NAGPUR_HUB_SUGGESTIONS}
                      onSelect={(area) => {
                        onChange({ pickup: area });
                        setCityInputFocused(false);
                      }}
                    />
                  )}
                </AnimatePresence>
              </div>

              {/* Center Swap */}
              <button
                type="button"
                onClick={handleSwap}
                aria-label="Swap Pickup and Drop"
                title={isAirport ? 'Switch Pickup / Drop' : 'Swap Route'}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 sm:right-auto sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 z-20 w-7 h-7 rounded-full bg-[#151515] border border-accent/50 hover:bg-accent hover:text-primary text-accent flex items-center justify-center shadow-lg transition-colors cursor-pointer"
              >
                <ArrowLeftRight
                  className={`w-3.5 h-3.5 transition-transform duration-300 ${
                    swapSpin ? 'rotate-180' : ''
                  } rotate-90 sm:rotate-0`}
                />
              </button>

              {/* TO */}
              <div className="relative bg-white/[0.05] border border-white/10 focus-within:border-accent/55 rounded-xl px-3 py-1.5 text-left transition-colors sm:pl-5">
                <span className="text-[9px] uppercase tracking-[0.16em] text-gray-400 block">
                  {isAirportDrop ? 'Drop (Airport)' : 'To'}
                </span>
                {isAirportDrop ? (
                  <div className="flex items-center gap-1.5 pr-8 sm:pr-0 min-h-[22px]">
                    <PlaneTakeoff className="w-3.5 h-3.5 text-accent shrink-0" />
                    <span className="text-xs sm:text-[13px] font-medium text-white truncate">
                      {NAGPUR_AIRPORT_SHORT}
                    </span>
                  </div>
                ) : (
                  <div className="flex items-center gap-1.5 pr-8 sm:pr-0">
                    <MapPin className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                    <input
                      type="text"
                      value={draft.drop}
                      onFocus={() => setCityInputFocused(true)}
                      onChange={(e) => onChange({ drop: e.target.value })}
                      placeholder={
                        isAirport ? 'Nagpur area (e.g. Dharampeth)' : 'Destination (e.g. Tadoba, Pune)'
                      }
                      className="w-full bg-transparent text-xs sm:text-[13px] text-white placeholder-gray-400 focus:outline-none min-h-[22px]"
                    />
                  </div>
                )}

                <AnimatePresence>
                  {!isAirportDrop && cityInputFocused && (
                    <QuickSuggestionPopover
                      suggestions={activeSuggestions}
                      onSelect={(area) => {
                        onChange({ drop: area });
                        setCityInputFocused(false);
                      }}
                    />
                  )}
                </AnimatePresence>
              </div>
            </div>
          ) : (
            <div className="relative bg-white/[0.05] border border-white/10 focus-within:border-accent/55 rounded-xl px-3 py-1.5 text-left transition-colors">
              <span className="text-[9px] uppercase tracking-[0.16em] text-gray-400 block">
                Nagpur Pickup Location
              </span>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-accent shrink-0" />
                <input
                  type="text"
                  value={draft.pickup}
                  onFocus={() => setCityInputFocused(true)}
                  onChange={(e) => onChange({ pickup: e.target.value })}
                  placeholder="Anywhere in Nagpur"
                  className="w-full bg-transparent text-xs sm:text-[13px] text-white placeholder-gray-400 focus:outline-none min-h-[22px]"
                />
              </div>

              <AnimatePresence>
                {cityInputFocused && (
                  <QuickSuggestionPopover
                    suggestions={NAGPUR_HUB_SUGGESTIONS}
                    onSelect={(area) => {
                      onChange({ pickup: area });
                      setCityInputFocused(false);
                    }}
                  />
                )}
              </AnimatePresence>
            </div>
          )}

          {/* Compact 2-Col Date & Time */}
          <div className="grid grid-cols-2 gap-1.5">
            <div className="bg-white/[0.05] border border-white/10 focus-within:border-accent/55 rounded-xl px-3 py-1.5 text-left flex items-center gap-2">
              <Calendar className="w-3.5 h-3.5 text-accent shrink-0" />
              <div className="w-full min-w-0">
                <label htmlFor="hero-date" className="text-[9px] uppercase tracking-[0.14em] text-gray-400 block leading-none mb-0.5">
                  Date
                </label>
                <input
                  id="hero-date"
                  type="date"
                  min={today}
                  value={draft.date}
                  onChange={(e) => onChange({ date: e.target.value })}
                  className="w-full bg-transparent text-xs text-white tabular-nums focus:outline-none [color-scheme:dark] cursor-pointer"
                />
              </div>
            </div>

            <div className="bg-white/[0.05] border border-white/10 focus-within:border-accent/55 rounded-xl px-3 py-1.5 text-left flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-accent shrink-0" />
              <div className="w-full min-w-0">
                <label htmlFor="hero-time" className="text-[9px] uppercase tracking-[0.14em] text-gray-400 block leading-none mb-0.5">
                  Time
                </label>
                <input
                  id="hero-time"
                  type="time"
                  value={draft.time}
                  onChange={(e) => onChange({ time: e.target.value })}
                  className="w-full bg-transparent text-xs text-white tabular-nums focus:outline-none [color-scheme:dark] cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function QuickSuggestionPopover({
  suggestions,
  onSelect,
}: {
  suggestions: readonly string[];
  onSelect: (value: string) => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 4 }}
      transition={{ duration: 0.14 }}
      className="absolute left-0 right-0 top-[calc(100%+4px)] z-40 bg-[#121212] border border-accent/35 rounded-xl p-2 shadow-2xl"
    >
      <div className="flex flex-wrap gap-1.5">
        {suggestions.map((area) => (
          <button
            key={area}
            type="button"
            onMouseDown={(e) => {
              e.preventDefault();
              onSelect(area);
            }}
            className="text-[11px] text-gray-200 hover:text-primary bg-white/[0.06] hover:bg-accent border border-white/10 hover:border-accent px-2 py-1 rounded-md transition-colors cursor-pointer"
          >
            {area}
          </button>
        ))}
      </div>
    </motion.div>
  );
}
