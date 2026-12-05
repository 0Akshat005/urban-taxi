export type TripType = 'airport' | 'outstation' | 'local';
export type AirportDirection = 'pickup' | 'drop';
export type VehicleKey = 'urbania' | 'crysta';

export interface QuickTripDraft {
  tripType: TripType;
  airportDirection: AirportDirection;
  pickup: string;
  drop: string;
  date: string;
  time: string;
}

export const VEHICLE_TARIFFS: Record<
  VehicleKey,
  {
    name: string;
    whatsappName: string;
    airport: string;
    localPrice: string;
    localKm: string;
    outstation: string;
    extraCharges: readonly string[];
  }
> = {
  urbania: {
    name: 'Force Urbania',
    whatsappName: 'Force Urbania (17 Seater)',
    airport: '₹4,000',
    localPrice: '₹9,000',
    localKm: '300 km',
    outstation: '₹35/km',
    extraCharges: ['Toll tax', 'Hill rate (if applicable)', 'Driver night halt (₹300/night)'],
  },
  crysta: {
    name: 'Innova Crysta',
    whatsappName: 'Toyota Innova Crysta (7 Seater)',
    airport: '₹2,000',
    localPrice: '₹5,500',
    localKm: '250 km',
    outstation: '₹19/km',
    extraCharges: ['Toll tax', 'Hill rate (if applicable)', 'Driver night halt (₹300/night)'],
  },
};

export const OWNER_WHATSAPP_NUMBER = '917590956101';
export const OWNER_PHONE_DISPLAY = '+91 75909 56101';
export const OWNER_PHONE_TEL = 'tel:+917590956101';
export const NAGPUR_AIRPORT_SHORT = 'Nagpur Airport (NAG)';

export const NAGPUR_HUB_SUGGESTIONS = [
  'Civil Lines',
  'Dharampeth',
  'Sitabuldi',
  'MIHAN / Wardha Rd',
  'Ramdaspeth',
  'Nagpur Railway Station',
] as const;

export const OUTSTATION_SUGGESTIONS = [
  'Tadoba',
  'Pench',
  'Pachmarhi',
  'Pune',
  'Shirdi',
  'Jabalpur',
] as const;

/**
 * Returns today's local date in YYYY-MM-DD format.
 */
export function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getVehicleRateLabel(vehicle: string, tripType?: TripType): string | null {
  const key: VehicleKey | null = vehicle.toLowerCase().includes('urbania')
    ? 'urbania'
    : vehicle.toLowerCase().includes('crysta') || vehicle.toLowerCase().includes('innova')
      ? 'crysta'
      : null;

  if (!key || !tripType) return null;
  const tariff = VEHICLE_TARIFFS[key];

  if (tripType === 'airport') return `${tariff.airport} (Airport Pickup / Drop)`;
  if (tripType === 'local') return `${tariff.localPrice} (Local ${tariff.localKm})`;
  return `${tariff.outstation} (Outstation)`;
}

/**
 * Builds a pre-filled WhatsApp chat URL for the owner based on trip details and chosen vehicle.
 */
export function buildWhatsAppBookingUrl(options?: {
  vehicle?: string;
  draft?: Partial<QuickTripDraft>;
  packageInfo?: string;
}): string {
  const vehicle = options?.vehicle;
  const draft = options?.draft;
  const packageInfo = options?.packageInfo;

  if (!draft && !vehicle && !packageInfo) {
    const msg = `Hi Urban Taxi Nagpur, I would like to book a ride.`;
    return `https://wa.me/${OWNER_WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  }

  const lines: string[] = [
    vehicle
      ? `Hi Urban Taxi Nagpur, I want to book *${vehicle}*.`
      : `Hi Urban Taxi Nagpur, I want to book a ride.`,
  ];

  if (packageInfo) {
    lines.push(`• Package: ${packageInfo}`);
  } else if (vehicle && draft?.tripType) {
    const rateLabel = getVehicleRateLabel(vehicle, draft.tripType);
    if (rateLabel) lines.push(`• Tariff: ${rateLabel}`);
  }

  if (draft) {
    const modeLabel =
      draft.tripType === 'airport'
        ? draft.airportDirection === 'drop'
          ? 'Airport Drop (To NAG)'
          : 'Airport Pickup (From NAG)'
        : draft.tripType === 'local'
          ? 'Local City Rental'
          : 'Outstation';

    lines.push(`• Service: ${modeLabel}`);

    if (draft.tripType === 'local') {
      const loc = draft.pickup?.trim() || 'Nagpur City';
      lines.push(`• Pickup: ${loc}`);
    } else {
      const from =
        draft.pickup?.trim() ||
        (draft.airportDirection === 'pickup' ? NAGPUR_AIRPORT_SHORT : 'Nagpur');
      const to =
        draft.drop?.trim() ||
        (draft.airportDirection === 'drop' ? NAGPUR_AIRPORT_SHORT : 'To be shared');
      lines.push(`• Route: ${from} → ${to}`);
    }

    if (draft.date) lines.push(`• Date: ${draft.date}`);
    if (draft.time) lines.push(`• Time: ${draft.time}`);
  }

  lines.push(`Please share confirmation.`);

  return `https://wa.me/${OWNER_WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}

/**
 * Redirects immediately to the owner's WhatsApp chat with pre-filled booking context.
 */
export function redirectToOwnerWhatsApp(options?: {
  vehicle?: string;
  draft?: Partial<QuickTripDraft>;
  packageInfo?: string;
}): void {
  const url = buildWhatsAppBookingUrl(options);
  window.open(url, '_blank', 'noopener,noreferrer');
}
