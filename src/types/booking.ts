export type TripType = 'airport' | 'outstation' | 'local';
export type AirportDirection = 'pickup' | 'drop';

export interface QuickTripDraft {
  tripType: TripType;
  airportDirection: AirportDirection;
  pickup: string;
  drop: string;
  date: string;
  time: string;
}

export const OWNER_WHATSAPP_NUMBER = '919823959770';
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
      const from = draft.pickup?.trim() || (draft.airportDirection === 'pickup' ? NAGPUR_AIRPORT_SHORT : 'Nagpur');
      const to = draft.drop?.trim() || (draft.airportDirection === 'drop' ? NAGPUR_AIRPORT_SHORT : 'To be shared');
      lines.push(`• Route: ${from} → ${to}`);
    }

    if (draft.date) lines.push(`• Date: ${draft.date}`);
    if (draft.time) lines.push(`• Time: ${draft.time}`);
  }

  lines.push(`Please share fare and availability.`);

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
