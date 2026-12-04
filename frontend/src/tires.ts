/**
 * Effective (rolling) diameter as a fraction of the nominal diameter computed from a tire size.
 * Real tires measure slightly under their rated size, and the loaded sidewall squats, so the
 * rolling radius is a few percent smaller than the size math says. 3% is a rule-of-thumb middle;
 * measured values for street and light-truck tires typically fall around 2-4%.
 */
export const ROLLING_DIAMETER_FACTOR = 0.97;

const MM_PER_INCH = 25.4;

export type TireSize = {
  /** Normalized display form, e.g. "275/55R15" or "35x12.50R17". */
  label: string;
  /** Diameter straight from the size designation, inches. */
  nominalDiameterIn: number;
  /** Nominal diameter after ROLLING_DIAMETER_FACTOR, inches. Use this for speed math. */
  effectiveDiameterIn: number;
};

// P275/55R15, 275/55ZR15, LT285/70R17, 275/55-15, 225/45 R17 (optionally with load/speed suffix after).
const METRIC = /^(P|LT|ST|T)?\s*(\d{3})\s*\/\s*(\d{2,3})\s*(?:Z?R|-|\s)\s*F?\s*(\d{2}(?:\.\d)?)\b/i;
// 35x12.50R17, 33X12.5-15, 31x10.50 R15 LT.
const FLOTATION = /^(\d{2}(?:\.\d+)?)\s*[x×]\s*(\d{1,2}(?:\.\d+)?)\s*(?:R|-|\s)\s*(\d{2}(?:\.\d)?)\b/i;

/** Parse a metric (275/55R15) or flotation (35x12.50R17) tire size. Returns null if unrecognized or implausible. */
export function parseTireSize(input: string): TireSize | null {
  const text = input.trim();

  const metric = METRIC.exec(text);
  if (metric) {
    const [, prefix = "", width, aspect, rim] = metric;
    const sidewallIn = (Number(width) * Number(aspect)) / 100 / MM_PER_INCH;
    const nominal = Number(rim) + 2 * sidewallIn;
    return build(`${prefix.toUpperCase()}${width}/${aspect}R${rim}`, nominal, Number(rim));
  }

  const flotation = FLOTATION.exec(text);
  if (flotation) {
    const [, height, width, rim] = flotation;
    return build(`${height}x${width}R${rim}`, Number(height), Number(rim));
  }

  return null;
}

function build(label: string, nominal: number, rim: number): TireSize | null {
  if (!(rim >= 10 && rim <= 30) || !(nominal > rim && nominal <= 60)) return null;
  return { label, nominalDiameterIn: nominal, effectiveDiameterIn: nominal * ROLLING_DIAMETER_FACTOR };
}

/** Rolling resistance of a radial; the street and drag radial presets use it (and it's the car default). */
export const RADIAL_ROLLING = 0.015;
/**
 * Bias-ply slick: 40% more rolling resistance than a radial (published bias vs radial gaps run ~14-150%
 * by pressure and load). In the sim that costs ~0.65 mph of trap speed at the default car, in line with
 * racers' reports of under 1 mph slower than a radial.
 */
export const BIAS_PLY_ROLLING = 0.021;

/**
 * Drag radial on a prepped track. Fitted to 60 ft times of traction-limited cars, the only ones that show
 * the tire's grip: 900-1,050 whp at 2,700-3,300 lb on 275 radials run 1.18-1.30 (Yellowbullet,
 * "1000 whp at 3200lbs"; owner reports of 1.27 and 1.29). Cars that run out of power first don't
 * constrain it: an LS1 automatic (~330 whp, 3,700 lb) runs the same 60 ft from 1.6 up, ~1.7-1.8 as owners
 * report on Nitto drag radials (LS1Tech). The earlier 1.3 had no source and put the 1,000 whp cars at 1.94.
 */
export const DRAG_RADIAL_GRIP = 2.3;

/**
 * Bias-ply slick on a prepped track (owner's pick, 2026-12-04). No published 60 ft with a full car setup was found;
 * sources put it at or above a drag radial on prep (a soft bias slick is usually the quickest 60 ft there; owner
 * reports bias plies matching the radial cars), and Pro Stock's 0.966 60 ft (NHRA, 2,350 lb) needs ~2.9+ at pro prep.
 */
export const BIAS_SLICK_GRIP = 2.4;
