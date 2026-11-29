export const MILES_PER_HOUR_PER_INCH_PER_MINUTE = 60 / (12 * 5280);

/** Overall reduction from engine to wheels. */
export function totalRatio(transmissionRatio: number, axleRatio: number): number {
  if (transmissionRatio <= 0 || axleRatio <= 0) {
    throw new Error("Transmission and axle ratios must be positive");
  }
  return transmissionRatio * axleRatio;
}

export function speedMph(
  engineRpm: number,
  tireDiameterIn: number,
  transmissionRatio: number,
  axleRatio: number,
): number {
  if (engineRpm < 0) {
    throw new Error("Engine RPM cannot be negative");
  }
  if (tireDiameterIn <= 0) {
    throw new Error("Tire diameter must be positive");
  }

  const wheelRpm = engineRpm / totalRatio(transmissionRatio, axleRatio);
  return wheelRpm * tireDiameterIn * Math.PI * MILES_PER_HOUR_PER_INCH_PER_MINUTE;
}

export function rpmForSpeed(
  speedMphValue: number,
  tireDiameterIn: number,
  transmissionRatio: number,
  axleRatio: number,
): number {
  if (speedMphValue < 0) {
    throw new Error("Vehicle speed cannot be negative");
  }
  if (tireDiameterIn <= 0) {
    throw new Error("Tire diameter must be positive");
  }

  return speedMphValue * totalRatio(transmissionRatio, axleRatio) / (tireDiameterIn * Math.PI * MILES_PER_HOUR_PER_INCH_PER_MINUTE);
}
