/** Rule of thumb behind the rent indicator; shared by the server render and the browser script. */
export const RENT_INDICATOR = {
  rent: { min: 300, max: 25_000, step: 50, initial: 1_250 },
  units: { min: 1, max: 150, initial: 1 },
  /** Gross initial yield (bruto aanvangsrendement): annual basic rent / purchase price. */
  yieldLow: 0.05,
  yieldHigh: 0.07,
} as const;

const toThousand = (value: number) => Math.round(value / 1000) * 1000;

/** Annual rent and the indicative value range for a total monthly basic rent, rounded to EUR 1,000. */
export function indicativeValue(monthlyRent: number, units: number) {
  const annual = monthlyRent * 12;
  const low = annual / RENT_INDICATOR.yieldHigh;
  const high = annual / RENT_INDICATOR.yieldLow;
  return {
    annual,
    low: toThousand(low),
    high: toThousand(high),
    perHomeLow: toThousand(low / units),
    perHomeHigh: toThousand(high / units),
  };
}
