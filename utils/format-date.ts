/**
 * How a date is shown on the site:
 * - long:      "November 6, 2026"
 * - short:     "Jul 10, 2026"
 * - month:     "July, 2026"
 * - monthYear: "Aug 2026"
 */
export type DateFormat = 'long' | 'short' | 'month' | 'monthYear';

const OPTIONS: Record<DateFormat, Intl.DateTimeFormatOptions> = {
  long: { month: 'long', day: 'numeric', year: 'numeric' },
  short: { month: 'short', day: 'numeric', year: 'numeric' },
  month: { month: 'long', year: 'numeric' },
  monthYear: { month: 'short', year: 'numeric' },
};

/**
 * Formats an ISO date ("2026-07-10", or "2026-08" for month-only dates).
 *
 * Dates are read and shown in UTC so the day never shifts with the viewer's
 * time zone.
 */
export function formatDate(isoDate: string, format: DateFormat = 'long') {
  const formatter = new Intl.DateTimeFormat('en-US', {
    ...OPTIONS[format],
    timeZone: 'UTC',
  });
  const date = new Date(isoDate);

  if (format === 'month') {
    const parts = formatter.formatToParts(date);
    const month = parts.find((part) => part.type === 'month')?.value;
    const year = parts.find((part) => part.type === 'year')?.value;
    return `${month}, ${year}`;
  }

  return formatter.format(date);
}

/** The year of an ISO date, e.g. "2026". */
export function getYear(isoDate: string) {
  return isoDate.slice(0, 4);
}
